import React from 'react';
import { motion } from 'framer-motion';
import { AiOutlineGithub, AiOutlineLink } from 'react-icons/ai';

// const projects = [
//   {
//     title: 'E-commerce Platform',
//     desc: 'A full-stack e-commerce platform built with React, Node.js, and MongoDB.',
//     tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe'],
//     img: 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
//     github: '#',
//     demo: '#',
//   },
//   {
//     title: 'Crypto Dashboard',
//     desc: 'Real-time cryptocurrency dashboard tracking prices and market trends using public APIs Real-time cryptocurrency dashboard tracking prices and market trends using public APIs Real-time cryptocurrency dashboard tracking prices and market trends using public APIs.',
//     tech: ['React', 'Chart.js', 'REST API', 'Tailwind CSS'],
//     img: 'https://images.unsplash.com/photo-1621416894056-ee306155ed13?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
//     github: '#',
//     demo: '#',
//   },
//   {
//     title: 'Task Management App',
//     desc: 'A Kanban-style task management board with drag-and-drop functionality built with React .',
//     tech: ['React', 'DnD Kit', 'Context API', 'Local Storage'],
//     img: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
//     github: '#',
//     demo: '#',
//   },
//   {
//     title: 'Task Management App',
//     desc: 'A Kanban-style task management board with drag-and-drop functionality built with React.',
//     tech: ['React', 'Firebase', 'Tailwind CSS', 'Framer Motion'],
//     img: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
//     github: '#',
//     demo: '#',
//   },
// ];
const projects = [
  {
    title: 'HealthSync',
    desc: 'AI-powered disease prediction platform with admin and user dashboards. Includes report downloads, chatbot recommendations, history tracking, subscriptions, and payments, with secure role-based access.',
    // desc: 'An AI-powered disease prediction platform with admin and user dashboards. Features include disease prediction, report downloads, chatbot recommendations, history tracking, subscription management, and payment plans. Managed user data, implemented role-based access, and designed a seamless UI/UX.',
    tech: ['MERN Stack',  'React', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS','Generative AI'],
    img: 'https://medresearch.umich.edu/sites/default/files/styles/card/public/2025-12/pulse-ekg-vitals-heartbeat-digital.jpg?h=f0fb51a5&itok=q4sDhxqq',
    github: 'https://github.com/orgs/HealthSync-CareWaveCrew/repositories',
    demo: '#',
  },
  {
    title: 'E-commerce Website',
    desc: 'Full-stack e-commerce platform similar to Amazon with JWT authentication, payment gateway, product filters, and a responsive, intuitive shopping UI for a seamless user experience.',
    // desc: 'A comprehensive e-commerce platform similar to Amazon with JWT authentication, payment gateway integration, and product filters for price, rating, and category. Designed an intuitive, responsive UI for seamless shopping experience.',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT'],
    img: 'https://webandcrafts.com/_next/image?url=https%3A%2F%2Fadmin.wac.co%2Fuploads%2FWhat_is_E_commerce_and_What_are_its_Applications_2_d2eb0d4402.jpg&w=4500&q=90',
    github: 'https://github.com/TharsikanV/mernProject.git',
    demo: '#',
  },
  {
    title: 'Blog Website',
    desc: 'Professional blog website with a customized admin interface. Enables smooth content management, responsive design, and a user-friendly interface for readers and editors.',
    // desc: 'A professional, user-friendly blog website with a customized admin interface for content management.',
    tech: ['Django 5', 'MySQL', 'Bootstrap'],
    img: 'https://i0.wp.com/themes.svn.wordpress.org/vw-blog-magazine/1.3.5/screenshot.png?w=post-thumbnail&strip=all',
    github: 'https://github.com/TharsikanV/Django-Blog-Project.git',
    demo: '#',
  },
  {
    title: 'Chatting Website',
    desc: 'Real-time chat application using Socket.io with online status indicators, media sharing, and group messaging. Provides a responsive interface for real-time communication.',
    // desc: 'A real-time chat application using Socket.io, supporting media sharing and online status indicators for users.',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Socket.io', 'Redux Toolkit'],
    img: 'https://www.superoffice.com/contentassets/1089ec36ffd94d3a9802e0b602749635/live-chat-benefits.png?v=494f95',
    github: 'https://github.com/TharsikanV/chat-app.git',
    demo: '#',
  },
  {
    title: 'Mobile Shop Website',
    desc: 'Responsive mobile shop website with email verification, product management, and OOP-based backend functionality for a secure and seamless shopping experience.',
    // desc: 'A responsive mobile shop website with email verification and OOP-based backend functionality.',
    tech: ['HTML', 'CSS', 'PHP', 'Bootstrap'],
    img: 'https://media.licdn.com/dms/image/v2/D4D12AQG0NMBwOtr-IA/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1712297539871?e=2147483647&v=beta&t=E-ccKcy0Sr4Nz5NqcEM0sW70Pc6w-tB1_PucQjjN3OM',
    github: 'https://github.com/TharsikanV/finalProject.git',
    demo: '#',
  },
  {
    title: 'BookStore Service Backend',
    desc: 'Backend service for a bookstore with secure JWT authentication and role-based access, enabling safe transactions and admin management features.',
    // desc: 'Backend service for a bookstore with secure JWT authentication for users and admin.',
    tech: ['Spring Boot', 'JWT'],
    img: 'https://www.shutterstock.com/image-photo/new-york-city-ny-us-600nw-2614830577.jpg',
    github: 'https://github.com/TharsikanV/bookstore_backend_using_springboot.git',
    demo: '#',
  },
  {
    title: 'Athlete Recognizer Website',
    desc: 'ML application to identify sports personalities using SVM, Logistic Regression, and Random Forest. Includes a clean UI built with HTML, CSS, and JavaScript.',
    // desc: 'An ML application to identify sports personalities using SVM, Logistic Regression, and Random Forest. Designed a UI with HTML, CSS, and JavaScript.',
    tech: ['Python', 'OpenCV', 'Flask'],
    img: 'https://sirc.ca/wp-content/uploads/2019/07/fotolia_62047262_subscription_monthly_m.jpg',
    github: 'https://github.com/TharsikanV/SportsPersonClassifier.git',
    demo: '#',
  },
  {
    title: 'Disease Predictor System',
    desc: 'Python web app using Streamlit for predicting multiple diseases including Diabetes, Heart Disease, and Parkinson’s. Provides user friendly interface.',
    // desc: 'A Python-based web app using Streamlit for predicting multiple diseases including Diabetes, Heart Disease, and Parkinson’s.',
    tech: ['Python', 'Streamlit'],
    img: 'https://learn.hms.harvard.edu/sites/default/files/styles/927x524/public/2025-01/Putting%20Values%20at%20the%20Forefront%20of%20Health%20Care_7.13.23.jpg?h=f679d08d&itok=5pjvvxYt',
    github: 'https://github.com/TharsikanV/Multiple-Disease-Prediction-System.git',
    demo: '#',
  },
];
const Portfolio = () => {
  return (
    <div id="portfolio" className="w-full py-20 relative">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-white border-b-4 border-cyan-500 inline-block pb-2">
            My Projects
          </h2>
          <p className="text-gray-400 mt-4 text-lg">Check out some of my recent work</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="glass-dark rounded-2xl overflow-hidden group hover:shadow-cyan-500/20 hover:shadow-2xl transition-all"
            >
              <div className="relative h-60 overflow-hidden">
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/40 transition-colors text-white">
                    <AiOutlineGithub size={24} />
                  </a>
                  {/* <a href={project.demo} className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/40 transition-colors text-white">
                     <AiOutlineLink size={24} />
                  </a> */}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400">{project.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-full text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-500/30"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;


// import React from 'react';
// import { motion } from 'framer-motion';
// import { AiOutlineGithub, AiOutlineLink } from 'react-icons/ai';

// const projects = [
//   {
//     title: 'HealthSync (MERN Stack)',
//     desc: 'An AI-powered disease prediction platform with admin and user dashboards. Features include disease prediction, report downloads, chatbot recommendations, history tracking, subscription management, and payment plans. Managed user data, implemented role-based access, and designed a seamless UI/UX.',
//     tech: ['MERN Stack', 'Generative AI', 'React', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS'],
//     img: 'https://images.unsplash.com/photo-1581091215365-5aa93b70c61f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
//     github: '#',
//     demo: '#',
//   },
//   {
//     title: 'E-commerce Website (MERN Stack)',
//     desc: 'A comprehensive e-commerce platform similar to Amazon with JWT authentication, payment gateway integration, and product filters for price, rating, and category. Designed an intuitive, responsive UI for seamless shopping experience.',
//     tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT'],
//     img: 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
//     github: '#',
//     demo: '#',
//   },
//   {
//     title: 'Blog Website (Django)',
//     desc: 'A professional, user-friendly blog website with a customized admin interface for content management.',
//     tech: ['Django 5', 'MySQL', 'Bootstrap'],
//     img: 'https://images.unsplash.com/photo-1590608897129-79b8e4a1f8da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
//     github: '#',
//     demo: '#',
//   },
//   {
//     title: 'Chatting Website (MERN Stack)',
//     desc: 'A real-time chat application using Socket.io, supporting media sharing and online status indicators for users.',
//     tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Socket.io', 'Redux Toolkit'],
//     img: 'https://images.unsplash.com/photo-1590608897129-79b8e4a1f8da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
//     github: '#',
//     demo: '#',
//   },
//   {
//     title: 'Mobile Shop Website',
//     desc: 'A responsive mobile shop website with email verification and OOP-based backend functionality.',
//     tech: ['HTML', 'CSS', 'PHP', 'Bootstrap'],
//     img: 'https://images.unsplash.com/photo-1564866657312-3c7d7d7c60b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
//     github: '#',
//     demo: '#',
//   },
//   {
//     title: 'BookStore Service Backend',
//     desc: 'Backend service for a bookstore with secure JWT authentication for users and admin.',
//     tech: ['Spring Boot', 'JWT'],
//     img: 'https://images.unsplash.com/photo-1601597116350-93b2b004f3a4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
//     github: '#',
//     demo: '#',
//   },
//   {
//     title: 'Athlete Recognizer Website',
//     desc: 'An ML application to identify sports personalities using SVM, Logistic Regression, and Random Forest. Designed a UI with HTML, CSS, and JavaScript.',
//     tech: ['Python', 'OpenCV', 'Flask'],
//     img: 'https://images.unsplash.com/photo-1573497019413-63a77b3bbf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
//     github: '#',
//     demo: '#',
//   },
//   {
//     title: 'Disease Predictor System',
//     desc: 'A Python-based web app using Streamlit for predicting multiple diseases including Diabetes, Heart Disease, and Parkinson’s.',
//     tech: ['Python', 'Streamlit'],
//     img: 'https://images.unsplash.com/photo-1581093458798-1590d46e88f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
//     github: '#',
//     demo: '#',
//   },
// ];

// const Projects = () => {
//   return (
//     <div id="projects" className="w-full py-20 bg-gray-900 text-white">
//       <div className="max-w-[1000px] mx-auto px-4 md:px-8">
//         <div className="mb-12 text-center md:text-left">
//           <h2 className="text-4xl font-bold border-b-4 border-cyan-500 inline-block pb-2">
//             My Projects
//           </h2>
//           <p className="text-gray-400 mt-4 text-lg">Some of the projects I have worked on recently</p>
//         </div>

//         <div className="flex flex-col gap-6">
//           {projects.map((project, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5, delay: index * 0.15 }}
//               viewport={{ once: true }}
//               className="glass-dark p-6 md:p-8 rounded-2xl border-l-4 border-l-cyan-500"
//             >
//               <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
//                 <h3 className="text-2xl font-bold text-white">{project.title}</h3>
//                 <div className="flex gap-3 mt-3 md:mt-0">
//                   {project.github && (
//                     <a href={project.github} target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition">
//                       <AiOutlineGithub size={24} />
//                     </a>
//                   )}
//                   {/* {project.demo && (
//                     <a href={project.demo} target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition">
//                       <AiOutlineLink size={24} />
//                     </a>
//                   )} */}
//                 </div>
//               </div>
//               <p className="text-gray-300 leading-relaxed text-lg mb-4">{project.desc}</p>
//               <div className="flex flex-wrap gap-2">
//                 {project.tech.map((tech) => (
//                   <span
//                     key={tech}
//                     className="px-3 py-1 rounded-full text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-500/30"
//                   >
//                     {tech}
//                   </span>
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Projects;