import React from 'react'
import ComponentHeader from '../../Componenets/Header/ComponenetHeader'
import { Categoryies, Footer, GetInTouch, Testimonial, TrustedCare } from '../../Componenets'
import { HomeBnner6, HomeBnner7 } from '../../assets'
import { FaCircleChevronRight } from 'react-icons/fa6'

const About = () => {
  let dataOne =[
    "A Passion for Healing",
    "5-Star Care",
    "All our best",
    "Always Caring",
    "Believe in Us",
    "A Legacy of Excellence",
  ]
  return (
   <>
   <ComponentHeader/>
  <main className='custom-padding flex items-center   bg-cover bg-center bg-no-repeat min-h-[50dvh] '
  style={{ backgroundImage: `url(${HomeBnner6})` }}>

<div className=' flex flex-col   gap-6    justify-center'>
  <h3 className='text-xl md:text-2xl  text-dark-blue'>Home / About</h3>
        <h2 className='text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-dark-blue max-w-5xl'>
        About us
        </h2>
        </div>

  </main>
  <section className='grid md:grid-cols-2 gap-16 mt-[4%] py-10 custom-padding  '> 
    <div className='flex justify-center'>
      <img src={HomeBnner7} alt="" />
    </div>
    <div>
      <h2 className='text-xl md:text-3xl tracking-wider text-secondary-blue font-semibold'>Welcome to Hospital name</h2>
      <h1 className='font-bold text-dark-blue'>Best Care for Your
      Good Health</h1>
      <ul className="grid grid-cols-2 gap-4  my-4 ">
        {
          dataOne.map((item,i)=>{
            return(

              <li key={i} className='flex items-center gap-3  '><FaCircleChevronRight className="text-secondary-blue" /><p>{item}</p></li>
            )
          })
        }
      </ul>
      <p className='my-4 '>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque placerat scelerisque tortor ornare ornare. Quisque placerat scelerisque tortor ornare ornare Convallis felis vitae tortor augue. Velit nascetur proin massa in. Consequat faucibus porttitor enim et.</p>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque placerat scelerisque tortor ornare ornare. Quisque placerat scelerisque tortor ornare ornare Convallis felis vitae tortor augue. Velit nascetur proin massa in. Consequat faucibus porttitor enim et.</p>
    </div>


  </section>
  <Testimonial/>
  <TrustedCare/>
  <GetInTouch/>
  <Footer/>
  
   </>
  )
}

export default About