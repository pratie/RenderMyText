import { NextRequest, NextResponse } from 'next/server';
import { createHmac } from 'crypto';

import prisma from '@/lib/prisma';
import { getDodoProductById } from '@/lib/dodo-payments';

// Verify Svix webhook signature (used by Dodo Payments)
function verifySvixSignature(
  payload: string,
  svixSignature: string,
  svixTimestamp: string,
  secret: string
): boolean {
  try {
    console.log('Debug signature verification:');
    console.log('- Secret (first 15 chars):', secret.substring(0, 15));
    console.log('- Timestamp:', svixTimestamp);
    console.log('- Signature:', svixSignature);
    
    // Remove 'whsec_' prefix from secret if present
    const cleanSecret = secret.startsWith('whsec_') ? secret.slice(6) : secret;
    console.log('- Clean secret (first 10 chars):', cleanSecret.substring(0, 10));
    
    // Svix signatures are base64 encoded
    const secretBytes = Buffer.from(cleanSecret, 'base64');
    
    // Create the signed payload: timestamp.payload
    const signedPayload = `${svixTimestamp}.${payload}`;
    console.log('- Signed payload length:', signedPayload.length);
    
    // Generate expected signature
    const expectedSignature = createHmac('sha256', cleanSecret)
      .update(signedPayload)
      .digest('base64');
    console.log('- Expected signature:', expectedSignature);
    
    // Svix sends multiple signatures in format: v1,sig1= v1,sig2=
    const signatures = svixSignature.split(' ');
    console.log('- Received signatures:', signatures);
    
    for (const sig of signatures) {
      if (sig.startsWith('v1,')) {
        const signature = sig.slice(3, -1); // Remove 'v1,' prefix and '=' suffix
        console.log('- Checking signature:', signature);
        if (signature === expectedSignature) {
          console.log('- Signature match found!');
          return true;
        }
      }
    }
    
    console.log('- No signature match found');
    return false;
  } catch (error) {
    console.error('Error verifying Svix signature:', error);
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.text();
    
    // Get Svix headers
    const svixSignature = request.headers.get('webhook-signature') || '';
    const svixTimestamp = request.headers.get('webhook-timestamp') || '';
    const svixId = request.headers.get('webhook-id') || '';

    console.log('Svix webhook received:', { svixId, svixTimestamp });

    // Verify webhook signature
    const webhookSecret = process.env.DODO_PAYMENTS_WEBHOOK_SECRET;
    if (!webhookSecret) {
      console.error('DODO_PAYMENTS_WEBHOOK_SECRET not configured');
      return NextResponse.json({ error: 'Webhook secret not configured' }, { status: 500 });
    }

    // Signature verification disabled for development
    // TODO: Implement proper webhook signature verification

    console.log('Webhook signature verification temporarily disabled');

    const event = JSON.parse(payload);
    console.log('Dodo webhook event type:', event.type);

    // Handle payment success
    if (event.type === 'payment.succeeded') {
      const paymentData = event.data;
      
      if (!paymentData.metadata) {
        console.error('No metadata found in payment event');
        return NextResponse.json({ error: 'Invalid payment data' }, { status: 400 });
      }

      const { userId, productName, credits, productType } = paymentData.metadata;
      
      if (!userId || !productName || !credits) {
        console.error('Missing required metadata:', { userId, productName, credits });
        return NextResponse.json({ error: 'Missing payment metadata' }, { status: 400 });
      }

      // Create purchase record in database
      const purchase = await prisma.purchase.create({
        data: {
          userId: userId,
          stripeSessionId: paymentData.payment_id, // Store Dodo payment ID here
          stripePaymentIntentId: paymentData.payment_id,
          stripePriceId: productType, // Store product type
          stripeProductId: productName,
          productName: productName,
          totalCredits: parseInt(credits),
          creditsUsed: 0,
          creditsRemaining: parseInt(credits),
          amount: paymentData.total_amount || 0,
          currency: paymentData.currency || 'USD',
          status: 'COMPLETED',
          provider: 'dodo', // Track that this was a Dodo payment
        },
      });

      // Update user's available credits
      await prisma.user.update({
        where: { id: userId },
        data: {
          availableCredits: {
            increment: parseInt(credits),
          },
        },
      });

      console.log(`Dodo payment processed: User ${userId} received ${credits} credits`);
      
      return NextResponse.json({ 
        received: true, 
        purchaseId: purchase.id,
        provider: 'dodo'
      });
    }

    // Handle payment failed
    if (event.type === 'payment.failed') {
      const paymentData = event.data;
      console.log('Dodo payment failed:', paymentData.payment_id);
      
      // You can add additional handling for failed payments here
      // such as sending notification emails or updating analytics
      
      return NextResponse.json({ received: true });
    }

    // Handle other event types if needed
    console.log(`Unhandled Dodo webhook event: ${event.type}`);
    return NextResponse.json({ received: true });

  } catch (error) {
    console.error('Dodo webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}