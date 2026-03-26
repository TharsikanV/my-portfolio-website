import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div id="about" className="w-full py-20">
      <div className="max-w-[1000px] mx-auto px-4 md:px-8 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center"
        >
          <h2 className="text-4xl font-bold mb-8 text-white border-b-4 border-cyan-500 inline-block pb-2">
            About Me
          </h2>
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-6 max-w-3xl">
            I am a dedicated and passionate software engineer who enjoys building scalable and efficient web applications that solve real-world problems. I thrive in fast-paced environments where I can continuously learn and adapt to new challenges. With a strong interest in modern technologies.
          </p>
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-3xl">
            I am always exploring new tools and best practices to improve the quality of my work. I am committed to writing clean, maintainable code and delivering high-quality software that creates meaningful impact.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
