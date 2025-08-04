import React from 'react'
import { assets } from '../assets/assets'

const AdSection = () => {
  return (
    <div className='bg-gray-800'>
        <div className='px-6 py-4  items-center justify-center flex'>
            <img src={assets.Ad} alt="" />
        </div>
    </div>
  )
}

export default AdSection