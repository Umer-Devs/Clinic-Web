import React from 'react'
import { CaringComponenet, Categoryies, ComponenetHeader, ContactForm, Footer, GetInTouch } from '../../Componenets'
import { HomeBnner, HomeBnner2, HomeBnner3, HomeBnner4 } from '../../assets'
import { FaBandAid, FaCircle, FaLongArrowAltRight, FaRegCalendarAlt } from 'react-icons/fa'
import { MdCalendarToday, MdMedicalServices } from 'react-icons/md';
import { BsCalendar } from 'react-icons/bs';
import { FaPeopleGroup } from 'react-icons/fa6';
import { IoCashOutline } from 'react-icons/io5';
import { GiBlood, GiHeartBeats } from 'react-icons/gi';





 const Home = () => {
  const appointments = [
    {
      title: 'Book an Appointment',
      bgColor: 'bg-dark-blue',
      textColor: 'text-white',
      Icon: FaRegCalendarAlt,
    },
    {
      title: 'Book an Appointment',
      bgColor: 'bg-primary-light',
      textColor: 'text-dark-blue',
      Icon: FaPeopleGroup,
    },
    {
      title: 'Book an Appointment',
      bgColor: 'bg-secondary-blue',
      textColor: 'text-white',
      Icon: IoCashOutline,
    },
  ];
 
  
  return (
    <>
    {/* header one  */}
<ComponenetHeader/>
{/* main section  */}
<main className='py-20 bg-no-repeat flex  items-center custom-padding  min-h-[70dvh]    bg-center bg-cover   '
style={{ backgroundImage: `url(${HomeBnner})` }}>
    <div className=' flex flex-col gap-8  items-start'>
        <h2 className=' text-xl xl:text-5xl text-secondary-blue font-semibold font-space-grotesk '>Caring  for Life</h2>
        <h2 className='text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-dark-blue max-w-5xl'>
        Leading the Way
        in Medical Excellence
        </h2>
        <button className='px-16 py-3 rounded-full bg-primary-light text-dark-blue font-semibold'>Our Services</button>
    </div>

</main>
{/* sectionOne  */}
<section className='custom-padding py-10 md:-mt-20'>
<div className=' grid md:grid-cols-3 gap-10 lg:gap-20  sm:px-12'>
{appointments.map((item, index) => {
  const { Icon } = item;
  return (
    <div
    key={index}
    className={`rounded-md p-8 flex justify-between items-center px-8 gap-6 ${item.bgColor}`}
    >
            <h2 className={`text-lg md:text-2xl ${item.textColor}`}>{item.title}</h2>
            <Icon size={60} className={item.textColor} />
          </div>
        );
      })}
</div>

</section>
{/* sectionTwo  */}
<section className='custom-padding flex justify-center mt-[4%]'>
  <div className='sm:max-w-5xl flex flex-col items-center gap-6 '>
      <h2 className=' text-xl xl:text-4xl text-secondary-blue font-semibold font-space-grotesk '>Welcome to Meddical</h2>
      <h1 className='text-dark-blue font-semibold '>A Great Place to Receive Care</h1> 
      <p className='md:text-lg text-center'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque placerat scelerisque tortor ornare ornare. Convallis felis vitae tortor augue. Velit nascetur proin massa in. Consequat faucibus porttitor enim et.</p>
      <div className='flex items-center gap-4 '><p className='text-secondary-blue md:text-lg '>Learn More</p> <FaLongArrowAltRight size={30}  /></div>


  </div>

</section>
{/* sectionThree  */}
<section className='custom-padding mt-[4%]'>
  <div className='flex justify-center px-10'>
    <img src={HomeBnner2} className='rounded-md w-full' alt="" />
  </div>

</section>
{/* ComponenetTwo  */}
<Categoryies/>
{/* componenet three  */}
<CaringComponenet/>
<ContactForm/>
<GetInTouch/>
<Footer/>

    </>
  )
}

export default Home