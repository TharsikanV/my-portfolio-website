import React from 'react';
import { AiFillGithub, AiFillLinkedin, AiOutlineTwitter } from 'react-icons/ai';
import { FaCode, FaGitlab } from 'react-icons/fa';
import { FaSquareGitlab } from 'react-icons/fa6';
import { Link } from 'react-scroll';

const Footer = () => {
  return (
    <footer className="w-full py-8 text-center border-t border-slate-800 mt-20">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8 flex flex-col items-center">
        <Link to="home" smooth={true} duration={500} offset={-80} className="cursor-pointer">
          <div className="w-12 h-12 flex items-center justify-center text-cyan-400 hover:text-blue-400 transition-colors">
            <FaCode size={24} />
          </div>
        </Link>

        <div className="flex gap-6 mb-8 mt-2">
          <a href="https://github.com/TharsikanV" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <AiFillGithub size={30} />
          </a>
          <a href="https://linkedin.com/in/tharsikan-visvalinkam-886994242/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <AiFillLinkedin size={30} />
          </a>
          <a href="https://gitlab.com/Tharsikan2000" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <FaSquareGitlab size={30}/>
          </a>
        </div>

        <p className="text-gray-500">
          © {new Date().getFullYear()} Tharsikan Visvalinkam. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
