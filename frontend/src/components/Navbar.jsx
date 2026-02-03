import { useState, useEffect, useRef } from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import gsap from 'gsap'

/**
 * Modern Navbar Component with animations
 */
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const navRef = useRef(null)
  const menuRef = useRef(null)
  const menuItemsRef = useRef([])

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' }
  ]

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      
      // Update active section based on scroll position
      const sections = navLinks.map(link => link.href.slice(1))
      for (const section of sections.reverse()) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 150) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Animate mobile menu
  useEffect(() => {
    if (isOpen) {
      // Prevent body scroll
      document.body.style.overflow = 'hidden'
      
      // Animate menu items
      gsap.fromTo(
        menuItemsRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out', delay: 0.2 }
      )
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Initial navbar animation
  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.5 }
    )
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 w-full z-[55] transition-all duration-500 ${
          scrolled
            ? 'py-2 sm:py-3'
            : 'py-3 sm:py-5'
        }`}
      >
        {/* Background with blur - Always visible on mobile when scrolled */}
        <div 
          className={`absolute inset-0 transition-all duration-500 ${
            scrolled 
              ? 'bg-primary/90 backdrop-blur-xl shadow-lg shadow-black/10' 
              : 'bg-primary/50 backdrop-blur-md lg:bg-transparent lg:backdrop-blur-none'
          }`}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="relative z-[60] flex items-center gap-2 group"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-accent to-accent-blue flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
              <span className="text-primary font-display font-bold text-lg sm:text-xl">H</span>
            </div>
            <span className="hidden sm:block text-white font-display font-semibold text-lg">
              Hiren<span className="text-accent">.</span>
            </span>
          </a>

          {/* Desktop Navigation - Centered pill design */}
          <div className="hidden lg:flex items-center">
            <div className="flex items-center gap-1 px-2 py-2 rounded-full glass">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-4 xl:px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                    activeSection === link.href.slice(1)
                      ? 'text-primary bg-accent'
                      : 'text-text-secondary hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Desktop CTA Button */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="hidden lg:flex items-center gap-2 px-5 xl:px-6 py-2.5 bg-white/10 border border-white/20 text-white font-medium rounded-full hover:bg-accent hover:text-primary hover:border-accent transition-all duration-300 hover:scale-105"
          >
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm">Hire Me</span>
          </a>

          {/* Mobile Menu Button - Always on top */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden relative z-[60] w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-all duration-300 mr-2 sm:mr-0 ${
              isOpen 
                ? 'bg-accent text-primary' 
                : 'glass text-white hover:text-accent hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            <div className="relative w-5 h-5">
              <span className={`absolute left-0 top-1 w-5 h-0.5 bg-current transition-all duration-300 ${isOpen ? 'rotate-45 top-2.5' : ''}`} />
              <span className={`absolute left-0 top-2.5 w-5 h-0.5 bg-current transition-all duration-300 ${isOpen ? 'opacity-0 scale-0' : ''}`} />
              <span className={`absolute left-0 top-4 w-5 h-0.5 bg-current transition-all duration-300 ${isOpen ? '-rotate-45 top-2.5' : ''}`} />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        ref={menuRef}
        className={`lg:hidden fixed inset-0 z-40 transition-all duration-500 ${
          isOpen ? 'visible' : 'invisible pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-primary/98 backdrop-blur-xl transition-opacity duration-500 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsOpen(false)}
        />

        {/* Menu Content */}
        <div className={`relative h-full flex flex-col items-center justify-center transition-transform duration-500 ${
          isOpen ? 'translate-y-0' : '-translate-y-10'
        }`}>
          {/* Navigation Links */}
          <nav className="flex flex-col items-center gap-6 sm:gap-8">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                ref={el => menuItemsRef.current[index] = el}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-2xl sm:text-3xl md:text-4xl font-display font-semibold transition-colors duration-300 ${
                  activeSection === link.href.slice(1)
                    ? 'text-accent'
                    : 'text-white hover:text-accent'
                }`}
              >
                <span className="text-accent/50 text-sm sm:text-base font-normal mr-2">0{index + 1}.</span>
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div 
            ref={el => menuItemsRef.current[navLinks.length] = el}
            className="mt-10 sm:mt-12"
          >
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-primary font-semibold rounded-full hover:bg-accent/90 transition-all duration-300"
            >
              <span className="w-2 h-2 bg-primary/50 rounded-full" />
              Let's Work Together
            </a>
          </div>

          {/* Social Links in Mobile Menu */}
          <div 
            ref={el => menuItemsRef.current[navLinks.length + 1] = el}
            className="mt-10 flex items-center gap-6 text-text-secondary"
          >
            <a href="https://github.com/HirenAhir02" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">GitHub</a>
            <span className="w-1 h-1 bg-text-secondary rounded-full" />
            <a href="https://linkedin.com/in/hiren-hadiya" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">LinkedIn</a>
            <span className="w-1 h-1 bg-text-secondary rounded-full" />
            <a href="mailto:hirenhadiya187@gmail.com" className="hover:text-accent transition-colors">Email</a>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar
