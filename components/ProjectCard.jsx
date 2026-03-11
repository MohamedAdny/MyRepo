export default function ProjectCard({title, description, tech}){
  return (
    <div className="bg-white rounded-lg shadow p-6 hover:shadow-md smooth">
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="mt-2 text-gray-600">{description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {tech.map((t)=> (
          <span key={t} className="text-xs bg-gray-100 px-2 py-1 rounded">{t}</span>
        ))}
      </div>
      <div className="mt-4">
        <button className="px-4 py-2 bg-primary text-white rounded hover:bg-blue-600 smooth">View Project</button>
      </div>
    </div>
  )
}
