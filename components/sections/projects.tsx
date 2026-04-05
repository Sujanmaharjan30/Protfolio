'use client'

import { useState } from 'react'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { projects, projectTypes } from '@/lib/projects-data'

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>('all')
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const filteredProjects = projects.filter(
    (project) => activeFilter === 'all' || project.type === activeFilter
  )

  return (
    <section id="projects" className="relative py-2 bg-background overflow-hidden">
      {/* Background Animated Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl opacity-20 animate-float" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-20 animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-accent/10 border border-accent/30 mb-6">
            <span className="text-accent text-lg">⚡</span>
            <span className="text-base font-medium text-accent">Latest Work</span>
          </div>
          
          <h2 className="text-5xl sm:text-6xl font-bold mb-4">
            <span className=" text-foreground">Featured </span>
            <span className=" bg-linear-to-r from-accent via-blue-400 to-accent bg-clip-text text-transparent animate-gradient">
              Projects
            </span>
          </h2>
          
          <p className="text-lg text-foreground/80 mt-4 max-w-2xl mx-auto">
            Crafted with React, TypeScript, and modern web technologies. From banking clones to custom applications.
          </p>
        </div>

        {/* Premium Filter Tabs */}
        <div className="flex justify-center gap-3 mb-16 flex-wrap animate-fade-in-up">
          {projectTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setActiveFilter(type.id)}
              className={`group relative px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeFilter === type.id
                  ? 'bg-linear-to-r from-accent to-blue-500 text-background shadow-lg shadow-accent/50'
                  : 'bg-white/5 backdrop-blur-md border border-accent/20 text-foreground hover:border-accent/50 hover:bg-accent/10'
              }`}
            >
              <span className="relative z-10">{type.label}</span>
              {activeFilter === type.id && (
                <div className="absolute inset-0 bg-linear-to-r from-accent to-blue-500 rounded-lg -z-10 blur-lg opacity-50" />
              )}
            </button>
          ))}
        </div>

        {/* Projects Grid with Glassmorphism */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative h-full rounded-2xl overflow-hidden animate-fade-in-up"
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {/* Animated Gradient Border */}
              <div className={`absolute -inset-0.5 bg-linear-to-r from-accent via-blue-500 to-accent opacity-0 duration-500 rounded-2xl blur-lg`} />
              
              {/* Glassmorphism Card */}
              <div className="relative h-full rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 group-hover:border-accent/50 transition-all duration-300 p-8 flex flex-col cursor-pointer hover:shadow-2xl hover:shadow-accent/20">
                {/* Gradient Background on Hover */}
                <div className="absolute inset-0 bg-linear-to-br from-accent/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                  {/* Header with Badge */}
                  <div className="flex items-start justify-between mb-4">
                    <span className={`inline-block px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                      project.type === 'react'
                        ? 'bg-blue-500/20 text-blue-400'
                        : 'bg-purple-500/20 text-purple-400'
                    }`}>
                      {project.type === 'react' ? '⚛️ React' : 'TS TypeScript'}
                    </span>
                    {project.featured && (
                      <div className="text-xl animate-bounce">⭐</div>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-foreground/80 text-sm mb-6 grow leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies with Animation */}
                  <div className="flex flex-wrap gap-2 mb-8 pb-6 border-b border-white/10">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={tech}
                        className="text-xs px-3 py-1 rounded-full bg-accent/10 text-accent font-medium border border-accent/30 hover:border-accent/50 transition-all group-hover:bg-accent/20"
                        style={{
                          animationDelay: hoveredId === project.id ? `${idx * 50}ms` : '0ms'
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 pt-2">
                    <Link
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-accent/20 text-accent hover:bg-accent/30 hover:shadow-lg hover:shadow-accent/30 transition-all font-bold text-sm hover:scale-105 group/btn"
                    >
                      <Github className="w-4 h-4 group-hover/btn:scale-125 transition-transform" />
                      Code
                    </Link>
                    {project.liveUrl && (
                      <Link
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 hover:shadow-lg hover:shadow-blue-500/30 transition-all font-bold text-sm hover:scale-105 group/btn"
                      >
                        <ArrowUpRight className="w-4 h-4 group-hover/btn:scale-125 transition-transform" />
                        Live
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-foreground/80 text-lg">No projects found for this category</p>
          </div>
        )}
      </div>
    </section>
  )
}
