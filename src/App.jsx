import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Abuot from './Pages/Abuot'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='Abuot' element={<Abuot/>}/>
      </Routes>


      </BrowserRouter>
      





      
    </div>
  )
}

export default App
