import { useEffect, useRef } from 'react'

/**
 * Custom hook for intersection observer animations
 * @param {Object} options - Intersection observer options
 */
export const useIntersectionObserver = (options = {}) => {
  const elementRef = useRef(null)
  const {
    threshold = 0.1,
    rootMargin = '0px',
    triggerOnce = true,
    onEnter = () => {},
    onLeave = () => {}
  } = options

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            onEnter(entry)
            if (triggerOnce) {
              observer.unobserve(element)
            }
          } else {
            onLeave(entry)
          }
        })
      },
      { threshold, rootMargin }
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [threshold, rootMargin, triggerOnce, onEnter, onLeave])

  return elementRef
}

export default useIntersectionObserver
