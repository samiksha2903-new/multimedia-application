import React from 'react'

const Errorcomponent = () => {
  return (
    <div className='flex flex-col justify-center items-center h-full w-full'>
        <h1 className='text-3xl font-semibold text-blue-600'>404</h1>
        <p className='text-xl'>Something went wrong!</p>
        <p>Please login!</p>
    </div>
  )
}

export default Errorcomponent;