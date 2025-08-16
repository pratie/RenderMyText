'use client';

import { Card, CardBody, CardHeader } from '@heroui/card';
import { Button } from '@heroui/button';
import { motion, Variants } from 'framer-motion';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { title } from '@/components/primitives';
// Removed Stripe import - using Dodo Payments instead
import { ErrorToast } from '@/components/error-toast';
import { useSession } from '@/lib/auth-client';
import { CREDITS_CONFIG } from '@/config/app-config';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Pricing() {
  const { data: session } = useSession();
  const router = useRouter();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handlePurchase = async (plan: 'STARTER' | 'CREATOR') => {
    if (!session) {
      router.push('/auth/sign-in');

      return;
    }
    try {
      setLoadingPlan(plan);
      setError(null);

      // Create Dodo payment
      const response = await fetch('/api/dodo/create-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productType: plan,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to create payment');
      }

      // Redirect to Dodo payment page
      if (result.paymentUrl) {
        window.location.href = result.paymentUrl;
      } else {
        throw new Error('No payment URL received');
      }
    } catch (error) {
      console.error('Error starting checkout:', error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Failed to start checkout. Please try again.';

      setError(errorMessage);
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <section
      className='w-full min-h-screen snap-start flex items-center'
      id='pricing'
    >
      <div className='container mx-auto max-w-7xl px-6 py-16'>
        <motion.h2
          className={title({
            size: 'md',
            fullWidth: true,
            className: 'text-center',
          })}
          initial='hidden'
          variants={fadeUp}
          viewport={{ once: true }}
          whileInView='visible'
        >
          Simple pricing
        </motion.h2>
        <motion.p
          className='text-default-600 mt-2 text-center'
          initial='hidden'
          variants={fadeUp}
          viewport={{ once: true }}
          whileInView='visible'
        >
          Pay once. Render unlimited text into stunning visuals.
        </motion.p>
        <div className='grid gap-6 md:grid-cols-2 mt-8 max-w-4xl mx-auto'>
          {/* Starter Tier */}
          <motion.div
            initial='hidden'
            variants={fadeUp}
            viewport={{ once: true }}
            whileInView='visible'
          >
            <Card className='bg-content1/60 border border-default-100 h-full'>
              <CardHeader className='pb-4'>
                <div className='w-full'>
                  <div className='flex items-center justify-between mb-2'>
                    <div className='text-xl font-semibold'>Starter</div>
                    <div className='text-3xl font-bold'>
                      ${CREDITS_CONFIG.PACKAGES.STARTER.price / 100}
                    </div>
                  </div>
                  <p className='text-default-500 text-sm'>
                    Perfect for getting started with text rendering
                  </p>
                </div>
              </CardHeader>
              <CardBody className='pt-0 flex flex-col h-full justify-between'>
                <div className='flex-1 space-y-6'>
                  <div>
                    <h4 className='font-medium mb-3'>What&apos;s included:</h4>
                    <ul className='space-y-2 text-sm'>
                      <li className='flex items-center gap-2'>
                        <span className='text-primary'>✓</span>
                        <span>
                          {CREDITS_CONFIG.PACKAGES.STARTER.credits} text renders
                        </span>
                      </li>
                      <li className='flex items-center gap-2'>
                        <span className='text-primary'>✓</span>
                        <span>Photorealistic text scenes</span>
                      </li>
                      <li className='flex items-center gap-2'>
                        <span className='text-primary'>✓</span>
                        <span>Multiple style options</span>
                      </li>
                      <li className='flex items-center gap-2'>
                        <span className='text-primary'>✓</span>
                        <span>High-resolution downloads</span>
                      </li>
                      <li className='flex items-center gap-2'>
                        <span className='text-primary'>✓</span>
                        <span>Commercial usage rights</span>
                      </li>
                      <li className='flex items-center gap-2'>
                        <span className='text-primary'>✓</span>
                        <span>Private & secure</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className='pt-6'>
                  <div className='text-xs text-default-500 mb-4'>
                    One-time payment
                  </div>
                  <Button
                    className='w-full'
                    color='primary'
                    isLoading={loadingPlan === 'STARTER'}
                    size='lg'
                    variant='flat'
                    onPress={() => handlePurchase('STARTER')}
                  >
                    Choose Starter
                  </Button>
                </div>
              </CardBody>
            </Card>
          </motion.div>
          <motion.div
            initial='hidden'
            variants={fadeUp}
            viewport={{ once: true }}
            whileInView='visible'
          >
            <Card className='bg-content1/60 border-2 border-primary/40 h-full relative overflow-visible'>
              {/* Popular badge - inclined corner ribbon */}
              <div className='absolute -top-3 -right-3 transform rotate-12 z-10'>
                <div className='bg-gradient-to-r from-primary to-secondary text-white px-5 py-2 text-sm font-bold shadow-xl rounded-sm'>
                  Most Popular
                </div>
              </div>
              <CardHeader className='pb-4 pt-6'>
                <div className='w-full'>
                  <div className='flex items-center justify-between mb-2'>
                    <div className='text-xl font-semibold'>Creator</div>
                    <div className='text-3xl font-bold'>
                      ${CREDITS_CONFIG.PACKAGES.CREATOR.price / 100}
                    </div>
                  </div>
                  <p className='text-default-500 text-sm'>
                    Best value for content creators
                  </p>
                </div>
              </CardHeader>
              <CardBody className='pt-0 flex flex-col h-full'>
                <div className='flex-1 space-y-6'>
                  <div>
                    <h4 className='font-medium mb-3'>
                      Everything in Starter, plus:
                    </h4>
                    <ul className='space-y-2 text-sm'>
                      <li className='flex items-center gap-2'>
                        <span className='text-primary'>✓</span>
                        <span className='font-medium'>
                          {CREDITS_CONFIG.PACKAGES.CREATOR.credits} text renders
                        </span>
                      </li>
                      <li className='flex items-center gap-2'>
                        <span className='text-primary'>✓</span>
                        <span>Premium rendering quality</span>
                      </li>
                      <li className='flex items-center gap-2'>
                        <span className='text-primary'>✓</span>
                        <span>Advanced scene composition</span>
                      </li>
                      <li className='flex items-center gap-2'>
                        <span className='text-primary'>✓</span>
                        <span>Batch processing support</span>
                      </li>
                      <li className='flex items-center gap-2'>
                        <span className='text-primary'>✓</span>
                        <span>Priority render queue</span>
                      </li>
                      <li className='flex items-center gap-2'>
                        <span className='text-success'>✓</span>
                        <span className='font-medium text-success'>
                          50% more value
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className='pt-6'>
                  <div className='text-xs text-default-500 mb-4'>
                    One-time payment
                  </div>
                  <Button
                    className='w-full'
                    color='primary'
                    isLoading={loadingPlan === 'CREATOR'}
                    size='lg'
                    variant='shadow'
                    onPress={() => handlePurchase('CREATOR')}
                  >
                    Choose Creator
                  </Button>
                </div>
              </CardBody>
            </Card>
          </motion.div>
        </div>
      </div>

      {error && <ErrorToast message={error} onClose={() => setError(null)} />}
    </section>
  );
}
