import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

import { Link } from 'react-router-dom'
import axios from "axios";

const Courses = () => {
const [book,setBook]=useState([]);

useEffect(()=>{
  const getBook=async()=>{
  try{


const res=await axios('http://localhost:4000/book');

setBook(res.data)
}


catch(error){
   console.log(error)
}}
getBook();




},[])



  return (
    <>
      <Navbar/>
      <div className=' md:mx-auto  p-5  md:w-full h-full'>
    <div className='p-2  mt-20 ms-auto md:w-full text-center'>
    <h1 className='font-bold text-2xl mb-2 '>Free offered courses</h1>
    <p className='text-lg'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
    Veritatis fugiat incidunt possimus accusamus, odit praesentium obcaecati esse eaque quis porro.
    Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
        Cupiditate nostrum fugit voluptatibus! Enim, esse culpa! Lorem ipsum dolor 
        sit amet consectetur adipisicing elit. Amet veniam iste inventore deserunt 
        blanditiis et voluptatibus ea doloribus repellendus assumenda.</p>
      <Link to='/'> <button className='bg-pink-500 text-white font-bold p-2 w-[80px] mt-3 rounded-full'>{`<- Back`}</button> </Link> 
    </div>
    <div className='grid mt-12 md:grid-cols-4'>
    {book.map((item)=>(<div key={item.id} className='flex flex-col flex-wrap mt-8 items-center hover:scale-105 duration-200 p-5 w-[250px] shadow mx-auto rounded-md bg-gray-200'>
     <div className=''>

        <img src={item.image} alt="" className='w-[140px]'/>
     </div>
     <div className='flex gap-3 mt-3 mb-1 w-full mt-3 w-full'>
      <p className='font-bold'>{item.name}</p>
      <span className='bg-pink-500 px-3 font-sm-bold content-w max-w-[82px] max-h-[25px] text-center rounded-full text-center text-white shadow'>{item.category}</span>
     </div>
     <p className='text-lg'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eius, tempora.</p>
<div className='flex justify-between w-full items-center'>
    <p className='text-black bg-green-200 w-8 text-center font-bold h-6'>{item.price}</p>
    <button className='border-2 outline-none font-bold cursor-pointer bg-slate-300 rounded-md p-1'>Buy now</button>
  
</div>

     </div>

))}
   

</div>
    </div>
      <Footer />
    </>
  )
}

export default Courses
