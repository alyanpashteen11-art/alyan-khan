import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './Pages/Login'
import Abuot from './Pages/Abuot'
import Register from './Pages/Register'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='Abuot' element={<Abuot/>}/>
        <Route path='Register' element={<Register/>}/>
      </Routes>


      </BrowserRouter>
      





      
    </div>
  )
}

export default App
