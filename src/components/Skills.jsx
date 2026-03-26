import React, { useState } from 'react';
import { motion } from 'framer-motion';

const skillsData = {
  Languages: [
    { name: 'HTML', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
    { name: 'CSS', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
    { name: 'JavaScript', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
    { name: 'Java', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
    { name: 'Python', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
    { name: 'C', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg' },
    { name: 'TypeScript', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
    { name: 'PHP', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg' },
    { name: 'R', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/r/r-original.svg' },
  ],
  Frameworks:
    //  [
    //   { name: 'React', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
    //   { name: 'Next.js', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg' },
    //   { name: 'Tailwind CSS', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
    //   { name: 'Node.js', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
    // ],
    [
      // Frontend Frameworks / Libraries
      { name: 'React', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Node.js', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'Express.js', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
      { name: 'Spring Boot', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg' },

      // { name: 'Angular', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg' },
      // { name: 'Vue.js', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
      // { name: 'Svelte', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg' },

      // CSS Frameworks / UI Libraries
      { name: 'Tailwind CSS', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
      { name: 'Bootstrap', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
      // { name: 'Material UI', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg' },
      // { name: 'Chakra UI', img: 'https://avatars.githubusercontent.com/u/54212428?s=200&v=4' },

      // Backend Frameworks
      
      { name: 'Django', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg' },
      { name: 'Flask', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg' },
        { name: 'Next.js', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
      // { name: 'Laravel', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },

      // Full-stack Frameworks
      // { name: 'NestJS', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-plain.svg' },
      // { name: 'Nuxt.js', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nuxtjs/nuxtjs-original.svg' },

      // Mobile / Cross-platform
      // { name: 'React Native', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      // { name: 'Flutter', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },

      // Databases (since MERN includes DB)
      // { name: 'MongoDB', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      // { name: 'MySQL', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      // { name: 'PostgreSQL', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },

      // Tools often shown with frameworks
      { name: 'Firebase', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
      { name: 'Docker', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
    ],
  Databases: [
    { name: 'MySQL', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
    { name: 'MongoDB', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
    // { name: 'PostgreSQL', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  ],
  Cloud: [
    { name: 'AWS', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
    { name: 'Google Cloud', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg' },
    { name: 'Cloudinary', img: 'https://avatars.githubusercontent.com/u/1460763?s=200&v=4' },
  ],
  'CI/CD': [
    { name: 'Docker', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
    { name: 'GitHub Actions', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg' },
  ],
  Tools:[
  { name: 'VS Code', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
  { name: 'IntelliJ IDEA', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg' },
  { name: 'Code Blocks', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzf7M95D53kKB4C6cOuVatAHEXtYz-N3aMbQ&s' },

  { name: 'Postman', img: 'https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg' },
  { name: 'Insomnia', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsQKJrkgkZqkkVUXnYdqATpo6PjVWKG8N1GA&s' },

  { name: 'MongoDB Compass', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'MySQL Workbench', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
]
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState('Languages');

  return (
    <div id="skills" className="w-full py-20 relative text-gray-300">
      <div className="max-w-[1000px] mx-auto px-4 md:px-8">

        <div className="mb-12 text-center md:text-left">
          <h2 className="text-4xl font-bold text-white border-b-4 border-cyan-500 inline-block pb-2">
            Skills
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-16">

          {/* Sidebar Tabs */}
          <div className="flex z-10 md:flex-col overflow-x-auto md:overflow-x-visible w-full md:w-1/4 border-b md:border-b-0 md:border-l border-slate-700/50 md:pl-0 relative min-h-0 md:min-h-[300px]">
            {/* Left line overlay */}
            <div className="hidden md:block absolute left-0 top-0 h-full w-[1px] bg-slate-700/50"></div>

            {Object.keys(skillsData).map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`relative px-3 md:px-6 py-2 md:py-4 text-sm md:text-base text-left font-medium transition-all min-w-[max-content] md:min-w-0 flex items-center ${activeTab === category
                  ? 'text-cyan-400 bg-slate-800/80 border border-cyan-400/50 rounded-md md:rounded-lg md:translate-x-4 shadow-[0_0_15px_rgba(34,211,238,0.1)]'
                  : 'text-gray-400 hover:text-gray-200 border border-transparent hover:bg-slate-800/30 rounded-md md:rounded-lg my-0.5 md:my-1'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="w-full md:w-3/4 min-h-[400px]">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-4 gap-6 md:gap-10"
            >
              {skillsData[activeTab].map((skill, idx) => (
                <div key={idx} className="flex flex-col items-center justify-start gap-4 group">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center p-2 group-hover:-translate-y-1 transition-transform duration-300">
                    {skill.img ? (
                      <img src={skill.img} alt={skill.name} className="w-full h-full object-contain filter group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.2)] transition-all" />
                    ) : (
                      <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">{skill.text}</span>
                    )}
                  </div>
                  <span className="text-sm font-medium text-gray-400 text-center group-hover:text-gray-200 transition-colors">{skill.name}</span>
                </div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Skills;
