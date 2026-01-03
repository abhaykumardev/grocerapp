import React from 'react'
import Categorypage from '../Categorypage/Categorypage'
import Bgall from '../../assets/all-banner.jpg'

const Allproduct = () => {
  return (
    <div>
      <Categorypage title="All Products" bgImage={Bgall} categories={['All']}/>
    </div>
  )
}

export default Allproduct
