import React from "react";
import Banner from "../Banner/Banner";
import products from "../../assets/assets.js"; 
import Cards from "../Cards/Cards";
import Product from "../Product/Product.jsx";

const Categorypage = ({ title, bgImage, categories=[] }) => {

  let filtereditem = categories.includes('All') ? products : products.filter(item=> categories.includes(item.category))
  const renderproduct = filtereditem.map((item) => (
    <Cards
      key={item.id}
      title={item.title}
      price={item.price}
      image={item.image}
    />
  ));

  return (
    <div>
      <Banner title={title} bgImage={bgImage} />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-5 max-w-[1150px] mx-auto py-15">
        {renderproduct}
      </div>
    </div>
  );
};

export default Categorypage;
