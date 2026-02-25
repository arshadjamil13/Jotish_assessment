import { useState } from 'react'
import Login from './pages/Login'
import Lists from './pages/Lists'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Details from './pages/Details'
import Preview from './pages/Preview'
import Visuals from './pages/Visuals'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter >
      <Routes>
        <Route path="/" element={<Login />}/>
        <Route path='/lists' element={<Lists />} />
        <Route path='/employee/:id' element={<Details />} />
        <Route path='/preview' element={<Preview />} />
        <Route path='/visuals' element={<Visuals />} />
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
