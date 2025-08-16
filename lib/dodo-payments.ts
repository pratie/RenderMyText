import DodoPayments from 'dodopayments';

if (!process.env.DODO_PAYMENTS_API_KEY) {
  throw new Error('DODO_PAYMENTS_API_KEY is not set in environment variables');
}

// Initialize Dodo Payments client
export const dodoPayments = new DodoPayments({
  bearerToken: process.env.DODO_PAYMENTS_API_KEY,
  environment: process.env.NODE_ENV === 'production' ? 'live_mode' : 'test_mode',
});

// Product configurations - matching current Stripe pricing
export const DODO_PRODUCTS = {
  STARTER: {
    name: 'Starter',
    credits: 20,
    price: 1200, // $12.00 in cents
    productId: process.env.DODO_STARTER_PRODUCT_ID!,
  },
  CREATOR: {
    name: 'Creator', 
    credits: 40,
    price: 2000, // $20.00 in cents
    productId: process.env.DODO_CREATOR_PRODUCT_ID!,
  },
} as const;

export type DodoProductType = keyof typeof DODO_PRODUCTS;

// Helper function to get product by ID
export function getDodoProductById(productId: string): (typeof DODO_PRODUCTS)[DodoProductType] | null {
  const product = Object.values(DODO_PRODUCTS).find(p => p.productId === productId);
  return product || null;
}

// Helper function to create payment parameters
export function createDodoPaymentParams(
  productType: DodoProductType,
  customer: {
    customerId: string;
    email: string;
    name: string;
  },
  billing?: {
    street?: string;
    city?: string;
    state?: string;
    zipcode?: string;
    country?: string;
  }
) {
  const product = DODO_PRODUCTS[productType];
  
  return {
    customer: {
      customer_id: customer.customerId,
      email: customer.email,
      name: customer.name,
    },
    product_cart: [
      {
        product_id: product.productId,
        quantity: 1,
      },
    ],
    billing: {
      street: billing?.street || '',
      city: billing?.city || '',
      state: billing?.state || '',
      zipcode: billing?.zipcode || '',
      country: (billing?.country as any) || 'US',
    },
    payment_link: true, // Enable payment link creation
  };
}