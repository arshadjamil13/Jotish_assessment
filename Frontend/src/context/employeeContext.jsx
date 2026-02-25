import { Children, createContext, useContext, useState } from "react";

const EmployeeContext = createContext()
export const useEmployees =()=>useContext(EmployeeContext)

export const EmployeeProvider = ({children})=>{
    const [employees , setEmployees] = useState([])
    const [loading,setLoading] = useState(false)
    const [error,setError] = useState(false)

    const fetchEmployees =async ()=>{
        if (employees.length > 0) return;
        setLoading(true)
        try{
            const res = await fetch(import.meta.env.VITE_EMPLOYEE_API,{
                method : "POST",
                headers :{
                    "Content-Type" : "application/json"
                },
                body : JSON.stringify({
                        username : "test" ,
                        password: "123456"
                    })
            })

            const Data = await res.json()
            console.log(Data)
            setEmployees(Data.TABLE_DATA.data)


        }catch(error){
            setError(true)
            setLoading(false)
            console.error("Error fetching employees",error)
        }finally{
            setLoading(false)
        }
    }
    return (
        <EmployeeContext.Provider value={{employees,loading,error,fetchEmployees}} >
            {children}
        </EmployeeContext.Provider>
    )
}