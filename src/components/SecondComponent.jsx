import React, { useRef } from 'react'
import { assets } from '../assets/asset'
import { useGSAP } from '@gsap/react'
import gsap, { Linear } from 'gsap'

const SecondComponent = () => {
    const firstLine = useRef(null)
    const secondLine = useRef(null)

    useGSAP(() => {
        gsap.to(firstLine.current, {
            transform: "translateX(-950px)",
            duration: 6,
            repeat: -1,
            ease: "none"
        })
        gsap.to(secondLine.current, {
            transform: "translateX(950px)",
            duration: 10,
            repeat: -1,
            ease: "none"
        })
    })
    return (
        <div className='w-screen  bg-black overflow-x-hidden  h-screen' >
            <div className='h-full relative flex flex-col justify-center ' >
                <div ref={firstLine} className='flex  gap-[51.1vw] font-[font2] text-[10vw] text-[#d3fd50]' >
                    <p>BÉATRICE</p>
                    <p>BÉATRICE</p>
                    <p>BÉATRICE</p>
                    <p>BÉATRICE</p>
                </div>
                <div ref={secondLine} className=' transform -translate-x-[1000px] relative z-30 flex gap-[51.1vw]   font-[font2] text-[10vw] text-[#d3fd50]' >
                    <p className='flex gap-20 ' >ROUSSIN <span className='text-[4vw] bottom-0'>Stratège</span></p>
                    <p className='flex gap-20 ' >ROUSSIN <span className='text-[4vw] bottom-0'>Stratège</span></p>
                    <p className='flex gap-20 ' >ROUSSIN <span className='text-[4vw] bottom-0'>Stratège</span></p>
                    <p className='flex gap-20 ' >ROUSSIN <span className='text-[4vw] bottom-0'>Stratège</span></p>
                    <p className='flex gap-20 ' >ROUSSIN <span className='text-[4vw] bottom-0'>Stratège</span></p>
                    <p className='flex gap-20 ' >ROUSSIN <span className='text-[4vw] bottom-0'>Stratège</span></p>
                </div>
                <div className='flex justify-center  items-center ' >
                    <img className='h-full absolute rounded-2xl top-0' src={assets.carl} alt="d" />
                </div>
            </div>
            <div className='h-full relative flex flex-col justify-center ' >
                <div ref={firstLine} className='flex  gap-[51.1vw] font-[font2] text-[10vw] text-[#d3fd50]' >
                    <p>BÉATRICE</p>
                    <p>BÉATRICE</p>
                    <p>BÉATRICE</p>
                    <p>BÉATRICE</p>
                </div>
                <div ref={secondLine} className=' transform -translate-x-[1000px] relative z-30 flex gap-[51.1vw]   font-[font2] text-[10vw] text-[#d3fd50]' >
                    <p className='flex gap-20 ' >ROUSSIN <span className='text-[4vw] bottom-0'>Stratège</span></p>
                    <p className='flex gap-20 ' >ROUSSIN <span className='text-[4vw] bottom-0'>Stratège</span></p>
                    <p className='flex gap-20 ' >ROUSSIN <span className='text-[4vw] bottom-0'>Stratège</span></p>
                    <p className='flex gap-20 ' >ROUSSIN <span className='text-[4vw] bottom-0'>Stratège</span></p>
                    <p className='flex gap-20 ' >ROUSSIN <span className='text-[4vw] bottom-0'>Stratège</span></p>
                    <p className='flex gap-20 ' >ROUSSIN <span className='text-[4vw] bottom-0'>Stratège</span></p>
                </div>
                <div className='flex justify-center  items-center ' >
                    <img className='h-full absolute rounded-2xl top-0' src={assets.carl} alt="d" />
                </div>
            </div>
        </div>
    )
}

export default SecondComponent