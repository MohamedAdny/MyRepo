export default function Footer(){
  return (
    <footer className="mt-16 border-t bg-white/60 backdrop-blur py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-gray-600">© {new Date().getFullYear()} Mohamed</div>
        <div className="flex gap-4">
          <a href="#" className="text-gray-600 hover:text-gray-800">GitHub</a>
          <a href="#" className="text-gray-600 hover:text-gray-800">LinkedIn</a>
        </div>
      </div>
    </footer>
  )
}
