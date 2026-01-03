import React from 'react'
import Heading from '../Heading/Heading'
import Fruits from '../../assets/fruits-and-veggies.png'
import DairyCat from '../../assets/dairy-and-eggs.png'
import Seafood from '../../assets/meat-and-seafood.png'

import { Link } from 'react-router'

const Category = () => {

  const rendercards= category.map((item)=>{
    return(
      <div className='flex-1 basis-[300px]' key={item.id}>
        <div className='w-full min-h-[30vh] relative -mb-6'>
          <img src={item.image} alt={item.name} className='absolute bottom-0'/>
        </div>

        <div className='bg-zinc-100 pt-17 p-8 rounded-2xl'>
          <h3 className='text-zinc-800 text-3xl font-bold' >{item.name}</h3>
          <p className='text-zinc-600 mt-3 mb-9'>{item.description}</p>
          <Link to={item.path} className='bg-linear-to-b from-orange-400 to-orange-600 text-white px-8 py-3 rounded-xl hover:scale-105 hover:to-orange-700 transition-all duration-300 cursor-pointer'>See All</Link>
        </div>
        
      </div>
    )
  })
  return (
    <div>
      <section>
          <div className='max-w-[1150px] mx-auto px-10 py-10'>
            <Heading highlight="Shop" heading="by Category"/>

            <div>
              <div className='grid grid-cols-1 md:grid-cols-3 gap-6 md:mt-12 mt-8'>
                {rendercards}
              </div>
            </div>


          </div>
      </section>
    </div>
  )
}

export default Category

const category =[
  { id: 1,
    name: 'Fruits & Vegetables',
    image: Fruits,
    description: 'Fresh and organic fruits and vegetables sourced from local farms.' ,
    path: '/Fruits' 
  },
  { id: 2,
    name: 'Dairy & Eggs',
    image: DairyCat ,
    description: 'High-quality dairy products and farm-fresh eggs.',
    path: '/Dairy'
  },
  { id: 3,
    name: 'Meat & Seafood',
    image: Seafood,
    description: 'Premium cuts of meat and fresh seafood options.',
    path: '/Seafood'
  },
  
]
