import React from 'react';
import Slider from 'react-slick';
import { PiQuotesBold } from 'react-icons/pi';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { Testimonials } from '../../assets';

// Sample testimonials data
const testimonialsData = [
  {
    quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque placerat scelerisque tortor ornare ornare.",
    author: "John Doe",
    role: "CEO, Company A"
  },
  {
    quote: "Quisque placerat scelerisque felis vitae tortor augue. Velit nascetur Consequat faucibus porttitor enim et.",
    author: "Jane Smith",
    role: "Founder, Company B"
  },
  {
    quote: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
    author: "Mike Johnson",
    role: "Director, Company C"
  }
];

const Testimonial = () => {
  // Slick slider settings
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,
    pauseOnHover: true,
    adaptiveHeight: true,
  };

  return (
    <section className="custom-padding mt-[4%] py-16 bg-gray-100 bg-no-repeat bg-cover bg-center "style={{ backgroundImage: `url(${Testimonials})` }}>
      <div className="">
        <Slider {...settings}>
          {testimonialsData.map((testimonial, index) => (
            <div key={index} className="px-4">
              <div className="flex flex-col text-primary-blue justify-center items-center gap-6 max-w-2xl mx-auto">
                <PiQuotesBold className="text-primary-blue" size={50} />
                <h2 className="text-xl md:text-2xl text-center font-medium">
                  {testimonial.quote}
                </h2>
                <div className="h-1 w-[40%] mx-auto bg-primary-blue"></div>
                <div className="text-center">
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className=" ">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Testimonial;