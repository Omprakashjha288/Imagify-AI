import React, { useContext } from 'react'
import { assets, plans } from '../assets/assets'
import { Appcontext } from '../contexts/AppContext'
import { delay, motion } from "motion/react"
const BuyCredit = () => {
  
  const {user} = useContext(Appcontext);
  return (
    <motion.div
    initial = {{opacity : 0.2, y:100}}
    transition={{duration : 1}}
    whileInView={{opacity:1 , y: 0}}
    viewport={{once: true}}
    className='min-h-[80vh] text-center pt-14 mb-10'>
      <button className='border border-gray-400 px-10 py-2 rounded-full mb-6'>Our Plans</button>
      <h1 className='text-center text-3xl font-medium mb-6 sm:mb-6'>Choose the plan</h1>

      <div className='flex flex-wrap justify-center gap-6 text-left'>
        {plans.map((item, index) => (
          <div className='bg-white drop-shadow-sm text-gray-600 py-12 px-8 border border-gray-50 hover:scale-105 transition-all duration-500' key={index}>
            <img width={40} src={assets.logo_icon} alt="" />
            <p className='mt-3 mb-1 font-semibold  '>{item.id}</p>
            <p className='text-sm'>{item.desc}</p>
            <p className='mt-6'> <span className='text-3xl font-medium'>${item.price}</span> / {item.credits} credits</p>
            <button className='bg-gray-800 w-full py-2.5 rounded-md text-white mt-8 min-w-52 text-sm '>{user ? 'Purchase' : 'Get Started'}</button>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default BuyCredit
