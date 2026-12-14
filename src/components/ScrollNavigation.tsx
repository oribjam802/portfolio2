import React, { useEffect, useState, RefObject } from 'react'

type Props = {
  scrollRef: RefObject<HTMLDivElement>
}

const ScrollNavigation: React.FC<Props> = ({ scrollRef }) => {
  const [remaining, setRemaining] = useState(0)

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    const update = () => {
      const total = el.scrollHeight - el.clientHeight
      setRemaining(Math.floor((total - el.scrollTop) / 40))
    }
    update()
    el.addEventListener('scroll', update)

    const resizeObserver = new ResizeObserver(update)
    resizeObserver.observe(el)

    return () => {
      el.removeEventListener('scroll', update)
      resizeObserver.disconnect()
    }
  }, [])

  // const handleLinkClick = createLinkClickHandler(onMenuClose)
  return (
    <div className="fixed text-xs left-2 w-auto h-auto top-0 bottom-0 my-auto flex justify-center flex-col gap-2 items-center text-gray-400">
      <div className="w-px h-16 relative overflow-hidden before:content-[''] before:absolute before:w-px before:bottom-0 before:left-0 before:right-0 before:mx-auto before:bg-gray-400 before:animate-slide-line-up" />
      <span className="[writing-mode:vertical-rl]">SCROLL</span>
      <span>{remaining}m</span>
      <div className="w-px h-16 relative overflow-hidden after:content-[''] after:absolute after:w-px after:top-0 after:left-0 after:right-0 after:mx-auto after:bg-gray-400 after:animate-slide-line-down" />
    </div>
  )
}

export default ScrollNavigation
