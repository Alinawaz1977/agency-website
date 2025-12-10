import React from 'react'
import Navbar from '../components/navbar/Navbar'
import FirstComponent from '../components/FirstComponent'
import SecondComponent from '../components/SecondComponent'
import ThirdComponents from '../components/ThirdComponents'
import FourthComponent from '../components/FourthComponent'

const Agence = () => {
  return (
    <div className='overflow-hidden ' >
      <div className='  ' >
        <Navbar />
      </div>
      <div>
        <FirstComponent />
      </div>
      <div className='mt-[100%] bg-black ' >
        <SecondComponent />
      </div>
      <div className='bg-black' >
      <div className='' >
        <ThirdComponents />
      </div>
      <div className='mt-10' >
        <FourthComponent />
      </div>
      </div>
    </div>
  )
}

export default Agence