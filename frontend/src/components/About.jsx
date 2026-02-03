import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiMapPin, FiBook, FiBriefcase, FiDownload } from 'react-icons/fi'

gsap.registerPlugin(ScrollTrigger)

/**
 * About Section - Professional summary and introduction
 */
const About = () => {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const contentRef = useRef(null)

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
        '.about-content',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      )

      // Stats animation
      gsap.fromTo(
        '.stat-item',
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: '.stats-container',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const stats = [
    { number: '3+', label: 'Years Learning' },
    { number: '5+', label: 'Projects Built' },
    { number: '3+', label: 'Technologies' },
    // { number: '100%', label: 'Passion' }
  ]

  const quickInfo = [
    { icon: FiMapPin, label: 'Location', value: 'Bardoli, Gujarat, India' },
    { icon: FiBook, label: 'Education', value: 'Integrated MSc IT (7.37 CGPA)' },
    { icon: FiBriefcase, label: 'Status', value: 'Open to Opportunities' }
  ]

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-16 sm:py-20 md:py-24 lg:py-32 bg-primary"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="overflow-hidden mb-10 sm:mb-12 md:mb-16">
          <h2
            ref={titleRef}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-center"
          >
            About <span className="text-gradient">Me</span>
          </h2>
        </div>

        {/* Content Grid */}
        <div ref={contentRef} className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-center">
          {/* Left - Visual Card */}
          <div className="about-content relative order-2 lg:order-1">
            <div className="relative w-full max-w-sm sm:max-w-md mx-auto">
              {/* Decorative elements */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent-blue/20 rounded-2xl sm:rounded-3xl transform rotate-6 scale-95" />
              <div className="absolute inset-0 bg-gradient-to-tr from-accent-green/20 to-accent/20 rounded-2xl sm:rounded-3xl transform -rotate-3 scale-95" />
              
              {/* Main card */}
              <div className="relative glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10">
                <div className="text-center">
                  {/* Avatar */}
                  <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 rounded-full bg-gradient-to-br from-accent to-accent-blue flex items-center justify-center">
                    <span className="text-3xl sm:text-4xl font-display font-bold text-primary">HH</span>
                  </div>
                  
                  {/* Name & Role */}
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-1 sm:mb-2">
                    Hiren Hadiya
                  </h3>
                  <p className="text-accent font-medium text-sm sm:text-base mb-4 sm:mb-6">MERN Stack Developer</p>
                  
                  {/* Tech badges */}
                  <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-6">
                    <span className="px-3 py-1.5 text-xs sm:text-sm font-medium bg-accent/10 text-accent rounded-full">
                      React.js
                    </span>
                    <span className="px-3 py-1.5 text-xs sm:text-sm font-medium bg-accent-blue/10 text-accent-blue rounded-full">
                      Node.js
                    </span>
                    <span className="px-3 py-1.5 text-xs sm:text-sm font-medium bg-white/10 text-white rounded-full">
                      Express.js
                    </span>
                    <span className="px-3 py-1.5 text-xs sm:text-sm font-medium bg-accent-green/10 text-accent-green rounded-full">
                      MongoDB
                    </span>
                  </div>

                  {/* Download CV Button */}
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-white/5 border border-white/10 text-white text-sm font-medium rounded-full hover:bg-accent hover:text-primary hover:border-accent transition-all duration-300"
                  >
                    <FiDownload className="text-base" />
                    Download CV
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Text Content */}
          <div className="about-content order-1 lg:order-2">
            {/* Section Label */}
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <span className="w-8 sm:w-12 h-px bg-accent" />
              <span className="text-accent text-sm font-medium uppercase tracking-wider">Introduction</span>
            </div>

            {/* Description */}
            <div className="space-y-4 sm:space-y-5 mb-6 sm:mb-8">
              <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
                I'm a passionate <span className="text-white font-medium">MERN Stack Developer</span> with 
                hands-on experience in developing secure and scalable web applications using 
                <span className="text-accent"> MongoDB</span>, <span className="text-accent">Express.js</span>, 
                <span className="text-accent"> React.js</span>, and <span className="text-accent">Node.js</span>.
              </p>
              
              <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
                Skilled in <span className="text-white font-medium">JWT-based authentication</span>, 
                REST APIs, file upload features, and responsive UI development using 
                <span className="text-accent"> Tailwind CSS</span>. Experienced in state management 
                with <span className="text-accent">Redux Toolkit</span>.
              </p>

              <p className="text-base sm:text-lg text-text-secondary leading-relaxed hidden sm:block">
                Focused on writing <span className="text-white font-medium">clean code</span> and 
                building <span className="text-white font-medium">reliable, user-friendly applications</span>. 
                Currently pursuing Integrated MSc in Information Technology.
              </p>
            </div>

            {/* Quick Info */}
            <div className="space-y-3 sm:space-y-4">
              {quickInfo.map((item, index) => (
                <div key={index} className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                    <item.icon className="text-accent text-lg" />
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary">{item.label}</p>
                    <p className="text-sm sm:text-base text-white">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-container grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mt-12 sm:mt-16 md:mt-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-item glass rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center hover:border-accent/50 transition-all duration-300 group"
            >
              <div className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-gradient mb-1 sm:mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.number}
              </div>
              <div className="text-xs sm:text-sm text-text-secondary">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-1/4 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />
    </section>
  )
}

export default About
