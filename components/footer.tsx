"use client"

import { motion } from "framer-motion"
import { ArrowUp, Heart } from "lucide-react"
import { Marquee } from "./marquee"

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative overflow-hidden border-t border-border">
      {/* Marquee */}
      <div className="py-8 border-b border-border overflow-hidden">
        <Marquee 
          text="DEMINI WAIDYANATHA" 
          className="text-4xl md:text-6xl lg:text-8xl font-serif font-bold text-foreground/10"
        />
      </div>
      
      <div className="px-6 md:px-12 lg:px-24 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left side */}
          <div className="text-center md:text-left">
            <motion.p 
              className="text-muted-foreground text-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Designed & Built with{" "}
              <Heart className="inline w-4 h-4 text-primary fill-primary" />{" "}
              by Demini Waidyanatha
            </motion.p>
            <p className="text-muted-foreground/50 text-xs mt-2">
              2024 All rights reserved.
            </p>
          </div>
          
          {/* Center - Quick links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            {["About", "Experience", "Projects", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="hover:text-primary transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>
          
          {/* Right side - Back to top */}
          <motion.button
            onClick={scrollToTop}
            className="group flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-full hover:border-primary transition-colors"
            whileHover={{ y: -4 }}
          >
            <span className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
              Back to top
            </span>
            <ArrowUp className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:-translate-y-1 transition-all" />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
