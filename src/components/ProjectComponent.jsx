import React from 'react'
import { assets } from '../assets/asset'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
const ProjectComponent = ({ first, second }) => {
    const projets = [
        {
            first: assets.first,
            second: assets.second,
        },
        {
            first: assets.third,
            second: assets.four,
        },
        {
            first: assets.five,
            second: assets.six,
        },
        {
            first: assets.seven,
            second: assets.eight,
        },
        {
            first: assets.nine,
            second: assets.tenth,
        },
        {
            first: assets.twelth,
            second: assets.eleven,
        }
    ]
    gsap.registerPlugin(ScrollTrigger)

    useGSAP(() => {
        gsap.from(".box4", {
            stagger: .6,
            height: 40,
            marginBottom: 0,
            scrollTrigger: {
                trigger: ".box4",
                scrub: 2,
                markers: true,
                start: "top 75%",
                end: "top -200%",
            }
        })
    })

    return (
        <div>
            <div>
                <div className="mt-50">
                    <h1 className="text-[18vw] relative uppercase font-[font2]">
                        projets
                        <span className="absolute top-[5vw] text-[2vw]">16</span>
                    </h1>

                    {projets.map((item, index) => (
                        <div
                            key={index}
                            className=" flex flex-col md:flex-row gap-2 px-2 mb-3"
                        >
                            {/* BOX 1 */}
                            <div className="w-full md:w-[48.2vw] relative group overflow-hidden rounded-2xl">
                                <img
                                    className="w-full h-[50vh] object-cover object-top"
                                    src={item.first}
                                    alt=""
                                />

                                <div className="absolute inset-0 bg-black/60 bg-opacity-60 hidden group-hover:flex items-center justify-center duration-200 rounded-2xl">
                                    <h1 className="text-[5vw] leading-[4vw] text-white border-2 border-white rounded-full px-5 pb-2 uppercase">
                                        voir le projets
                                    </h1>
                                </div>
                            </div>

                            {/* BOX 2 */}
                            <div className="w-full md:w-[48.2vw] relative group overflow-hidden rounded-2xl">
                                <img
                                    className="w-full h-[50vh] object-cover object-top"
                                    src={item.second}
                                    alt=""
                                />

                                <div className="absolute inset-0 bg-black/60 bg-opacity-60 hidden group-hover:flex items-center justify-center duration-200 rounded-2xl">
                                    <h1 className="text-[5vw] leading-[4vw] text-white border-2 border-white rounded-full px-5 pb-2 uppercase">
                                        voir le projets
                                    </h1>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

    )
}

export default ProjectComponent