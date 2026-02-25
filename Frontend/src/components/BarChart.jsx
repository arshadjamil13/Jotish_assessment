import React from 'react'
import {BarChart, Bar,XAxis,YAxis,Tooltip,CartesianGrid,ResponsiveContainer} from "recharts" 
import { useEmployees } from '../context/employeeContext'

function Barchart() {
    const {employees} = useEmployees()
    const chartData = employees.slice(0, 10).map(emp => ({
    name: emp[0],
    salary: Number(emp[5].replace(/[$,]/g, ""))
  }));
  return (
    <div className="w-full h-[500px] p-6 bg-white rounded-2xl shadow-md">
      <h2 className="text-xl font-bold mb-4 text-center">
        Top 10 Employee Salaries
      </h2>

      <ResponsiveContainer width="100%" height="80%">
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" hide />
          <YAxis />
          <Tooltip />
          <Bar dataKey="salary" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default Barchart
