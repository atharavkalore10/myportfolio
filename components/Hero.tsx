"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-28">
      <motion.div
        className="text-center max-w-4xl"
        initial={{
          opacity: 0,
          y: 60,
          scale: 0.8,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
        }}
        viewport={{
          once: false,
          amount: 0.4,
        }}
      >
        {/* Profile Image */}
        <div className="flex justify-center mb-8">
          <Image
            src="/profile.png"
            alt="Atharav Kalore"
            width={300}
            height={400}
            priority
            className="rounded-3xl border-4 border-white shadow-lg"
          />
        </div>

        {/* Name */}
        <h1 className="text-5xl md:text-6xl font-bold">
          Atharav Kalore
        </h1>

        {/* Title */}
        <h2 className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mt-4">
          Computer Engineering Diploma Student
        </h2>

        {/* Description */}
        <p className="mt-6 text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
          Passionate about Python, Web Development, and building
          real-world software projects. Currently learning React,
          Next.js, Git, and modern web technologies.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-8 flex-wrap">
          <a
            href="https://github.com/atharavkalore10"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-black px-6 py-3 rounded-lg font-medium shadow hover:scale-105 transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/atharav-kalore-275513412/"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-gray-400 px-6 py-3 rounded-lg font-medium hover:scale-105 transition"
          >
            LinkedIn
          </a>

          <a
            href="/resume.pdf"
            download
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium shadow hover:scale-105 transition"
          >
            Resume
          </a>
        </div>
      </motion.div>
    </section>
  );
}