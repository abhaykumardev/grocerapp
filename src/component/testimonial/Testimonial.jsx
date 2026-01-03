import React from "react";
import Heading from "../Heading/Heading";
import { FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import Customer1 from "../../assets/customer1.jpg";
import Customer2 from "../../assets/customer2.jpg";
import Customer3 from "../../assets/customer3.jpg";
import Customer4 from "../../assets/customer4.jpg";
import Customer5 from "../../assets/customer5.jpg";

const Testimonial = () => {
  return (
    <section>
      <div className="max-w-[1150px] mx-auto py-20">
        <Heading highlight="Customer" heading="Saying" />

        {/* Navigation buttons */}
        <div className="flex justify-end gap-x-3 py-6">
          <button className="custom-prev text-2xl rounded-lg w-11 h-11 flex justify-center items-center bg-zinc-100 cursor-pointer hover:bg-orange-500 hover:text-white">
            <FaChevronLeft />
          </button>
          <button className="custom-next text-2xl rounded-lg w-11 h-11 flex justify-center items-center cursor-pointer bg-zinc-100 hover:bg-orange-400 hover:text-white">
            <FaChevronRight />
          </button>
        </div>

        {/* Swiper Section */}
        <Swiper
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
          }}
          modules={[Navigation]}
          className="mySwiper"
        >
          {review.map((item) => (
            <SwiperSlide
              key={item.id}
              className="bg-zinc-100 rounded-xl p-8"
            >
              <div className="flex gap-5 items-center">
                <div className="w-15 h-15 rounded-full bg-amber-300 outline-2 outline-offset-4 overflow-hidden">
                  <img src={item.image} alt="" className="w-full h-full" />
                </div>

                <div>
                  <h5 className="text-xl font-bold">{item.name}</h5>
                  <p className="text-zinc-600">{item.profession}</p>

                  {/* Rating */}
                  <span className="flex text-yellow-400 mt-3 text-xl gap-1">
                    {Array.from({ length: item.rating }, (_, index) => (
                      <FaStar key={index} />
                    ))}
                  </span>
                </div>
              </div>

              <div className="mt-10 min-h-[15vh]">
                <p>{item.para}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonial;

const review = [
  {
    id: 1,
    name: "Emily Clark",
    profession: "Entrepreneur",
    rating: 5,
    para: "Great quality and fast delivery! The veggies were super fresh and well-packed.",
    image: Customer1,
  },
  {
    id: 2,
    name: "Alex Jorg",
    profession: "Teacher",
    rating: 4,
    para: "Loved the convenience. A few items were slightly smaller than expected, but still very good.",
    image: Customer2,
  },
  {
    id: 3,
    name: "Nancy Harbour",
    profession: "Software Developer",
    rating: 5,
    para: "Smooth experience from start to finish. The fruits tasted amazing!",
    image: Customer3,
  },
  {
    id: 4,
    name: "John Park",
    profession: "Home Baker",
    rating: 4,
    para: "Fresh ingredients and quick delivery. Helps me a lot with my baking orders.",
    image: Customer4,
  },
  {
    id: 5,
    name: "Anna Hardy",
    profession: "Fitness Trainer",
    rating: 5,
    para: "Everything was clean, organic, and super fresh. Highly recommended!",
    image: Customer5,
  },
];
