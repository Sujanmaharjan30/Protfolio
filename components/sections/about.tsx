"use client";

import { Briefcase, BookOpen, Code2, Zap } from "lucide-react";

const skills = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript"],
  },
  {
    category: "Tools & Technologies",
    items: [
      "Git & GitHub",
      "VS Code",
      "Responsive Design",
     
    ],
  },
  {
    category: "Soft Skills",
    items: [
      "Problem Solving",
      "Communication",
      "Learning Mindset",
      "Collaboration",
      "Attention to Detail",
    ],
  },
];

const timeline = [
  {
    period: "Jan - Mar 2026",
    title: "Frontend Development Internship",
    description:
      "Completed 3 months of intensive training in frontend web development with focus on React, TypeScript, and modern web practices.",
    icon: BookOpen,
  },
  {
    period: "Feb - Mar 2026",
    title: "Project Development",
    description:
      "Built 5 real-world projects including 2 banking application clones and 3 TypeScript-based applications.",
    icon: Code2,
  },
  {
    period: "Ongoing",
    title: "Continuous Learning",
    description:
      "Actively expanding skills in advanced React patterns, state management, and full-stack development.",
    icon: Zap,
  },
];

export function About() {
  return (
    <section
      id="about"
      className="relative py-2 bg-background overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-20 animate-float" />
        <div
          className="absolute bottom-1/4 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl opacity-20 animate-float"
          style={{ animationDelay: "4s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 mb-6">
            <span className="text-accent text-lg">👨‍💻</span>
            <span className="text-sm font-medium text-accent">
              Get To Know Me
            </span>
          </div>

          <h2 className="text-5xl sm:text-6xl font-bold mb-4">
            <span className="block text-foreground">About</span>
            <span className="block bg-linear-to-r from-accent via-blue-400 to-accent bg-clip-text text-transparent animate-gradient">
              My Journey
            </span>
          </h2>
        </div>

        {/* About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Left Column - Bio */}
          <div className="space-y-8 animate-slide-in-left">
            <div className="space-y-4">
              <h3 className="text-3xl font-bold text-foreground">
                Developer & Problem Solver
              </h3>
              <p className="text-lg text-foreground/85 leading-relaxed">
                I'm a passionate frontend developer with 3 months of intensive
                professional training. I've built 5 real-world projects that
                showcase my ability to create beautiful, functional web
                applications using modern technologies like React and
                TypeScript.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-accent">
                What drives me
              </h4>
              <ul className="space-y-3">
                {[
                  "Crafting pixel-perfect, responsive interfaces",
                  "Writing clean, maintainable code",
                  "Solving complex problems with elegant solutions",
                  "Continuous learning and growth",
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-3 text-foreground/80 group cursor-pointer"
                  >
                    <span className="w-2 h-2 rounded-full bg-accent group-hover:scale-150 transition-transform" />
                    <span className="group-hover:text-accent transition-colors">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column - Premium Stats */}
          <div className="grid grid-cols-2 gap-4 animate-slide-in-right">
            {[
              { number: "3+", label: "Months Training", icon: "📚" },
              { number: "6", label: "Projects Shipped", icon: "🚀" },
              { number: "100%", label: "Passion", icon: "❤️" },
              { number: "∞", label: "Growth", icon: "📈" },
            ].map((stat, index) => (
              <div
                key={index}
                className="group relative p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-accent/20 hover:border-accent/50 transition-all hover:bg-accent/10 cursor-pointer"
              >
                <div className="absolute inset-0 bg-linear-to-br from-accent/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                <div className="relative z-10 text-center space-y-2">
                  <div className="text-3xl">{stat.icon}</div>
                  <div className="text-3xl font-bold bg-linear-to-r from-accent to-blue-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                    {stat.number}
                  </div>
                  <p className="text-foreground/80 text-sm font-medium">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20 py-12">
          <div className="mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-2">
              <span className="block">My Learning</span>
              <span className="block bg-linear-to-r from-accent to-blue-400 bg-clip-text text-transparent">
                Journey
              </span>
            </h3>
          </div>

          <div className="space-y-8 relative">
            {/* Timeline Line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-linear-to-b from-accent via-accent/50 to-transparent opacity-30" />

            {timeline.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="flex gap-6 animate-fade-in-up group"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="flex flex-col items-center pt-2">
                    <div className="w-14 h-14 rounded-full bg-linear-to-br from-accent to-blue-500 flex items-center justify-center text-foreground relative z-10 shadow-lg shadow-accent/30 group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7" />
                    </div>
                  </div>
                  <div className="pb-8 flex-1 group-hover:translate-x-2 transition-transform">
                    <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-accent/20 group-hover:border-accent/50 group-hover:bg-accent/10 transition-all">
                      <p className="text-sm font-bold uppercase tracking-wider text-accent">
                        {item.period}
                      </p>
                      <h4 className="text-xl font-bold text-foreground mt-2">
                        {item.title}
                      </h4>
                      <p className="text-foreground/80 mt-3 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Skills */}
        <div>
          <h3 className="text-3xl font-bold text-foreground mb-4">
            <span className="">Technical </span>
            <span className="bg-linear-to-r from-accent to-blue-400 bg-clip-text text-transparent">
              Skills
            </span>
          </h3>
          <p className="text-foreground/80 mb-12 max-w-2xl">
            Master a comprehensive set of tools and technologies to build
            modern, scalable web applications.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skills.map((skillGroup, index) => (
              <div
                key={index}
                className="group relative rounded-2xl bg-white/5 backdrop-blur-md border border-accent/20 hover:border-accent/50 p-8 transition-all hover:bg-accent/10 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-linear-to-br from-accent/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />

                <h4 className="font-bold text-lg text-foreground mb-6 flex items-center gap-3 relative z-10">
                  <div className="p-2 rounded-lg bg-accent/20">
                    <Code2 className="w-5 h-5 text-accent" />
                  </div>
                  {skillGroup.category}
                </h4>

                <div className="flex flex-wrap gap-3 relative z-10">
                  {skillGroup.items.map((skill, idx) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-semibold border border-accent/30 hover:border-accent/50 hover:bg-accent/20 transition-all group-hover:scale-105"
                      style={{ transitionDelay: `${idx * 30}ms` }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
