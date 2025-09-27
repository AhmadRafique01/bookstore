import React from 'react'
import Navbar from '../components/Navbar';
import Banner from '../components/Banner';
import Footer from '../components/Footer';
import FreeCatagroy from '../components/FreeCatagroy';
const Home = ({modelHandle}) => {
  return (
  <>
  <Navbar modelHandle={modelHandle}></Navbar>
<Banner></Banner>
<FreeCatagroy></FreeCatagroy>
<Footer></Footer>
  </>
  )
}

export default Home
