import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import profileImg from '../assets/hero.jpeg';

const Hero = () => {
  const cvPath = '/cv.pdf';

  const handleSharePortfolio = async () => {
    const portfolioUrl = `${window.location.origin}${window.location.pathname}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: 'John Doe Portfolio',
          text: 'Check out my portfolio website',
          url: portfolioUrl,
        });
        return;
      }

      await navigator.clipboard.writeText(portfolioUrl);
      alert('Portfolio link copied to clipboard.');
    } catch (error) {
      console.error('Unable to share portfolio link:', error);
    }
  };

  return (
    <div id="home" className="min-h-screen md:h-screen w-full flex items-start md:items-center pt-28 md:pt-20 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-cyan-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-[30%] right-[10%] w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-[20%] left-[40%] w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="max-w-[1240px] mx-auto px-4 md:px-8 flex flex-col-reverse md:flex-row items-center justify-between w-full z-10">
        
        {/* Text Area */}
        <motion.div 
          className="w-full md:w-1/2 flex flex-col justify-center gap-6 mt-10 md:mt-0"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-cyan-400 text-lg md:text-xl font-medium tracking-wide">
            Hi, I am
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-white">
            Tharsikan Visvalinkam
          </h1>
          <h2 className="text-3xl md:text-5xl font-semibold text-gray-300">
            Full Stack Developer
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-[500px] leading-relaxed">
            Passionate Software Engineer focused on building scalable web applications and solving real-world problems.
          </p>
          
          <div className="flex flex-wrap gap-4 mt-4">
            {/* <Link to="portfolio" smooth={true} duration={500} offset={-80} className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-md font-medium hover:opacity-90 transition-opacity cursor-pointer text-white">
              View Work
            </Link> */}
            <Link to="contact" smooth={true} duration={500} offset={-80} className="px-6 py-3 border border-cyan-500 rounded-md font-medium hover:bg-cyan-500/10 transition-colors cursor-pointer text-white">
              Contact Me
            </Link>
            <a
              href={cvPath}
              download="Tharsikan-CV.pdf"
              type="application/pdf"
              className="px-6 py-3 border border-blue-500 rounded-md font-medium hover:bg-blue-500/10 transition-colors text-white"
            >
              Download CV
            </a>
            <button
              type="button"
              onClick={handleSharePortfolio}
              className="px-6 py-3 border border-cyan-400 rounded-md font-medium hover:bg-cyan-500/10 transition-colors text-white"
            >
              Share Portfolio
            </button>
          </div>
        </motion.div>

        {/* Image Area */}
        <motion.div 
          className="w-full md:w-1/2 flex justify-center md:justify-end"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] relative">
            {/* Abstract visual since we don't have a profile picture */}
            <div className="w-full h-full glass-dark rounded-3xl border-2 border-cyan-500/30 rotate-3 absolute top-0 left-0"></div>
            <div className="w-full h-full bg-gradient-to-br from-cyan-500 to-blue-500 rounded-3xl -rotate-3 p-1">
            <div className="w-full h-full bg-slate-900 rounded-[22px] flex items-center justify-center overflow-hidden">
               <img 
                 src={profileImg} 
                 alt="Profile Picture" 
                 className="w-full h-full object-cover"
               />
            </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Hero;
