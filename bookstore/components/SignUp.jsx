import React from 'react'
import Navbar from './Navbar'

const SignUp = () => {
  return (

    <>
    <div className='fixed top-0 '> <Navbar/></div>
 
    <div className='flex flex-col max-w-[400px] justify-between mx-auto mt-[200px]  shadow border-2 p-6'>
        <h1 className='font-bold text-xl'>signup Page</h1>
     <div className='mt-2'>
        <label htmlFor="" className='font-bold text-[18px]' >username</label>
        <input className='w-full p-2 border' type="text" placeholder='username' />
     </div>
       
     <div className='mt-2'>
        <label htmlFor="" className='font-bold text-[18px]'>Email</label>
        <input  className='w-full p-2 border' type="text" placeholder='email' />
     </div>
     <div className='mt-2'>
        <label htmlFor="" className='font-bold text-[18px] '>Password</label>
        <input  className='w-full p-2 border' type="text" placeholder='password' />
     </div>
     <button className='mt-3 p-2 bg-pink-600 text-white' >Sign up</button>
      
    </div>
    </>
  )
}

export default SignUp
