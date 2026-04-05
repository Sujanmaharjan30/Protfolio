'use client'

import { useState, useEffect } from 'react'
import { ArrowDown, Github, Linkedin, Mail, Code2, Sparkles } from 'lucide-react'
import Link from 'next/link'

export function Hero() {
  const [displayedText, setDisplayedText] = useState('')
  const [isComplete, setIsComplete] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const roles = ['Frontend Developer', 'React Specialist', 'TypeScript Expert', 'Mobile Responsive']
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayedRole, setDisplayedRole] = useState('')
  const typingSpeed = 50
  const pauseDuration = 2500

  useEffect(() => {
    if (displayedRole.length < roles[roleIndex].length) {
      const timer = setTimeout(() => {
        setDisplayedRole(roles[roleIndex].slice(0, displayedRole.length + 1))
      }, typingSpeed)
      return () => clearTimeout(timer)
    } else {
      const timer = setTimeout(() => {
        setDisplayedRole('')
        setRoleIndex((prev) => (prev + 1) % roles.length)
      }, pauseDuration)
      return () => clearTimeout(timer)
    }
  }, [displayedRole, roleIndex])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 pb-10 overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl opacity-20 animate-float" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-slide-in-left">
            {/* Greeting Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 w-fit">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Welcome to my portfolio</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-6xl sm:text-7xl font-bold leading-tight">
                <span className="block text-foreground">Build</span>
                <span className="block bg-gradient-to-r from-accent via-blue-400 to-accent bg-clip-text text-transparent animate-gradient">
                  Amazing Web
                </span>
                <span className="block text-foreground">Experiences</span>
              </h1>

              {/* Rotating Role */}
              <div className="min-h-16 pt-2">
                <p className="text-2xl sm:text-3xl font-semibold text-accent animate-glow-text">
                  {displayedRole}
                  <span className={`${displayedRole === roles[roleIndex] ? 'hidden' : ''} animate-blink`}>|</span>
                </p>
              </div>

              {/* Description */}
              <p className="text-lg text-foreground/70 leading-relaxed max-w-xl">
                I craft beautiful, responsive web applications using modern technologies.
                With expertise in React, TypeScript, and Tailwind CSS, I turn ideas into pixel-perfect reality.
              </p>
            </div>

            {/* Tech Stack - Glassmorphism */}
            <div className="flex flex-wrap gap-3">
              {['React', 'TypeScript', 'Tailwind', 'Next.js'].map((tech, idx) => (
                <div
                  key={tech}
                  className="group px-4 py-2 rounded-lg bg-white/5 backdrop-blur-md border border-accent/20 hover:border-accent/50 transition-all duration-300 hover:bg-accent/30 cursor-pointer"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">{tech}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="#projects"
                className="group relative px-8 py-4 rounded-lg bg-gradient-to-r from-accent to-blue-500 text-background font-bold overflow-hidden transition-all hover:shadow-2xl hover:shadow-accent/50 hover:-translate-y-1"
              >
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative flex items-center justify-center gap-2">
                  <Code2 className="w-5 h-5" />
                  View My Projects
                </span>
              </Link>

              <Link
                href="#contact"
                className="group px-8 py-4 rounded-lg border-2 border-accent/50 text-accent font-bold hover:bg-accent/10 transition-all hover:border-accent hover:shadow-lg hover:shadow-accent/20"
              >
                <span className="flex items-center justify-center gap-2">
                  <Mail className="w-5 h-5" />
                  Contact Me
                </span>
              </Link>
            </div>

            {/* Social Links Row */}
            <div className="flex items-center gap-2 pt-6 border-t border-accent/20">
              <span className="text-sm text-foreground/60">Follow me:</span>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-accent/10 hover:bg-accent/20 text-accent hover:scale-110 transition-all duration-300 group"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-accent/10 hover:bg-accent/20 text-accent hover:scale-110 transition-all duration-300 group"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Side - Premium Visual */}
          <div className="hidden lg:flex items-center justify-center animate-fade-in-up relative">
            <div className="relative w-96 h-96">
              {/* Rotating Border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-accent via-blue-500 to-accent opacity-0 p-1 group-hover:opacity-100 transition-opacity animate-spin-slow">
                <div className="absolute inset-0 bg-background rounded-2xl" />
              </div>

              {/* Glassmorphism Card */}
              <div className="absolute inset-0 rounded-2xl bg-white/5 backdrop-blur-xl border border-accent/20 p-8 flex flex-col items-center justify-center space-y-6 group hover:border-accent/50 transition-all">
                {/* Code Icon */}
                <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-accent/30 to-blue-500/30 flex items-center justify-center animate-pulse">
                  <Code2 className="w-12 h-12 text-accent" />
                </div>

                {/* Stats */}
                <div className="text-center space-y-2">
                  <p className="text-4xl font-bold bg-gradient-to-r from-accent to-blue-400 bg-clip-text text-transparent">5+</p>
                  <p className="text-foreground/80">Projects Completed</p>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap justify-center gap-2 pt-4 border-t border-accent/20">
                  {['React', 'TS', 'CSS'].map((skill) => (
                    <span key={skill} className="px-2 py-1 text-xs rounded bg-accent/10 text-accent font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-3 animate-bounce">
          <span className="text-xs text-foreground/50 uppercase tracking-widest font-medium">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-accent/50 rounded-full flex items-start justify-center pt-2">
            <ArrowDown className="w-4 h-4 text-accent animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}
