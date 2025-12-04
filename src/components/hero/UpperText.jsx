import React from 'react'

const UpperText = () => {
    return (
        <div className=' font-[font1]'  >
            <h1 className='text-[10vw] text-center uppercase leading-[8.5vw] text-white' >L'étincelle</h1>
            <h1 className='text-[10vw] flex items-center justify-center text-center uppercase leading-[8.5vw] text-white' >qui <span><video autoPlay loop muted className='object-cover w-[16vw] h-[7vw] rounded-full' src="../../public/k72 video.mp4"></video></span> génère</h1>
            <h1 className='text-[10vw] text-center uppercase leading-[8.5vw] text-white' >la créativité</h1>
        </div>
    )
}

export default UpperText