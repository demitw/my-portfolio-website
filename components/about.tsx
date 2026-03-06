"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { Brain, Code, Palette, TrendingUp, Download, ArrowRight } from "lucide-react"
import { SkillsMarquee } from "./marquee"
import { SlicedText } from "./sliced-text"

const highlights = [
  { number: "10+", label: "Projects Built", icon: Code },
  { number: "3+", label: "Years Coding", icon: Brain },
]

export function About() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  const x = useTransform(scrollYProgress, [0, 1], [-100, 100])

  // Scroll-linked reveals (0–1 over the pinned section)
  const headingOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 1])
  const headingY = useTransform(scrollYProgress, [0, 0.1], [40, 0])

  const statsOpacity = useTransform(scrollYProgress, [0.05, 0.25], [0, 1])
  const statsY = useTransform(scrollYProgress, [0.05, 0.25], [40, 0])

  const p1Opacity = useTransform(scrollYProgress, [0.15, 0.35], [0, 1])
  const p1Y = useTransform(scrollYProgress, [0.15, 0.35], [40, 0])

  const p2Opacity = useTransform(scrollYProgress, [0.25, 0.45], [0, 1])
  const p2Y = useTransform(scrollYProgress, [0.25, 0.45], [40, 0])

  const quoteOpacity = useTransform(scrollYProgress, [0.35, 0.55], [0, 1])
  const quoteY = useTransform(scrollYProgress, [0.35, 0.55], [40, 0])

  const p3Opacity = useTransform(scrollYProgress, [0.45, 0.65], [0, 1])
  const p3Y = useTransform(scrollYProgress, [0.45, 0.65], [40, 0])

  const ctaOpacity = useTransform(scrollYProgress, [0.6, 0.8], [0, 1])
  const ctaY = useTransform(scrollYProgress, [0.6, 0.8], [40, 0])

  const skillsOpacity = useTransform(scrollYProgress, [0.7, 1], [0, 1])

  return (
    <section id="about" className="relative overflow-hidden">
      <div ref={containerRef} className="h-[220vh]">
        <div className="sticky top-0 py-24 md:py-40">
          {/* Large background text */}
          <motion.div
            style={{ x }}
            className="absolute top-1/2 -translate-y-1/2 left-0 text-[20vw] font-serif font-bold text-foreground/[0.02] whitespace-nowrap pointer-events-none select-none"
          >
            ABOUT ME * ABOUT ME *
          </motion.div>

          <div className="relative z-10">
            {/* Section header - Right aligned */}
            <div className="px-6 md:px-12 lg:px-24 mb-16 md:mb-24">
              <motion.div
                style={{ opacity: headingOpacity, y: headingY }}
                className="flex flex-col items-end text-right"
              >
                <span className="text-primary font-mono text-sm mb-4 tracking-widest">01 / ABOUT</span>
                <h2 className="font-serif text-5xl md:text-6xl lg:text-8xl font-bold">
                  <SlicedText text="Who am I?" className="font-serif text-5xl md:text-6xl lg:text-8xl font-bold text-foreground" slices={6} />
                </h2>
              </motion.div>
            </div>

            {/* Content grid - Asymmetric */}
            <div className="px-6 md:px-12 lg:px-24">
              <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
                {/* Left column - Stats */}
                <motion.div
                  style={{ opacity: statsOpacity, y: statsY }}
                  className="lg:col-span-4 space-y-6"
                >
                  <div className="sticky top-32 space-y-6">
                    {highlights.map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        className="group p-6 bg-card/50 backdrop-blur-sm border border-border rounded-2xl hover:border-primary/50 transition-all duration-300"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-5xl md:text-6xl font-bold text-foreground group-hover:text-primary transition-colors">
                              {stat.number}
                            </div>
                            <div className="text-muted-foreground mt-1">{stat.label}</div>
                          </div>
                          <stat.icon className="w-8 h-8 text-primary/50 group-hover:text-primary transition-colors" />
                        </div>
                      </motion.div>
                    ))}

                    {/* Resume button */}
                    <motion.a
                      href="/resume.pdf"
                      style={{ opacity: statsOpacity, y: statsY }}
                      className="group flex items-center justify-between w-full p-6 bg-primary/10 border border-primary/20 rounded-2xl hover:bg-primary/20 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                    >
                      <span className="text-foreground font-medium">Download Resume</span>
                      <Download className="w-5 h-5 text-primary group-hover:translate-y-1 transition-transform" />
                    </motion.a>
                  </div>
                </motion.div>

                {/* Right column - Bio */}
                <motion.div
                  className="lg:col-span-8 lg:pl-12"
                >
                  <div className="space-y-8 text-lg md:text-xl leading-relaxed">
                    <motion.p
                      style={{ opacity: p1Opacity, y: p1Y }}
                      className="text-muted-foreground"
                    >
                      Hey there! I'm{" "}
                      <span className="text-foreground font-semibold">Demini</span>, a passionate{" "}
                      <span className="text-primary font-semibold">AI & Data Science student</span>{" "}
                      who believes in the power of technology to transform ideas into impactful solutions.
                    </motion.p>

                    <motion.p
                      style={{ opacity: p2Opacity, y: p2Y }}
                      className="text-muted-foreground"
                    >
                      My journey is a unique blend of{" "}
                      <span className="text-foreground">technical expertise</span> and{" "}
                      <span className="text-foreground">creative strategy</span>. From training neural networks
                      to crafting pixel-perfect user interfaces, I thrive at the intersection of data and design.
                    </motion.p>

                    <motion.div
                      style={{ opacity: quoteOpacity, y: quoteY }}
                      className="p-6 bg-card border-l-4 border-primary rounded-r-xl"
                    >
                      <p className="text-foreground italic">
                        "During my project management internship, I led digital and ground marketing
                        campaigns for international brands—an experience that taught me how technology
                        can drive real business impact."
                      </p>
                    </motion.div>

                    <motion.p
                      style={{ opacity: p3Opacity, y: p3Y }}
                      className="text-muted-foreground"
                    >
                      When I'm not coding or analyzing data, you'll find me exploring the latest
                      AI research, experimenting with new frameworks, or brainstorming creative solutions
                      to complex problems.
                    </motion.p>

                    <motion.a
                      href="#experience"
                      style={{ opacity: ctaOpacity, y: ctaY }}
                      className="inline-flex items-center gap-3 text-primary font-medium group"
                    >
                      <span>See my experience</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </motion.a>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Skills Marquee */}
            <motion.div
              style={{ opacity: skillsOpacity }}
              className="mt-24 md:mt-40"
            >
              <SkillsMarquee />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
