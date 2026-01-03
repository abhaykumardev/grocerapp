import React from "react";
import Button from "../Button/Button";
import FruitsSet from "../../assets/fresh-fruits.png";

const Discount = () => {
  return (
    <section
  className="bg-zinc-100 bg-no-repeat bg-right bg-contain mb-10 rounded-2xl"
  style={{ backgroundImage: `url(${FruitsSet})` }}
>
  <div className="md:bg-transparent bg-zinc-100 flex flex-col md:flex-row items-center mx-auto px-5 sm:px-10 py-10">
    <span className="text-6xl sm:text-7xl md:text-9xl text-orange-500 font-bold transform md:-rotate-90 self-center mb-5 md:mb-0">
      20%
    </span>
    <div className="max-w-full md:max-w-[700px] text-center md:text-left">
      <h3 className="text-3xl sm:text-5xl md:text-7xl text-zinc-800 font-bold">
        First Order Discount
      </h3>
      <p className="text-zinc-600 my-4 sm:my-6 text-sm sm:text-base md:text-lg">
        Enjoy an exclusive first order discount on our grocery website! Shop
        fresh essentials and save big on your first purchase. Fast delivery
        and quality guaranteed.
      </p>
      <div className="flex justify-center md:justify-start">
        <Button content="Get a Discount" />
      </div>
    </div>
  </div>
</section>

  );
};

export default Discount;
