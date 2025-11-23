import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <section id="about" className="relative w-full py-20 bg-gradient-to-br from-[#141414] via-[#0d0d0d] to-[#1a1a1a] text-white overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-10 w-40 h-40 border border-orange-400 rounded-full"></div>
        <div className="absolute bottom-10 left-20 w-28 h-28 bg-orange-400/10 rounded-full blur-2xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            About <span className="text-orange-400">Coders Cafe</span>
          </h2>
          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto">
            Where technology meets the perfect cup of coffee
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-orange-200">Our Story</h3>
            <p className="text-gray-300 leading-relaxed">
              Founded by passionate developers and coffee enthusiasts, Coders Cafe is more than just a coffee shop. 
              We're a community where innovation brews alongside the perfect espresso.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Every cup is crafted with precision, every space designed for creativity, and every moment 
              dedicated to fueling the next big idea.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-6"
          >
            <div className="bg-black/30 backdrop-blur-sm p-6 rounded-xl border border-gray-700/30 text-center">
              <h4 className="text-3xl font-bold text-orange-400 mb-2">50K+</h4>
              <p className="text-gray-300 text-sm">Cups Served</p>
            </div>
            <div className="bg-black/30 backdrop-blur-sm p-6 rounded-xl border border-gray-700/30 text-center">
              <h4 className="text-3xl font-bold text-orange-400 mb-2">15+</h4>
              <p className="text-gray-300 text-sm">Locations</p>
            </div>
            <div className="bg-black/30 backdrop-blur-sm p-6 rounded-xl border border-gray-700/30 text-center">
              <h4 className="text-3xl font-bold text-orange-400 mb-2">24/7</h4>
              <p className="text-gray-300 text-sm">Support</p>
            </div>
            <div className="bg-black/30 backdrop-blur-sm p-6 rounded-xl border border-gray-700/30 text-center">
              <h4 className="text-3xl font-bold text-orange-400 mb-2">100%</h4>
              <p className="text-gray-300 text-sm">Quality</p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  )
}

export default About