import React from 'react'
import ComponentHeader from '../../Componenets/Header/ComponenetHeader'
import { Categoryies, Footer, GetInTouch, Testimonial, TrustedCare } from '../../Componenets'
import {  HomeBnner6, HomeBnner7, SubHea, SubHea1, SubHea2 } from '../../assets'
import { FaCircleChevronRight } from 'react-icons/fa6'
import { FaLongArrowAltRight } from 'react-icons/fa'
import DoctorOne from '../../Componenets/doctorOne/DoctorOne'

const Doctors    = () => {

 
  // Array of objects for 6 unique service cards
 
  return (
   <>
   <ComponentHeader/>
  <main className='custom-padding flex items-center   bg-cover bg-center bg-no-repeat min-h-[50dvh] '
  style={{ backgroundImage: `url(${HomeBnner6})` }}>

<div className=' flex flex-col   gap-6    justify-center'>
  <h3 className='text-xl md:text-2xl  text-dark-blue'>Home / Doctors</h3>
        <h2 className='text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-dark-blue max-w-5xl'>
        Our Doctors
        </h2>
        </div>

  </main>

  <TrustedCare/>
  <DoctorOne/>






  <Testimonial/>
  <GetInTouch/>
  <Footer/>
  
   </>
  )
}

export default Doctors