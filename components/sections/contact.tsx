'use client'

import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react'
import Link from 'next/link'

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'your@email.com',
    href: 'mailto:your@email.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+977 XXXX-XXXXXX',
    href: 'tel:+977XXXXXXXXX',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Nepal',
    href: '#',
  },
]

const socials = [
  {
    name: 'GitHub',
    icon: Github,
    url: 'https://github.com',
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    url: 'https://linkedin.com',
  },
]

export function Contact() {
  return (
    <section id="contact" className="relative py-2 bg-background overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-20 animate-float" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-accent/10 border border-accent/30 mb-6">
            <span className="text-accent text-lg">💬</span>
            <span className="text-base font-medium text-accent">Let's Connect</span>
          </div>

          <h2 className="text-5xl sm:text-6xl font-bold mb-4">
            <span className="block text-foreground">Ready to</span>
            <span className="block bg-linear-to-r from-accent via-blue-400 to-accent bg-clip-text text-transparent animate-gradient">
              Work Together?
            </span>
          </h2>
          
          <p className="text-lg text-foreground/80 mt-4 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects. Feel free to reach out!
          </p>
        </div>

        {/* Contact Info Cards - Glassmorphism */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {contactInfo.map((info, index) => {
            const Icon = info.icon
            return (
              <Link
                key={index}
                href={info.href}
                className="group relative rounded-2xl overflow-hidden animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Gradient Border */}
                <div className="absolute -inset-0.5 bg-linear-to-r from-accent to-blue-500 opacity-0  duration-300 rounded-2xl blur-lg" />
                
                {/* Card */}
                <div className="relative p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-accent/20 group-hover:border-accent/50 hover:bg-accent/10 transition-all">
                  <div className="absolute inset-0 bg-linear-to-br from-accent/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                  
                  <div className="relative z-10 space-y-3">
                    <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7 text-accent" />
                    </div>
                    <h3 className="font-bold text-foreground text-lg">{info.label}</h3>
                    <p className="text-accent font-semibold hover:underline transition-all">
                      {info.value}
                    </p>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Contact Form - Premium Styling */}
        <div className="relative rounded-3xl overflow-hidden mb-16 animate-fade-in-up">
          {/* Gradient Border */}
          <div className="absolute -inset-0.5  opacity-30 blur-lg" />
          
          {/* Form Card */}
          <div className="relative rounded-3xl bg-white/5 backdrop-blur-xl border border-accent/20 p-10">
            <div className="absolute inset-0 bg-linear-to-br from-accent/5 to-blue-500/5 rounded-3xl" />
            <h3 className="text-3xl font-bold text-foreground mb-8 relative z-10">Get In Touch</h3>
            
            <form className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="group">
                  <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-3">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-accent/20 text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent focus:bg-accent/10 transition-all group-hover:border-accent/40"
                    placeholder="John Doe"
                  />
                </div>
                <div className="group">
                  <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-3">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-accent/20 text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent focus:bg-accent/10 transition-all group-hover:border-accent/40"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="group">
                <label htmlFor="subject" className="block text-sm font-semibold text-foreground mb-3">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-accent/20 text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent focus:bg-accent/10 transition-all group-hover:border-accent/40"
                  placeholder="Tell me about your project..."
                />
              </div>

              <div className="group">
                <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-3">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-accent/20 text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent focus:bg-accent/10 transition-all resize-none group-hover:border-accent/40"
                  placeholder="Your message here..."
                />
              </div>

              <button
                type="submit"
                className="w-full relative px-8 py-4 rounded-xl bg-linear-to-r from-accent to-blue-500 text-background font-bold overflow-hidden group hover:shadow-2xl hover:shadow-accent/50 transition-all hover:-translate-y-1"
              >
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative flex items-center justify-center gap-2">
                  <Mail className="w-5 h-5" />
                  Send Message
                </span>
              </button>
            </form>
          </div>
        </div>

        {/* Social Links Section */}
        <div className="text-center animate-fade-in-up">
          <p className="text-foreground/80 mb-8 text-lg font-medium">Or find me on social platforms</p>
          <div className="flex justify-center gap-4">
            {socials.map((social, index) => {
              const Icon = social.icon
              return (
                <Link
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative p-4 rounded-xl bg-white/5 border border-accent/20 hover:border-accent/50 hover:bg-accent/10 transition-all"
                >
                  <div className="absolute inset-0 bg-linear-to-r from-accent to-blue-500 opacity-0 group-hover:opacity-10 transition-opacity rounded-xl" />
                  <Icon className="w-6 h-6 text-accent group-hover:scale-125 transition-transform relative z-10" />
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
