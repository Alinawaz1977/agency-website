import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import React, { useRef } from 'react'
import { assets } from '../assets/asset'
gsap.registerPlugin(ScrollTrigger)

const FirstComponent = () => {
    // const imageArray = [
    //     "https://k72.ca/images/teamMembers/MEGGIE_480X640_2.jpg?w=480&h=640&fit=crop&s=3604b19f8fc7b40f517954147698d847",
    //     "https://k72.ca/images/teamMembers/joel_480X640_3.jpg?w=480&h=640&fit=crop&s=1cadbf143b3aa916b1b414464acbb4d6",
    //     "https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a",
    //     "https://k72.ca/images/teamMembers/MEL_480X640.jpg?w=480&h=640&fit=crop&s=07c9bfee89816720b873e6748a276af6",
    //     "https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64",
    //     "https://k72.ca/images/teamMembers/Michele_480X640.jpg?w=480&h=640&fit=crop&s=ce85dc6d140947736baa739d0e59dab2",
    //     "https://k72.ca/images/teamMembers/SophieA_480x640.jpg?w=480&h=640&fit=crop&s=fcb556060c29623e706dfbc4eeca87ac",
    //     "https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7",
    //     "https://k72.ca/images/teamMembers/HugoJoseph_480x640.jpg?w=480&h=640&fit=crop&s=f152025b8a59b062d1e7978b5d6544c3",
    //     "https://k72.ca/images/teamMembers/Lawrence_480x640.jpg?w=480&h=640&fit=crop&s=0a878205586092164001a9afe0ef4007",
    //     "https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991",
    // ]
    const imageArray = [
        assets.cammel,
        assets.carl,
        assets.chantal,
        assets.hugo,
        assets.sophie,
        assets.lawar,
        assets.joel,
        assets.mel,
        assets.oiliever,
        assets.michele,
        assets.meggie
    ]
    console.log(imageArray.length);

    const imageRef = useRef(null)
    useGSAP(() => {
        gsap.to(imageRef.current, {
            scrollTrigger: {
                trigger: imageRef.current,
                pin: true,
                scrub: 2,
                start: "top 40%",
                end: "top -81%",
                onUpdate: function (dets) {
                    let index;
                    if (index = imageArray.length) {
                        index = Math.floor(dets.progress * (imageArray.length - 1))
                    } else {
                        index = (Math.floor(dets.progress * imageArray.length * 1));
                    }
                    console.log(index);
                    imageRef.current.src = imageArray[index]
                }
            }
        })
        gsap.from(".desHeading", {
            y: -100,
            opacity: 0,
            stagger: 0.1,
            scrollTrigger: {
                trigger: ".desHeading",
                start: "top 85%",
            }
        })
        gsap.from(".des", {
            y: -100,
            opacity: 0,
            stagger: 0.1,
            scrollTrigger: {
                trigger: ".des",
                start: "top 85%",
            }
        })
    })
    return (

        <div className='relative  font-[font2] pt-[27vw] h-screen w-full ' >
            <p className='text-[20vw] z-20 relative uppercase font-[font2] text-center leading-[18vw]' >Soixan7e
                Douze</p>
            <img ref={imageRef} className='w-[15vw] left-[29.5%] absolute top:[5vw] md:top-[17vw]  rounded-2xl  h-[20vw]' src="" alt="" />
            <p className='w-1/2 font-[font2] ml-[40%] relative z-30 leading-[3.5vw] font-bold text-[4vw]' >
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
            <div className='flex mt-50  gap-60 ml-50' >
                <div className='h-40 font-bold w-22 text-xl desHeading ' >Expertise</div>
                <div className='h-40 font-bold w-22 text-xl desHeading ' >Lorem ipsum dolor sit amet.</div>
            </div>
            <div className='flex justify-center gap-10 ' >
                <div className='w-80 des text-xl leading-5.5' >Nos projets_ naissent dans l’humilité, grandissent dans la curiosité et vivent grâce à la créativité sous toutes ses formes.</div>
                <div className='w-80 des text-xl leading-5.5' >Notre création_ bouillonne dans un environnement où le talent a le goût d’exploser. Où on se sent libre d’être la meilleure version de soi-même.</div>
                <div className='w-60 des text-xl leading-5.5' >Notre culture_ c’est l’ouverture aux autres. Point. Tout l’équipage participe à bâtir une agence dont on est fiers.</div>
            </div>
        </div>
    )
}

export default FirstComponent
