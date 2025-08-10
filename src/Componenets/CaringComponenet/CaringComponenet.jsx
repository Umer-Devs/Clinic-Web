import React from 'react'
import { FaHeartbeat } from 'react-icons/fa'

const CaringComponenet = () => {
    let data = [
        "Neurology",
        "Cardiology",
        "Orthopedics",
        "Pediatrics",
        "Dermatology",
        "Gastroenterology",
        "Urology",
        "Ophthalmology",
        "Endocrinology",
        "Psychiatry",
        "Radiology",
        "Oncology",
        
        
    ]
  return (
    <>
    <section className=' custom-padiing py-10 mt-[4%] custom-padding '>
   <div className='flex flex-col items-center'>
   <h2 className=' text-xl xl:text-4xl text-secondary-blue font-semibold font-space-grotesk '>Always Caring</h2>
   <h1 className='text-dark-blue font-semibold '>Our Specialties</h1> 

   </div>
   <div className='grid sm:grid-cols-2 lg:grid-cols-4 py-10 '>
    {
        data.map((items,index)=>{
            return(

    <div key={index} className='p-8 border border-gray-400 m-2 hover:bg-dark-blue transition-all rounded-md hover:text-white flex flex-col gap-3 items-center '>
    <FaHeartbeat size={90} className='text-secondary-blue' />
    <h2 className='text-2xl '>{items}</h2>
    </div>
            )
        })
    }

   </div>
    </section>
    </>
  )
}

export default CaringComponenet