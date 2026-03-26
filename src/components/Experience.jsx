import React from 'react';
import { motion } from 'framer-motion';

// const experiences = [
//   {
//     company: 'QTechy IT Solutions',
//     role: 'Associate Software Engineer',
//     duration: ' Apr 2025 - Feb 2026',
//     description: 'Lead the frontend team to build modern scalable web applications using React and Tailwind CSS. Improved performance by 40% and mentored junior developers.'
//   },
//   {
//     company: 'QTechy IT Solutions',
//     role: 'Software Engineer Intern',
//     duration: ' Oct 2024 - Apr 2025',
//     description: 'Developed responsive user interfaces for various clients. Collaborated closely with designers and backend engineers to deliver high-quality products.'
//   },
// ];

const experiences = [
  {
    company: 'QTechy',
    companyUrl: 'https://qtechy.com.au/',
    role: 'Associate Software Engineer',
    duration: 'Apr 2025 – Present',
    description: (
      <ul className="list-disc list-inside space-y-2">
        <li>
          <strong>PADV Chair Rentals:</strong> Led core business modules including booking, orders, sales, and invoicing.
        </li>
        <li>
          <strong>Pacific Tupe Platform:</strong> Engineered a multi-module system covering user roles, agent/store management, transfers, exchange rates, payments, and support workflows.
        </li>
        <li>
          <strong>ExLabour System:</strong> Developed user dashboards with jobs, bookings, affiliate management, tickets, reviews, and account/security settings.
        </li>
        <li>
          Improved system architecture, optimized performance, and mentored interns while collaborating in Agile teams using Git.
        </li>
      </ul>
    )
  },
  {
    company: 'QTechy',
    companyUrl: 'https://qtechy.com.au/',
    role: 'Software Engineer Intern',
    duration: 'Oct 2024 – Apr 2025',
    description: (
      <ul className="list-disc list-inside space-y-2">
        <li>
          <strong>GMB Blinds & Curtains:</strong> Developed admin dashboards and product modules for sales tracking, budgeting, and customization.
        </li>
        <li>
          <strong>Sathu Event Hire:</strong> Built responsive landing pages, product pages, and booking carts.
        </li>
        <li>
          <strong>PADV Platform:</strong> Implemented full-stack features including authentication, order management, and customer handling.
        </li>
        <li>
          Designed invoice and payment systems with PDF/email integration using REST APIs (Node.js, Express.js) and dynamic UIs (React, Tailwind CSS).
        </li>
      </ul>
    )
  },
  {
    company: 'Freelance Projects',
    role: 'Freelancer',
    duration: 'Aug 2024 – Present',
    description: (
      <ul className="list-disc list-inside space-y-2">
        <li>
          <strong>Room Reservation System (Java):</strong> Designed and developed a booking system with scheduling, availability management, and user-friendly interfaces.
        </li>
        <li>
          <strong>Internship Finder Platform (MERN):</strong> Built a full-stack web application connecting students with internship opportunities, including authentication and job listing features.
        </li>
      </ul>
    )
  },
];

const Experience = () => {
  return (
    <div id="experience" className="w-full py-20">
      <div className="max-w-[1000px] mx-auto px-4 md:px-8">
        <div className="mb-12 text-center md:text-left">
          <h2 className="text-4xl font-bold text-white border-b-4 border-cyan-500 inline-block pb-2">
            Experience
          </h2>
          <p className="text-gray-400 mt-4 text-lg">My professional journey</p>
        </div>

        <div className="flex flex-col gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="glass p-6 md:p-8 rounded-2xl relative border-l-4 border-l-cyan-500"
            >
              <div className="flex flex-col md:flex-row justify-between md:items-center mb-4">
                <div>
                   <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                   <h4 className="text-xl font-medium">
                     {exp.companyUrl ? (
                       <a
                         href={exp.companyUrl}
                         target="_blank"
                         rel="noopener noreferrer"
                         className="text-cyan-400 hover:underline"
                       >
                         {exp.company}
                       </a>
                     ) : (
                       <span className="text-cyan-400">{exp.company}</span>
                     )}
                   </h4>
                </div>
                <div className="mt-2 md:mt-0 glass-dark px-4 py-1 rounded-full text-gray-300 text-sm font-semibold max-w-max border border-cyan-500/30">
                  {exp.duration}
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed text-lg">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
