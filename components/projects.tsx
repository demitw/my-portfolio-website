"use client"

import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { ExternalLink, Github, ArrowUpRight, ArrowRight, Brain, LineChart, Globe, Folder } from "lucide-react"

const featuredProjects = [
  {
    id: "01",
    title: "AI Speech Coach",
    subtitle: "Real-time public speaking feedback",
    description: "An AI-powered public speaking coach that listens to your speech, analyzes pace, pauses, and confidence, and gives instant feedback with tips to improve delivery.",
    icon: Brain,
    image: "/project-1.jpg",
    tech: ["Python", "Speech analysis", "NLP"],
    github: "https://github.com/demitw/AI_Speech_Coach",
    live: undefined,
    color: "from-cyan-500/20 to-teal-500/20",
  },
  {
    id: "02",
    title: "Diabetes Readmission Prediction System",
    subtitle: "Machine learning for hospital readmissions",
    description: "A supervised learning project that predicts the likelihood of diabetic patients being readmitted, using clinical and visit history features to support better planning.",
    icon: LineChart,
    image: "/project-2.jpg",
    tech: ["Python", "scikit-learn", "Pandas"],
    github: "https://github.com/demitw/Machine-learning-coursework",
    live: undefined,
    color: "from-amber-500/20 to-orange-500/20",
  },
  {
    id: "03",
    title: "Personalized News Recommendation System",
    subtitle: "Recommender for news articles",
    description: "An ML-based news recommender that learns user preferences and suggests relevant articles using feature engineering and ranking techniques.",
    icon: Globe,
    image: "/project-3.jpg",
    tech: ["Python", "Recommender systems", "ML"],
    github: "https://github.com/demitw/Machine-learning-coursework",
    live: undefined,
    color: "from-rose-500/20 to-pink-500/20",
  },
]

const otherProjects = [
  { 
    title: "Rapid Run CLI",
    description: "A Python command-line tool that streamlines running and managing scripts from the terminal, with shortcuts and a smoother developer experience.",
    tech: ["Python", "CLI", "Automation"],
    github: "https://github.com/demitw/Rapid_Run_CLI",
  },
  { 
    title: "Path Finding Robot",
    description: "A Java project that simulates a robot navigating a grid using path-finding algorithms, exploring shortest paths and obstacle avoidance.",
    tech: ["Java", "Algorithms", "Pathfinding"],
    github: "https://github.com/demitw/path_finding_robot",
  },
  { 
    title: "Recruitment Pipeline",
    description: "JavaScript-based recruitment pipeline demo exploring candidate tracking and basic automation.",
    tech: ["JavaScript"],
    github: "https://github.com/demitw/recruitment-pipeline",
  },
]

export function Projects() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const x = useTransform(scrollYProgress, [0, 1], [-100, 100])

  return (
    <section id="projects" ref={containerRef} className="py-24 md:py-40 relative overflow-hidden">
      {/* Large background text */}
      <motion.div 
        style={{ x }}
        className="absolute top-1/3 left-0 text-[20vw] font-serif font-bold text-foreground/[0.02] whitespace-nowrap pointer-events-none select-none"
      >
        PROJECTS * WORK * PROJECTS *
      </motion.div>
      
      <div className="relative z-10">
        {/* Section header - Center aligned */}
        <div className="px-6 md:px-12 lg:px-24 mb-16 md:mb-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-mono text-sm mb-4 block tracking-widest">03 / PROJECTS</span>
            <h2 className="font-serif text-5xl md:text-6xl lg:text-8xl font-bold">
              Selected
              <span className="text-primary"> Work</span>
            </h2>
          </motion.div>
        </div>
        
        {/* Featured Projects - Bento-style */}
        <div className="px-6 md:px-12 lg:px-24 mb-24">
          <div className="grid md:grid-cols-2 gap-6">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 60 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
                onMouseEnter={() => setHoveredProject(index)}
                onMouseLeave={() => setHoveredProject(null)}
                className={`
                  group relative bg-card border border-border rounded-3xl p-8 md:p-10
                  hover:border-primary/50 transition-all duration-500 overflow-hidden
                  ${index === 0 ? 'md:col-span-2 md:flex md:items-center md:gap-12' : ''}
                `}
              >
                {/* Background gradient on hover */}
                <motion.div 
                  className={`absolute inset-0 bg-gradient-to-br ${project.color}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredProject === index ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />
                
                {/* Project number */}
                <span className="absolute top-6 right-6 font-mono text-6xl font-bold text-foreground/5 group-hover:text-primary/10 transition-colors">
                  {project.id}
                </span>
                
                <div className={`relative z-10 ${index === 0 ? 'md:flex-1' : ''}`}>
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors"
                  >
                    <project.icon className="w-7 h-7 text-primary" />
                  </motion.div>
                  
                  {/* Content */}
                  <span className="text-primary text-sm font-medium mb-2 block">Featured Project</span>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground font-medium mb-4">{project.subtitle}</p>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {project.description}
                  </p>
                  
                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span 
                        key={tech}
                        className="px-3 py-1 bg-background/50 border border-border rounded-full text-sm font-mono text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {/* Links */}
                  <div className="flex items-center gap-4">
                    {project.github && (
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                        whileHover={{ x: 4 }}
                      >
                        <Github className="w-5 h-5" />
                        <span className="text-sm font-medium">Code</span>
                      </motion.a>
                    )}
                    {project.live && (
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                        whileHover={{ x: 4 }}
                      >
                        <ExternalLink className="w-5 h-5" />
                        <span className="text-sm font-medium">Live Demo</span>
                      </motion.a>
                    )}
                  </div>
                </div>
                
                {/* Arrow indicator */}
                <motion.div 
                  className="absolute bottom-6 right-6"
                  animate={{ 
                    x: hoveredProject === index ? 0 : -10,
                    opacity: hoveredProject === index ? 1 : 0 
                  }}
                >
                  <ArrowUpRight className="w-6 h-6 text-primary" />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Other Projects - Simple grid */}
        <div className="px-6 md:px-12 lg:px-24">
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-2xl md:text-3xl font-bold text-center mb-12"
          >
            Other Noteworthy Projects
          </motion.h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.05 }}
                whileHover={{ y: -8 }}
                className="group bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <Folder className="w-10 h-10 text-primary/50 group-hover:text-primary transition-colors" />
                  <div className="flex gap-3">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
                
                <h4 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h4>
                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="text-xs font-mono text-muted-foreground">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* View more */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center mt-12"
          >
            <a
              href="https://github.com/demitw"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary font-medium hover:underline underline-offset-4 group"
            >
              View Full Archive on GitHub
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
