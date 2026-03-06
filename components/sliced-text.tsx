"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { cn } from "@/lib/utils"

interface SlicedTextProps {
  text: string
  className?: string
  slices?: number
}

export function SlicedText({ text, className, slices = 5 }: SlicedTextProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  
  // Track scroll progress of the container
  // "start bottom" means animation starts when the top of the element hits the bottom of the viewport
  // "center center" means animation ends when the middle of the element is in the middle of the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"]
  })

  // We create an array of slices
  const sliceElements = Array.from({ length: slices }).map((_, i) => {
    // Calculate clip-path
    const topPercent = (i / slices) * 100
    const bottomPercent = ((i + 1) / slices) * 100
    const clipPath = `polygon(0% ${topPercent}%, 100% ${topPercent}%, 100% ${bottomPercent}%, 0% ${bottomPercent}%)`

    // Start with a large displacement (e.g. 50vw or 80vw)
    // Alternate directions
    const direction = i % 2 === 0 ? 1 : -1
    const magnitude = 40 + (i % 3) * 20 // Varies between 40vw and 80vw
    const initialDisplacement = direction * magnitude

    // Map scroll progress (0 to 1) to horizontal translation (initialDisplacement to 0)
    // When scrollYProgress is 0 (just entering viewport), x is offset.
    // When scrollYProgress is 1 (centered), x is 0 (letters are together).
    const x = useTransform(scrollYProgress, [0, 1], [`${initialDisplacement}vw`, "0vw"])

    // Optional: make them fade in slightly as they come together
    const opacity = useTransform(scrollYProgress, [0, 0.8], [0, 1])

    return (
      <motion.div
        key={i}
        className={cn("absolute inset-0 select-none pointer-events-none", className)}
        style={{
          clipPath,
          x,
          opacity
        }}
        aria-hidden="true"
      >
        {text}
      </motion.div>
    )
  })

  return (
    <div ref={containerRef} className="relative inline-block whitespace-nowrap overflow-visible">
      {/* Invisible placeholder for layout sizing */}
      <div className={cn("invisible", className)}>{text}</div>
      
      {/* Absolute container to stack the slices */}
      <div className="absolute inset-0">
        {sliceElements}
      </div>
    </div>
  )
}
