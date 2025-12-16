import React from 'react'
import { delay, motion } from "motion/react"
import {assets, stepsData} from '../assets/assets'
const Steps = () => {
  return (
    <motion.div 
    initial = {{opacity : 0.2, y:100}}
    transition={{duration : 1}}
    whileInView={{opacity:1 , y: 0}}
    viewport={{once: true}}
    className='flex flex-col items-center justify-center my-32'>
      <h1 className='text-3xl sm:text-4xl font-semibold mb-2'>How it works</h1>

      <p className='text-lg text-gray-600 mb-8'>Transform Words Into Stunning Images</p>

      <div className='space-y-4 max-w-3xl w-full text-sm'>
        {stepsData.map((item, index) => (
          <div className='flex items-center gap-4 bg-white/20 shadow-md border border-gray-50 rounded-lg px-8 py-5 cursor-pointer hover:scale-[1.02] transition-all duration-300'>
            <img width={40} src={item.icon} alt="" />
            <div>
              <h2 className='text-xl font-medium'>{item.title}</h2>
              <p className='text-gray-500'>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default Steps
