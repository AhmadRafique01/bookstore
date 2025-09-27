import React, { useState } from 'react'
import { Link } from 'react-router-dom';
const Navbar = ({modelHandle}) => {

const [model,setModel]=useState(false)

const modelHandeler=()=>{
  setModel(true);
  modelHandle(model);
}
  return (
    <>
 
     <div className='bg-slate-500 flex justify-between px-7 py-4 fixed m-0 p-0 w-full items-center'>
      
      <div className=' p-3  font-bold text-lg bg-slate-50 rounded shadow'>
        Book <span className='text-slate-300'>Store</span>
      </div>

      <div  className='flex gap-3 '>
      <ul  className='flex gap-5 items-center text-white font-bold cursor-pointer'>
        <li>home</li>
       <Link to="/courses"> <li>courses</li> </Link>
        <li>books</li>
        <li>contact </li>
        <li>about</li>
        <input placeholder="search book..." type="text" name="" id="" className='w-170 h-10 font-base rounded text-black p-2 outline-none' />
     
      </ul>
    
      <button className='bg-white text-black rounded-md p-2 font-bold cursor-pointer' onClick={modelHandeler}>Sign In</button>


      </div>

      </div>
      </>
   
  )
}

export default Navbar;
