import React from 'react'
import { ArrowUpRight } from 'lucide-react'
const Leftcontent = () => {
    return (
        <div className='h-full w-1/3  flex flex-col justify-between p-5 rounded-4xl' >
            <div>
                <h3 className='text-6xl font-bold mb-7 leading-[1.1]'>Prospective <br /><span className='text-gray-600'>customer</span> <br />segmentation</h3>
                <p className='text-xl text-gray-600 font-medium'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Veritatis eligendi dolore vel blanditiis nihil perspiciatis alias iure quisquam. Adipisci delectus dolores ullam facere accusamus quaerat omnis dolorem suscipit ipsa? Unde.</p>
            </div>
            <div><ArrowUpRight size={50} /></div>
        </div>
    )
}

export default Leftcontent