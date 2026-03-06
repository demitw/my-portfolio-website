"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Mail, ArrowUpRight, Linkedin, Github, Copy, Check } from "lucide-react"
import { useState } from "react"

export function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [copied, setCopied] = useState(false)
  
  const email = "deminithilakshanaw@gmail.com"
  
  const copyEmail = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="py-24 md:py-40 relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-card via-background to-background" />
      <motion.div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/5 rounded-full blur-3xl"
        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      
      <div className="relative z-10 px-6 md:px-12 lg:px-24">
        <div className="max-w-5xl mx-auto">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-primary font-mono text-sm mb-4 block tracking-widest">04 / CONTACT</span>
          </motion.div>
          
          {/* Big text CTA */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-5xl md:text-7xl lg:text-[8rem] font-bold leading-[0.9] mb-8">
              Let's create
              <span className="block text-primary">something</span>
              <span className="block">amazing</span>
            </h2>
            
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              I'm always excited to connect with fellow innovators, explore opportunities, 
              or just chat about AI and tech. Let's start a conversation!
            </p>
          </motion.div>
          
          {/* Email - Big clickable */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mb-16"
          >
            <motion.a
              href={`mailto:${email}`}
              className="group inline-flex items-center gap-4 text-2xl md:text-4xl lg:text-5xl font-light hover:text-primary transition-colors"
              whileHover={{ scale: 1.02 }}
            >
              <Mail className="w-8 h-8 md:w-12 md:h-12 text-primary" />
              <span className="border-b-2 border-transparent group-hover:border-primary transition-colors">
                {email}
              </span>
              <ArrowUpRight className="w-6 h-6 md:w-10 md:h-10 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
            </motion.a>
            
            <button
              onClick={copyEmail}
              className="mt-4 flex items-center gap-2 mx-auto text-muted-foreground hover:text-foreground transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span className="text-sm">Copy email</span>
                </>
              )}
            </button>
          </motion.div>
          
          {/* Social links - Horizontal */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-4 md:gap-6"
          >
            {[
              { icon: Github, href: "https://github.com/demitw", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/demini-waidyanatha-b1b3a9292/", label: "LinkedIn" },
            ].map(({ icon: Icon, href, label }, index) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 px-6 py-4 bg-card border border-border rounded-full hover:border-primary hover:bg-primary/5 transition-all"
                whileHover={{ scale: 1.05, y: -4 }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
              >
                <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="font-medium group-hover:text-primary transition-colors">{label}</span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
