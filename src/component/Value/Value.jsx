import React from 'react'
import Heading from '../Heading/Heading'
import { TbFlagHeart } from 'react-icons/tb'
import { FaLeaf, FaSeedling, FaShieldAlt } from 'react-icons/fa'
import Basket from '../../assets/basket-full-vegetables.png'  
const Value = () => {

  const Leftvalues = values.slice(0,2).map(item=>{
    return(
      <div key={item.id} className='flex md:flex-row-reverse mb-6 items-center gap-5'>
        <div className='text-orange-500 text-4xl mt-1'> 
          {item.icon}
        </div>
        <div className='md:text-right'>
          <h3 className='text-zinc-800 text-2xl font-bold'>{item.title}</h3>
          <p className='text-zinc-600 mt-2'>{item.description}</p>
        </div>
      </div>
    )
  })


  const Rightvalues = values.slice(2).map(item=>{
    return(
      <div key={item.id} className='flex mb-6 items-center gap-5'>
        <div className='text-orange-500 text-4xl mt-1'> 
          {item.icon}
        </div>
        <div>
          <h3 className='text-zinc-800 text-2xl font-bold'>{item.title}</h3>
          <p className='text-zinc-600 mt-2'>{item.description}</p>
        </div>
      </div>
    )
  })

  return (
    <div className='max-w-[1150px] mx-auto px-10 py-10'>
    <Heading highlight="Our" heading="Values"/>

    <div className='flex flex-col md:flex-row justify-between items-center mt-10 gap-10'>
        <div>
         {Leftvalues}
        </div>
        <div className='md:flex hidden w-1/2'>
            <img src={Basket} alt="" />
        </div>

        <div>
          {Rightvalues}
        </div>
    </div>

    </div>
  )
}






export default Value

const values = [
  {
    id:1,
    title:'Trusted Quality',
    description:'We prioritize quality in all our products, ensuring that our customers receive the best.',
    icon:<TbFlagHeart/>
  },
  {
    id:2,
    title:'Always Fresh',
    description:'Our products are sourced daily to guarantee freshness and superior taste.',
    icon:<FaLeaf/>
  },
  {
    id:3,
    title:'100% Organic',
    description:'We are committed to providing organic products that are healthy and environmentally friendly.',
    icon:<FaSeedling/>
  },
  {
    id:4,
    title:'Safe Packaging',
    description:'Our packaging is designed to keep products safe and fresh during transit.',
    icon:<FaShieldAlt/>
  }

]
