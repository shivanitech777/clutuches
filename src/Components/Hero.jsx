"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9, rotateY: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: { duration: 1, ease: "easeOut" },
    },
  };

  return (
    <section className="relative w-full bg-gradient-to-br from-[#faf9f7] via-[#f5f3f0] to-[#ede9e5] min-h-screen overflow-hidden">
     
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 -left-40 w-80 h-80 bg-amber-100/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 -right-32 w-96 h-96 bg-stone-200/30 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 lg:py-32">
        <motion.div
          className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
         
          <motion.div className="space-y-8" variants={itemVariants}>
           
       

            <motion.h1
              className="text-5xl sm:text-6xl lg:text-7xl font-light leading-tight text-stone-900 tracking-tight"
              variants={itemVariants}
            >
              The{" "}
              <motion.span
                className="font-serif italic text-amber-900"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Perfect
              </motion.span>{" "}
              Clutch
            </motion.h1>

        
            <motion.p
              className="text-lg text-stone-600 max-w-md leading-relaxed"
              variants={itemVariants}
            >
              Meticulously crafted from premium Italian leather. Each clutch tells a story of artistry, sophistication, and timeless elegance.
            </motion.p>

           
            <motion.div className="space-y-3 pt-2" variants={itemVariants}>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-amber-700 rounded-full"></div>
                <p className="text-stone-700">100% Genuine Italian Leather</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-amber-700 rounded-full"></div>
                <p className="text-stone-700">Handmade with Heritage Techniques</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-amber-700 rounded-full"></div>
                <p className="text-stone-700">Lifetime Quality Guarantee</p>
              </div>
            </motion.div>

         
            <motion.div
              className="flex flex-col sm:flex-row items-center gap-4 pt-6"
              variants={itemVariants}
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto px-8 py-4 bg-stone-900 text-white rounded-lg font-semibold shadow-lg hover:bg-stone-800 transition-colors"
              >
                Shop Now
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgba(120, 113, 108, 0.1)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto px-8 py-4 border-2 border-stone-900 text-stone-900 rounded-lg font-semibold hover:bg-stone-50 transition-colors"
              >
                View Collection
              </motion.button>
            </motion.div>

       
          </motion.div>


          <motion.div
            className="flex justify-center items-center"
            variants={imageVariants}
          >
            <motion.div
              className="relative w-full max-w-md aspect-square"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-100/40 to-stone-200/40 rounded-2xl blur-2xl"></div>
              <Image
                src="/brown.jpg"
                alt="Premium Leather Clutch"
                width={500}
                height={500}
                className="relative z-10 w-full h-full object-cover  shadow-2xl"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

     
      <motion.div
        className="absolute top-1/4 right-1/4 w-3 h-3 bg-amber-700/30 rounded-full"
        animate={{ y: [0, 30, 0], x: [0, 15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      ></motion.div>
      <motion.div
        className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-stone-400/30 rounded-full"
        animate={{ y: [0, -25, 0], x: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      ></motion.div>
    </section>
  );
}
