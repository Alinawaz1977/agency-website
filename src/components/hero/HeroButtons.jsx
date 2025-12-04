import React from 'react'
import { Link } from 'react-router-dom'

const HeroButtons = () => {
  return (
    <div className='flex font-[font2] mb-2 justify-center w-full' > 
      <Link to={"/projets"} className='border-2 rounded-full text-[6vw] w-fit font-medium leading-[4vw] pt-5 px-6  border-white text-white uppercase ' >projets</Link>
      <Link to={"/agence"} className='border-2 rounded-full text-[6vw] w-fit font-medium leading-[4vw] pt-5 px-6  border-white text-white uppercase ' >agence</Link>
    </div>
  )
}

export default HeroButtons
