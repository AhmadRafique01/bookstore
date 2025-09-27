import React from 'react'
import bookImg from "../../public/book_shop.jpg.jpg"


const Banner = () => {
  return (
  <>
  <div className='flex items-center justify-around p-5  bg-slate-200'>
    <div className='flex flex-col mt-[100px]  w-[300px] text-center'>
<p className='font-bold text-2xl'> Hello,welcom everyone learn something new  <span className='text-pink-500'>everyDay here!!</span></p>
     <div className='mb-5 text-lg'>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
            Expedita reprehenderit natus odit molestias. Quidem, dolores.</p>
     </div>
     <input type="text" placeholder='type... ' className='w-150 mb-3 border-2 h-8 p-3 rounded outline-none'/>
     <button className='bg-pink-600 w-40 mx-auto h-8 rounded text-white uppercase'>Button</button>
    </div>
 

    <div className='mt-5'>
        <img src={bookImg} alt=""  className=' h-30 w-[300px] rounded shadow'/>
        </div>

  </div>
  
  </>
  )
}

export default Banner;
