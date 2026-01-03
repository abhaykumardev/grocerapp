import React from 'react'

const Button = (props) => {
  return (
    <div>
      <button className='bg-linear-to-b from-orange-400 to-orange-600 text-white px-8 py-3 rounded-xl hover:scale-105 hover:to-orange-700 transition-all duration-300 cursor-pointer'>
        {props.content}
      </button>
    </div>
  )
}

export default Button
