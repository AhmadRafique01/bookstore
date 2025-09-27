import React, { useEffect, useState } from 'react'

import axios from 'axios';


const FreeCatagroy = () => {
    const [freebook,setFreebook]=useState([]);

    useEffect(()=>{
   const getBook=async()=>{
    try {
        const res=await axios("http://localhost:4000/book");
        const data=res.data.filter(data=>data.category==="free");
        setFreebook(data)
    } catch (error) {
        console.log(error);
    }



   }

getBook()
    },[])


    return(<>
    <div className=' p-5 mt-4 md:w-full'>
    <div className='p-2 m-3'>
    <h1 className='font-bold text-md mb-2 '>Free offered courses</h1>
    <p className='text-lg'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
        Cupiditate nostrum fugit voluptatibus! Enim, esse culpa!</p>
    </div>
    <div className='md:flex gap-3 shadow p-5  border-none'>
    {freebook.map((item)=>(<div key={item.id} className='flex flex-col items-center  hover:scale-105 duration-200 p-5 w-[250px] shadow mx-auto rounded-md bg-gray-200'>
     <div className=''>

        <img src={item.image} alt="" className='w-[140px]'/>
     </div>
     <div className='flex gap-2 mt-3 mb-1 w-full mt-3'>
      <p className='font-bold'>{item.name}</p>
      <span className='bg-pink-500 px-3 font-sm-bold w-12 rounded-full text-center text-white shadow'>{item.category}</span>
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
    </>
    
  )
}

export default FreeCatagroy
