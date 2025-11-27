"use client";
import React from "react";
import { motion } from "framer-motion";
import { Leaf, Sprout, AlertTriangle, Brain } from "lucide-react";

const AboutPage = () => {
  return (
    <section className="bg-gradient-to-b from-green-50 to-yellow-50 text-gray-800 overflow-hidden">
      {/* 🌾 Hero Section */}
      <div className="relative h-[65vh] flex flex-col items-center justify-center text-center bg-[url('/assets/field-bg.jpg')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/50"></div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-3xl px-6"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg">
            Empowering Farmers with AI 🌾
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mt-4">
            Combining Artificial Intelligence with Agriculture to protect crops,
            increase yield, and ensure food security.
          </p>
        </motion.div>
      </div>

      {/* 🌱 Mission Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-6 py-20 text-center"
      >
        <h2 className="text-4xl font-bold text-green-800 mb-4 flex justify-center items-center gap-2">
          <Sprout className="text-green-600 w-8 h-8" /> Our Mission
        </h2>
        <p className="text-gray-700 leading-relaxed text-lg max-w-3xl mx-auto">
          Our mission is to empower farmers through AI technology — enabling
          them to detect crop diseases in wheat and cotton with just one image.
          We aim to minimize crop loss, improve productivity, and support
          sustainable farming practices.
        </p>
      </motion.div>

      {/* 🧠 What We Do */}
      <div className="py-20 bg-gradient-to-r from-green-100 via-yellow-50 to-green-100">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">
          <motion.img
            src="/assets/ai-detection.jpg"
            alt="AI Detection"
            className="rounded-3xl shadow-2xl"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          />
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-green-800 mb-4 flex items-center gap-2">
              <Brain className="text-green-600 w-8 h-8" /> What We Do
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              Our AI system analyzes uploaded crop leaf images to detect
              diseases like *Wheat Leaf Rust* or *Cotton Curl Virus* in seconds.
              It then recommends scientifically proven treatments and
              preventive steps. The goal: help farmers make quick, informed
              decisions with just one click.
            </p>
          </motion.div>
        </div>
      </div>

      {/* 🌾 Problems Section */}
      <div className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-green-800 mb-8 flex justify-center items-center gap-2"
          >
            <AlertTriangle className="text-yellow-500 w-8 h-8" /> Problems
            Farmers Face
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Late Disease Detection",
                desc: "Farmers often realize disease symptoms when it's too late, causing irreversible damage.",
              },
              {
                title: "Lack of Expert Guidance",
                desc: "Most rural farmers lack direct access to agronomists or agricultural experts.",
              },
              {
                title: "High Pesticide Cost",
                desc: "Overuse of chemicals increases expenses and harms soil quality long-term.",
              },
              {
                title: "Low Yield Efficiency",
                desc: "Diseases and pest attacks can drastically reduce harvest productivity.",
              },
              {
                title: "Climate-Driven Challenges",
                desc: "Rising temperatures and humidity create ideal conditions for crop diseases.",
              },
              {
                title: "Unawareness of AI Tools",
                desc: "Many farmers remain unaware of how digital tools can help them monitor crop health.",
              },
            ].map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-green-50 hover:bg-green-100 transition p-6 rounded-2xl shadow-md border border-green-100"
              >
                <h3 className="font-semibold text-green-800 text-xl mb-2">
                  {problem.title}
                </h3>
                <p className="text-gray-700">{problem.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* 🌍 Future Vision */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 px-6 text-center bg-gradient-to-t from-green-200 to-yellow-50"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-green-800 mb-4">
            Our Vision for the Future
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            We envision a world where every farmer — whether in remote villages
            or modern cities — can access AI tools to protect their crops and
            maximize yield. Our goal is to make agriculture smarter, greener,
            and more sustainable for generations to come.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutPage;
