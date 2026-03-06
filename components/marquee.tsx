"use client"

import { motion } from "framer-motion"

interface MarqueeProps {
  text: string
  direction?: "left" | "right"
  speed?: number
  className?: string
}

export function Marquee({ text, direction = "left", speed = 30, className = "" }: MarqueeProps) {
  const baseVelocity = direction === "left" ? -speed : speed
  
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        className="inline-flex"
        animate={{ x: direction === "left" ? "-50%" : "0%" }}
        initial={{ x: direction === "left" ? "0%" : "-50%" }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 20,
            ease: "linear",
          },
        }}
      >
        {[...Array(4)].map((_, i) => (
          <span key={i} className="inline-flex items-center">
            <span className="mx-8">{text}</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export function SkillsMarquee() {
  const skills = [
    "Machine Learning", "TensorFlow", "React", "Next.js", "Python", 
    "TypeScript", "Computer Vision", "NLP", "FastAPI", "Node.js",
    "Data Science", "PyTorch", "PostgreSQL", "Digital Marketing"
  ]
  
  return (
    <div className="py-8 space-y-4 overflow-hidden">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: "-50%" }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 30,
            ease: "linear",
          },
        }}
      >
        {[...Array(2)].map((_, setIndex) => (
          <div key={setIndex} className="flex items-center">
            {skills.map((skill, i) => (
              <span 
                key={`${setIndex}-${i}`} 
                className="mx-4 px-6 py-3 bg-card/50 border border-border rounded-full text-muted-foreground hover:text-primary hover:border-primary transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
      
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: "0%" }}
        initial={{ x: "-50%" }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 35,
            ease: "linear",
          },
        }}
      >
        {[...Array(2)].map((_, setIndex) => (
          <div key={setIndex} className="flex items-center">
            {[...skills].reverse().map((skill, i) => (
              <span 
                key={`${setIndex}-${i}`} 
                className="mx-4 px-6 py-3 bg-card/50 border border-border rounded-full text-muted-foreground hover:text-primary hover:border-primary transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
