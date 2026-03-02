import React from 'react'
import Rightcardcontent from './Rightcardcontent'


const Rightcard = (props) => {
    return (
        <div className='overflow-hidden shrink-0 relative h-full w-1/3 rounded-4xl '>
            <img className='h-full w-full object-cover' src={props.img} alt="img" />
                <Rightcardcontent colour = {props.color} intro = {props.intro} tag = {props.tag} idx = {props.idx}/>
        </div>
    )
}

export default Rightcard