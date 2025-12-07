import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useContext, useRef } from 'react'
import { AppContext } from '../context/AppContext'
import { useLocation } from 'react-router-dom'

const TestingPage = (props) => {
    const location = useLocation()
    const appRef = useRef(null)
    const stairParent = useRef(null)
    useGSAP(() => {
        const timeLine = gsap.timeline()
        timeLine.to(appRef.current, {
            opacity: 0,
            duration: 0
        })
        timeLine.to(stairParent.current, {
            opacity: 1
        })
        timeLine.from('.stair', {
            height: 0,
            duration: 0.3,
            stagger: {
                amount: -.25
            }
        })
        timeLine.to('.stair', {
            y: "100%",
            duration: 0.3,
            stagger: {
                amount: -.25
            }
        }),
            timeLine.to(stairParent.current, {
                opacity: 0,
            }),
            timeLine.to('.stair', {
                y: "0%"
            }),
            // timeLine.to(appRef.current, {
            //     display: "block"
            // }, "ali")
            timeLine.to(appRef.current, {
                opacity: 1
            })
    }, [location])
    return (
        <div className='relative' >
            <div ref={stairParent} className=' h-screen w-full fixed top-0 z-30' >
                <div className=' flex h-full w-full' >
                    <div className='stair h-full w-1/5 bg-black' ></div>
                    <div className='stair h-full w-1/5 bg-black' ></div>
                    <div className='stair h-full w-1/5 bg-black' ></div>
                    <div className='stair h-full w-1/5 bg-black' ></div>
                    <div className='stair h-full w-1/5 bg-black' ></div>
                </div>
            </div>
            <div ref={appRef} className='absolute z-30 opacity-0 top-0' >
                {props.children}
            </div>
        </div>
    )
}

export default TestingPage