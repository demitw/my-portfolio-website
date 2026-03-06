"use client"

import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { Briefcase, Calendar, MapPin, ArrowUpRight } from "lucide-react"

const experiences = [
  {
    id: "01",
    title: "Project Coordination Intern",
    company: "Information and Communication Technology Agency (ICTA) of Sri Lanka",
    location: "Colombo, Sri Lanka",
    period: "Jun 2025 — Present",
    description: "Supporting national digital transformation projects at ICTA, coordinating between technical teams, government stakeholders, and external partners to keep complex initiatives on track.",
    achievements: [
      "Coordinated timelines, risks, and deliverables across multiple public-sector projects",
      "Prepared and maintained project documentation, reports, and meeting minutes",
      "Helped organize stakeholder workshops and outreach events",
    ],
    skills: ["Project Coordination", "Stakeholder Management", "Communication", "Documentation"],
    color: "from-cyan-500 to-teal-500",
  },
]

export function Experience() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  const [hoveredExp, setHoveredExp] = useState<number | null>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const x = useTransform(scrollYProgress, [0, 1], [100, -100])

  return (
    <section id="experience" ref={containerRef} className="py-24 md:py-40 relative overflow-hidden">
      {/* Large background text */}
      <motion.div 
        style={{ x }}
        className="absolute top-1/2 -translate-y-1/2 right-0 text-[20vw] font-serif font-bold text-foreground/[0.02] whitespace-nowrap pointer-events-none select-none"
      >
        EXPERIENCE * EXPERIENCE *
      </motion.div>
      
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-card/30 via-transparent to-card/30" />
      
      <div className="relative z-10">
        {/* Section header - Left aligned */}
        <div className="px-6 md:px-12 lg:px-24 mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-mono text-sm mb-4 block tracking-widest">02 / EXPERIENCE</span>
            <h2 className="font-serif text-5xl md:text-6xl lg:text-8xl font-bold">
              Where I've
              <span className="block text-primary">worked</span>
            </h2>
          </motion.div>
        </div>
        
        {/* Experience cards - Full width alternating */}
        <div className="space-y-8 md:space-y-0">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 80 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.15 }}
              onMouseEnter={() => setHoveredExp(index)}
              onMouseLeave={() => setHoveredExp(null)}
              className={`group relative ${index % 2 === 0 ? '' : 'md:flex md:justify-end'}`}
            >
              <div className={`
                relative px-6 md:px-12 lg:px-24 py-12 md:py-16
                ${index % 2 === 0 ? 'md:pr-[30%]' : 'md:pl-[30%]'}
                border-t border-border hover:bg-card/50 transition-all duration-500
              `}>
                {/* Number */}
                <motion.span 
                  className={`
                    absolute top-8 font-mono text-8xl md:text-9xl font-bold text-transparent 
                    bg-clip-text bg-gradient-to-b from-border to-transparent
                    ${index % 2 === 0 ? 'right-8 md:right-24' : 'left-8 md:left-24'}
                  `}
                  animate={{ opacity: hoveredExp === index ? 0.3 : 0.1 }}
                >
                  {exp.id}
                </motion.span>
                
                <div className="relative z-10">
                  {/* Meta info */}
                  <div className={`flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4 ${index % 2 === 0 ? '' : 'md:justify-end'}`}>
                    <span className="flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4 text-primary" />
                      {exp.company}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </span>
                  </div>
                  
                  {/* Title */}
                  <h3 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 group-hover:text-primary transition-colors ${index % 2 === 0 ? '' : 'md:text-right'}`}>
                    {exp.title}
                  </h3>
                  
                  {/* Description */}
                  <p className={`text-muted-foreground text-lg leading-relaxed mb-6 max-w-2xl ${index % 2 === 0 ? '' : 'md:text-right md:ml-auto'}`}>
                    {exp.description}
                  </p>
                  
                  {/* Achievements */}
                  <div className={`flex flex-wrap gap-3 mb-6 ${index % 2 === 0 ? '' : 'md:justify-end'}`}>
                    {exp.achievements.map((achievement) => (
                      <span 
                        key={achievement}
                        className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
                      >
                        {achievement}
                      </span>
                    ))}
                  </div>
                  
                  {/* Skills */}
                  <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? '' : 'md:justify-end'}`}>
                    {exp.skills.map((skill) => (
                      <span 
                        key={skill}
                        className="px-3 py-1.5 bg-card border border-border text-muted-foreground text-sm rounded-full hover:border-primary/50 hover:text-foreground transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Hover gradient line */}
                <motion.div 
                  className={`absolute bottom-0 h-1 bg-gradient-to-r ${exp.color} ${index % 2 === 0 ? 'left-0' : 'right-0'}`}
                  initial={{ width: 0 }}
                  animate={{ width: hoveredExp === index ? '100%' : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
