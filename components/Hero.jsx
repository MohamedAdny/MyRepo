import Link from 'next/link'

export default function Hero(){
  return (
    <section id="home" className="pt-28 pb-16 bg-gradient-to-r from-white to-gray-100">
      <div className="max-w-6xl mx-auto px-6 flex flex-col-reverse lg:flex-row items-center gap-10">
        <div className="flex-1">
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight">Hi, I'm Mohamed – Web Developer</h1>
          <p className="mt-4 text-lg text-gray-700">I build modern web applications using Next.js, React, and Tailwind CSS — focused on performance and clean UX.</p>
          <a href="#projects" className="inline-block mt-6 px-5 py-3 bg-primary text-white rounded-md hover:bg-blue-600 smooth">View My Projects</a>
        </div>
        <div className="flex-1">
          <div className="w-full h-56 bg-gray-200 rounded-lg shadow-md flex items-center justify-center">
            <div className="text-gray-500">Profile image placeholder</div>
          </div>
        </div>
      </div>
    </section>
  )
}
