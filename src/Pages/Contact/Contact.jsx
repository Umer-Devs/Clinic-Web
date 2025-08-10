import React from 'react'
import ComponentHeader from '../../Componenets/Header/ComponenetHeader'
import { Categoryies, ContactForm, Footer, GetInTouch, Testimonial, TrustedCare } from '../../Componenets'
import {  HomeBnner6, HomeBnner7, SubHea, SubHea1, SubHea2 } from '../../assets'
import { CiLocationOn, CiMail } from 'react-icons/ci'
import { IoMdTime } from 'react-icons/io'
import { IoCallOutline } from 'react-icons/io5'
import { MdAddCall } from 'react-icons/md'

const Contact    = () => {
    let data =[{
        icon: <IoCallOutline size={50} className="text-secondary-blue" />,
        title: "Emergency",
        detail: "(237) 681-812-255",
        detailOne: "(237) 666-331-894",
        value :false,
    
    },
    {
        icon: <CiLocationOn size={50} className="text-secondary-blue" />,
        title: "Location",
        value :true,
        detail: "0123 Some place",
        detailOne: "9876 Some country",
    
    },
    {
        icon: <CiMail size={50} className="text-secondary-blue" />,
        title: "Email",
        value :false,
        detail: "fildineeesoe@gmil.com",
        detailOne: "myebstudios@gmail.com",
    
    },
    {
        icon: <IoMdTime size={50} className="text-secondary-blue" />,
        title: "Working Hours",
        detail: "Mon-Sat 09:00-20:00",
        detailOne: "Sunday Emergency only",
        value :false,
    
    },
    ]
 
  // Array of objects for 6 unique service cards
 
  return (
   <>
   <ComponentHeader/>
  <main className='custom-padding flex items-center   bg-cover bg-center bg-no-repeat min-h-[50dvh] '
  style={{ backgroundImage: `url(${HomeBnner6})` }}>

<div className=' flex flex-col   gap-6    justify-center'>
  <h3 className='text-xl md:text-2xl  text-dark-blue'>Home / Contact</h3>
        <h2 className='text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-dark-blue max-w-5xl'>
        Our Contacts
        </h2>
        </div>

  </main>
  <iframe
  className='mt-[4%] my-16 '
        title="Google Map"
        width="100%"
        height="400px"
        frameBorder="0"
        style={{ border: 0 }}
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.837130857754!2d77.2129123150816!3d28.5728599824398!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2daa9eb4d0b%3A0x717971125923e5d!2sIndia%20Gate!5e0!3m2!1sen!2sin!4v1621234567890!5m2!1sen!2sin"
        allowFullScreen
      ></iframe>
  <section className=' custom-padding  mt-[4%] py-16'>
   <div className='flex flex-col gap-2 '>
   <h2 className='text-secondary-blue font-semibold tracking-wider text:xl md:text-3xl'>Get in touch</h2>
   <h1 className='text-dark-blue font-bold '>Contact</h1>
   </div>
   <div className='grid lg:grid-cols-2 gap-8 '>
  <form action="" className='bg-dark-blue p-8 flex flex-col justify-between rounded-sm'>
<div className='grid md:grid-cols-2 border-b-1 border-white p-2'>
<input type="text" className='border-l-1 px-2 outline-none text-white' placeholder='Name' />
<input type="email" className=' px-2 border-l-1 outline-none text-white' placeholder='Email' />
</div>
<div className='p-4 border-b-1 border-white'>
 <input type="text" placeholder='Subject' className='text-white' />
</div>
<textarea className='w-full h-50 mb-4 p-4 text-white border' placeholder='Message '></textarea>
<button className='bg-primary-light text-dark-blue py-3 w-full'> Submit</button>
  </form>
  <div className='grid  grid-cols-2   gap-10   '>
    {data.map((value,i)=>{
        return(
            <div key={i} className={` p-8 rounded-md flex flex-col gap-2 ${value.value ? 'bg-dark-blue text-primary-light' : 'bg-primary-light text-dark-blue'} `}>
           <span>{value.icon}</span>
            <h2 className='text-xl font-bold '>{value.title}</h2>
            <p className=''>{value.detail}</p>
            <p className=''>{value.detailOne}</p>
        
            </div>
        )
    })}
   
    
   </div>
   </div>

  </section>

  





  
  
  <Footer/>
  
   </>
  )
}

export default Contact