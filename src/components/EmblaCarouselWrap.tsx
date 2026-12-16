import React, { ReactNode } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import EmblaCarouselDotButton from '@src/components/EmblaCarouselDotButton'
import EmblaCarouselArrowButton from '@src/components/EmblaCarouselArrowButtons'
import { usePrevNextButtons } from '@src/hooks/usePrevNextButtons'
import { useDotButton } from '@src/hooks/useDotButton'

import clsx from 'clsx'

type Props = {
  children: ReactNode
  className?: string
  loop?: boolean
  align?: 'start' | 'center' | 'end'
  showArrows?: boolean
  showDotButton?: boolean
}

const EmblaCarouselWrap: React.FC<Props> = ({
  children,
  className,
  loop = false,
  align = 'start',
  showArrows = true,
  showDotButton = true,
}) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop,
    align,
  })

  const { selectedIndex, scrollSnaps, onDotButtonClick } =
    useDotButton(emblaApi)

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi)

  return (
    <div className={clsx('relative h-full flex justify-center', className)}>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex space-x-40 ">{children}</div>
      </div>
      {showArrows && (
        <>
          {showArrows && (
            <>
              <EmblaCarouselArrowButton
                className="bg-black w-12 h-12 backdrop-blur-lg absolute top-0 bottom-0 my-auto -left-16 z-20"
                arrowType="prev"
                onClick={onPrevButtonClick}
                disabled={prevBtnDisabled}
              />
              <EmblaCarouselArrowButton
                className="bg-black w-12 h-12 backdrop-blur-lg absolute top-0 bottom-0 my-auto -right-16 z-20"
                arrowType="next"
                onClick={onNextButtonClick}
                disabled={nextBtnDisabled}
              />
            </>
          )}
          {showDotButton && (
            <div className="absolute -bottom-20 inset-x-0 mx-auto transform max-w-md flex justify-center items-center space-x-8">
              {scrollSnaps.map((_, index) => (
                <EmblaCarouselDotButton
                  key={index}
                  onClick={() => onDotButtonClick(index)}
                  aria-current={selectedIndex === index}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default EmblaCarouselWrap
