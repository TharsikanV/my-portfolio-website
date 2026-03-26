import React from 'react';
import { motion } from 'framer-motion';

const educationData = [
  {
    level: 'GCE O/L',
    institution: `Jaffna Kaithady Vigneswara Vidyalayam ,
Sri Lanka`,
    duration: '2016',
    content:
      'Completed GCE O/L with 7 A’s, 1 C and 1 S.',
  },
  {
    level: 'GCE A/L',
    institution: 'Jaffna Hindu College, Sri Lanka',
    duration: '2017 - 2020',
    content:
      "A, 2 Bs in the Physical Science stream and a Z-score of 1.7149.",
  },
  {
    level: 'Bachelor',
    institution: 'University of Kelaniya',
    duration: '2022 - 2026',
    content:
      'BSc in Software Engineering (GPA: 3.66).',
  },
];

const Education = () => {
  return (
    <div id="education" className="w-full py-20">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="mb-12 text-center md:text-left">
          <h2 className="text-4xl font-bold text-white border-b-4 border-cyan-500 inline-block pb-2">
            Education
          </h2>
          <p className="text-gray-400 mt-4 text-lg">My academic background</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {educationData.map((item, index) => (
            <motion.div
              key={item.level}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="glass p-6 rounded-2xl border border-cyan-500/20"
            >
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-white">{item.level}</h3>
                <p className="text-cyan-400 font-medium mt-1">{item.institution}</p>
                <p className="text-sm text-gray-400 mt-2">{item.duration}</p>
              </div>
              <p className="text-gray-300 leading-relaxed">{item.content}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Education;
