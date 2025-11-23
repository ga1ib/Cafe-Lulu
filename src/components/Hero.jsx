import React from "react";
import BlackCoffee from "../assets/black.png";
import Navbar from "./Navbar";
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <main id="home" className="w-full min-h-screen bg-[#0d0d0d] text-white relative overflow-hidden">
 
      {/* Split background */}
      <div className="absolute inset-0 flex">
        <div className="w-1/2 bg-[#0d0d0d]"></div>
        <div className="w-1/2 bg-[#141414]"></div>
      </div>

      {/* Top Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent"></div>

      {/* ================= NAVBAR ================= */}
      <div className="relative z-30">
        <Navbar />
      </div>

      {/* ================= HERO SECTION ================= */}
      <section className="relative z-20 flex flex-col items-center justify-center mt-10 px-4">

        {/* Background faint text */}
        <motion.h1
          initial={{opacity:0, y:100}}
          animate={{opacity:1, y:0}}
          transition={{type:"spring", 
              damping:10, 
              stiffness:150, 
              delay:0.2,
              }}
          className="absolute top-20 sm:top-32 md:top-24 text-[80px] sm:text-[120px] md:text-[160px] lg:text-[250px] font-bold 
          text-gray-800 opacity-10 select-none leading-none whitespace-nowrap"
        >
          Blvck Tumbler
        </motion.h1>

        {/* Center Image Wrapper */}
        <div className="relative flex items-center justify-center mt-16 sm:mt-20">

          {/* Circle Accent */}
          <motion.div
            initial={{opacity:0, scale:0}}
            animate={{opacity:1, scale:1}}
            transition={{type:"spring", 
                damping:10, 
                stiffness:150, 
                delay:0.4,
                }}
            className="absolute -right-8 sm:-right-14 top-6 sm:top-10 w-[120px] h-[120px] sm:w-[160px] sm:h-[160px] border-[15px] sm:border-[20px] 
            border-orange-400 rounded-full opacity-90"
          ></motion.div>

          {/* Product Image */}
          <motion.img
            initial={{opacity:0, y:50}}
            animate={{opacity:1, y:0}}
            transition={{type:"spring", 
                damping:10, 
                stiffness:150, 
                delay:0.6,
                }}
            src={BlackCoffee}
            alt="Blvck Tumbler"
            className="relative z-30 w-[200px] sm:w-[260px] md:w-[320px] lg:w-[360px] drop-shadow-[0px_20px_40px_rgba(0,0,0,0.6)]"
          />
        </div>

        {/* Text Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-14 mt-8 sm:mt-12 lg:mt-0 md:mt-4 max-w-6xl px-4 sm:px-10">

          {/* Left Card */}
          <motion.div
            initial={{opacity:0, y:100}}
            animate={{opacity:1, y:0}}
            transition={{type:"spring", 
                damping:10, 
                stiffness:150, 
                delay:0.8,
                }}
            className="bg-black/20 backdrop-blur-sm p-4 sm:p-6 rounded-lg border border-gray-700/30 shadow-lg"
          >
            <h2 className="text-base sm:text-lg font-semibold text-orange-200 mb-3">
              Black Lifestyle Lovers,
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit
              distinctio nobis odit earum nemo. Sed fugiat dolores hic vel.
            </p>
          </motion.div>

          {/* Right Card */}
          <motion.div
            initial={{opacity:0, y:100}}
            animate={{opacity:1, y:0}}
            transition={{type:"spring", 
                damping:10, 
                stiffness:150, 
                delay:1.0,
                }}
            className="bg-black/20 backdrop-blur-sm p-4 sm:p-6 rounded-lg border border-gray-700/30 shadow-lg"
          >
            <h2 className="text-base sm:text-lg font-semibold text-orange-200 mb-3">
              The Design,
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit
              distinctio nobis odit earum nemo. Sed fugiat dolores hic vel.
            </p>
          </motion.div>

        </div>
      </section>
    </main>
  );
};

export default Hero;