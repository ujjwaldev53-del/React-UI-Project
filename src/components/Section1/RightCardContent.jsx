import React from 'react'

const RightCardContent = (props) => {
  return (
      <div className='absolute top-0 left-0 h-full w-ful p-6 flex flex-col justify-between'>
        <h2 className='bg-white text-xl font-bold rounded-full h-8 w-8 flex justify-center item-center'>{props.id}</h2>
        <div><p className='text-shadow-2xs text-lg leading-relaxed text-white mb-1'>Lorem ipsum dolor sit amet consectetur
          adipisicing elit. Laborum eos deserunt nobis
          tempore voluptatem animi</p>
          <div className='flex justify-between'>
            <button style={{backgroundColor:props.color}} className='text-white font semi-bold px-5 py-2 rounded-full'>{props.tag}</button>
            <button className='text-white font semi-bold px-4 py-1 rounded-full text-lg'><i class="ri-arrow-right-line"></i></button>
         </div>
          </div>
        </div>
  )
}

export default RightCardContent
