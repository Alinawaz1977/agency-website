import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React, { useRef } from 'react'
import { ScrollTrigger } from 'gsap/all';
import { assets } from '../assets/asset';

const ThirdComponents = () => {
    const mainRef = useRef(null)
    const imageRef = useRef(null)
    const users = [
        { name: "Alice Johnson", role: "Designer", img: assets.meggie },
        { name: "Michael Smith", role: "Developer", img: assets.carl },
        { name: "Sophia Brown", role: "Manager", img: assets.chantal },
        { name: "Liam Martinez", role: "Editor", img: assets.cammel },
        { name: "Emma Davis", role: "Content Writer", img: assets.mel },
        { name: "Noah Wilson", role: "Product Owner", img: assets.sophie },
        { name: "Olivia Taylor", role: "UI/UX Lead", img: assets.hugo },
        { name: "James Anderson", role: "Full-Stack Developer", img: assets.carl },
        { name: "Ava Thomas", role: "QA Engineer", img: assets.michele },
        { name: "William Moore", role: "Team Lead", img: assets.oiliever },

        { name: "Isabella White", role: "Marketing", img: assets.mel },
        { name: "Benjamin Harris", role: "Frontend Dev", img: assets.oiliever },
        { name: "Mia Clark", role: "Backend Dev", img: assets.carl },
        { name: "Lucas Lewis", role: "React Developer", img: assets.tenth },
        { name: "Charlotte Walker", role: "HR Executive", img: assets.eleven },
        { name: "Henry Young", role: "Support Engineer", img: assets.carl },
        { name: "Amelia Hall", role: "Operations Manager", img: assets.five },
        { name: "Alexander King", role: "Motion Designer", img: assets.eight },
    ];

    gsap.registerPlugin(ScrollTrigger)
    useGSAP(() => {
        gsap.to(mainRef.current, {
            scrollTrigger: {
                trigger: mainRef.current,
                // markers: true,
                pin: imageRef.current,
                start: "top 5%",
                end: "top -90%"
            }
        })
    })

    return (
        <div ref={mainRef} className='bg-black pt-[10vw] relative w-screen min-h-screen' >
            {
                users.map((item, index) => (
                    <div onMouseEnter={() => {
                        imageRef.current.src = item.img;
                        gsap.to(imageRef.current, {
                            width: "23vw",
                            duration: 0.4,
                            ease: "power2.out"
                        });
                    }}
                        onMouseLeave={() => {
                            gsap.to(imageRef.current, {
                                width: "0vw",
                                duration: 0.4,
                                ease: "power2.in"
                            });
                        }}
                        key={index} className='relative group ' >
                        <div
                            className='border-t z-20 relative  w-full h-[8vh] flex justify-between px-10 text-white font-[font2] border-white' >
                            <p className='group-hover:text-black duration-300 pt-2 text-[1.5vw]' >
                                {item.name}
                            </p>
                            <div className='flex justify-center items-center' >
                                <p className='group-hover:text-black duration-300 uppercase text-[3vw] ' >
                                    {item.role}
                                </p>
                            </div>
                        </div>
                        <div className=' w-full absolute duration-270 h-0 top-0 group-hover:h-[8vh]  bg-[#d3fd50]' >
                        </div>
                    </div>
                ))
            }
            <div className=' absolute z-20 group-hover:bg-amber-500 left-[30%]  top-[10vw] ' >
                <img ref={imageRef} className='rounded-xl  h-[30vw] duration-300  object-cover' src={assets.carl} alt="" />
            </div>
        </div>
    )
}

export default ThirdComponents