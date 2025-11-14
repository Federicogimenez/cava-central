"use client";

import { useCallback, useEffect, useRef, useState } from 'react'
import { useKeenSlider } from 'keen-slider/react';
import Link from 'next/link';

interface Slide{
    img_landscape: string,
    img_portrait: string,
    redirect_path: string,
}

interface BannerCarouselProps{
    slides: Slide[]
}

export default function BannerCarousel({ slides }: BannerCarouselProps) {

  const [currentSlide, setCurrentSlide] = useState(0)
  const isPausedRef = useRef(false)
  const intervalRef = useRef<number | null>(null)
  const sliderInstanceRef = useRef<{ next: () => void } | null>(null)
  
  const [sliderRef , instanceRef] = useKeenSlider({
    loop: true,
    initial: 0,
    slideChanged(s) {
      setCurrentSlide(s.track.details.rel)
    },
    slides: {
      perView: 1,
      spacing: 0,
    },
    created(s) {
      sliderInstanceRef.current = s
    },
  });

  // Gestión del autoplay separada del slider
  useEffect(() => {
    const startAutoplay = () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      intervalRef.current = setInterval(() => {
        if (!isPausedRef.current && sliderInstanceRef.current) {
          sliderInstanceRef.current.next();
        }
      }, 4000);
    }

    if (sliderInstanceRef.current) {
      startAutoplay()
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [sliderInstanceRef.current])

  const handleMouseEnter = useCallback(() => {
    isPausedRef.current = true
  }, [])

  const handleMouseLeave = useCallback(() => {
    isPausedRef.current = false
  }, [])

  const handleDotClick = useCallback((idx: number) => {
    isPausedRef.current = true
    instanceRef.current?.moveToIdx(idx)
    setTimeout(() => {
      isPausedRef.current = false
    }, 3000)
  }, [instanceRef])

  const [dotsLength, setdotsLenght] = useState(0)

  useEffect(() => {
    setdotsLenght(instanceRef.current?.track.details.slides.length || 0)

  }, [])


  return (
          <div className="relative z-10 w-full">
            <div
              ref={sliderRef}
              className="keen-slider relative w-full justify-start"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onClick={handleMouseEnter}
            >
                <div key={999} className="keen-slider__slide">

                </div>

              {slides.map((slide, index) => (
                <div key={index} className="keen-slider__slide">
                    <Link href={slide.redirect_path} key={index} className='block'>
                        <div className="relative w-full h-[75dvh] mx-auto flex justify-center items-center ">
                            <img src={slide.img_landscape} alt="banner" className='max-lg:hidden lg:block relative h-full w-full object-cover object-center' />
                            <img src={slide.img_portrait} alt="banner" className='max-lg:block lg:hidden relative h-full w-full object-cover object-center' />
                        </div>
                    </Link>
                </div>
              ))}
            </div>
            <div className=" absolute bottom-6 left-1/2 -translate-x-1/2 w-fit flex justify-center gap-2">
              {Array.from({ length: dotsLength + 1 }, (_, idx) => (
                <button
                  key={idx}
                  onClick={() => handleDotClick(idx)}
                  className={`w-3 h-3 cursor-pointer border rounded-full transition-all duration-300 ${
                    currentSlide === idx
                      ? ' bg-teal-500 w-5 mx-1 border-white'
                      : ' bg-neutral-100 border-teal-500'
                  }`}
                ></button>
              ))}
            </div>
          </div>
  )
}
