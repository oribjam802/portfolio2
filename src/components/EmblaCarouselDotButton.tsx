import React, { ComponentPropsWithRef } from 'react'
import clsx from 'clsx'

type PropType = ComponentPropsWithRef<'button'>

const EmblaCarouselDotButton: React.FC<PropType> = props => {
  const { children, ...restProps } = props

  return (
    <button
      type="button"
      className={clsx(
        'w-4 h-4 transition-colors duration-200 shadow-lg rounded-full',
        restProps['aria-current']
          ? 'bg-black border-black '
          : 'bg-gray-200 hover:bg-blue-200'
      )}
      {...restProps}
    ></button>
  )
}

export default EmblaCarouselDotButton
