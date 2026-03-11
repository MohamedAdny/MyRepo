import Hero from '../components/Hero'
import About from '../components/About'
import Projects from '../components/Projects'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <div className="max-w-6xl mx-auto px-6">
        <About />
        <Projects />
        <Contact />
      </div>
    </>
  )
}
