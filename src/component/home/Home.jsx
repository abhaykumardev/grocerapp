import React from 'react'
import Navbar from '../navbar/Navbar'
import Hero from '../Hero/Hero'
import Category from '../Category/Category'
import Value from '../Value/Value'
import Product from '../Product/Product'
import Discount from '../Discount/Discount'
import Process from '../Process/Process'
import Testimonial from '../testimonial/Testimonial'


const Home = () => {
  return (
    <div>
      
      <Hero/>
      <Category/>
      <Value/>
      <Product/>
      <Discount/>
      <Process/>
      <Testimonial/>
      
    </div>
  )
}

export default Home
