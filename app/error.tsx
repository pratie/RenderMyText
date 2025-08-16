'use client';

import { useEffect } from 'react';
import { Button } from '@heroui/button';
import { Card, CardBody } from '@heroui/card';
import { motion } from 'framer-motion';

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className='min-h-screen bg-gradient-to-br from-background to-default-50 flex items-center justify-center p-4'>
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className='w-full max-w-md'
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
      >
        <Card className='bg-content1/80 backdrop-blur-sm border border-danger/20 shadow-xl'>
          <CardBody className='p-8 text-center'>
            <motion.div
              animate={{ scale: 1 }}
              className='text-6xl mb-4'
              initial={{ scale: 0 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            >
              ⚠️
            </motion.div>

            <motion.h2
              animate={{ opacity: 1 }}
              className='text-2xl font-bold text-foreground mb-2'
              initial={{ opacity: 0 }}
              transition={{ delay: 0.3 }}
            >
              Something went wrong!
            </motion.h2>

            <motion.p
              animate={{ opacity: 1 }}
              className='text-default-600 mb-6 text-sm leading-relaxed'
              initial={{ opacity: 0 }}
              transition={{ delay: 0.4 }}
            >
              We encountered an unexpected error. This might be due to a
              configuration issue or temporary problem.
            </motion.p>

            <motion.div
              animate={{ opacity: 1 }}
              className='space-y-3'
              initial={{ opacity: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Button
                className='w-full'
                color='primary'
                size='lg'
                onPress={() => reset()}
              >
                Try Again
              </Button>

              <Button
                className='w-full'
                color='default'
                size='sm'
                variant='light'
                onPress={() => (window.location.href = '/')}
              >
                Go to Homepage
              </Button>
            </motion.div>

            {process.env.NODE_ENV === 'development' && (
              <motion.details
                animate={{ opacity: 1 }}
                className='mt-6 text-left'
                initial={{ opacity: 0 }}
                transition={{ delay: 0.6 }}
              >
                <summary className='text-xs text-default-500 cursor-pointer hover:text-default-700 transition-colors'>
                  Error Details (Development)
                </summary>
                <pre className='mt-2 p-3 bg-default-100 rounded-lg text-xs text-danger overflow-auto max-h-32'>
                  {error.message}
                </pre>
              </motion.details>
            )}
          </CardBody>
        </Card>
      </motion.div>
    </div>
  );
}
