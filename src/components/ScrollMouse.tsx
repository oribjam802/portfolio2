import React from 'react'

const ScrollMouse: React.FC = () => {
  return (
    <div
      className="
        mx-auto absolute w-fit inset-x-0 bottom-2
        before:content-[''] before:absolute before:inset-x-0 before:mx-auto
        before:bg-gray-500 before:rounded-full before:h-1 before:w-1
        before:animate-scroll
        after:content-[''] after:block after:h-10 after:w-5
        after:border after:border-gray-500 after:rounded-full
        after:mx-auto
      "
    />
  )
}

export default ScrollMouse
