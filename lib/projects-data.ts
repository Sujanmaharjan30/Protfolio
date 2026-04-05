export interface Project {
  id: string
  title: string
  description: string
  type: 'react' | 'typescript'
  technologies: string[]
  githubUrl: string
  liveUrl?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Global IME Bank Clone',
    description: 'A responsive banking website clone built with React showcasing modern UI/UX practices with interactive components and smooth animations.',
    type: 'react',
    technologies: ['React', 'CSS', 'JavaScript', 'Responsive Design'],
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    id: '2',
    title: 'Citizen Bank Clone',
    description: 'Professional banking interface clone featuring account management, transaction history, and secure login functionality with React.',
    type: 'react',
    technologies: ['React', 'Tailwind CSS', 'React Router', 'State Management'],
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    id: '3',
    title: 'TypeScript Utilities Library',
    description: 'Comprehensive utility library built with TypeScript providing reusable functions, type definitions, and helper methods for common development tasks.',
    type: 'typescript',
    technologies: ['TypeScript', 'Node.js', 'NPM', 'ESLint'],
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    id: '4',
    title: 'Data Processing Tool',
    description: 'A powerful TypeScript-based tool for processing and transforming large datasets with type safety and performance optimization.',
    type: 'typescript',
    technologies: ['TypeScript', 'Node.js', 'Data Processing', 'Performance'],
    githubUrl: 'https://github.com',
    featured: false,
  },
  {
    id: '5',
    title: 'API Integration Project',
    description: 'TypeScript project demonstrating best practices for API integration, error handling, and data validation with robust testing.',
    type: 'typescript',
    technologies: ['TypeScript', 'REST API', 'Testing', 'Error Handling'],
    githubUrl: 'https://github.com',
    featured: false,
  },
  {
    id: '6',
    title: 'Base Dashboard',
    description: 'Base Dashboard built with TypeScript and Tailwind CSS',
    type: 'typescript',
    technologies: ['TypeScript', 'Tailwind CSS', 'Next.js'],
    githubUrl: 'https://github.com/Sujanmaharjan30/Base-Dashboard',
    featured: false,
  },
  {
    id: '7',
    title: 'Zaptro',
    description: 'Zaptro is a platform to order clothes online ,Ornaments and other accessories',
    type: 'react',
    technologies: ['React', 'Tailwind CSS','JavaScript'],
    githubUrl: 'https://github.com/Sujanmaharjan30/Zaptro',
    featured: false,
  },
  {
    id: '8',
    title: 'Craftara',
    description: 'Caftara is a platform of old accecories and other items',
    type: 'typescript',
    technologies: ['TypeScript', 'Tailwind CSS','JavaScript'],
    githubUrl: 'https://github.com/Saurabh-Paudel/craftara',
    featured: false,
  },
]

export const projectTypes = [
  { id: 'all', label: 'All Projects' },
  { id: 'react', label: 'React' },
  { id: 'typescript', label: 'TypeScript' },
]
