import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { About, Contact, Doctors, Home, Service } from '../Pages'

const Router = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/service' element={<Service/>} />
        <Route path='/doctor' element={<Doctors/>} />
        <Route path='/contact' element={<Contact/>} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default Router