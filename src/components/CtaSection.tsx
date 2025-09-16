import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

const CtaSection: React.FC = () => {
  return (
    <section className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-50">
        <div 
          className="absolute top-0 -left-10 w-80 h-80 bg-green-400/10 rounded-full blur-3xl"
          style={{ transform: 'rotate(-45deg)' }}
        ></div>
        <div 
          className="absolute bottom-10 right-10 w-60 h-60 bg-green-400/10 rounded-full blur-3xl"
        ></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="bg-gradient-to-br from-black to-green-900/50 p-8 md:p-12 rounded-3xl max-w-5xl mx-auto shadow-xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="md:w-2/3">
              <motion.h2 
                className="text-3xl md:text-4xl font-bold text-white mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Prêt à améliorer votre bien-être avec BUDDY BOO ?
              </motion.h2>
              <motion.p 
                className="text-gray-300 mb-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                Découvrez notre gamme complète de produits CBD de qualité supérieure et commencez votre voyage vers un équilibre naturel. Livraison rapide et service client d'exception.
              </motion.p>
              <motion.div 
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
              >
                <motion.button
                  className="bg-green-400 hover:bg-green-500 text-black font-bold py-3 px-8 rounded-full transition-colors flex items-center group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Découvrir nos produits</span>
                  <motion.span 
                    className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <FaArrowRight />
                  </motion.span>
                </motion.button>
                <motion.button
                  className="border-2 border-white hover:border-green-400 text-white hover:text-green-400 font-bold py-3 px-8 rounded-full transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  En savoir plus
                </motion.button>
              </motion.div>
            </div>
            <motion.div 
              className="md:w-1/3 flex justify-center"
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
            >
              <img 
                src="https://images.pexels.com/photos/7667703/pexels-photo-7667703.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Produits BUDDY BOO" 
                className="max-w-full rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300"
                style={{ maxHeight: '300px', objectFit: 'cover' }}
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaSection;
