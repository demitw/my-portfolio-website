"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowDown, Github, Linkedin, Mail, Star, Zap, Heart } from "lucide-react"
import { useEffect, useState, useRef } from "react"
import Image from "next/image"

const roles = [
  "AI & Data Science",
  "Machine Learning", 
  "Full Stack Development",
  "Digital Marketing",
]

// Floating shapes for visual interest
function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large gradient circles */}
      <motion.div
        className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-primary/30 via-primary/10 to-transparent blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
          opacity: [0.5, 0.7, 0.5],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-chart-2/20 via-chart-4/10 to-transparent blur-3xl"
        animate={{ 
          scale: [1.2, 1, 1.2],
          rotate: [0, -90, 0],
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Floating icons */}
      <motion.div
        className="absolute top-[20%] right-[15%] p-4 rounded-2xl bg-card/80 backdrop-blur-sm border border-border shadow-xl"
        animate={{ y: [-20, 20, -20], rotate: [-5, 5, -5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Star className="w-6 h-6 text-primary fill-primary" />
      </motion.div>
      
      <motion.div
        className="absolute top-[60%] right-[10%] p-4 rounded-2xl bg-card/80 backdrop-blur-sm border border-border shadow-xl"
        animate={{ y: [20, -20, 20], rotate: [5, -5, 5] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Zap className="w-6 h-6 text-chart-2" />
      </motion.div>
      
      <motion.div
        className="absolute top-[40%] left-[5%] p-4 rounded-2xl bg-card/80 backdrop-blur-sm border border-border shadow-xl"
        animate={{ y: [-15, 25, -15], rotate: [-3, 3, -3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <Heart className="w-6 h-6 text-primary fill-primary/50" />
      </motion.div>
      
      {/* Decorative dots grid */}
      <div className="absolute top-20 left-20 grid grid-cols-4 gap-3 opacity-30">
        {[...Array(16)].map((_, i) => (
          <motion.div 
            key={i} 
            className="w-2 h-2 rounded-full bg-foreground/30"
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.1 }}
          />
        ))}
      </div>
      
      {/* Animated lines */}
      <svg className="absolute bottom-40 right-20 w-32 h-32 opacity-20" viewBox="0 0 100 100">
        <motion.path
          d="M10 50 Q 50 10 90 50 Q 50 90 10 50"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
    </div>
  )
}

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [mounted, setMounted] = useState(false)
  const containerRef = useRef(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })
  
  const y = useTransform(scrollYProgress, [0, 1], [0, 300])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9])

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [mounted])

  return (
    <section ref={containerRef} className="min-h-screen relative overflow-hidden bg-gradient-to-b from-secondary/30 via-background to-background">
      <FloatingShapes />
      
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      <motion.div 
        style={{ y, opacity, scale }}
        className="relative z-10 min-h-screen pt-28 md:pt-32 pb-16 px-6 md:px-12 lg:px-24"
      >
        <div className="mx-auto w-full max-w-7xl grid items-center gap-10 md:grid-cols-12 md:gap-12">
          {/* Left column */}
          <div className="md:col-span-7 text-center md:text-left">
            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-muted-foreground text-lg md:text-xl mb-4"
            >
              Hello, I am
            </motion.p>
            
            {/* Main name */}
            <div className="mb-6">
              <div className="overflow-hidden">
                <motion.h1 
                  initial={{ y: 200, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold leading-none tracking-tight"
                >
                  Demini
                </motion.h1>
              </div>
              
              <div className="overflow-hidden">
                <motion.h1 
                  initial={{ y: 200, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold leading-none tracking-tight"
                >
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-chart-2 to-primary">Waidyanatha</span>
                </motion.h1>
              </div>
            </div>
            
            {/* Mobile photo card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden mb-10"
            >
              <div className="mx-auto relative w-[min(22rem,85vw)] aspect-[4/5]">
                <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-tr from-primary/40 via-chart-2/25 to-transparent blur-2xl opacity-80" />
                <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden border border-border bg-card shadow-2xl">
                  <Image
                    src="/demini.png"
                    alt="Demini Waidyanatha"
                    fill
                    priority
                    sizes="352px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
                </div>
              </div>
            </motion.div>
            
            {/* Role switcher */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mb-12"
            >
              <p className="text-muted-foreground text-sm mb-2 uppercase tracking-widest">Specializing in</p>
              <div className="h-10 md:h-12 overflow-hidden">
                <motion.div
                  key={roleIndex}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -40, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-2xl md:text-3xl lg:text-4xl font-medium text-foreground"
                >
                  {roles[roleIndex]}
                </motion.div>
              </div>
            </motion.div>
            
            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-16"
            >
              <motion.a
                href="#projects"
                className="px-8 py-4 bg-foreground text-background rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-xl shadow-foreground/10 hover:shadow-primary/20"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                View My Work
              </motion.a>
              <motion.a
                href="#contact"
                className="px-8 py-4 bg-card border-2 border-border rounded-full font-medium hover:border-primary hover:text-primary transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Get in Touch
              </motion.a>
            </motion.div>
            
            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="flex items-center justify-center md:justify-start gap-4"
            >
              {[
                { icon: Github, href: "https://github.com/demitw", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/demini-waidyanatha-b1b3a9292/", label: "LinkedIn" },
                { icon: Mail, href: "mailto:deminithilakshanaw@gmail.com", label: "Email" },
              ].map(({ icon: Icon, href, label }, index) => (
                <motion.a
                  key={label}
                  href={href}
                  target={label !== "Email" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group relative p-4 rounded-full border border-border bg-card/50 backdrop-blur-sm hover:border-primary hover:bg-primary/10 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -4 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 + index * 0.1 }}
                  aria-label={label}
                >
                  <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </motion.a>
              ))}
            </motion.div>
          </div>
          
          {/* Right column - Editorial photo card */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -4 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:block md:col-span-5 justify-self-end"
          >
            <div className="relative w-[18rem] lg:w-[22rem] xl:w-[24rem] aspect-[3/4]">
              <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-primary/40 via-chart-2/25 to-transparent blur-3xl opacity-80" />
              <motion.div
                className="relative w-full h-full rounded-[2.5rem] overflow-hidden border border-border bg-card shadow-2xl"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src="/demini.png"
                  alt="Demini Waidyanatha"
                  fill
                  priority
                  sizes="384px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.a
          href="#about"
          className="flex flex-col items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-xs tracking-[0.3em] uppercase">Scroll</span>
          <ArrowDown className="w-5 h-5" />
        </motion.a>
      </motion.div>
    </section>
  )
}
