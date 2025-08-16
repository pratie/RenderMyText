'use client';

import { Accordion, AccordionItem } from '@heroui/accordion';
import { motion, Variants } from 'framer-motion';
import { Link } from '@heroui/link';

import { title } from '@/components/primitives';
import { XIcon } from '@/components/icons';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export function FAQ() {
  const faqData = [
    {
      key: 'text-rendering',
      title: 'How realistic are the AI-generated text renders?',
      content:
        "Our AI creates photorealistic text renders using advanced computer vision models. The renders include realistic lighting, shadows, textures, and environmental context. Each generation produces unique, high-quality images that look like professional photographs of real text in various settings and styles.",
    },
    {
      key: 'what-gets-rendered',
      title: 'What can I create with RenderMyText?',
      content:
        "You can render any text into stunning visual scenes including product mockups, marketing materials, social media graphics, signage designs, branding elements, and creative typography. The AI generates photorealistic images with proper lighting, perspective, and environmental context for professional-quality results.",
    },
    {
      key: 'privacy-security',
      title: 'Are my text renders secure and private?',
      content: (
        <>
          Absolutely! Your generated images are private and secure. We don&apos;t store, share, or use your renders for any other purpose. All generation happens in real-time, and your privacy is our top priority. You have full commercial rights to use your generated images however you want.
        </>
      ),
    },
    {
      key: 'text-requirements',
      title: 'What kind of text works best for rendering?',
      content:
        "Any text works great! Best results come from: clear, readable text (avoid very long sentences), specific style preferences (modern, vintage, neon, etc.), and descriptive context (business sign, product label, social post). The AI handles everything from single words to short phrases and creates stunning visual compositions.",
    },
    {
      key: 'credit-system',
      title: 'How does the credit system work?',
      content:
        "Each text render uses 1 credit, regardless of complexity. Credits don't expire, so you can use them whenever you want. We offer two packages: Starter (20 renders for $12) and Creator (40 renders for $20). You get high-resolution downloads and full commercial usage rights with every render.",
    },
    {
      key: 'customization-options',
      title: 'What customization options are available?',
      content:
        'You can specify style preferences, environmental settings, color schemes, typography styles, and contextual elements. The AI adapts to your needs whether you want modern minimalist designs, vintage aesthetics, neon signage, or professional business materials. Each render is unique and tailored to your specifications.',
    },
    {
      key: 'refund-policy',
      title: 'What if I\'m not satisfied with my text render?',
      content:
        "We're confident you'll love your AI-generated visuals! Each render uses real AI computational costs, so we can't offer refunds after processing. However, you can always try different text, styles, or descriptions to get varied results. Your first 50 renders are free to try our service risk-free!",
    },
    {
      key: 'render-time',
      title: 'How long does text rendering take?',
      content:
        'Your photorealistic text renders are delivered in just 15-45 seconds! Our AI works fast to generate high-quality images with proper lighting and composition. Creator package users get priority processing during busy times.',
    },
    {
      key: 'use-cases',
      title: 'What can I use the rendered text images for?',
      content:
        'Perfect for marketing materials, social media posts, product mockups, business signage, branding elements, website graphics, presentations, and creative projects. All renders come with full commercial usage rights, so you can use them for business, personal, or client work without restrictions.',
    },
    {
      key: 'styles-variety',
      title: 'Does the AI support different text styles and themes?',
      content:
        'Absolutely! Our AI handles multiple styles including modern minimalist, vintage retro, neon signage, handwritten calligraphy, corporate professional, artistic creative, and many more. The AI adapts typography, lighting, and environments to match your desired aesthetic. Creator package users get access to premium style variations.',
    },
  ];

  return (
    <section
      className='w-full min-h-screen snap-start flex items-center'
      id='faq'
    >
      <div className='container mx-auto max-w-4xl px-6 py-16'>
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
          Frequently Asked Questions
        </motion.h2>
        <motion.p
          className='text-center text-default-600 text-lg mt-4 mb-12'
          initial='hidden'
          variants={fadeUp}
          viewport={{ once: true }}
          whileInView='visible'
        >
          Everything you need to know about RenderMyText
        </motion.p>

        <motion.div
          initial='hidden'
          variants={fadeUp}
          viewport={{ once: true }}
          whileInView='visible'
        >
          <Accordion className='gap-4' variant='splitted'>
            {faqData.map(faq => (
              <AccordionItem
                key={faq.key}
                aria-label={faq.title}
                className='bg-content1/60 border border-default-100 px-6 py-2'
                classNames={{
                  title: 'text-lg font-semibold text-foreground',
                  content: 'text-default-600 leading-relaxed pb-4',
                }}
                title={faq.title}
              >
                {faq.content}
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* Contact section */}
        <motion.div
          className='mt-12 text-center'
          initial='hidden'
          variants={fadeUp}
          viewport={{ once: true }}
          whileInView='visible'
        >
          <div className='bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 border border-primary/20'>
            <h3 className='text-xl font-semibold mb-2'>
              Still have questions?
            </h3>
            <p className='text-default-600 mb-4'>
              Can&apos;t find what you&apos;re looking for? Reach out to me on{' '}
              <Link isExternal href='https://x.com/deifosv'>
                {' '}
                <XIcon className='w-4 h-4' />
              </Link>{' '}
              or through the feedback bubble.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
