
import React from 'react'
import { Navigate, useNavigate,} from 'react-router-dom'
import {  } from 'lucide-react'


const Home = () => {
    let navigate= useNavigate()

  return (
    <div>
    <h1 className='bg-amber-700 text-3xl text-amber-50 h-20'>Page Name Home</h1>

    <div className=' bg-gray-500 h-screen  flex justify-center items-center'>

        

        <button onClick={()=>
            navigate("/abuot")} className='h-10 bg-blue-600 w-40 rounded-2xl '>
            Go to Abuot
        </button>


      
    </div>
    </div>
  )
}

export default Home
