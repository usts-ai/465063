import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaLeaf, FaShieldAlt, FaAward } from 'react-icons/fa';

const HeroSection: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { 
        type: 'spring',
        stiffness: 100
      }
    }
  };

  const badgeVariants = {
    pulse: {
      scale: [1, 1.05, 1],
      opacity: [0.8, 1, 0.8],
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: 'reverse'
      }
    }
  };

  // Parallax effect
  const [scrollY, setScrollY] = React.useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Image with Parallax */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/7667731/pexels-photo-7667731.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')",
          transform: `translateY(${scrollY * 0.2}px)`,
          filter: 'brightness(0.6) saturate(1.2)',
          backgroundPosition: 'center 40%',
        }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black opacity-50" />
      
      {/* Content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            className="max-w-3xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1 
              className="text-4xl md:text-6xl font-bold text-white mb-6"
              variants={itemVariants}
            >
              <span className="block">Découvrez le pouvoir</span>
              <span className="text-green-400">du CBD premium</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-200 mb-8 px-4"
              variants={itemVariants}
            >
              Des produits de qualité supérieure, 100% naturels et sans THC, pour votre bien-être au quotidien.
            </motion.p>
            
            <motion.div
              className="flex flex-wrap justify-center gap-4"
              variants={containerVariants}
            >
              <motion.button
                className="bg-green-400 hover:bg-green-500 text-black font-bold py-3 px-8 rounded-full transition-colors"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Découvrir nos produits
              </motion.button>
              
              <motion.button
                className="border-2 border-white hover:border-green-400 text-white hover:text-green-400 font-bold py-3 px-8 rounded-full transition-colors"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                En savoir plus
              </motion.button>
            </motion.div>
            
            {/* Trust badges */}
            <motion.div
              className="flex flex-wrap justify-center mt-12 gap-6 md:gap-12"
              variants={containerVariants}
            >
              <motion.div
                className="flex flex-col items-center"
                variants={itemVariants}
                animate="pulse"
                custom={1}
              >
                <motion.div 
                  className="bg-white bg-opacity-10 p-4 rounded-full mb-2"
                  variants={badgeVariants}
                >
                  <FaLeaf className="text-green-400 text-2xl" />
                </motion.div>
                <p className="text-white font-medium">100% Naturel</p>
              </motion.div>
              
              <motion.div
                className="flex flex-col items-center"
                variants={itemVariants}
                animate="pulse"
                custom={1.2}
              >
                <motion.div 
                  className="bg-white bg-opacity-10 p-4 rounded-full mb-2"
                  variants={badgeVariants}
                >
                  <FaShieldAlt className="text-green-400 text-2xl" />
                </motion.div>
                <p className="text-white font-medium">Sans THC</p>
              </motion.div>
              
              <motion.div
                className="flex flex-col items-center"
                variants={itemVariants}
                animate="pulse"
                custom={1.4}
              >
                <motion.div 
                  className="bg-white bg-opacity-10 p-4 rounded-full mb-2"
                  variants={badgeVariants}
                >
                  <FaAward className="text-green-400 text-2xl" />
                </motion.div>
                <p className="text-white font-medium">Qualité Premium</p>
              </motion.div>
            </motion.div>

            {/* Scroll Down Indicator */}
            <motion.div 
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
              animate={{ 
                y: [0, 10, 0],
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: 'loop'
              }}
            >
              <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-1">
                <motion.div 
                  className="w-1 h-3 bg-white rounded-full"
                  animate={{ 
                    y: [0, 4, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatType: 'loop'
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
