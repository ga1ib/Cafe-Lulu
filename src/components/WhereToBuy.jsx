import React from 'react'
import { motion } from 'framer-motion'

const WhereToBuy = () => {
  const locations = [
    {
      id: 1,
      name: "Downtown Cafe",
      address: "123 Main Street, Downtown",
      hours: "6:00 AM - 10:00 PM",
      phone: "(555) 123-4567"
    },
    {
      id: 2,
      name: "University Branch",
      address: "456 College Ave, Campus",
      hours: "5:30 AM - 11:00 PM",
      phone: "(555) 234-5678"
    },
    {
      id: 3,
      name: "Mall Location",
      address: "789 Shopping Center, Mall",
      hours: "8:00 AM - 9:00 PM",
      phone: "(555) 345-6789"
    }
  ]

  return (
    <section className="relative w-full py-20 bg-gradient-to-br from-[#141414] via-[#0d0d0d] to-[#1a1a1a] text-white overflow-hidden">
      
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
            Where to <span className="text-orange-400">Find Us</span>
          </h2>
          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto">
            Visit our locations and experience the perfect blend of taste and ambiance
          </p>
        </motion.div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {locations.map((location, index) => (
            <motion.div
              key={location.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-black/30 backdrop-blur-sm p-8 rounded-xl border border-gray-700/30 hover:border-orange-400/50 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-orange-400/20 rounded-full flex items-center justify-center">
                  <span className="text-xl">📍</span>
                </div>
                <h3 className="text-xl font-semibold text-orange-200">{location.name}</h3>
              </div>
              
              <div className="space-y-4 text-gray-300">
                <div className="flex items-start gap-3">
                  <span className="text-orange-400 mt-1">📍</span>
                  <p className="text-sm">{location.address}</p>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-orange-400">🕒</span>
                  <p className="text-sm">{location.hours}</p>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-orange-400">📞</span>
                  <p className="text-sm">{location.phone}</p>
                </div>
              </div>

              <button className="w-full mt-6 bg-orange-400/20 hover:bg-orange-400/30 border border-orange-400/50 py-3 rounded-lg transition-all duration-300 hover:scale-105">
                <span className="text-orange-200 font-medium">Get Directions</span>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center bg-black/40 backdrop-blur-sm p-12 rounded-2xl border border-gray-700/30"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Can't Find a Location Near You?
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            We're expanding! Sign up to be notified when we open a new location in your area.
          </p>
          <button className="bg-orange-400 hover:bg-orange-500 text-black font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105">
            Notify Me
          </button>
        </motion.div>

      </div>
    </section>
  )
}

export default WhereToBuy