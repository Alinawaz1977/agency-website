import React from 'react'
import Navbar from '../components/navbar/Navbar'
import ProjectComponent from '../components/ProjectComponent'
import { assets } from '../assets/asset'

const Projets = () => {
  
  return (
    <div className='min-h-[400vh] md:min-h-[380vh]' >
      <Navbar />
      <ProjectComponent/>
    </div>
  )
}

export default Projets