import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HomeBnner3, HomeBnner4 } from '../../assets';
import { FaBandAid, FaCircle } from 'react-icons/fa';
import { GiBlood, GiHeartBeats } from 'react-icons/gi';
import { MdMedicalServices } from 'react-icons/md';

const Categories = () => {
  const services = [
    {
      title: 'Free Checkup',
      icon: FaBandAid,
      heading: 'Comprehensive Free Health Checkups for Everyone',
      points: [
        'A Passion for Healing',
        'Completely Free Diagnostics',
        'General Physical Examination',
        'Blood Pressure & Sugar Monitoring',
        'Expert Medical Advice',
        'Community Wellness Programs',
      ],
      description: `Our free checkup service ensures every individual has access to quality health evaluations. We offer physical exams, vitals monitoring, and lifestyle assessments. Early diagnosis leads to better outcomes — that's why we believe in proactive, no-cost healthcare. Our staff works round the clock to support your well-being.`,
    },
    {
      title: 'Cardiogram',
      icon: GiHeartBeats,
      heading: 'Advanced Cardiogram Services for Accurate Heart Monitoring',
      points: [
        'Heart Rhythm Monitoring',
        'Early Detection of Cardiac Conditions',
        'Performed by Certified Cardiologists',
        'Non-invasive Procedure',
        'Instant Digital Reports',
        '24/7 Emergency Cardiac Support',
      ],
      description: `We use state-of-the-art ECG technology to detect heart issues early. Whether it’s irregular heartbeat or post-surgery monitoring, we deliver real-time heart analysis. Reports are reviewed by certified cardiologists — your heart health is in safe hands.`,
    },
    {
      title: 'Dna Testing',
      icon: MdMedicalServices,
      heading: 'Accurate & Secure DNA Testing Services',
      points: [
        'Certified DNA Labs',
        '100% Confidentiality',
        'Paternity & Ancestry Tests',
        'Disease Risk Prediction',
        'Fast & Reliable Results',
        'Genetic Counseling Available',
      ],
      description: `From confirming relationships to hereditary risk identification, our DNA tests provide reliable insights using secure, certified labs. Results are confidential and legally acceptable, supported by expert genetic counseling.`,
    },
    {
      title: 'Blood Bank',
      icon: GiBlood,
      heading: 'Safe & Reliable Blood Bank Services 24/7',
      points: [
        'All Major Blood Types Available',
        'Regular Blood Donation Drives',
        'Tested & Screened Blood Units',
        'Emergency & Scheduled Supply',
        'Cold Storage Facility',
        'Trusted by Leading Hospitals',
      ],
      description: `We maintain a 24/7 inventory of safe, tested blood for emergency and scheduled needs. Advanced cold storage ensures quality and longer shelf life. Our network of donors ensures consistent availability.`,
    },
  ];

  const [selectedService, setSelectedService] = useState(services[0]);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5 } },
  };

  const slideIn = {
    hidden: { x: -50, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <section className="custom-padding mt-[4%]   bg-gradient-to-b from-white to-blue-50">
      {/* Section Heading */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={container}
        className="flex flex-col items-center gap-3   mb-12"
      >
        <motion.h2 className="md:text-2xl font-semibold text-secondary-blue">
          Care you can believe in
        </motion.h2>
        <motion.h1 variants={item} className="text-dark-blue font-bold text-center text-4xl md:text-5xl">
          Our Services
        </motion.h1>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 px-4 lg:px-10 gap-6">
        {/* Services List */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={slideIn}
          viewport={{ once: true }}
          className="rounded-xl border border-gray-200 shadow-lg overflow-hidden lg:col-span-1"
        >
          <ul className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible" aria-label="Service Categories">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isSelected = selectedService.title === service.title;
              return (
                <motion.li
                  key={index}
                  onClick={() => setSelectedService(service)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex flex-col gap-2 items-center px-4 py-6 transition-all duration-200 cursor-pointer min-w-[150px]
                    ${isSelected ? 'bg-gradient-to-r from-dark-blue to-blue-800 text-white' : 'bg-white text-dark-blue'} 
                    hover:bg-gradient-to-r hover:from-dark-blue hover:to-blue-800 hover:text-white`}
                >
                  <Icon size={40} className={`transition-colors duration-200 ${isSelected ? 'text-white' : 'text-secondary-blue'}`} />
                  <h2 className="text-md md:text-lg font-medium transition-colors duration-200 text-center">
                    {service.title}
                  </h2>
                </motion.li>
              );
            })}
          </ul>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-r from-dark-blue to-blue-800 text-white w-full p-3 font-semibold hover:shadow-lg transition-all"
          >
            View all
          </motion.button>
        </motion.div>

        {/* Dynamic Content */}
        <div className="lg:col-span-3 p-6 bg-white rounded-xl shadow-lg">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedService.title}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={fadeIn}
              transition={{ duration: 0.3 }}
            >
              <motion.h1
                
                className="font-bold text-2xl md:text-3xl text-center text-dark-blue mb-6"
              >
                {selectedService.heading}
              </motion.h1>

              <motion.ul
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 my-8 gap-4 px-0 md:px-12"
              >
                {selectedService.points.map((point, idx) => (
                  <motion.li key={idx} variants={item} className="flex items-start gap-3">
                    <FaCircle size={12} className="text-secondary-blue mt-2 flex-shrink-0" />
                    <p className="text-md md:text-lg text-gray-700">{point}</p>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.p  className="text-md md:text-lg text-justify text-gray-600 leading-relaxed">
                {selectedService.description}
              </motion.p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Images */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
          viewport={{ once: true }}
          className="hidden lg:flex flex-col justify-between gap-6 lg:col-span-1"
        >
          <motion.img
            whileHover={{ scale: 1.03 }}
            src={HomeBnner3}
            className="h-60 w-full object-cover rounded-xl shadow-lg"
            alt="Service visual 1"
          />
          <motion.img
            whileHover={{ scale: 1.03 }}
            src={HomeBnner4}
            className="h-60 w-full object-cover rounded-xl shadow-lg"
            alt="Service visual 2"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Categories;
