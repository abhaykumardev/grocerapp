import React from 'react'
import Categorypage from '../Categorypage/Categorypage'
import Bgdairy from '../../assets/dairy-banner.jpg'
const Dairy = () => {
  return (
    <div>
      <Categorypage title="Dairy & Eggs" bgImage={Bgdairy} categories={['Dairy']}/>
    </div>
  )
}

export default Dairy
