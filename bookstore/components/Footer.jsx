import React from 'react'

const Footer = () => {
  return (
    <div className='flex justify-around mt-5 bg-slate-700 p-3 items-center'>
      <p className='text-slate-300 font-bold  text-2xl'>Book Store</p>
      <ul>
        <li className='text-xl text-slate-300'>ABout us</li>
        <li className='text-xl text-slate-300'>store</li>
        <li className='text-xl text-slate-300'>contact us</li>
        <li className='text-xl text-slate-300'>categories</li>
      </ul>
    </div>
  )
}

export default Footer;
