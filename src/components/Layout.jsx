import React from 'react'
import Header from './Header';
import { Outlet } from 'react-router-dom';
// import Footer from './Footer';
// import Navbar from './Navbar';

const Layout = () => {
  return (
    <>
    <Header/>
    <Outlet/>
    {/* <Navbar /> */}
    {/* <Footer/> */}
    
    </>
  )
}

export default Layout