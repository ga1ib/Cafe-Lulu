import React from 'react'
import { motion } from 'framer-motion'
import Coffee1 from '../assets/coffee/coffee1.png'
import Coffee3 from '../assets/coffee/coffee3.png'

const servicesData = [
    {
        id:1,
        image: Coffee1,
        title:'Black Coffee',
        subtitle:'Strong and Bold',
    },
    {
        id:2,
        image: Coffee3,
        title:'Hot Coffee',
        subtitle:'Strong and Bold',
    },
    {
        id:3,
        image: Coffee1,
        title:'Cold Coffee',
        subtitle:'Strong and Bold',
    },
]

const Services = () => {
  return (
    <div id="products" className='container mx-auto my-16 space-y-4 px-4'>
        {/* header Section */}
        <div className='text-center max-w-lg mx-auto space-y-2'>
            <motion.h1
            initial={{opacity:0, y:100}}
            whileInView={{opacity:1, y:0}}
            transition={{type:"spring", 
                damping:10, 
                stiffness:150, 
                delay:0.2,
                }}
            className='text-2xl sm:text-3xl font-bold text-gray-500'>Fresh and <span className='text-amber-400'>Tasty Coffee</span>
            </motion.h1>
            <motion.p
            initial={{opacity:0, y:100}}
            whileInView={{opacity:1, y:0}}
            transition={{type:"spring", 
                damping:10, 
                stiffness:150,
                 delay:0.4,
                }}
            className='text-xs sm:text-sm opacity-50 px-4'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Alias deleniti eligendi atque ipsam. Perspiciatis, aspernatur ad facere explicabo eos delectus eligendi repellat, officia at ab velit tempore impedit voluptate accusantium!</motion.p>
            </div>
        {/* card section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto px-4 sm:px-6 z-10">
  {servicesData.map(({ id, image, title, subtitle }, index) => (
    <motion.div
      key={id}
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        damping: 10,
        stiffness: 150,
        delay: 0.6 + (index * 0.2),
      }}
      className="bg-white/10 backdrop-blur-sm p-4 sm:p-6 rounded-lg border border-gray-700/30 shadow-lg"
    >
      <img
        src={image}
        alt={title}
        className="w-full h-[150px] sm:h-[180px] md:h-[200px] object-cover rounded-lg mb-4 sm:mb-6"
      />
      <h2 className="text-lg sm:text-xl font-bold text-gray-500">{title}</h2>
      <p className="text-xs sm:text-sm opacity-50">{subtitle}</p>
    </motion.div>
  ))}
</div>

    </div>
  )
}

export default Services