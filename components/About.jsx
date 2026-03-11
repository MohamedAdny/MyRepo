import ProfileCard from './ProfileCard'

export default function About(){
  return (
    <section id="about" className="mt-16">
      <h2 className="text-2xl font-semibold">About</h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        <div className="md:col-span-2">
          <p className="text-gray-700">I'm a web developer skilled in JavaScript, Next.js, React, and Tailwind CSS. I focus on building performant, accessible, and responsive web applications with delightful UX.</p>
        </div>
        <div>
          <ProfileCard />
        </div>
      </div>
    </section>
  )
}
