import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { 
  SiJavascript, 
  SiReact, 
  SiNodedotjs, 
  SiExpress, 
  SiMongodb, 
  SiRedux, 
  SiTailwindcss,
  SiGit,
  SiGithub,
  SiPostman,
  SiPython,
  SiCplusplus,
  SiHtml5,
  SiCss3,
  SiMysql
} from 'react-icons/si'
import { TbBrandVscode } from 'react-icons/tb'

gsap.registerPlugin(ScrollTrigger)

/**
 * Skills Section - Interactive skill showcase with animations
 */
const Skills = () => {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)

  const skillCategories = [
    {
      title: 'Languages',
      skills: [
        { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
        { name: 'HTML5', icon: SiHtml5, color: '#e34f26' },
        { name: 'CSS3', icon: SiCss3, color: '#1572b6' },
        { name: 'Python', icon: SiPython, color: '#3776ab' },
        { name: 'C++', icon: SiCplusplus, color: '#00599c' }
      ]
    },
    {
      title: 'Frameworks & Libraries',
      skills: [
        { name: 'React.js', icon: SiReact, color: '#61dafb' },
        { name: 'Node.js', icon: SiNodedotjs, color: '#68a063' },
        { name: 'Express.js', icon: SiExpress, color: '#ffffff' },
        { name: 'Redux Toolkit', icon: SiRedux, color: '#764abc' },
        { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06b6d4' }
      ]
    },
    {
      title: 'Databases',
      skills: [
        { name: 'MongoDB', icon: SiMongodb, color: '#47a248' },
        { name: 'MySQL', icon: SiMysql, color: '#4479a1' }
      ]
    },
    {
      title: 'Tools & Platforms',
      skills: [
        { name: 'VS Code', icon: TbBrandVscode, color: '#007acc' },
        { name: 'Git', icon: SiGit, color: '#f05032' },
        { name: 'GitHub', icon: SiGithub, color: '#ffffff' },
        { name: 'Postman', icon: SiPostman, color: '#ff6c37' }
      ]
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

      // Category cards stagger animation
      gsap.fromTo(
        '.skill-category',
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      )

      // Individual skill items stagger
      gsap.fromTo(
        '.skill-item',
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-16 sm:py-20 md:py-24 lg:py-32 bg-secondary"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-3 mb-3 sm:mb-4">
            <span className="w-8 sm:w-12 h-px bg-accent" />
            <span className="text-accent text-xs sm:text-sm font-medium uppercase tracking-wider">What I Know</span>
            <span className="w-8 sm:w-12 h-px bg-accent" />
          </div>
          <h2
            ref={titleRef}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold"
          >
            Technical <span className="text-gradient">Skills</span>
          </h2>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid grid sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="skill-category glass rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 hover:border-accent/30 transition-all duration-300"
            >
              {/* Category Title */}
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-1 h-6 bg-gradient-to-b from-accent to-accent-blue rounded-full" />
                <h3 className="text-base sm:text-lg lg:text-xl font-display font-semibold text-white">
                  {category.title}
                </h3>
              </div>
              
              {/* Skills */}
              <div className="grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="skill-item group relative flex flex-col items-center p-2 sm:p-3 lg:p-4 rounded-lg sm:rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer"
                  >
                    {/* Icon */}
                    <skill.icon
                      className="text-2xl sm:text-3xl lg:text-4xl mb-1.5 sm:mb-2 lg:mb-3 transition-all duration-300 group-hover:scale-110"
                      style={{ color: skill.color }}
                    />
                    
                    {/* Name */}
                    <span className="text-[10px] sm:text-xs lg:text-sm text-text-secondary group-hover:text-white transition-colors duration-300 text-center leading-tight">
                      {skill.name}
                    </span>

                    {/* Hover glow effect */}
                    <div
                      className="absolute inset-0 rounded-lg sm:rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at center, ${skill.color} 0%, transparent 70%)`
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-10 sm:mt-12 md:mt-16 text-center">
          <p className="text-sm sm:text-base text-text-secondary max-w-2xl mx-auto px-4">
            Continuously learning and exploring new technologies to build better, 
            more efficient web applications. Always eager to expand my skill set 
            and take on new challenges.
          </p>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-0 left-1/4 w-48 sm:w-72 h-48 sm:h-72 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-48 sm:w-72 h-48 sm:h-72 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />
    </section>
  )
}

export default Skills
