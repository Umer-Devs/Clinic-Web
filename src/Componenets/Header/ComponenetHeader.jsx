import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GoSearch } from 'react-icons/go';
import { IoCallSharp, IoTimeSharp, IoLocationSharp, IoMenuSharp, IoCloseSharp } from 'react-icons/io5';
import { motion, AnimatePresence } from 'framer-motion';

const ComponentHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const contactItems = [
    {
      icon: <IoCallSharp size={30} className="text-secondary-blue" />,
      title: "Emergency",
      detail: "(237) 681-812-255"
    },
    {
      icon: <IoTimeSharp size={30} className="text-secondary-blue" />,
      title: "Work Hour",
      detail: "09:00 - 20:00 Everyday"
    },
    {
      icon: <IoLocationSharp size={30} className="text-secondary-blue" />,
      title: "Location",
      detail: "0123 Some Place"
    }
  ];

  const navItems = [
    { title: "Home", path: "/" },
    { title: "About us", path: "/about" },
    { title: "Services", path: "/service" },
    { title: "Doctors", path: "/doctor" },
    { title: "Contact", path: "/contact" }
  ];

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.3 }
    })
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: 'auto',
      transition: { duration: 0.3, ease: 'easeInOut' }
    }
  };

  return (
    <header className="bg-white shadow-sm ">
      {/* Top Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className=" custom-padding  py-4 flex flex-col sm:flex-row justify-between items-center"
      >
        {/* Logo */}
        <div className="flex justify-between items-center w-full sm:w-auto">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold text-dark-blue"
          >
            MED<span className="text-secondary-blue">ICAL</span>
          </motion.h1>

          {/* Mobile Menu Toggle */}
          <button
            className="sm:hidden text-dark-blue"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <IoCloseSharp size={30} /> : <IoMenuSharp size={30} />}
          </button>
        </div>

        {/* Contact Info */}
        <div className="hidden sm:flex flex-col sm:flex-row gap-4 lg:gap-8">
          {contactItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className="flex-shrink-0">{item.icon}</div>
              <div>
                <p className="text-sm md:text-base font-semibold text-dark-blue">{item.title}</p>
                <p className="text-xs md:text-sm text-secondary-blue">{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.nav>

      {/* Bottom Navigation */}
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-dark-blue custom-padding py-4"
      >
        <div className="flex justify-between items-center">
          {/* Desktop Menu */}
          <ul className="hidden sm:flex text-white gap-4 md:gap-8 font-semibold items-center">
            {navItems.map((item, index) => (
              <motion.li
                key={index}
                custom={index}
                initial="hidden"
                animate="visible"
                variants={navVariants}
                whileHover={{ scale: 1.1 }}
                className="cursor-pointer hover:text-secondary-blue transition-colors"
              >
                <Link to={item.path}>{item.title}</Link>
              </motion.li>
            ))}
          </ul>

          {/* Search and Appointment Button */}
          <div className="flex items-center md:gap-6">
            <motion.div
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <GoSearch size={30} className="text-white cursor-pointer" />
            </motion.div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary-light font-semibold text-sm md:text-base rounded-full px-4 py-2 text-dark-blue"
            >
              Appointment
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.ul
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="sm:hidden flex flex-col gap-4 text-white font-semibold mt-4"
            >
              {navItems.map((item, index) => (
                <motion.li
                  key={index}
                  custom={index}
                  initial="hidden"
                  animate="visible"
                  variants={navVariants}
                  className="cursor-pointer hover:text-secondary-blue transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Link to={item.path}>{item.title}</Link>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
};

export default ComponentHeader;
