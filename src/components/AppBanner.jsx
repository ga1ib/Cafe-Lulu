import React from 'react'
import { motion } from 'framer-motion'

const AppBanner = () => {
  return (
    <section className="relative w-full py-20 bg-gradient-to-br from-[#0d0d0d] via-[#141414] to-[#1a1a1a] text-white overflow-hidden">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border-2 border-orange-400 rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 border-2 border-orange-300 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-orange-400/20 rounded-full blur-xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Download Our <span className="text-orange-400">Mobile App</span>
          </h2>
          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Experience the ultimate coffee ordering experience with our mobile app. 
            Order ahead, customize your drinks, and earn rewards with every purchase.
          </p>
        </motion.div>

        {/* App Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-black/30 backdrop-blur-sm p-8 rounded-xl border border-gray-700/30 text-center"
          >
            <div className="w-16 h-16 bg-orange-400/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">📱</span>
            </div>
            <h3 className="text-xl font-semibold text-orange-200 mb-4">Easy Ordering</h3>
            <p className="text-gray-300 text-sm">Order your favorite coffee with just a few taps</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-black/30 backdrop-blur-sm p-8 rounded-xl border border-gray-700/30 text-center"
          >
            <div className="w-16 h-16 bg-orange-400/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-xl font-semibold text-orange-200 mb-4">Quick Pickup</h3>
            <p className="text-gray-300 text-sm">Skip the line with our express pickup feature</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-black/30 backdrop-blur-sm p-8 rounded-xl border border-gray-700/30 text-center"
          >
            <div className="w-16 h-16 bg-orange-400/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">🎁</span>
            </div>
            <h3 className="text-xl font-semibold text-orange-200 mb-4">Rewards</h3>
            <p className="text-gray-300 text-sm">Earn points and get free drinks with every order</p>
          </motion.div>

        </div>

        {/* Download Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <button className="bg-black/50 hover:bg-black/70 border border-gray-600 px-8 py-4 rounded-xl flex items-center gap-4 transition-all duration-300 hover:scale-105">
            <span className="text-3xl">📱</span>
            <div className="text-left">
              <p className="text-xs text-gray-400">Download on the</p>
              <p className="text-lg font-semibold">App Store</p>
            </div>
          </button>

          <button className="bg-black/50 hover:bg-black/70 border border-gray-600 px-8 py-4 rounded-xl flex items-center gap-4 transition-all duration-300 hover:scale-105">
            <span className="text-3xl">🤖</span>
            <div className="text-left">
              <p className="text-xs text-gray-400">Get it on</p>
              <p className="text-lg font-semibold">Google Play</p>
            </div>
          </button>
        </motion.div>

      </div>
    </section>
  )
}

export default AppBanner