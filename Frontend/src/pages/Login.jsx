import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'


function Login() {
    const navigate = useNavigate()
    

    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const [loading,setLoading] = useState(false)
    const[error,setError] = useState("")

     function handleSubmit(e){
        e.preventDefault();

        setLoading(true);
        setError("");

        if (email === "testuser" && password === "Test123") {
          navigate("/lists");
        } else {
          setError("Incorrect Credentials");
        }

        setLoading(false);
    }

  return (
     <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form 
        onSubmit={handleSubmit} 
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md flex flex-col gap-4"
      >
        <h2 className="text-2xl font-bold text-center">Sign In</h2>

        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button 
          type="submit" 
          disabled={loading}
          className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition cursor-pointer" 
        >
          Sign In
        </button>
      </form>
    </div>
  )
}

export default Login
