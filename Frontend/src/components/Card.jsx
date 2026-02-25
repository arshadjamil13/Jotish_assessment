import React from 'react'
import { useNavigate } from 'react-router-dom'
import DP from "/DP.webp"

function Card({data}) {
    const navigate = useNavigate()
  return (
   <div
  className="cursor-pointer flex items-center gap-4 p-4 
             bg-white/90 backdrop-blur-sm 
             rounded-2xl shadow-md 
             hover:shadow-xl hover:-translate-y-1 
             border border-gray-100 hover:border-blue-200
             transition duration-300 ease-in-out"
  onClick={() => navigate(`/employee/${data[3]}`)}
>
  <img
    src={DP}
    alt="image"
    className="w-14 h-14 rounded-full object-cover 
               border-2 border-blue-100 
               shadow-sm"
  />

  
  <div className="flex flex-col">
    <h3 className="text-lg font-semibold text-gray-800 tracking-wide">
      {data[0]}
    </h3>
    <p className="text-sm text-gray-500 font-medium">
      {data[1]}
    </p>
  </div>
</div>
  )
}

export default Card
