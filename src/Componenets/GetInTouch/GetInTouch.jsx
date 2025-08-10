import React from 'react'
import { CiLocationOn, CiMail } from 'react-icons/ci'
import { IoMdTime } from 'react-icons/io'
import { IoCallOutline } from 'react-icons/io5'
import { MdAddCall } from 'react-icons/md'

const GetInTouch = () => {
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
  return (
    <>
    <section className='custom-padding py-10 '>
    <div className='flex flex-col items-center gap-3 '>
   <h2 className=' text-xl xl:text-4xl text-secondary-blue font-semibold font-space-grotesk '>Get in touch</h2>
   <h1 className='text-dark-blue font-semibold '>Contact</h1> 

   </div>
   <div className='grid md:grid-cols-2  lg:grid-cols-4 gap-20 py-10  '>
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
    </section>
    </>
  )
}

export default GetInTouch