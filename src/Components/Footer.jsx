"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      className="w-full bg-[#C9A86A] text-black py-14 mt-10"
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">

      
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h2 className="text-2xl font-serif tracking-wide "> C L U T C H</h2>
          <p className="text-sm text-black mt-3 leading-relaxed font-serif">
            We provide premium, high-quality products designed with
            precision, durability, and timeless style.  
            Your satisfaction is our top priority.
          </p>
        </motion.div>

       
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
        >
          <h3 className="text-lg font-medium mb-4 font-serif">Quick Links</h3>
          <ul className="space-y-2 text-black text-sm font-serif">
            <li><a className="hover:text-white" href="#">Home</a></li>
            <li><a className="hover:text-white" href="#">About Product</a></li>
            <li><a className="hover:text-white" href="#">Warranty</a></li>
            <li><a className="hover:text-white" href="#">Shipping & Returns</a></li>
            <li><a className="hover:text-white" href="#">Contact Us</a></li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
        >
          <h3 className="text-lg font-medium mb-4 font-serif">Customer Support</h3>
          <p className="text-sm text-black font-serif">
            📞 +91 9876543210
          </p>
          <p className="text-sm text-black mt-1  font-serif">
            📧 support@yourbrand.com
          </p>
          <p className="text-sm text-black mt-3 font-serif">
            Available 9:00 AM – 8:00 PM IST  
            Monday to Saturday
          </p>

         
          <div className="flex gap-4 mt-5 font-serif">
            <a href="#" className="text-black">
              <i className="ri-instagram-line text-2xl"></i>
            </a>
            <a href="#" className="text-black">
              <i className="ri-facebook-line text-2xl"></i>
            </a>
            <a href="#" className="text-black">
              <i className="ri-twitter-x-line text-2xl"></i>
            </a>
          </div>
        </motion.div>

      </div> 

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="text-center text-xs text-[#3A2F2F] mt-10"
      >
        © {new Date().getFullYear()} Shivaniiiiiiiclutchesss — All Rights Reserved.
      </motion.div>
    </motion.footer>
  );
}
