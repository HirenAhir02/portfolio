import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Custom hook for GSAP animations with ScrollTrigger
 */
export const useGSAP = (animationCallback, dependencies = []) => {
  const elementRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      animationCallback(elementRef.current)
    }, elementRef)

    return () => ctx.revert()
  }, dependencies)

  return elementRef
}

/**
 * Hook for fade-in animation on scroll
 */
export const useFadeIn = (options = {}) => {
  const {
    duration = 1,
    delay = 0,
    y = 50,
    start = 'top 80%'
  } = options

  const elementRef = useRef(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    gsap.fromTo(
      element,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start,
          toggleActions: 'play none none reverse'
        }
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === element) {
          trigger.kill()
        }
      })
    }
  }, [duration, delay, y, start])

  return elementRef
}

/**
 * Hook for stagger animation on children elements
 */
export const useStaggerAnimation = (options = {}) => {
  const {
    duration = 0.8,
    stagger = 0.1,
    y = 30,
    start = 'top 80%',
    childSelector = '.stagger-item'
  } = options

  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const children = container.querySelectorAll(childSelector)

    gsap.fromTo(
      children,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration,
        stagger,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start,
          toggleActions: 'play none none reverse'
        }
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === container) {
          trigger.kill()
        }
      })
    }
  }, [duration, stagger, y, start, childSelector])

  return containerRef
}

/**
 * Hook for text reveal animation
 */
export const useTextReveal = (options = {}) => {
  const {
    duration = 1,
    delay = 0,
    start = 'top 80%'
  } = options

  const textRef = useRef(null)

  useEffect(() => {
    const element = textRef.current
    if (!element) return

    // Split text into words/characters for animation
    gsap.fromTo(
      element,
      { 
        opacity: 0,
        y: 100,
        skewY: 7
      },
      {
        opacity: 1,
        y: 0,
        skewY: 0,
        duration,
        delay,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: element,
          start,
          toggleActions: 'play none none reverse'
        }
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === element) {
          trigger.kill()
        }
      })
    }
  }, [duration, delay, start])

  return textRef
}

/**
 * Hook for parallax effect
 */
export const useParallax = (speed = 0.5) => {
  const elementRef = useRef(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    gsap.to(element, {
      yPercent: speed * 100,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === element) {
          trigger.kill()
        }
      })
    }
  }, [speed])

  return elementRef
}

export default useGSAP
