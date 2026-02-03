import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import Scene3D from './Scene3D'

// Import images
import profileImage from '../assets/profile.jpg'
import techBanner from '../assets/tech-banner.png'

/**
 * Hero Section - Main landing section with premium animations
 */
const Hero = () => {
  const heroRef = useRef(null)
  const scrollIndicatorRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial setup - hide elements
      gsap.set(['.hero-image-wrapper', '.hero-badge', '.hero-line', '.hero-title-word', '.hero-subtitle', '.hero-cta', '.hero-social', '.hero-tech-banner', '.scroll-indicator'], {
        opacity: 0
      })

      // Create main timeline with stagger animations
      const tl = gsap.timeline({ 
        defaults: { ease: 'power4.out' },
        delay: 0.3
      })

      // Animate decorative lines
      tl.fromTo(
        '.hero-line',
        { scaleX: 0, transformOrigin: 'left' },
        { scaleX: 1, opacity: 1, duration: 1.2, stagger: 0.1 }
      )

      // Animate profile image with clip-path reveal
      tl.fromTo(
        '.hero-image-wrapper',
        { 
          clipPath: 'circle(0% at 50% 50%)',
          opacity: 1
        },
        { 
          clipPath: 'circle(100% at 50% 50%)',
          duration: 1.4,
          ease: 'power3.inOut'
        },
        '-=0.8'
      )

      // Animate badge
      tl.fromTo(
        '.hero-badge',
        { y: 20, opacity: 0, scale: 0.8 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.7)' },
        '-=0.6'
      )

      // Animate title words with stagger
      tl.fromTo(
        '.hero-title-word',
        { 
          y: 120, 
          opacity: 0,
          rotationX: -80,
          transformOrigin: 'top center'
        },
        { 
          y: 0, 
          opacity: 1,
          rotationX: 0,
          duration: 1,
          stagger: 0.08,
          ease: 'power4.out'
        },
        '-=0.4'
      )

      // Animate subtitle with typing effect feel
      tl.fromTo(
        '.hero-subtitle',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.3'
      )

      // Animate CTA buttons
      tl.fromTo(
        '.hero-cta',
        { y: 40, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.15, ease: 'back.out(1.7)' },
        '-=0.3'
      )

      // Animate social links
      tl.fromTo(
        '.hero-social',
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, stagger: 0.1 },
        '-=0.4'
      )

      // Animate tech banner
      tl.fromTo(
        '.hero-tech-banner',
        { y: 40, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.3'
      )

      // Animate scroll indicator
      tl.fromTo(
        '.scroll-indicator',
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.2'
      )

      // Continuous floating animation for profile image
      gsap.to('.hero-image-inner', {
        y: -15,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
      })

      // Rotate glow effect
      gsap.to('.hero-glow', {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: 'none'
      })

      // Scroll indicator bounce
      gsap.to('.scroll-arrow', {
        y: 8,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
      })

    }, heroRef)

    return () => ctx.revert()
  }, [])

  const socialLinks = [
    { icon: FiGithub, href: 'https://github.com/HirenAhir02', label: 'GitHub' },
    { icon: FiLinkedin, href: 'https://linkedin.com/in/hiren-hadiya', label: 'LinkedIn' },
    { icon: FiMail, href: 'mailto:hirenhadiya187@gmail.com', label: 'Email' }
  ]

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary"
    >
      {/* 3D Background */}
      <Scene3D />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/30 to-primary z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-transparent to-primary z-[1]" />

      {/* Decorative Lines */}
      <div className="hero-line absolute top-[20%] left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
      <div className="hero-line absolute bottom-[20%] left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-blue/20 to-transparent" />

      {/* Social Links - Left Side (Desktop) */}
      <div className="hidden lg:flex fixed left-6 xl:left-10 top-1/2 -translate-y-1/2 flex-col gap-5 z-20">
        {socialLinks.map((social, index) => (
          <a
            key={index}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-social w-11 h-11 rounded-full glass flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent/50 transition-all duration-300 hover:scale-110"
            aria-label={social.label}
          >
            <social.icon className="text-lg" />
          </a>
        ))}
        <div className="hero-social w-px h-20 bg-gradient-to-b from-accent/50 to-transparent mx-auto" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col items-center text-center">
          
          {/* Profile Image with Glow Effect */}
          <div className="hero-image-wrapper relative mb-6 sm:mb-8">
            {/* Rotating glow background */}
            <div className="hero-glow absolute inset-0 -m-3 sm:-m-4 bg-gradient-conic from-accent via-accent-blue to-accent-green rounded-full opacity-30 blur-xl" />
            
            {/* Image container */}
            <div className="hero-image-inner relative">
              <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-52 lg:h-52 rounded-full overflow-hidden border-3 sm:border-4 border-accent/40 relative z-10">
                <img
                  src={profileImage}
                  alt="Hiren Hadiya"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Online status */}
              <div className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 md:bottom-3 md:right-3 w-4 h-4 sm:w-5 sm:h-5 bg-green-500 rounded-full border-2 border-primary z-20">
                <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75" />
              </div>
            </div>
          </div>

          {/* Badge */}
          <div className="hero-badge mb-4 sm:mb-6">
            <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full glass text-xs sm:text-sm font-medium">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-text-secondary">Available for opportunities</span>
            </span>
          </div>

          {/* Main Heading */}
          <div className="overflow-hidden mb-4 sm:mb-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold leading-tight">
              <span className="hero-title-word inline-block text-white">Welcome</span>{' '}
              <span className="hero-title-word inline-block text-white">to</span>{' '}
              <span className="hero-title-word inline-block text-white">the</span>
              <br className="hidden sm:block" />
              <span className="hero-title-word inline-block text-gradient">JavaScript</span>{' '}
              <span className="hero-title-word inline-block text-gradient">World</span>
            </h1>
          </div>

          {/* Name & Role */}
          <div className="hero-subtitle mb-6 sm:mb-8 max-w-xs sm:max-w-lg md:max-w-2xl">
            <p className="text-base sm:text-lg md:text-xl text-text-secondary leading-relaxed">
              Hi, I'm <span className="text-accent font-semibold">Hiren Hadiya</span> — 
              <span className="hidden sm:inline"> A passionate</span>
              <span className="sm:hidden"> </span>
              <span className="text-white font-medium">MERN Stack Developer</span>
              <span className="hidden md:inline"> crafting modern web experiences with React.js, Node.js, and MongoDB.</span>
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-10 w-full sm:w-auto">
            <a
              href="#projects"
              className="hero-cta w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 bg-accent text-primary font-semibold rounded-full hover:bg-accent/90 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/25 text-sm sm:text-base"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="hero-cta w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 border-2 border-white/20 text-white font-semibold rounded-full hover:border-accent hover:text-accent transition-all duration-300 hover:scale-105 text-sm sm:text-base"
            >
              Get in Touch
            </a>
          </div>

          {/* Mobile Social Links */}
          <div className="flex lg:hidden items-center justify-center gap-4 mb-8 sm:mb-10">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social w-10 h-10 sm:w-11 sm:h-11 rounded-full glass flex items-center justify-center text-text-secondary hover:text-accent transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon className="text-lg" />
              </a>
            ))}
          </div>

          {/* Tech Banner */}
          <div className="hero-tech-banner w-full max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-4xl mx-auto">
            <img
              src={techBanner}
              alt="JavaScript Technologies"
              className="w-full h-auto rounded-lg sm:rounded-xl md:rounded-2xl opacity-90 hover:opacity-100 transition-opacity duration-300"
            />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-text-secondary hover:text-accent transition-colors duration-300 group"
        >
          <span className="text-xs sm:text-sm opacity-70 group-hover:opacity-100">Scroll</span>
          <div className="scroll-arrow w-5 h-8 sm:w-6 sm:h-10 rounded-full border-2 border-current flex items-start justify-center pt-2">
            <div className="w-1 h-2 bg-current rounded-full" />
          </div>
        </a>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-20 right-10 w-32 h-32 sm:w-48 sm:h-48 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-40 h-40 sm:w-64 sm:h-64 bg-accent-blue/10 rounded-full blur-3xl pointer-events-none" />
    </section>
  )
}

export default Hero
