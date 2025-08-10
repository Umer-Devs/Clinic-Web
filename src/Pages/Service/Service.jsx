import React from 'react'
import ComponentHeader from '../../Componenets/Header/ComponenetHeader'
import { Categoryies, Footer, GetInTouch, Testimonial, TrustedCare } from '../../Componenets'
import {  HomeBnner6, HomeBnner7, SubHea, SubHea1, SubHea2 } from '../../assets'
import { FaCircleChevronRight } from 'react-icons/fa6'
import { FaLongArrowAltRight } from 'react-icons/fa'

const Service = () => {

 
  // Array of objects for 6 unique service cards
  const services = [
    {
      title: "Free Checkup",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing Quisque placerat Convallis feli"
    },
    {
      title: "Cardiology Consultation",
      description: "Expert heart care with advanced diagnostic tools and personalized treatment plans"
    },
    {
      title: "Neurology Screening",
      description: "Comprehensive brain health assessments for early detection and management"
    },
    {
      title: "Pediatric Care",
      description: "Gentle and thorough health checkups tailored for children of all ages"
    },
    {
      title: "Orthopedic Evaluation",
      description: "Specialized care for bones and joints to ensure mobility and strength"
    },
    {
      title: "Dental Checkup",
      description: "Complete oral health exams to keep your smile bright and healthy"
    }
  ]
  return (
   <>
   <ComponentHeader/>
  <main className='custom-padding flex items-center   bg-cover bg-center bg-no-repeat min-h-[50dvh] '
  style={{ backgroundImage: `url(${HomeBnner6})` }}>

<div className=' flex flex-col   gap-6    justify-center'>
  <h3 className='text-xl md:text-2xl  text-dark-blue'>Home / Services</h3>
        <h2 className='text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-dark-blue max-w-5xl'>
        Our Services
        </h2>
        </div>

  </main>

 <section className='custom-padding py-12 mt-[4%] flex justify-center'>
    <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl'>
    {services.map((service, index) => (
          <div key={index}>
            <img src={SubHea1} className='w-full' alt={service.title} />
            <div className='p-2 py-12 sahdow-lg relative'>
              <h3 className='text-xl md:text-2xl text-dark-blue font-semibold'>{service.title}</h3>
              <p>{service.description}</p>
              <img className='absolute -top-4 right-1' src={SubHea2} alt="" />
              <button className='flex items-center gap-3 text-secondary-blue'>
                Learn More <FaLongArrowAltRight />
              </button>
            </div>
          </div>
        ))}

    </div>


 </section>





  <Testimonial/>
  <TrustedCare/>
  <GetInTouch/>
  <Footer/>
  
   </>
  )
}

export default Service