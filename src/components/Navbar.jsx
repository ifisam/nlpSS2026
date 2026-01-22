import React from 'react'

const nav = [
  { label: 'Home', href: '#home' },
  { label: 'Syllabus', href: '#syllabus' },
  { label: 'Assignments', href: '#assignments' },
  { label: 'Project', href: '#project' },
  { label: 'Resources', href: '#resources' }
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#007AC3] backdrop-blur transition-colors duration-300">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="#home" className="group flex items-baseline gap-3">
          <span className="font-heading text-lg font-semibold tracking-tight text-white transition-opacity group-hover:opacity-90">
            Natural Language Processing
          </span>
          <span className="hidden text-sm text-blue-100 sm:inline">Summer 2026</span>
        </a>

        <ul className="flex flex-wrap items-center gap-2 text-sm">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-md px-3 py-2 text-white/90 transition-all duration-200 hover:bg-white/20 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/50"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
