'use client';

import { Modal, ModalContent, ModalBody, useDisclosure } from '@heroui/modal';
import { Button } from '@heroui/button';
import { useState } from 'react';

import { SafeImage } from '@/components/safe-image';

interface ImageLightboxProps {
  src: string;
  alt: string;
  children: React.ReactNode; // The trigger element (thumbnail)
  onDelete?: (src: string) => void; // Optional delete callback
}

export function ImageLightbox({ src, alt, children, onDelete }: ImageLightboxProps) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <>
      <div
        aria-label={`Open ${alt} in lightbox`}
        className='cursor-pointer transition-transform hover:scale-105'
        role='button'
        tabIndex={0}
        onClick={onOpen}
        onKeyDown={e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpen();
          }
        }}
      >
        {children}
      </div>

      <Modal
        hideCloseButton
        backdrop='blur'
        classNames={{
          backdrop: 'bg-black/80 backdrop-blur-sm',
          base: 'bg-transparent shadow-none',
          body: 'p-0',
        }}
        isOpen={isOpen}
        size='5xl'
        onOpenChange={onOpenChange}
      >
        <ModalContent>
          {onClose => (
            <ModalBody className='flex items-center justify-center min-h-[80vh]'>
              <div className='relative max-w-full max-h-full'>
                {!imageLoaded && (
                  <div className='absolute inset-0 flex items-center justify-center bg-default-100 rounded-lg'>
                    <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-primary' />
                  </div>
                )}

                <SafeImage
                  alt={alt}
                  className='max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl'
                  fill={false}
                  height={1024}
                  src={src}
                  width={1024}
                  onLoad={() => setImageLoaded(true)}
                />

                {/* Close button */}
                <Button
                  isIconOnly
                  className='absolute top-4 right-4 bg-black/20 backdrop-blur-sm hover:bg-black/40'
                  color='default'
                  size='lg'
                  variant='flat'
                  onPress={onClose}
                >
                  <svg
                    className='w-6 h-6'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      d='M6 18L18 6M6 6l12 12'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                    />
                  </svg>
                </Button>

                {/* Action buttons container */}
                <div className='absolute bottom-4 right-4 flex gap-2'>
                  {/* Delete button */}
                  {onDelete && (
                    <Button
                      isIconOnly
                      className='bg-black/20 backdrop-blur-sm hover:bg-black/40'
                      color='danger'
                      size='lg'
                      variant='flat'
                      onPress={() => {
                        onDelete(src);
                        onClose(); // Close modal after delete
                      }}
                    >
                      <svg
                        className='w-6 h-6'
                        fill='none'
                        stroke='currentColor'
                        viewBox='0 0 24 24'
                      >
                        <path
                          d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                        />
                      </svg>
                    </Button>
                  )}

                  {/* Download button */}
                  <Button
                    isIconOnly
                    className='bg-black/20 backdrop-blur-sm hover:bg-black/40'
                    color='primary'
                    size='lg'
                    variant='flat'
                    onPress={async () => {
                      try {
                        // Fetch the image as a blob to handle CORS properly
                        const response = await fetch(src);
                        const blob = await response.blob();

                        // Create a URL for the blob
                        const blobUrl = window.URL.createObjectURL(blob);

                        // Create download link
                        const link = document.createElement('a');

                        link.href = blobUrl;
                        link.download = `rendermytext-${Date.now()}.png`;
                        document.body.appendChild(link);
                        link.click();

                        // Clean up
                        document.body.removeChild(link);
                        window.URL.revokeObjectURL(blobUrl);
                      } catch (error) {
                        console.error('Download failed:', error);
                        // Fallback to simple download
                        const link = document.createElement('a');

                        link.href = src;
                        link.download = `rendermytext-${Date.now()}.png`;
                        link.target = '_blank';
                        link.click();
                      }
                    }}
                  >
                    <svg
                      className='w-6 h-6'
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path
                        d='M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                      />
                    </svg>
                  </Button>
                </div>
              </div>
            </ModalBody>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
