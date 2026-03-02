import React from 'react'
import { ArrowRight } from 'lucide-react'
const Rightcardcontent = (props) => {
    return (
        <div className='absolute top-0 left-0 h-full w-full  p-5 flex flex-col justify-between'>
            <h3 className='bg-white rounded-full text-2xl font-bold h-12 w-12 flex items-center justify-center'>{props.idx + 1}</h3>
            <div>
                <p className='text-xl leading-relaxed text-white mb-10'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusantium nobis doloribus facere dolorem magni quae dolore in maxime exercitationem asperiores!</p>
                <div className='flex justify-between'>
                    <button className='bg-black text-white font-medium px-7 py-3 rounded-full r text-lg'>{props.tag}</button>
                    <button className='bg-black text-white font-medium px-4 py-3 rounded-full r text-lg'><ArrowRight /></button>
                </div>
            </div>
        </div>
    )
}

export default Rightcardcontent