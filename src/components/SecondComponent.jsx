import React, { useRef } from 'react'
import { assets } from '../assets/asset'
import { useGSAP } from '@gsap/react'
import gsap, { Linear } from 'gsap'
import { ScrollTrigger } from 'gsap/all'

const SecondComponent = () => {
    const firstLine = useRef(null)
    const secondLine = useRef(null)
    const thirdLine = useRef(null)
    const fourLine = useRef(null)
    const firstDiv = useRef(null)
    const appRef = useRef(null)

    gsap.registerPlugin(ScrollTrigger);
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
        gsap.to(thirdLine.current, {
            transform: "translateX(-950px)",
            duration: 6,
            repeat: -1,
            ease: "none"
        })
        gsap.to(fourLine.current, {
            transform: "translateX(950px)",
            duration: 10,
            repeat: -1,
            ease: "none"
        })
        gsap.from(".box2", {
            y: 1000,
            stagger: .5,
            scrollTrigger: {
                trigger: ".box2",
                start: "top 112.5%",
                scrub: 2,
                pin: appRef.current,
                end: "top -5%"
            }
        })
        gsap.to(appRef.current, {
            backgroundColor: "black",
            scrollTrigger: {
                trigger: firstDiv.current,
                // markers: true,
                scrub: 2,
                end: "top 100%"
            }
        })
    })
    return (
        <div ref={appRef} className='w-screen relative  overflow-x-hidden h-screen flex flex-col ' >
            <div ref={firstDiv} className='box2 absolute z-10 flex flex-col justify-center h-screen' >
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
                <div className='flex justify-center w-screen  items-center ' >
                    <img className=' duration-200 absolute h-screen z-50 top-0' src={assets.carl} alt="d" />
                </div>
            </div>
            <div className='box2  relative z-10  flex flex-col justify-center h-screen' >
                <div ref={thirdLine} className='flex  gap-[51.1vw] font-[font2] text-[10vw] text-[#d3fd50]' >
                    <p>BÉATRICE</p>
                    <p>BÉATRICE</p>
                    <p>BÉATRICE</p>
                    <p>BÉATRICE</p>
                </div>
                <div ref={fourLine} className=' transform -translate-x-[1000px] relative z-30 flex gap-[51.1vw]   font-[font2] text-[10vw] text-[#d3fd50]' >
                    <p className='flex gap-20 ' >ROUSSIN <span className='text-[4vw] bottom-0'>Stratège</span></p>
                    <p className='flex gap-20 ' >ROUSSIN <span className='text-[4vw] bottom-0'>Stratège</span></p>
                    <p className='flex gap-20 ' >ROUSSIN <span className='text-[4vw] bottom-0'>Stratège</span></p>
                    <p className='flex gap-20 ' >ROUSSIN <span className='text-[4vw] bottom-0'>Stratège</span></p>
                    <p className='flex gap-20 ' >ROUSSIN <span className='text-[4vw] bottom-0'>Stratège</span></p>
                    <p className='flex gap-20 ' >ROUSSIN <span className='text-[4vw] bottom-0'>Stratège</span></p>
                </div>
                <div className='flex justify-center  items-center ' >
                    <img className='h-full duration-200 absolute  top-0' src={assets.mel} alt="d" />
                </div>
            </div>
        </div>
    )
}

export default SecondComponent








