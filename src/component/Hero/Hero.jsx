import React from "react";
import Grocery from "../../assets/grocery.png";
import Button from "../Button/Button";
const Hero = () => {
  return (
    <div>
      <section>
        <div className="min-h-screen max-w-[1150px] mx-auto flex md:flex-row flex-col justify-between items-center md:pt-32 pt-28 pb-20">
          {/* hero content */}
          <div className="flex-1">
            <span className="bg-orange-100 text-orange-500 text-lg px-5 py-2 rounded-full mb-4 inline-block">
              Export Best Quality...
            </span>

            <h1 className="md:text-6xl/20 text-4xl/14 font-bold leading-tight mb-6">
              Fresh <span className="text-orange-500">Grocery </span>&{" "}
              <span className="text-green-500">Veggies</span> Delivered to Your
              Doorstep
            </h1>
            <p className="md:text-lg  text-md max-w-[530px] mt-5 mb-8 text-gray-800">
              Experience the convenience of online grocery shopping with our
              wide selection of fresh produce, pantry staples, and household
              essentials.
            </p>
            <Button content="Shop Now" />
          </div>

          {/* hero image */}
          <div className="flex-1">
            <img src={Grocery} alt="Hero image" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
