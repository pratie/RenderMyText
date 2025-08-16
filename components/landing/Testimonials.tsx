'use client';

import { Card, CardBody } from '@heroui/card';
import { Avatar } from '@heroui/avatar';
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
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const testimonials = [
  {
    quote:
      'Amazing! I needed signage for my coffee shop and this AI created incredibly realistic images. The text looks so natural, like real photos. Saved me hundreds on design work! ☕',
    name: 'Marco Rodriguez',
    role: 'Cafe Owner',
    avatar: 'MR',
    rating: 5,
    images: ['/images/sample1.png', '/images/sample2.png'],
  },
  {
    quote:
      'RenderMyText completely transformed my marketing campaigns. The AI generates photorealistic store signs and posters that look authentic. My conversion rates have doubled!',
    name: 'Sarah Chen',
    role: 'Digital Marketer',
    avatar: 'SC',
    rating: 5,
    images: ['/images/sample3.png', '/images/sample4.png'],
  },
  {
    quote:
      'As a small business owner, I needed professional-looking promotional materials but had zero design budget. This tool created stunning storefront mockups in seconds!',
    name: 'David Johnson',
    role: 'Business Owner',
    avatar: 'DJ',
    rating: 5,
  },
  {
    quote:
      "The text rendering quality is incredible! I use it for creating realistic book covers and promotional images. The text integration looks completely natural ✨",
    name: 'Emma Martinez',
    role: 'Author & Publisher',
    avatar: 'EM',
    rating: 5,
    images: ['/images/sample5.png', '/images/sample6.png'],
  },
  {
    quote:
      'This AI understands text placement better than most designers! It creates perfect signage mockups for my clients. The results look like professional photography.',
    name: 'Alex Thompson',
    role: 'Creative Director',
    avatar: 'AT',
    rating: 5,
  },
  {
    quote:
      'I love how realistic the text looks in every scene - store windows, banners, product labels. It has revolutionized how I create marketing visuals. Worth every credit!',
    name: 'Lisa Park',
    role: 'Brand Manager',
    avatar: 'LP',
    rating: 5,
    images: ['/images/sample7.png', '/images/sample8.png'],
  },
];

export function Testimonials() {
  return (
    <section className='w-full min-h-screen snap-start flex items-center overflow-hidden'>
      <div className='container mx-auto max-w-7xl px-4 sm:px-6 py-16 w-full'>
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
          What users are saying
        </motion.h2>
        <motion.p
          className='text-center text-default-600 text-lg mt-4 mb-12'
          initial='hidden'
          variants={fadeUp}
          viewport={{ once: true }}
          whileInView='visible'
        >
          Join thousands of creators who&apos;ve transformed their marketing with AI text rendering
        </motion.p>

        <motion.div
          className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'
          initial='hidden'
          variants={staggerContainer}
          viewport={{ once: true }}
          whileInView='visible'
        >
          {testimonials.map((testimonial, index) => (
            <motion.div key={index} variants={fadeUp}>
              <Card className='bg-content1/60 border border-default-100 hover:border-primary/30 transition-colors h-full'>
                <CardBody className='p-4 sm:p-6'>
                  <div className='flex flex-col gap-4'>
                    {/* Rating stars */}
                    <div className='flex gap-1'>
                      {Array.from({ length: testimonial.rating }).map(
                        (_, i) => (
                          <span key={i} className='text-warning text-lg'>
                            ⭐
                          </span>
                        )
                      )}
                    </div>

                    {/* Quote */}
                    <blockquote className='text-default-700 leading-relaxed'>
                      &quot;{testimonial.quote}&quot;
                    </blockquote>

                    {/* Sample images if available */}
                    {testimonial.images && (
                      <div className='flex gap-2 sm:gap-4 mt-4 overflow-hidden'>
                        {testimonial.images.map((image, imgIndex) => (
                          <div
                            key={imgIndex}
                            className='relative w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-xl overflow-hidden border-2 border-default-200 hover:border-primary/50 transition-colors cursor-pointer group flex-shrink-0'
                          >
                            <Image
                              fill
                              alt={`Result by ${testimonial.name}`}
                              className='object-cover group-hover:scale-105 transition-transform'
                              src={image}
                            />
                            <div className='absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity' />
                          </div>
                        ))}
                        <div className='flex items-center justify-center w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 bg-gradient-to-br from-default-100 to-default-50 rounded-xl border-2 border-dashed border-default-300 hover:border-primary/50 transition-colors flex-shrink-0'>
                          <div className='text-center'>
                            <span className='block text-default-600 text-sm sm:text-lg font-medium'>
                              +18
                            </span>
                            <span className='block text-default-400 text-xs sm:text-sm'>
                              more
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Author */}
                    <div className='flex items-center gap-3 mt-auto pt-2'>
                      <Avatar
                        className='bg-gradient-to-br from-emerald-500 to-teal-500 text-white font-medium'
                        name={testimonial.avatar}
                        size='sm'
                      />
                      <div>
                        <div className='font-semibold text-sm'>
                          {testimonial.name}
                        </div>
                        <div className='text-default-500 text-xs'>
                          {testimonial.role}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          className='mt-12 text-center'
          initial='hidden'
          variants={fadeUp}
          viewport={{ once: true }}
          whileInView='visible'
        >
          <div className='flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-default-500'>
            <div className='flex items-center gap-2'>
              <span className='text-xl sm:text-2xl'>⭐</span>
              <span className='text-xs sm:text-sm font-medium'>
                4.9/5 average rating
              </span>
            </div>
            <div className='hidden sm:block w-px h-4 bg-default-300' />
            <div className='flex items-center gap-2'>
              <span className='text-xl sm:text-2xl'>🎨</span>
              <span className='text-xs sm:text-sm font-medium'>
                25,000+ text renders created
              </span>
            </div>
            <div className='hidden sm:block w-px h-4 bg-default-300' />
            <div className='flex items-center gap-2'>
              <span className='text-xl sm:text-2xl'>🚀</span>
              <span className='text-xs sm:text-sm font-medium'>
                50k+ marketing visuals generated
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
