import React, { ComponentPropsWithRef } from 'react'
import clsx from 'clsx'

type Props = {
  className?: string
  arrowType: 'prev' | 'next'
  disabled: boolean
} & Omit<ComponentPropsWithRef<'button'>, 'disabled' | 'arrowType'>

const EmblaCarouselArrowButton: React.FC<Props> = props => {
  const { disabled, arrowType, className, ...restProps } = props
  return (
    <button
      className={clsx(
        'w-12 h-12 p-4 flex items-center justify-center duration-200 text-white',
        className,
        arrowType === 'prev' && 'rotate-0',
        arrowType === 'next' && 'rotate-180',
        disabled && 'opacity-0 disabled:cursor-not-allowed'
      )}
      disabled={disabled}
      {...restProps}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        className="embla__button__svg"
      >
        <path
          d="M18.4102 16.59L13.8202 12L18.4102 7.41L17.0002 6L11.0002 12L17.0002 18L18.4102 16.59ZM8.00016 18L6.00016 18L6.00016 6L8.00016 6L8.00016 18Z"
          fill="currentColor"
        />
      </svg>
    </button>
  )
}
export default EmblaCarouselArrowButton
