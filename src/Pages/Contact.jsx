import React from 'react'
import Sidebar from '../Components/Sidebar'
import { FaArrowRightLong } from 'react-icons/fa6'
import ShowButton from '../Components/ShowButton'

const Contact = () => {
  return (
    <>
        <Sidebar
            name='CONTACT'
            version='3.0'
        />
        <div className='ml-20 flex gap-7.5'>
        <div className='w-154.75 border-r border-r-borderColor'>
          <div className='flex justify-between'>
            <div>
                <h2 className='font-medium text-[76px] ml-7'>HIRE</h2>
                <p className='ml-7'>Enjoy coffee with me</p>
                </div>
               <h2 className='font-medium text-[76px] ml-7 mr-25'>ME</h2>
               </div>
                <div className='mt-32.75 mb-18'>
                  <div className='py-2 px-7 text-[22px] border-y border-y-primary opacity-50 hover:opacity-100 transition-all duration-400 cursor-pointer flex justify-between items-center'><h1>EMAIL : RAFI0965@GMAIL.COM</h1><FaArrowRightLong className='-rotate-45'/></div>
                  <div className='py-2 px-7 text-[22px] border-y border-y-primary opacity-50 hover:opacity-100 transition-all duration-400 cursor-pointer flex justify-between items-center'><h1>SKYPE : MURREN8</h1><FaArrowRightLong className='-rotate-45'/></div>
                  <div className='py-2 px-7 text-[22px] border-y border-y-primary opacity-50 hover:opacity-100 transition-all duration-400 cursor-pointer flex justify-between items-center'><h1>WWW.BEHANCE.NET.PAULGGOOO</h1><FaArrowRightLong className='-rotate-45'/></div>
                  <div className='py-2 px-7 text-[22px] border-y border-y-primary opacity-50 hover:opacity-100 transition-all duration-400 cursor-pointer flex justify-between items-center'><h1>TELEGRAM : PAUL_INC</h1><FaArrowRightLong className='-rotate-45'/></div>
                  
                  
                </div>
                <ShowButton
                  buttonWork='VIEW ALL WORKS'
                />
            </div>
            <div>
              <div>
                <h2 className='text-4xl w-110'>Lets grab a coffee and jump on <span className='text-[#B66449]'>conversation</span> chat with me.</h2>
              </div>
              <h2 className='flex justify-between underline mt-63.25'>SAND A BRIEF</h2>
              <p className='w-80 mt-5'>I recomended felling out a brief of assess the cost of the project. <span className='text-[#B66449]'>brief</span></p>
              
            </div>
            <div className='mt-70 flex flex-col gap-5'>
                <div className='border-b'>
                  <h2>NAME *</h2>
                 <input type="text" className='w-100 h-10'/>
                </div>
                <div className='border-b'>
                  <h2>EMAIL *</h2>
                <input type="text" className='w-100 h-10'/>
                </div>
               
                <div className='border-b'>
                  <h2>MESSAGE *</h2>
                <input type="text" className='w-100 h-10'/>
                </div>
                <ShowButton className=""/>
              </div>
            </div>

    </>
  )
}

export default Contact