import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaShoppingCart, FaUserAlt, FaHamburger, FaTimes } from 'react-icons/fa';
import logo from '../assets/logo.png';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <motion.header 
      className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/90 py-2' : 'bg-transparent py-4'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 120 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <motion.div 
            className="flex items-center" 
            whileHover={{ scale: 1.05 }}
          >
            <motion.img 
              src="https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
              alt="BUDDY BOO Logo" 
              className="h-12 md:h-16 rounded-full object-cover"
              initial={{ filter: 'grayscale(100%)' }}
              whileHover={{ filter: 'grayscale(0%)', rotate: 5 }}
              transition={{ duration: 0.3 }}
            />
            <motion.h1 
              className="ml-2 text-white font-bold text-xl md:text-2xl"
              whileHover={{ scale: 1.05 }}
            >
              BUDDY BOO
            </motion.h1>
          </motion.div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {['Accueil', 'Produits', 'Boutique', 'Blog', 'À propos', 'Contact'].map((item) => (
              <motion.a 
                key={item} 
                href="#" 
                className="text-white font-medium hover:text-green-400 transition-colors"
                whileHover={{ y: -2, color: '#4ADE80' }}
                whileTap={{ scale: 0.95 }}
              >
                {item}
              </motion.a>
            ))}
          </nav>

          {/* Action Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <motion.div 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="text-white cursor-pointer hover:text-green-400"
            >
              <FaSearch className="text-xl" />
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="text-white cursor-pointer hover:text-green-400 relative"
            >
              <FaShoppingCart className="text-xl" />
              <span className="absolute -top-2 -right-2 bg-green-400 text-xs rounded-full h-4 w-4 flex items-center justify-center">3</span>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="text-white cursor-pointer hover:text-green-400"
            >
              <FaUserAlt className="text-xl" />
            </motion.div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <motion.button 
              whileTap={{ scale: 0.9 }}
              className="text-white p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? 
                <FaTimes className="text-2xl" /> : 
                <FaHamburger className="text-2xl" />
              }
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <motion.div 
          className="md:hidden bg-black/95 absolute top-full left-0 w-full"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="container mx-auto px-4 py-4">
            <nav className="flex flex-col space-y-4">
              {['Accueil', 'Produits', 'Boutique', 'Blog', 'À propos', 'Contact'].map((item) => (
                <motion.a 
                  key={item} 
                  href="#" 
                  className="text-white font-medium py-2 border-b border-gray-700"
                  whileHover={{ x: 5, color: '#4ADE80' }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item}
                </motion.a>
              ))}
            </nav>
            <div className="flex justify-around mt-6 pb-4">
              <motion.div 
                whileTap={{ scale: 0.9 }}
                className="text-white hover:text-green-400"
              >
                <FaSearch className="text-xl" />
              </motion.div>
              <motion.div 
                whileTap={{ scale: 0.9 }}
                className="text-white hover:text-green-400 relative"
              >
                <FaShoppingCart className="text-xl" />
                <span className="absolute -top-2 -right-2 bg-green-400 text-xs rounded-full h-4 w-4 flex items-center justify-center">3</span>
              </motion.div>
              <motion.div 
                whileTap={{ scale: 0.9 }}
                className="text-white hover:text-green-400"
              >
                <FaUserAlt className="text-xl" />
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
