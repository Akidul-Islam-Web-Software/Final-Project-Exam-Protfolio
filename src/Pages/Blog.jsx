import React from 'react'
import Sidebar from '../Components/Sidebar'
import { FaArrowRightLong } from 'react-icons/fa6'
import ShowButton from '../Components/ShowButton'
import MySlider from '../Components/MySlider'


const Blog = () => {
  return (
    <>
        <Sidebar
            name='BLOG'
            version='6.0'
        />
        <div className='ml-20 flex gap-7.5'>
        <div className='w-154.75 border-r border-r-borderColor'>
                <h2 className='font-medium text-[76px] ml-7'>LATEST</h2>
                <p className='ml-7'>I love my work end every project is my pride</p>
                <p className='font-medium text-[76px] ml-55'>NEWS</p>
                <div className='mt-32.75 mb-18'>
                  <div className='py-2 px-7 text-[22px] border-y border-y-primary opacity-50 hover:opacity-100 transition-all duration-400 cursor-pointer flex justify-between items-center'><h1>How to design well?</h1><FaArrowRightLong className='-rotate-45'/></div>
                  <div className='py-2 px-7 text-[22px] border-y border-y-primary opacity-50 hover:opacity-100 transition-all duration-400 cursor-pointer flex justify-between items-center'><h1>Lemon Illustration design</h1><FaArrowRightLong className='-rotate-45'/></div>
                  <div className='py-2 px-7 text-[22px] border-y border-y-primary opacity-50 hover:opacity-100 transition-all duration-400 cursor-pointer flex justify-between items-center'><h1>Paul theme Branding</h1><FaArrowRightLong className='-rotate-45'/></div>
                  <div className='py-2 px-7 text-[22px] border-y border-y-primary opacity-50 hover:opacity-100 transition-all duration-400 cursor-pointer flex justify-between items-center'><h1>Best typography 2020</h1><FaArrowRightLong className='-rotate-45'/></div>
                  <div className='py-2 px-7 text-[22px] border-y border-y-primary opacity-50 hover:opacity-100 transition-all duration-400 cursor-pointer flex justify-between items-center'><h1>my name is pattison</h1><FaArrowRightLong className='-rotate-45'/></div>
                  
                </div>
                <ShowButton
                  buttonWork='VIEW ALL WORKS'
                />
            </div>
            <div className='flex flex-col'>
            <div className='flex gap-50 mt-10'>
              <p>3rd, Jan 2020</p>
              <h2 className='w-100 '>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vero illum expedita facere hic, dolore consequatur laboriosam debitis ad repellat autem et non, sapiente at beatae ratione similique pariatur reiciendis molestiae. Praesentium, suscipit maxime. Pariatur, ea!</h2>
               <h2 className='text-5xl'>(01)</h2>
            
            </div>
             <div>
              <MySlider className="mt-10">
               <div className='w-250 h-170 bg-gray-200'></div>
               <div className='w-250 h-170 bg-red-200'></div>
               <div className='w-250 h-170 bg-green-200'></div>
               <div className='w-250 h-170 bg-yellow-200'></div>
               <div className='w-250 h-170 bg-blue-200'></div>

              </MySlider>
              
            </div>
            </div>
            </div>
    </>
  )
}

export default Blog