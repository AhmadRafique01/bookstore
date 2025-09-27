import React, { useState } from 'react'

import { Link } from 'react-router-dom'


const Login = ({modelHandle}) => {
  const [model,setmodel]=useState();
const handleClick=()=>{
  setmodel(false);
modelHandle(model);
}

const hanldeClose=()=>{
  setmodel(false);
  modelHandle(model);
}
  return (
    <div>
      <div className='fixed w-screen h-screen'>

     
      <div className='bg-slate-700 z-60 absolute top-[300px] left-[150px] md:top-[300px] md:left-[500px] 
      p-4 rounded shadow flex flex-col md:w-[500px] justify-between'>
<button className='bg-slate-200 rounded text-center mr-2 absolute right-3 w-8' onClick={hanldeClose}>X</button> 
      <div >
        <h1 className='text-center font-bold text-xl w-full text-white'>Login</h1>
        <label htmlFor=""  className='text-white font-bold'>Email</label>
        <input  className='w-full mt-2 h-12 p-3' type='email' placeholder='email'></input>
        <label htmlFor="" className='text-white font-bold'>Password</label>
        <input  className='w-full mt-2 h-12 p-3'  type='password' placeholder='password'></input>

        </div>
        <div className=' flex m-3 justify-between items-center'>
          <button className='bg-pink-500 text-white p-2 h-10 text-center rounded-full uppercase'>Sign in</button>
          <p className='text-white'>not Registerd? <Link to='/signup' onClick={handleClick}><span className='text-blue-300'>Sign Up</span> </Link></p>
        </div>
      </div>
       
      </div>
    </div>
  )
}

export default Login
