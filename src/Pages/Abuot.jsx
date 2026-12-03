
import { Navigate, useNavigate } from 'react-router-dom'
import React from 'react'


const Abuot = () => {
    let navigate = useNavigate() 
  return (
    <div>
        <h1 className='bg-amber-950 text-3xl text-amber-50 h-20'>Page Name Abuot</h1>


        <div className=' bg-amber-500 h-screen  flex justify-center items-center'>
        <button onClick={()=>
            navigate ("/")
        } className='h-10 bg-blue-600 w-40 rounded-2xl '>
            Go to Home
        </button>


      
    </div>
      
    </div>
  )
}

export default Abuot
