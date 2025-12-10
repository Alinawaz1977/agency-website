import React, { useContext } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Projets from './pages/Projets'
import Navbar from './components/navbar/Navbar'
import { useEffect } from 'react'
import Lenis from 'lenis'
import Agence from './pages/Agence'
import SecondComponent from './components/SecondComponent'
import ThirdComponents from './components/ThirdComponents'
import FourthComponent from './components/FourthComponent'




const App = () => {
  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis();

    // Use requestAnimationFrame to continuously update the scroll
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, [])


  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/projets' element={<Projets />} />
        <Route path='/agence' element={<Agence />} />
        <Route path='/second' element={<SecondComponent />} />
        <Route path='/third' element={<ThirdComponents />} />
        <Route path='/four' element={<FourthComponent />} />

      </Routes>
    </div>
  )
}

export default App