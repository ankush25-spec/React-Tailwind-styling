import React from 'react'
import Rightcard from './Rightcard'

const Rightcontent = (props) => {
  return (
    <div id = 'right' className='h-full w-3/4  p-7 flex flex-nowrap gap-10 overflow-x-auto'>
      {props.user.map((e,idx) => {
       return <Rightcard key = {idx} img = {e.img} colour = {e.color} intro = {e.intro} tag = {e.tag} idx = {idx}/>
       })}
    </div>
  )
}

export default Rightcontent