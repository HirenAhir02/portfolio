import { FiHeart, FiGithub, FiLinkedin, FiMail, FiArrowUp, FiTwitter } from 'react-icons/fi'

/**
 * Modern Footer Component - Fully responsive with animations
 */
const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: 'GitHub',
      icon: FiGithub,
      url: 'https://github.com/HirenAhir02'
    },
    {
      name: 'LinkedIn',
      icon: FiLinkedin,
      url: 'https://linkedin.com/in/hiren-hadiya'
    },
    {
      name: 'Twitter',
      icon: FiTwitter,
      url: 'https://twitter.com'
    },
    {
      name: 'Email',
      icon: FiMail,
      url: 'mailto:hirenhadiya187@gmail.com'
    }
  ]

  const quickLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' }
  ]

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-gradient-to-b from-primary to-secondary overflow-hidden">
      {/* Top decorative gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

      {/* Main footer content */}
      <div className="relative py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12 lg:mb-16">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <a 
                href="#hero" 
                onClick={(e) => handleNavClick(e, '#hero')}
                className="inline-flex items-center gap-3 group mb-4 sm:mb-6"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-accent-blue flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <span className="text-primary font-display font-bold text-xl">H</span>
                </div>
                <span className="text-white font-display font-bold text-xl">
                  Hiren<span className="text-accent">.</span>
                </span>
              </a>
              <p className="text-text-secondary text-sm sm:text-base leading-relaxed max-w-xs">
                MERN Stack Developer passionate about creating beautiful, 
                functional, and user-friendly web applications.
              </p>

              {/* Social Links - Mobile visible, Desktop hidden (shown in last column) */}
              <div className="flex gap-3 mt-6 lg:hidden">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:bg-accent/10 hover:border-accent/30 transition-all duration-300 group"
                    aria-label={social.name}
                  >
                    <social.icon className="text-text-secondary group-hover:text-accent transition-colors duration-300" size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-display font-semibold text-lg mb-4 sm:mb-6">Quick Links</h4>
              <ul className="space-y-2 sm:space-y-3">
                {quickLinks.slice(0, 3).map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-text-secondary hover:text-accent transition-colors duration-300 text-sm sm:text-base inline-flex items-center gap-2 group"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-accent transition-all duration-300" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* More Links */}
            <div>
              <h4 className="text-white font-display font-semibold text-lg mb-4 sm:mb-6 opacity-0 pointer-events-none hidden sm:block">More</h4>
              <ul className="space-y-2 sm:space-y-3 sm:mt-0 -mt-4">
                {quickLinks.slice(3).map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-text-secondary hover:text-accent transition-colors duration-300 text-sm sm:text-base inline-flex items-center gap-2 group"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-accent transition-all duration-300" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-white font-display font-semibold text-lg mb-4 sm:mb-6">Get in Touch</h4>
              <div className="space-y-3 sm:space-y-4">
                <a 
                  href="mailto:hirenhadiya187@gmail.com"
                  className="flex items-start gap-3 text-text-secondary hover:text-white transition-colors duration-300 group"
                >
                  <FiMail className="mt-1 text-accent flex-shrink-0" size={16} />
                  <span className="text-sm sm:text-base break-all">hirenhadiya187@gmail.com</span>
                </a>
                <p className="flex items-start gap-3 text-text-secondary">
                  <span className="mt-1 text-accent flex-shrink-0">📱</span>
                  <span className="text-sm sm:text-base">+91 9327113080</span>
                </p>
                <p className="flex items-start gap-3 text-text-secondary">
                  <span className="mt-1 text-accent flex-shrink-0">📍</span>
                  <span className="text-sm sm:text-base">Bardoli, Gujarat, India</span>
                </p>
              </div>

              {/* Social Links - Desktop only */}
              <div className="hidden lg:flex gap-3 mt-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:bg-accent/10 hover:border-accent/30 transition-all duration-300 group"
                    aria-label={social.name}
                  >
                    <social.icon className="text-text-secondary group-hover:text-accent transition-colors duration-300" size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10 pt-6 sm:pt-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Copyright */}
              <p className="text-text-secondary text-xs sm:text-sm text-center sm:text-left order-2 sm:order-1">
                © {currentYear} Hiren Hadiya. All rights reserved.
              </p>

              {/* Made with love */}
              <p className="text-text-secondary text-xs sm:text-sm flex items-center gap-2 order-1 sm:order-2">
                Made with <FiHeart className="text-red-500 animate-pulse" size={14} /> using React & Tailwind CSS
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-accent text-primary flex items-center justify-center shadow-lg shadow-accent/25 hover:scale-110 hover:shadow-accent/40 transition-all duration-300 z-40 group"
        aria-label="Scroll to top"
      >
        <FiArrowUp size={20} className="group-hover:-translate-y-1 transition-transform duration-300" />
      </button>

      {/* Background decorative elements */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />
    </footer>
  )
}

export default Footer
