"use client"
import Link from 'next/link'

export default function Navbar(){
  return (
    <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur z-40 shadow-sm">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-xl font-semibold">Mohamed</div>
        <ul className="hidden md:flex gap-6 items-center text-sm">
          <li><a href="#home" className="hover:text-primary smooth">Home</a></li>
          <li><a href="#about" className="hover:text-primary smooth">About</a></li>
          <li><a href="#projects" className="hover:text-primary smooth">Projects</a></li>
          <li><a href="#contact" className="hover:text-primary smooth">Contact</a></li>
        </ul>
      </nav>
    </header>
  )
}
