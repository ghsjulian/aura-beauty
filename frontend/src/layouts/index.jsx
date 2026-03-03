import React from 'react'
import { Outlet } from 'react-router-dom'
import "../styles/app.layouts.css"
import Header from "./Header"
import Footer from "./Footer"


const index = () => {
  return (
    <>
    <Header/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default index