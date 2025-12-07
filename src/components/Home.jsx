import React, { useContext } from 'react'
import UpperText from './hero/UpperText'
import Navbar from './navbar/Navbar'
import { AppContext } from '../context/AppContext'
import Paragrapht from './hero/Paragrapht'
import HeroButtons from './hero/HeroButtons'

const Home = () => {
  const { location } = useContext(AppContext)
  console.log(location);

  return (
    <div className='w-full relative h-screen overflow-hidden' >
      <video className='w-full h-screen object-cover' loop={true} autoPlay muted={true} src="../../public/k72 video.mp4"></video>
      <div className=' h-full w-full top-0 absolute' >
        <Navbar />
        <div className='absolute top-0 mx-auto pt-3 w-full' >
        <UpperText/>
        </div>
        <div className='absolute w-1/5 right-0 top-[40vw]' > 
          <Paragrapht/>
        </div>
        <div className='absolute w-full bottom-0 ' >
          <HeroButtons/>
        </div>
      </div>
    </div>
  )
}

export default Home