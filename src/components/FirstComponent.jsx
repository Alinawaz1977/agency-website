    import { useGSAP } from '@gsap/react'
    import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
    import React, { useRef } from 'react'
    gsap.registerPlugin(ScrollTrigger)

    const FirstComponent = () => {
        const imageRef = useRef(null)
        useGSAP(() => {
            gsap.to(imageRef.current, {
                scrollTrigger: {
                    trigger: imageRef.current,
                    markers: true,
                    pin: true,
                    markers: true,
                    start: "top 20%",
                    end: "top -220%"
                }
            })
        })
        return (
            <div className='relative pt-[12vw] ' >
                <p className='text-[20vw] z-20 relative uppercase font-[font2] text-center leading-[18vw]' >Soixan7e
                    Douze</p>
                <div ref={imageRef} className='w-[15vw] left-[30%] absolute top-0 rounded-2xl bg-amber-400 h-[38vh]' >

                </div>
                <p className='w-1/2 font-[font1] ml-[40%] relative z-30 leading-[4vw] font-bold text-[4vw]' >
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
            </div>
        )
    }

    export default FirstComponent
