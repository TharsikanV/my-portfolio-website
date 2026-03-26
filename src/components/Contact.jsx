import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <div id="contact" className="w-full py-20">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="w-full glass-dark p-8 md:p-12 rounded-3xl"
        >
          <h2 className="text-4xl font-bold text-white border-b-4 border-cyan-500 inline-block pb-2 mb-6">
            Let's Connect
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            Have a question or want to work together? Send me an email and I'll get back to you soon.
          </p>

          <a
            href="mailto:tharsikan645@gmail.com"
            className="inline-flex items-center justify-center py-4 px-8 bg-linear-to-r from-cyan-500 to-blue-500 rounded-xl text-white font-bold text-lg hover:opacity-90 transition-opacity"
          >
            Email Me
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
