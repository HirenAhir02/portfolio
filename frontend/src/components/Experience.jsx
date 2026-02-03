import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiCalendar, FiMapPin, FiAward } from 'react-icons/fi'

gsap.registerPlugin(ScrollTrigger)

/**
 * Experience Section - Education and experience timeline
 */
const Experience = () => {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)

  const education = [
    {
      id: 1,
      title: 'Integrated MSc in Information Technology',
      institution: 'Babu Madhav Institute of IT',
      location: 'Bardoli, Gujarat',
      period: 'July 2022 – Present',
      description: 'Currently pursuing Bachelor of Science in Information Technology program with focus on full-stack development.',
      grade: '7.37 CGPA',
      icon: '🎓'
    },
    {
      id: 2,
      title: 'Higher Secondary (HSC)',
      institution: 'Swaminarayan Gurukul Gyanbag',
      location: 'Junagadh, Gujarat',
      period: 'June 2020 – April 2022',
      description: 'Completed Class 12 in Science stream (GSHSEB board).',
      grade: '72.81%',
      icon: '📚'
    },
    {
      id: 3,
      title: 'Secondary School (SSC)',
      institution: 'Shree Swaminarayan Gurukul',
      location: 'Junagadh, Gujarat',
      period: 'May 2019 – March 2020',
      description: 'Completed Class 10 with distinction (GSEB board).',
      grade: '63.17%',
      icon: '📖'
    }
  ]

  const experience = [
    {
      id: 1,
      title: 'MERN Stack Developer',
      type: 'Self-learning & Projects',
      period: '2022 – Present',
      description: 'Building full-stack web applications using MongoDB, Express.js, React.js, and Node.js.',
      skills: ['React.js', 'Node.js', 'MongoDB', 'Express.js'],
      icon: '💻'
    },
    {
      id: 2,
      title: 'JavaScript Certification',
      type: 'HackerRank',
      period: '2023',
      description: 'Earned JavaScript certification demonstrating proficiency in core concepts.',
      skills: ['JavaScript', 'Problem Solving', 'Algorithms'],
      icon: '🏆'
    },
    {
      id: 3,
      title: 'Technical Events',
      type: 'College Participation',
      period: '2022 – Present',
      description: 'Active participation in college-level technical and coding events.',
      skills: ['Teamwork', 'Coding', 'Events'],
      icon: '🎯'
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

      // Timeline items animation
      gsap.fromTo(
        '.timeline-item',
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.education-timeline',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      )

      // Experience items animation
      gsap.fromTo(
        '.experience-item',
        { x: 30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.experience-timeline',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-16 sm:py-20 md:py-24 lg:py-32 bg-secondary"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-3 mb-3 sm:mb-4">
            <span className="w-8 sm:w-12 h-px bg-accent" />
            <span className="text-accent text-xs sm:text-sm font-medium uppercase tracking-wider">Journey</span>
            <span className="w-8 sm:w-12 h-px bg-accent" />
          </div>
          <h2
            ref={titleRef}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold"
          >
            Experience & <span className="text-gradient">Education</span>
          </h2>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Education Column */}
          <div className="education-timeline">
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                <span className="text-lg sm:text-xl">🎓</span>
              </div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-display font-semibold text-white">
                Education
              </h3>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 sm:left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-accent-blue to-accent-green" />

              {/* Timeline items */}
              {education.map((item, index) => (
                <div key={item.id} className="timeline-item relative pl-10 sm:pl-14 pb-6 sm:pb-8 last:pb-0">
                  {/* Timeline dot */}
                  <div className="absolute left-2 sm:left-3 top-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-secondary border-2 border-accent flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                  </div>

                  {/* Content */}
                  <div className="glass rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 hover:border-accent/30 transition-all duration-300">
                    <div className="flex items-start gap-2 sm:gap-3 mb-2 sm:mb-3">
                      <span className="text-xl sm:text-2xl flex-shrink-0">{item.icon}</span>
                      <div className="min-w-0">
                        <h4 className="text-sm sm:text-base lg:text-lg font-semibold text-white leading-tight">
                          {item.title}
                        </h4>
                        <p className="text-accent text-xs sm:text-sm truncate">{item.institution}</p>
                      </div>
                    </div>

                    <p className="text-text-secondary text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-text-secondary">
                      <span className="flex items-center gap-1">
                        <FiCalendar className="text-accent" />
                        {item.period}
                      </span>
                      <span className="hidden sm:flex items-center gap-1">
                        <FiMapPin className="text-accent" />
                        {item.location}
                      </span>
                      <span className="flex items-center gap-1 ml-auto">
                        <FiAward className="text-accent" />
                        {item.grade}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Column */}
          <div className="experience-timeline">
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-accent-blue/20 flex items-center justify-center">
                <span className="text-lg sm:text-xl">💼</span>
              </div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-display font-semibold text-white">
                Experience & Certifications
              </h3>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 sm:left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-blue via-accent-green to-accent" />

              {/* Timeline items */}
              {experience.map((item, index) => (
                <div key={item.id} className="experience-item relative pl-10 sm:pl-14 pb-6 sm:pb-8 last:pb-0">
                  {/* Timeline dot */}
                  <div className="absolute left-2 sm:left-3 top-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-secondary border-2 border-accent-blue flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-accent-blue" />
                  </div>

                  {/* Content */}
                  <div className="glass rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 hover:border-accent-blue/30 transition-all duration-300">
                    <div className="flex items-start gap-2 sm:gap-3 mb-2 sm:mb-3">
                      <span className="text-xl sm:text-2xl flex-shrink-0">{item.icon}</span>
                      <div className="min-w-0">
                        <h4 className="text-sm sm:text-base lg:text-lg font-semibold text-white leading-tight">
                          {item.title}
                        </h4>
                        <p className="text-accent-blue text-xs sm:text-sm">{item.type}</p>
                      </div>
                    </div>

                    <p className="text-text-secondary text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">
                      {item.description}
                    </p>

                    <div className="flex items-center gap-2 text-[10px] sm:text-xs text-text-secondary mb-3">
                      <FiCalendar className="text-accent-blue flex-shrink-0" />
                      {item.period}
                    </div>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {item.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs bg-white/5 text-text-secondary rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-1/4 left-0 w-48 sm:w-72 h-48 sm:h-72 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-48 sm:w-72 h-48 sm:h-72 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />
    </section>
  )
}

export default Experience
