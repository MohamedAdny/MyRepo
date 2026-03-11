import ProjectCard from './ProjectCard'

const projects = [
  { title: 'Car Rental Website', description: 'Responsive car rental platform with booking flows and filterable listings.', tech: ['Next.js','Tailwind','React'] },
  { title: 'AI Chatbot UI', description: 'Clean chat interface for AI interactions, real-time messaging and history.', tech: ['React','API','WebSocket'] },
  { title: 'Study Platform', description: 'Course management and study resources with progress tracking.', tech: ['Next.js','Tailwind','Prisma'] }
]

export default function Projects(){
  return (
    <section id="projects" className="mt-16">
      <h2 className="text-2xl font-semibold">Projects</h2>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(p => (
          <ProjectCard key={p.title} title={p.title} description={p.description} tech={p.tech} />
        ))}
      </div>
    </section>
  )
}
