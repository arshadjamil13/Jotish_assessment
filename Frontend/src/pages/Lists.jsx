import React, { useEffect } from 'react'
import Card from '../components/Card'
import { useEmployees } from '../context/employeeContext'
import { useNavigate } from 'react-router-dom'

function Lists() {
  const navigate = useNavigate()
    const {fetchEmployees,employees,loading,error} = useEmployees()
    function handleVisulaize(){
      navigate("/visuals")
    }
    useEffect(()=>{
        fetchEmployees()
    },[])
    if(loading) return <p>Loading ...</p>
    if(error) return <p>Error Occurred</p>
  return (
   <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-blue-100 flex flex-col items-center py-10">
  
  <div className="w-full max-w-3xl bg-white shadow-lg rounded-lg p-6 space-y-6">
    
    <h3 className="text-2xl font-bold text-center text-gray-800">
      Employee Lists
    </h3>

    <button
      className="w-[500px] bg-blue-500 text-white py-2 rounded-lg font-semibold mx-27
                 hover:bg-blue-600 transition duration-300 shadow-md 
                 hover:shadow-lg active:scale-95"
      onClick={handleVisulaize}           
    >
      Visualize Employee Details
    </button>

    <div className="space-y-4">
      {employees.map((Data) => (
        <div
          key={Data[3]}
          className="bg-gray-50 border border-gray-200 rounded-lg 
                     hover:shadow-md hover:bg-blue-50 
                     transition duration-300 cursor-pointer"
        >
          <Card data={Data} />
        </div>
      ))}
    </div>

  </div>

</div>
  )
}

export default Lists
