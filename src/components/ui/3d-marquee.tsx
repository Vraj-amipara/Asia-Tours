'use client'

/**
 * @author: @emerald-ui
 * @description: A 3D marquee component that rotates images in a 3D space.
 * @version: 1.0.0
 * @date: 2026-02-12
 * @license: MIT
 * @website: https://emerald-ui.com
 */
import { motion } from 'framer-motion'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: any[]) { return twMerge(clsx(inputs)) }

interface ThreeDMarqueeProps {
  images?: string[]
  className?: string
}

const defaultImages = [
  'https://images.unsplash.com/photo-1542051812871-750814d4d50e?q=80&w=600',
  'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600',
  'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=600',
  'https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?q=80&w=600',
  'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=600',
  'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?q=80&w=600',
  'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=600',
  'https://images.unsplash.com/photo-1464817739973-0128fe77aaa1?q=80&w=600',
  'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=600',
  'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=600',
  'https://images.unsplash.com/photo-1517154421773-0529f29ea451?q=80&w=600',
  'https://images.unsplash.com/photo-1512411646274-704f05ee4e51?q=80&w=600',
]

const ThreeDMarquee = ({
  images = defaultImages,
  className,
}: ThreeDMarqueeProps) => {
  const chunkSize = Math.ceil(images.length / 3)
  const chunks = Array.from({ length: 3 }, (_, colIndex) => {
    const start = colIndex * chunkSize
    return images.slice(start, start + chunkSize)
  })

  return (
    <div
      className={cn(
        'mx-auto block h-[100vh] w-full overflow-hidden bg-[#020202]',
        className
      )}
    >
      <div className='flex h-full w-full items-center justify-center'>
        <div className='aspect-square h-[720px] shrink-0 scale-[1.35] max-xl:h-full max-xl:scale-[1.10] max-sm:scale-[1.30]'>
          <div
            style={{ transform: 'rotateX(45deg) rotateY(0deg) rotateZ(45deg)' }}
            className='relative top-0 right-[-55%] grid h-full w-full origin-top-left grid-cols-3 gap-5 max-xl:-top-30 max-xl:right-[-45%] max-sm:top-0 max-sm:gap-2'
          >
            {chunks.map((subarray, colIndex) => (
              <motion.figure
                animate={{ y: colIndex % 2 === 0 ? 60 : -60 }}
                transition={{
                  duration: colIndex % 2 === 0 ? 10 : 15,
                  repeat: Infinity,
                  repeatType: 'reverse',
                }}
                key={colIndex + 'marquee'}
                className='flex flex-col items-start gap-6 max-sm:gap-3'
              >
                {subarray.map((src, imageIndex) => (
                  <div className='relative' key={imageIndex + src}>
                    <img
                      className='aspect-[4/3] h-full w-full rounded-lg bg-neutral-100 object-cover select-none dark:bg-neutral-900 shadow-2xl'
                      key={imageIndex}
                      src={src}
                      draggable={false}
                      alt={`Image ${imageIndex + 1}`}
                    />
                  </div>
                ))}
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ThreeDMarquee
