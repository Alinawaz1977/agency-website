import React, { useRef } from 'react'
import { assets } from '../assets/asset'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'


const FourthComponent = () => {
    const mainRef = useRef(null)
    gsap.registerPlugin(ScrollTrigger)
    useGSAP(() => {
        gsap.from(".box", {
            y: 1000,
            scale: 1.3,
            stagger: .5,
            scrollTrigger: {
                trigger: ".box",
                scrub: 2,
                pin: mainRef.current,
                start: "top 97%",
                markers: true
            }
        })
    })
    return (
        <div ref={mainRef} className='h-screen relative w-screen' >
            <div className=' w-full  h-screen '>
                <img className='' src={assets.nine} alt="" />
            </div>
            <div className='box  absolute top-0 z-20 w-full h-screen ' >
                <img className='' src={assets.six} alt="" />
            </div>
            <div className='box  absolute top-0 z-30 w-full h-screen ' >
                <img className='' src={assets.newpic} alt="" />
            </div>
            <div className='box absolute top-[40%] z-40 h-[65vh] w-full bg-amber-900' >

            </div>
        </div>
    )
}

export default FourthComponent