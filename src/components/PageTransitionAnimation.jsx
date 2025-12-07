import React, { useContext, useRef } from 'react'
import { AppContext } from '../context/AppContext'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
const PageTransitionAnimation = ({ props }) => {
    const { location } = useContext(AppContext)
    const stairRef = useRef(null)
    const contentRef = useRef(null)
    useGSAP(() => {
        const tl = gsap.timeline()
        tl.from(".colom", {
            height: 0,
            stagger: -.1,
            duration: .25,
            delay: .3
        })
        tl.to(".colom", {
            y: "100%",
            stagger: -.1,
            duration: .2,
            delay: .1
        })
        tl.to(stairRef.current, {
            display: "none"
        })
    }, [location])
    return (
        <div className='relative' >
            <div ref={stairRef} className='flex fixed top-0 z-20 overflow-hidden ' >
                <div className='colom h-screen w-[20vw] bg-black' ></div>
                <div className='colom h-screen w-[20vw] bg-black' ></div>
                <div className='colom h-screen w-[20vw] bg-black' ></div>
                <div className='colom h-screen w-[20vw] bg-black' ></div>
                <div className='colom h-screen w-[20vw] bg-black' ></div>
            </div>
        </div>
    )
}

export default PageTransitionAnimation