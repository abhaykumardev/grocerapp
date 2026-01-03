import React from "react";
import Heading from "../Heading/Heading";
import products from "../../assets/assets.js";
import Cards from "../Cards/Cards.jsx";
import Button from "../Button/Button.jsx";
import { Link } from "react-router";

function Product() {
  const categories = ["All", "Fruits", "Vegetables", "Dairy", "Meat & Seafood"];
  const [activeTag, setActiveTag] = React.useState("All");

  let filteredProducts =
    activeTag === "All"
      ? products
      : products.filter((product) => product.category === activeTag);

  const rendercards = filteredProducts
    .slice(0, 8)
    .map((item) => (
      <Cards
        key={item.id}
        title={item.title}
        price={item.price}
        image={item.image}
      />
    ));

  return (
    <section>
      <div className="max-w-[1150px] mx-auto px-10 py-20">
        <Heading highlight="Our" heading="Products" />

        {/* tabs */}
        <div className="flex md:flex-row flex-wrap justify-center gap-5 mt-10">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveTag(category)}
              className={`
                px-5 py-2 rounded-full font-medium transition cursor-pointer
                ${
                  activeTag === category
                    ? "bg-orange-500 text-white"
                    : "bg-zinc-200 text-zinc-800 hover:bg-orange-500 hover:text-white"
                }
              `}
            >
              {category}
            </button>
          ))}
        </div>

        {/* cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-8">
          {rendercards}
        </div>

        <div className="mt-8 mx-auto w-fit">
          <Link to="/Allproduct" className='bg-linear-to-b from-orange-400 to-orange-600 text-white px-8 py-3 rounded-xl hover:scale-105 hover:to-orange-700 transition-all duration-300 cursor-pointer'>View All</Link>
        </div>
      </div>
    </section>
  );
}

export default Product;
