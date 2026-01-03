import React from 'react'

const Heading = (props) => {
  return (
    <div>
        <div className='w-fit mx-auto '>
              <h2 className='md:text-5xl text-[2.5rem] font-bold text-center'><span className='text-orange-500'>{props.highlight} </span>
              {props.heading}</h2>
              <div className='w-34 h-1 bg-orange-400 md:mt-4 mt-3 self ml-auto'></div>
              
            </div>
    </div>
  )
}

export default Heading
