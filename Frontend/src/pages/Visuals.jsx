import React from 'react'
import Barchart from '../components/BarChart'
import EmployeeMap from '../components/EmployeeMap'


function Visuals() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-indigo-100 p-8">

  <h1 className="text-4xl font-bold text-center text-gray-800 mb-10 tracking-wide">
    Employee Visual Dashboard
  </h1>

  <div className="max-w-7xl mx-auto space-y-10">

    
    <div className="bg-white/80 backdrop-blur-md 
                    rounded-3xl shadow-xl border border-gray-100 
                    p-6 hover:shadow-2xl transition duration-300">
      <Barchart />
    </div>

    
    <div className="bg-white/80 backdrop-blur-md 
                    rounded-3xl shadow-xl border border-gray-100 
                    p-6 hover:shadow-2xl transition duration-300">
      <EmployeeMap />
    </div>

  </div>
</div>
  )
}

export default Visuals
