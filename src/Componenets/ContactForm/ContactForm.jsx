import React from 'react'
import { HomeBnner5 } from '../../assets'
import { CiLocationOn, CiMail } from 'react-icons/ci'
import { IoMdTime } from 'react-icons/io'
import { IoCallOutline } from 'react-icons/io5'
import { MdAddCall } from 'react-icons/md'

const ContactForm = () => {
 
    return (
        <>
    <section className='custom-padding  py-20 mt-[4%] bg-no-repeat bg-cover bg-center  grid md:grid-cols-2'
    style={{ backgroundImage: `url(${HomeBnner5})` }} >
  <div className='flex flex-col justify-center gap-4 '>
    <h1 className='font-bold text-secondary-blue'>Book an Appointment</h1>
    <p className='text-white '>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Veniam officiis officia perferendis quibusdam amet nesciunt ad unde voluptatibus dolor optio repellendus sed a assumenda id harum, consectetur quod eaque beatae. Excepturi consectetur dolorem exercitationem magni debitis facilis impedit possimus placeat?
    </p>
  </div>
  <div className='flex justify-end mt-12 sm:mt-0  '>
<form className='bg-dark-blue max-w-xl rounded-md   '>
   <div className='grid md:grid-cols-2 text-white  border-b-1  border-gray-400' >
    <input type="text" className='bg-transparent outline-none border-r-1 border-gray-400  p-3 ' placeholder='Name' />
    <input type="text" className='bg-transparent outline-none  p-3 ' placeholder='Gender' />
   </div>
   <div className='grid md:grid-cols-2 text-white  border-b-1   border-gray-400' >
    <input type="email" className='bg-transparent outline-none border-r-1 border-gray-400  p-3 ' placeholder='Email' />
    <input type="number" className='bg-transparent outline-none  p-3 ' placeholder='Phone' />
   </div>
   <div className='grid md:grid-cols-2 text-white  border-b-1   border-gray-400' >
   <input
  type="date"
  className="bg-transparent outline-none border-r border-gray-400 p-3 text-white [color-scheme:light]"
  placeholder="Date"
/>
<input
  type="time"
  className="bg-transparent outline-none p-3 text-white [color-scheme:light]"
  placeholder="Time"
/>

   </div>
   <div className='grid md:grid-cols-2 text-white  border-b-1   border-gray-400' >
   <input
  type="text"
  className="bg-transparent outline-none border-r border-gray-400 p-3 text-white [color-scheme:light]"
  placeholder="Doctor"
/>
<input
  type="text"
  className="bg-transparent outline-none p-3 text-white [color-scheme:light]"
  placeholder="Department"
/>

   </div>
   <div className='p-3'>
    <textarea name="" id="" placeholder='Message'  className='text-white w-full outline-none h-30 ' cols={54} ></textarea>
   </div>
   <div>
    <button className='bg-primary-light text-dark-blue rounded- p-3 text-lg  cursor-pointer w-full '>Submit</button>
   </div>
</form>
  </div>

    </section>

        </>
  )
}

export default ContactForm