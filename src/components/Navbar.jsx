import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai';
import { FaCode } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleNav = () => setNav((prev) => !prev);
  const closeNav = () => setNav(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Prevent background scroll while mobile drawer is open.
    document.body.style.overflow = nav ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [nav]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        closeNav();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLinks = [
    { title: 'Home', path: 'home' },
    { title: 'About', path: 'about' },
    { title: 'Skills', path: 'skills' },
    { title: 'Experience', path: 'experience' },
    { title: 'Education', path: 'education' },
    { title: 'Projects', path: 'portfolio' },
    { title: 'Contact', path: 'contact' },
  ];

  return (
    <>
      <div
        className={`fixed w-full top-0 z-1000 transition-all duration-300 ${
          scrolled ? 'glass-dark py-4' : 'bg-transparent py-6'
        }`}
      >
      <div className="max-w-[1240px] mx-auto flex justify-between items-center px-4 md:px-8 text-white">
        <Link to="home" smooth={true} duration={500} offset={-80} className="cursor-pointer">
          <div className="w-12 h-12 rounded-xl border border-cyan-500/40 glass-dark flex items-center justify-center text-cyan-400 hover:text-blue-400 transition-colors">
            <FaCode size={24} />
          </div>
        </Link>

        <ul className="hidden md:flex gap-8">
          {navLinks.map((link, index) => (
            <li key={index} className="cursor-pointer hover:text-cyan-400 font-medium transition-colors">
              <Link to={link.path} smooth={true} duration={500} offset={-80}>
                {link.title}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={toggleNav}
          aria-label={nav ? 'Close menu' : 'Open menu'}
          aria-expanded={nav}
          className="md:hidden block cursor-pointer z-1010"
        >
          {nav ? <AiOutlineClose size={30} /> : <AiOutlineMenu size={30} />}
        </button>
      </div>

      </div>

      <AnimatePresence>
        {nav && (
          <motion.div
            key="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-slate-950/92 md:hidden backdrop-blur-sm z-1005"
            onClick={closeNav}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.25 }}
              className="relative ml-auto h-dvh w-[88%] max-w-sm bg-slate-950 border-l border-slate-700/80 p-8 overflow-y-auto"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeNav}
                aria-label="Close sidebar"
                className="absolute top-6 right-6 text-slate-200 hover:text-white transition-colors"
              >
                <AiOutlineClose size={30} />
              </button>
              <ul className="mt-20 space-y-6">
                {navLinks.map((link, index) => (
                  <li key={index} className="text-2xl hover:text-cyan-400 transition-colors cursor-pointer">
                    <Link onClick={closeNav} to={link.path} smooth={true} duration={500} offset={-80}>
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
