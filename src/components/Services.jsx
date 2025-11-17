import React from 'react'
import { motion }  from 'framer-motion'
const Services = () => {
  return (
    <div className='container my-16 space-y-4'>
        {/* header Section */}
        <div className='text-center max-w-lg mx-auto space-y-2'>
            <motion.h1
            initial={{opacity:0, y:100}}
            animate={{opacity:1, y:0}}
            transition={{type:"spring", 
                damping:10, 
                stiffness:150, 
                delay:0.2,
                }}
            className='text-3xl font-bold text-gray-500'>Fresh and <span className='text-amber-400'>Tasty Coffee</span>
            </motion.h1>
            <motion.p
            initial={{opacity:0, y:100}}
            animate={{opacity:1, y:0}}
            transition={{type:"spring", 
                damping:10, 
                stiffness:150,
                 delay:0.4,
                }}
            className='text-sm opacity-50'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Alias deleniti eligendi atque ipsam. Perspiciatis, aspernatur ad facere explicabo eos delectus eligendi repellat, officia at ab velit tempore impedit voluptate accusantium!</motion.p>
            </div>
        {/* card section */}
       
      
    </div>
  )
}

export default Services
