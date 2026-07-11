import React from 'react'

const Page = () => {
  return (
    <div>
      <div className="md:flex bg-white rounded-lg p-6">
        <img 
          className="h-16 w-16 md:h-24 md:w-24 rounded-full mx-auto md:mx-0 md:mr-6" 
          src="pic.jpeg" 
          alt="Alishba Azhar"
        />
        <div className="text-center md:text-left">
          <h2 className="text-lg font-semibold text-gray-900">Alishba Azhar</h2>
          <div className="text-purple-500">AI Enthusiast</div>
          <div className="text-gray-600">alishazhar071@gmail.com</div>
          <div className="text-gray-600">(555) 765-4321</div>
        </div>
      </div>
    </div>
  )
}

export default Page