import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const Page1content = (props) => {
  return (
    <div className='py-10 px-18 h-[90vh] gap-10  flex  items-center'>
        <Leftcontent />
        <Rightcontent user = {props.users}/> 
    </div>
  )
}

export default Page1content