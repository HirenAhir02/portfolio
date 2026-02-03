import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiMail, FiGithub, FiLinkedin, FiSend, FiPhone, FiMapPin, FiArrowUpRight } from 'react-icons/fi'

gsap.registerPlugin(ScrollTrigger)

/**
 * Contact Section - Contact information and CTA
 */
const Contact = () => {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)

  const contactInfo = [
    {
      icon: FiMail,
      label: 'Email',
      value: 'hirenhadiya187@gmail.com',
      displayValue: 'hirenhadiya187@gmail.com',
      link: 'mailto:hirenhadiya187@gmail.com',
      color: '#f7df1e'
    },
    {
      icon: FiPhone,
      label: 'Phone',
      value: '+91 9327113080',
      displayValue: '+91 932 711 3080',
      link: 'tel:+919327113080',
      color: '#61dafb'
    },
    {
      icon: FiMapPin,
      label: 'Location',
      value: 'Bardoli, Gujarat, India',
      displayValue: 'Bardoli, Gujarat',
      link: null,
      color: '#68a063'
    }
  ]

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
      name: 'Email',
      icon: FiMail,
      url: 'mailto:hirenhadiya187@gmail.com'
    }
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { y: 100, opacity: 0, skewY: 5 },
        {
          y: 0,
          opacity: 1,
          skewY: 0,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      )

      // Content animation
      gsap.fromTo(
        '.contact-content',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      )

      // CTA button animation
      gsap.fromTo(
        '.cta-button',
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: '.cta-button',
            start: 'top 90%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-16 sm:py-20 md:py-24 lg:py-32 bg-primary"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <div className="flex items-center justify-center gap-3 mb-3 sm:mb-4">
            <span className="w-8 sm:w-12 h-px bg-accent" />
            <span className="text-accent text-xs sm:text-sm font-medium uppercase tracking-wider">Get in Touch</span>
            <span className="w-8 sm:w-12 h-px bg-accent" />
          </div>
          <h2
            ref={titleRef}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 sm:mb-6"
          >
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className="contact-content text-sm sm:text-base md:text-lg text-text-secondary max-w-xl sm:max-w-2xl mx-auto">
            I'm currently looking for new opportunities and would love to hear from you. 
            Whether you have a question or just want to say hi!
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="contact-grid grid sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6 mb-10 sm:mb-12 md:mb-16">
          {contactInfo.map((item, index) => (
            <div key={index} className="contact-content">
              {item.link ? (
                <a
                  href={item.link}
                  className="glass rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 flex flex-col items-center text-center hover:border-white/20 transition-all duration-300 block group"
                >
                  <div
                    className="w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center mb-3 sm:mb-4 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <item.icon className="text-lg sm:text-xl md:text-2xl" style={{ color: item.color }} />
                  </div>
                  <span className="text-[10px] sm:text-xs text-text-secondary mb-1">{item.label}</span>
                  <span className="text-xs sm:text-sm md:text-base text-white font-medium group-hover:text-accent transition-colors duration-300 break-all sm:break-normal">
                    {item.displayValue}
                  </span>
                </a>
              ) : (
                <div className="glass rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 flex flex-col items-center text-center h-full">
                  <div
                    className="w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center mb-3 sm:mb-4"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <item.icon className="text-lg sm:text-xl md:text-2xl" style={{ color: item.color }} />
                  </div>
                  <span className="text-[10px] sm:text-xs text-text-secondary mb-1">{item.label}</span>
                  <span className="text-xs sm:text-sm md:text-base text-white font-medium">{item.displayValue}</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          {/* Main CTA Button */}
          <a
            href="mailto:hirenhadiya187@gmail.com"
            className="cta-button inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 md:px-10 py-3 sm:py-3.5 md:py-4 bg-accent text-primary font-bold text-sm sm:text-base md:text-lg rounded-full hover:bg-accent/90 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/25 group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <span>Say Hello</span>
            <FiSend className={`text-sm sm:text-base transition-transform duration-300 ${isHovered ? 'translate-x-1 -translate-y-1' : ''}`} />
          </a>

          {/* Or text */}
          <p className="text-text-secondary text-xs sm:text-sm mt-8 sm:mt-10 mb-4 sm:mb-6">Or connect with me on</p>

          {/* Social Links */}
          <div className="flex justify-center gap-3 sm:gap-4">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-content w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl glass flex items-center justify-center hover:border-accent/30 transition-all duration-300 hover:scale-110 group"
                aria-label={social.name}
              >
                <social.icon className="text-lg sm:text-xl text-text-secondary group-hover:text-accent transition-colors duration-300" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[400px] md:w-[600px] h-[300px] sm:h-[400px] md:h-[600px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />
    </section>
  )
}

export default Contact
