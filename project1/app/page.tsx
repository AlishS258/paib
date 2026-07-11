import React from 'react'

const Page = () => {
  return (
    <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen flex items-center justify-center">
      {/* Main Card Container */}
      <div className="flex flex-col items-center gap-6 p-7 md:flex-row md:gap-8 rounded-2xl bg-white dark:bg-gray-800 shadow-md">
        
        {/* Image Box */}
        <div>
          {/* Note: changed src to "/img/picture.png" to match your folder */}
       <img 
  className="size-48 object-cover shadow-xl rounded-md" 
  alt="Alishba Azhar" 
  src="/picture.jpeg" // 👈 Changed to lowercase .png
/>
        </div>
        
        {/* Text Container - Changed to flex-col so items stack vertically */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="text-2xl font-bold text-gray-900 dark:text-white">Alishba Azhar</span>
          <span className="font-medium text-sky-500">The AI Enthusiast</span>
          <span className="flex gap-2 font-medium text-gray-500 dark:text-gray-400 text-sm mt-1">
            <span>June 16</span>
            <span>·</span>
            <span>2026</span>
          </span>
        </div>

      </div>
    </div>
  )
}

export default Page