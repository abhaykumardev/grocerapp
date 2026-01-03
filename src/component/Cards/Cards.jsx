import React from 'react'
import { FaHeart, FaPlus } from 'react-icons/fa'
import Button from '../Button/Button'

const Cards = ({ title, price, image }) => {
  return (
    <div className="bg-zinc-100 shadow-md rounded-2xl p-5 relative hover:shadow-xl transition-shadow duration-300">

      {/* icons */}
      <div className='flex justify-between'>
        <span className="absolute top-3 left-3 text-red-500 cursor-pointer">
          <FaHeart size={18} />
        </span>

        <button className="absolute top-3 right-3 bg-orange-500 text-xl text-white p-1 rounded-lg cursor-pointer">
          <FaPlus size={16} />
        </button>
      </div>

      {/* image */}
      <div className=" w-full h-30 mt-6">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-contain mx-auto"
        />
      </div>

      {/* text */}
      <div className="flex flex-col items-center text-center mt-4">
        <h3 className="text-zinc-800 font-medium text-2xl mb-0.5">{title}</h3>
        <p className="text-xl font-semibold text-zinc-900 mb-1">${price.toFixed(2)}</p>
        <Button content="Shop Now" />
      </div>
    </div>
  )
}

export default Cards
