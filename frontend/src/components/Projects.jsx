import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import { FiExternalLink, FiGithub, FiArrowRight } from 'react-icons/fi'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

gsap.registerPlugin(ScrollTrigger)

/**
 * Projects Section - Swiper-based project showcase
 */
const Projects = () => {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)

  const projects = [
    {
      id: 1,
      title: 'Learning Management System',
      shortDesc: 'Full-stack LMS with React & Node.js',
      description: 'Developed a Learning Management System using the MERN stack. Built the frontend with React.js and Redux Toolkit for efficient global state management. Implemented JWT-based authentication with OTP verification and Cloudinary integration.',
      techStack: ['React.js', 'Redux', 'Node.js', 'MongoDB', 'JWT', 'Tailwind CSS'],
      liveLink: 'https://meet-lms-frontend.onrender.com/',
      githubLink: 'https://github.com/HirenAhir02',
      gradient: 'from-purple-500/20 to-blue-500/20',
      accentColor: '#8b5cf6',
      icon: '📚'
    },
    {
      id: 2,
      title: 'Virtual Assistant',
      shortDesc: 'AI-powered assistant with Gemini API',
      description: 'Developed a Virtual Assistant web application with secure JWT authentication. Used React Context API for state management. Integrated Gemini API to handle user queries and generate intelligent responses.',
      techStack: ['React.js', 'Context API', 'Node.js', 'MongoDB', 'Gemini API'],
      liveLink: '#',
      githubLink: 'https://github.com/HirenAhir02',
      gradient: 'from-green-500/20 to-teal-500/20',
      accentColor: '#10b981',
      icon: '🤖'
    },
    {
      id: 3,
      title: 'Job Portal Application',
      shortDesc: 'Full-stack job portal with role-based auth',
      description: 'Developed a full-stack Job Portal with JWT authentication and role-based authorization. Integrated Cloudinary and Multer for file uploads. Features user-friendly interface with Tailwind CSS.',
      techStack: ['React.js', 'Node.js', 'MongoDB', 'JWT', 'Multer', 'Cloudinary'],
      liveLink: 'https://job-portal-ui-psi.vercel.app/',
      githubLink: 'https://github.com/HirenAhir02',
      gradient: 'from-orange-500/20 to-red-500/20',
      accentColor: '#f97316',
      icon: '💼'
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

      // Swiper container animation
      gsap.fromTo(
        '.projects-swiper',
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.projects-swiper',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-16 sm:py-20 md:py-24 lg:py-32 bg-primary"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-3 mb-3 sm:mb-4">
            <span className="w-8 sm:w-12 h-px bg-accent" />
            <span className="text-accent text-xs sm:text-sm font-medium uppercase tracking-wider">Portfolio</span>
            <span className="w-8 sm:w-12 h-px bg-accent" />
          </div>
          <h2
            ref={titleRef}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold"
          >
            Featured <span className="text-gradient">Projects</span>
          </h2>
        </div>

        {/* Projects Swiper */}
        <div className="projects-swiper">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={16}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true
            }}
            navigation={{
              enabled: true
            }}
            breakpoints={{
              640: {
                slidesPerView: 1.2,
                spaceBetween: 20
              },
              768: {
                slidesPerView: 1.5,
                spaceBetween: 24
              },
              1024: {
                slidesPerView: 2,
                spaceBetween: 30
              },
              1280: {
                slidesPerView: 2.2,
                spaceBetween: 30
              }
            }}
            className="!pb-12 sm:!pb-14"
          >
            {projects.map((project) => (
              <SwiperSlide key={project.id}>
                <div
                  className={`glass rounded-xl sm:rounded-2xl lg:rounded-3xl p-5 sm:p-6 lg:p-8 h-full bg-gradient-to-br ${project.gradient} border-white/10 hover:border-white/20 transition-all duration-500 group`}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4 sm:mb-6">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <span className="text-3xl sm:text-4xl">{project.icon}</span>
                      <div>
                        <h3 className="text-lg sm:text-xl lg:text-2xl font-display font-bold text-white leading-tight">
                          {project.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-text-secondary mt-0.5">
                          {project.shortDesc}
                        </p>
                      </div>
                    </div>
                    <span 
                      className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold opacity-20"
                      style={{ color: project.accentColor }}
                    >
                      {String(project.id).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-4 sm:mb-6 line-clamp-3 sm:line-clamp-4">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5 sm:mb-6 lg:mb-8">
                    {project.techStack.slice(0, 5).map((tech, index) => (
                      <span
                        key={index}
                        className="px-2 sm:px-3 py-1 text-[10px] sm:text-xs font-medium bg-white/10 text-white rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 5 && (
                      <span className="px-2 sm:px-3 py-1 text-[10px] sm:text-xs font-medium bg-white/5 text-text-secondary rounded-full">
                        +{project.techStack.length - 5}
                      </span>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 lg:px-5 py-2 sm:py-2.5 bg-accent text-primary text-xs sm:text-sm font-semibold rounded-full hover:bg-accent/90 transition-all duration-300 hover:scale-105"
                    >
                      <FiExternalLink className="text-sm" />
                      <span className="hidden xs:inline">Live</span> Demo
                    </a>
                    {/* <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 lg:px-5 py-2 sm:py-2.5 border border-white/20 text-white text-xs sm:text-sm font-semibold rounded-full hover:border-white/40 transition-all duration-300 hover:scale-105"
                    >
                      <FiGithub className="text-sm" />
                      <span className="hidden xs:inline">View</span> Code
                    </a> */}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* View All Projects Link */}
        <div className="text-center mt-8 sm:mt-10 md:mt-12">
          <a
            href="https://github.com/HirenAhir02"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm sm:text-base text-text-secondary hover:text-accent transition-colors duration-300 group"
          >
            <span>View all projects on GitHub</span>
            <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>
      </div>

      {/* Background decorations */}
      <div className="absolute top-1/3 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />
    </section>
  )
}

export default Projects
