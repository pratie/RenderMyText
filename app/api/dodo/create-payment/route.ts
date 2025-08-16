import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';

import { auth } from '@/lib/auth';
import { dodoPayments, getDodoProductById, createDodoPaymentParams, type DodoProductType, DODO_PRODUCTS } from '@/lib/dodo-payments';
import prisma from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { productType } = await request.json();

    if (!productType || !DODO_PRODUCTS[productType as DodoProductType]) {
      return NextResponse.json(
        { error: 'Invalid product type' },
        { status: 400 }
      );
    }

    // Get product details
    const product = DODO_PRODUCTS[productType as DodoProductType];

    // Ensure user exists in database
    let user = await prisma.user.findUnique({
      where: { id: session.user.id },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Ensure user has a Dodo customer ID
    let dodoCustomerId = user.dodoCustomerId;

    if (!dodoCustomerId) {
      // Create customer in Dodo Payments first
      try {
        const dodoCustomer = await dodoPayments.customers.create({
          email: user.email,
          name: user.name,
        });
        
        dodoCustomerId = dodoCustomer.customer_id;
        
        // Update user with Dodo customer ID
        await prisma.user.update({
          where: { id: session.user.id },
          data: { dodoCustomerId: dodoCustomerId },
        });
      } catch (customerError) {
        console.error('Error creating Dodo customer:', customerError);
        throw new Error('Failed to create customer account');
      }
    }

    // Create payment parameters
    const paymentParams = createDodoPaymentParams(
      productType as DodoProductType,
      {
        customerId: dodoCustomerId,
        email: user.email,
        name: user.name,
      }
    );

    // Create payment with Dodo Payments
    const payment = await dodoPayments.payments.create({
      ...paymentParams,
      metadata: {
        userId: session.user.id,
        productName: product.name,
        credits: product.credits.toString(),
        productType: productType,
      },
    });

    // Check if payment creation was successful
    if (!payment || !payment.payment_link) {
      throw new Error('Failed to create payment link');
    }

    return NextResponse.json({ 
      paymentUrl: payment.payment_link,
      paymentId: (payment as any).id || 'unknown',
      provider: 'dodo'
    });

  } catch (error) {
    console.error('Error creating Dodo payment:', error);

    // Provide more detailed error information
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    
    return NextResponse.json(
      { 
        error: 'Failed to create payment',
        details: errorMessage,
        provider: 'dodo'
      },
      { status: 500 }
    );
  }
}