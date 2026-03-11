export default function ProfileCard(){
  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow hover:shadow-md smooth">
      <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">Img</div>
      <div>
        <div className="font-semibold">Mohamed</div>
        <div className="text-sm text-gray-600">Web Developer — JavaScript, Next.js, React, Tailwind</div>
      </div>
    </div>
  )
}
