import React from 'react'
import { Docter1, Docter2, Docter3,  } from '../../assets'
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa'

const TrustedCare = () => {
  // Array of objects with unique doctor details
  const doctors = [
    {
      name: "Dr. John Smith",
      specialty: "Neurology",
      image: Docter1
    },
    {
      name: "Dr. Sarah Johnson",
      specialty: "Cardiology",
      image: Docter2
    },
    {
      name: "Dr. Michael Lee",
      specialty: "Orthopedics",
      image: Docter3
    },
    {
      name: "Dr. Emily Brown",
      specialty: "Pediatrics",
      image: Docter1
    }
  ]

  return (
    <>
      <section className='mt-[4%] py-12 flex flex-col items-center custom-padding'>
        <div className='flex flex-col items-center gap-4 py-6 '>
          <h2 className=' text-xl md:text-3xl text-secondary-blue  '>Trusted Care</h2>
          <h1 className='text-dark-blue font-bold'>Our Doctors</h1>
        </div>
        <div className='grid md:grid-cols-2   lg:grid-cols-4 gap-6  md:gap-8 max-w-7xl  mx-auto '>
          {doctors.map((doctor, index) => (
            <div key={index}>
              <img src={doctor.image} alt={doctor.name} />
              <div className='text-dark-blue bg-primary-light flex flex-col items-center py-6'>
                <p className='text-dark-blue text-base'>{doctor.name}</p>
                <h2 className='text-xl font-bold tracking-wider'>{doctor.specialty}</h2>
                <div className='flex items-center gap-3'>
                  <div className='bg-primary-light w-8 h-8 rounded-full flex justify-center items-center text-dark-blue'>
                    <FaInstagram size={20}/>
                  </div>
                  <div className='bg-primary-light w-8 h-8 rounded-full flex justify-center items-center text-dark-blue'>
                    <FaFacebook size={20}/>
                  </div>
                  <div className='bg-primary-light w-8 h-8 rounded-full flex justify-center items-center text-dark-blue'>
                    <FaYoutube size={20}/>
                  </div>
                </div>
              </div>
              <button className='bg-dark-blue text-primary-light w-full py-3 cursor-pointer'>
                View Profile
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default TrustedCare