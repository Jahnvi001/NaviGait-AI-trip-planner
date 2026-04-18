    'use client'

    import { motion } from 'framer-motion'
    import { clsx } from 'clsx'
    import { twMerge } from 'tailwind-merge'

    function cn(...inputs: any[]) {
    return twMerge(clsx(inputs))
    }

    interface ThreeDMarqueeProps {
    images?: string[]
    className?: string
    }

    const defaultImages = [
    'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&q=80',
    'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=80',
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80',
    'https://images.unsplash.com/photo-1526495124232-a04e1849168c?w=400&q=80',
    'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400&q=80',
    'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=400&q=80',
    'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=400&q=80',
    'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&q=80',
    'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400&q=80',
    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&q=80',
    'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=400&q=80',
    'https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?w=400&q=80',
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
            'mx-auto block h-140 w-full overflow-hidden rounded-md max-xl:h-120 max-sm:h-100',
            className
        )}
        >
        <div className='flex size-full items-center justify-center'>
            <div className='aspect-square size-180 shrink-0 scale-135 max-xl:size-full max-xl:scale-110 max-sm:scale-130'>
            <div
                style={{ transform: 'rotateX(45deg) rotateY(0deg) rotateZ(45deg)' }}
                className='relative top-0 right-[-55%] grid size-full origin-top-left grid-cols-3 gap-5 transform-3d max-xl:-top-30 max-xl:right-[-45%] max-sm:top-0 max-sm:gap-2'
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
                        className='aspect-4/3 h-full w-full rounded-lg object-cover select-none'
                        style={{ background: 'var(--bg-secondary)' }}
                        key={imageIndex}
                        src={src}
                        draggable={false}
                        alt={`Travel destination ${imageIndex + 1}`}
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