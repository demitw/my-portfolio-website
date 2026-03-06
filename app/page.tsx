"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { Projects } from "@/components/projects"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { Chatbot, ChatButton } from "@/components/chatbot"
import { CustomCursor } from "@/components/custom-cursor"
import { Loader } from "@/components/loader"

export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false)

  return (
    <>
      <Loader />
      <CustomCursor />
      <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30 selection:text-foreground">
        <Navigation onChatToggle={() => setIsChatOpen(true)} />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
        
        {/* Chatbot */}
        {!isChatOpen && <ChatButton onClick={() => setIsChatOpen(true)} />}
        <Chatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      </main>
    </>
  )
}
