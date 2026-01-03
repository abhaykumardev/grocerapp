import React from 'react'
import Banner from '../Banner/Banner'
import Categorypage from '../Categorypage/Categorypage'
import Bgseafood from '../../assets/seafood-banner.jpg'

const Seafood = () => {
  return (
    <div>
        <Categorypage title="Meat & Seafood" bgImage={Bgseafood} categories={['Meat & Seafood']}/>
    </div>
  )
}

export default Seafood
