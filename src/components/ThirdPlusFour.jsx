import React from 'react'
import SecondComponent from './SecondComponent'
import SecondCompnentPart2 from './SecondCompnentPart2'

const ThirdPlusFour = () => {
    return (
        <div  >
            <div className='relative' >
                <SecondComponent />
            </div>
            <div className='absolute top-0' >
                <SecondCompnentPart2 />
            </div>
        </div>
    )
}

export default ThirdPlusFour