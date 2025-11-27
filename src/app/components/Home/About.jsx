"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function About() {
  return (
    <section className="bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        
        {/* Left Side - Image */}
        <motion.div
          className="md:w-1/2"
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <Image
            src="/assets/mission.png" 
            alt="About us"
            width={500}
            height={600}
            className="rounded-xl shadow-lg object-contain"
          />
        </motion.div>

        {/* Right Side - Text */}
        <motion.div
          className="md:w-1/2"
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-4xl font-bold text-[#2F5F48] mb-6">
            Our Mission
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
               We aim to revolutionize farming by empowering farmers with AI-driven 
          disease detection for wheat and cotton. Our goal is to help farmers 
          protect crops, reduce losses, and increase productivity with smart, 
          accessible technology.
          </p>
             <Link href="/about">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#2F5F48] text-white px-6 py-3 rounded-lg shadow-lg font-semibold"
          >
            Learn More
          </motion.button>
        </Link>
        </motion.div>
      </div>
    </section>
  );
}
