'use client';

import { Card, CardBody, CardHeader } from '@heroui/card';
import { motion, Variants } from 'framer-motion';
import Image from 'next/image';

import { title } from '@/components/primitives';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

export function Features() {
  return (
    <section
      className='w-full min-h-screen snap-start flex items-center'
      id='features'
    >
      <div className='container mx-auto max-w-7xl px-6 py-14'>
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
          Why RenderMyText is perfect for your business
        </motion.h2>

        <motion.div
          className='grid grid-cols-1 lg:grid-cols-4 gap-4 mt-12'
          initial='hidden'
          variants={staggerContainer}
          viewport={{ once: true }}
          whileInView='visible'
        >
          {/* Main feature - Photorealistic Text Rendering (spans 2 columns) */}
          <motion.div className='lg:col-span-2 lg:row-span-2' variants={fadeUp}>
            <Card className='bg-content1/60 border border-default-100 h-full p-6'>
              <CardHeader className='pb-4'>
                <div className='flex items-center gap-3'>
                  <div className='w-3 h-3 bg-primary rounded-full' />
                  <h3 className='text-xl font-semibold'>🎨 Photorealistic Text Rendering</h3>
                </div>
              </CardHeader>
              <CardBody className='pt-0'>
                <p className='text-default-600 mb-6'>
                  Create stunning images with naturally embedded text. Perfect for signs, storefronts, marketing materials, and product mockups.
                </p>

                {/* Text rendering showcase */}
                <div className='grid grid-cols-3 gap-3'>
                  <div className='relative aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-blue-100 to-cyan-100 p-4 flex flex-col items-center justify-center text-center'>
                    <div className='text-2xl mb-2'>🏪</div>
                    <div className='text-xs font-medium text-gray-700'>Storefronts</div>
                    <div className='text-xs text-gray-500'>Realistic signs</div>
                  </div>
                  <div className='relative aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-green-100 to-teal-100 p-4 flex flex-col items-center justify-center text-center'>
                    <div className='text-2xl mb-2'>📢</div>
                    <div className='text-xs font-medium text-gray-700'>Marketing</div>
                    <div className='text-xs text-gray-500'>Ad materials</div>
                  </div>
                  <div className='relative aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-yellow-100 to-orange-100 p-4 flex flex-col items-center justify-center text-center'>
                    <div className='text-2xl mb-2'>📦</div>
                    <div className='text-xs font-medium text-gray-700'>Products</div>
                    <div className='text-xs text-gray-500'>Mockups</div>
                  </div>
                  <div className='relative aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100 p-4 flex flex-col items-center justify-center text-center'>
                    <div className='text-2xl mb-2'>🎪</div>
                    <div className='text-xs font-medium text-gray-700'>Events</div>
                    <div className='text-xs text-gray-500'>Banners & posters</div>
                  </div>
                  <div className='relative aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-rose-100 to-red-100 p-4 flex flex-col items-center justify-center text-center'>
                    <div className='text-2xl mb-2'>🏢</div>
                    <div className='text-xs font-medium text-gray-700'>Business</div>
                    <div className='text-xs text-gray-500'>Professional</div>
                  </div>
                  <div className='relative aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-indigo-100 to-blue-100 p-4 flex flex-col items-center justify-center text-center'>
                    <div className='text-2xl mb-2'>⚡</div>
                    <div className='text-xs font-medium text-gray-700'>Instant</div>
                    <div className='text-xs text-gray-500'>No design skills</div>
                  </div>
                </div>
              </CardBody>
            </Card>
          </motion.div>

          {/* Multiple Use Cases */}
          <motion.div className='lg:col-span-2' variants={fadeUp}>
            <Card className='bg-content1/60 border border-default-100 h-full p-6'>
              <CardHeader className='pb-4'>
                <div className='flex items-center gap-3'>
                  <div className='w-3 h-3 bg-secondary rounded-full' />
                  <h3 className='text-xl font-semibold'>🎯 Multiple Use Cases</h3>
                </div>
              </CardHeader>
              <CardBody className='pt-0'>
                <p className='text-default-600 mb-4'>
                  From small business signage to event promotions, marketing materials to product mockups - create professional visuals instantly.
                </p>
                <div className='flex gap-2 flex-wrap'>
                  {['Store Signs', 'Event Posters', 'Product Labels', 'Marketing Ads'].map(feature => (
                    <div
                      key={feature}
                      className='px-3 py-1 bg-default-100 rounded-full text-xs font-medium'
                    >
                      {feature}
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </motion.div>

          {/* Instant Results */}
          <motion.div className='lg:col-span-1' variants={fadeUp}>
            <Card className='bg-content1/60 border border-default-100 h-full p-6'>
              <CardHeader className='pb-4'>
                <div className='flex items-center gap-3'>
                  <div className='w-3 h-3 bg-success rounded-full' />
                  <h3 className='text-lg font-semibold'>⚡ Instant Results</h3>
                </div>
              </CardHeader>
              <CardBody className='pt-0'>
                <p className='text-default-600 text-sm mb-4'>
                  Generate professional marketing visuals in seconds, not hours of design work.
                </p>
                <div className='text-2xl font-bold text-primary'>~10s</div>
                <div className='text-xs text-default-500'>per render</div>
              </CardBody>
            </Card>
          </motion.div>

          {/* Private & Safe */}
          <motion.div className='lg:col-span-1' variants={fadeUp}>
            <Card className='bg-content1/60 border border-default-100 h-full p-6'>
              <CardHeader className='pb-4'>
                <div className='flex items-center gap-3'>
                  <div className='w-3 h-3 bg-warning rounded-full' />
                  <h3 className='text-lg font-semibold'>🔒 Private & Safe</h3>
                </div>
              </CardHeader>
              <CardBody className='pt-0'>
                <p className='text-default-600 text-sm mb-4'>
                  Your text prompts and generated images are processed securely and privately.
                </p>
                <div className='text-2xl font-bold text-primary'>100%</div>
                <div className='text-xs text-default-500'>secure & private</div>
              </CardBody>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
