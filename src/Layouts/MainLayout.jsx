import React from 'react'
import { Outlet } from 'react-router';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/footer/Footer.jsx';

function MainLayout() {
  return (
    <>
    <Navbar/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default MainLayout;
