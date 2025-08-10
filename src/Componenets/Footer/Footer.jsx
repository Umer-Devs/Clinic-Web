import React from 'react'
import { FaFacebook, FaInstagram, FaLinkedinIn, FaTelegramPlane, FaYoutube } from 'react-icons/fa'

const Footer = () => {
  return (
    <>
    <footer className='  py-10   custom-padding bg-dark-blue  '>
       <div className='  grid mb-6  md:grid-cols-2   lg:grid-cols-4 '>
       <div>
            <h2 className='text-xl sm:text-5xl font-bold  text-primary-light mb-6 '>MEDICAL</h2>
            <p className='text-white '>Leading the Way in  <br />Medical
            Execellence, Trusted Care.</p>
        </div>
<div className='text-white '>
    <h2 className='text-2xl  mb-6 '>Important Links</h2>
    <p className='mb-2' >Appointment</p>
    <p className='mb-2' >Doctors</p>
    <p className='mb-2' >Services</p>
    <p className='mb-2' >About Us</p>
</div>
<div className='text-white '>
    <h2 className='text-2xl mb-6 '>Contact Us</h2>
    <p className='mb-2 '>Call: (237) 681-812-255</p>
    <p className='mb-2 '>Email: fildineesoe@gmail.com</p>
    <p className='mb-2 '>Address: 0123 Some place</p>
    <p className='mb-2 '>Some country</p>
</div>
<div>
    <h2 className='text-2xl mb-6  text-white '>Newsletter</h2>
    <div className='max-w-sm  flex items-center  justify-between  p-2 bg-primary-light rounded-md w-full  text-dark-blue'>
    Enter your email address  <FaTelegramPlane size={30} className='text-dark-blue'/>
    </div>
</div>
       </div>
       <div className='h-[1px] bg-primary-light w-full '>

       </div>
     <div className='flex flex-col md:flex-row  justify-between items-center'>
     <div className='flex items-center gap-6 my-6  '>
        <div className='bg-primary-light w-12 h-12 rounded-full flex justify-center items-center  text-dark-blue '>
            <FaInstagram size={20}/>
        </div>
        <div className='bg-primary-light w-12 h-12 rounded-full flex justify-center items-center  text-dark-blue '>
            <FaFacebook size={20}/>
        </div>
        <div className='bg-primary-light w-12 h-12 rounded-full flex justify-center items-center  text-dark-blue '>
            <FaYoutube size={20}/>
        </div>
        <div className='bg-primary-light w-12 h-12 rounded-full flex justify-center items-center  text-dark-blue '>
            <FaLinkedinIn size={20}/>
        </div>
       </div>
       <div className='text-primary-blue'>
        terms & conditions | Privacy policy
       </div>
     </div>
    </footer>
    </>
  )
}

export default Footer