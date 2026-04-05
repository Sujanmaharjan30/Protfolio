'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { Menu, X, Moon, Sun, Github, Linkedin, Mail } from 'lucide-react'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleThemeToggle = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-background/80 backdrop-blur-xl border-b border-accent/10 shadow-lg shadow-accent/5' 
          : 'bg-background/40 backdrop-blur-md'
      }`}
    >
      <style jsx>{`
        @keyframes navGlow {
          0%, 100% { box-shadow: inset 0 1px 0 rgba(0, 217, 255, 0.1); }
          50% { box-shadow: inset 0 1px 0 rgba(0, 217, 255, 0.3); }
        }
        .nav-glow {
          animation: navGlow 3s ease-in-out infinite;
        }
      `}</style>
      
      <div className="nav-glow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo with Glow */}
            <Link
              href="#home"
              className="flex items-center gap-2 group relative"
            >
              <div className="text-2xl font-bold bg-linear-to-r from-accent via-blue-400 to-accent bg-clip-text text-transparent group-hover:animate-glow-text transition-all">
                Protfolio
              </div>
              <div className="absolute inset-0 bg-linear-to-r from-accent to-blue-400 blur-lg opacity-0 group-hover:opacity-30 transition-opacity rounded-lg" />
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2 rounded-lg relative group font-medium text-sm"
                >
                  <span className="relative z-10 bg-gradient-to-r from-foreground to-foreground bg-clip-text text-transparent group-hover:from-accent group-hover:to-blue-400 transition-all duration-300">
                    {item.label}
                  </span>
                  <div className="absolute inset-0 bg-accent/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-accent to-blue-400 group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center gap-3">
              {/* Social Icons - Hidden on mobile */}
              <div className="hidden lg:flex items-center gap-2 border-l border-accent/20 pl-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 hover:bg-accent/10 rounded-lg transition-all hover:text-accent group"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 hover:bg-accent/10 rounded-lg transition-all hover:text-accent group"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              </div>

              {/* Theme Toggle */}
              <button
                onClick={handleThemeToggle}
                className="p-2 rounded-lg hover:bg-accent/10 transition-all hover:text-accent group"
                aria-label="Toggle theme"
              >
                {mounted && theme === 'dark' ? (
                  <Sun className="w-5 h-5 group-hover:scale-110 group-hover:rotate-45 transition-transform" />
                ) : (
                  <Moon className="w-5 h-5 group-hover:scale-110 group-hover:-rotate-45 transition-transform" />
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-accent/10 transition-all hover:text-accent"
                aria-label="Toggle menu"
              >
                {isOpen ? (
                  <X className="w-6 h-6 animate-scale-in" />
                ) : (
                  <Menu className="w-6 h-6 animate-scale-in" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu with Animation */}
          {isOpen && (
            <div className="md:hidden pb-6 border-t border-accent/20 space-y-2 animate-slide-up">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-4 py-3 rounded-lg hover:bg-accent/10 transition-all hover:text-accent hover:pl-6"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex gap-4 px-4 pt-2 border-t border-accent/20">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 hover:text-accent transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 hover:text-accent transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
