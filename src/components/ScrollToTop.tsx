import { useEffect, RefObject } from 'react'
import { useLocation } from 'react-router-dom'

type Props = {
  scrollRef: RefObject<HTMLDivElement>
}

const ScrollToTop: React.FC<Props> = ({ scrollRef }) => {
  const { pathname } = useLocation()

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return null
}

export default ScrollToTop
