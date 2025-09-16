import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaTiktok, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer: React.FC = () => {
  const socialIcons = [
    { icon: <FaFacebookF />, color: 'hover:text-blue-500' },
    { icon: <FaInstagram />, color: 'hover:text-pink-500' },
    { icon: <FaTwitter />, color: 'hover:text-blue-400' },
    { icon: <FaYoutube />, color: 'hover:text-red-500' },
    { icon: <FaTiktok />, color: 'hover:text-black' },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.3,
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.h3 
              variants={itemVariants}
              className="text-2xl font-bold mb-4 border-b-2 border-green-400 pb-2 inline-block"
            >
              BUDDY BOO
            </motion.h3>
            <motion.p 
              variants={itemVariants}
              className="text-gray-300 mb-4"
            >
              Découvrez notre sélection de produits premium de CBD sans THC, conçus pour améliorer votre bien-être au quotidien.
            </motion.p>
            <motion.div 
              variants={containerVariants}
              className="flex space-x-4 mt-4"
            >
              {socialIcons.map((item, index) => (
                <motion.a 
                  key={index}
                  href="#" 
                  className={`text-gray-400 ${item.color} transition-colors`}
                  variants={itemVariants}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {item.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Quick Links */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.h3 
              variants={itemVariants}
              className="text-xl font-bold mb-4 border-b-2 border-green-400 pb-2 inline-block"
            >
              Liens Rapides
            </motion.h3>
            <motion.ul 
              variants={containerVariants}
              className="space-y-2"
            >
              {["Accueil", "Nos Produits", "Blog", "FAQ", "Livraison", "À Propos"].map((item, index) => (
                <motion.li key={index} variants={itemVariants}>
                  <motion.a 
                    href="#" 
                    className="text-gray-300 hover:text-green-400 transition-colors flex items-center"
                    whileHover={{ x: 5 }}
                  >
                    <span className="mr-2">›</span> {item}
                  </motion.a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Categories */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.h3 
              variants={itemVariants}
              className="text-xl font-bold mb-4 border-b-2 border-green-400 pb-2 inline-block"
            >
              Catégories
            </motion.h3>
            <motion.ul 
              variants={containerVariants}
              className="space-y-2"
            >
              {["Huiles CBD", "Fleurs CBD", "CBD Comestible", "Cosmétiques CBD", "Accessoires", "Nouveautés"].map((item, index) => (
                <motion.li key={index} variants={itemVariants}>
                  <motion.a 
                    href="#" 
                    className="text-gray-300 hover:text-green-400 transition-colors flex items-center"
                    whileHover={{ x: 5 }}
                  >
                    <span className="mr-2">›</span> {item}
                  </motion.a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Contact */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.h3 
              variants={itemVariants}
              className="text-xl font-bold mb-4 border-b-2 border-green-400 pb-2 inline-block"
            >
              Contact
            </motion.h3>
            <motion.ul 
              variants={containerVariants}
              className="space-y-4"
            >
              <motion.li 
                variants={itemVariants}
                className="flex items-start"
              >
                <FaMapMarkerAlt className="text-green-400 mt-1 mr-3" />
                <span className="text-gray-300">21 Rue du CBD, 75001 Paris, France</span>
              </motion.li>
              <motion.li 
                variants={itemVariants}
                className="flex items-center"
              >
                <FaPhone className="text-green-400 mr-3" />
                <span className="text-gray-300">+33 1 23 45 67 89</span>
              </motion.li>
              <motion.li 
                variants={itemVariants}
                className="flex items-center"
              >
                <FaEnvelope className="text-green-400 mr-3" />
                <span className="text-gray-300">contact@buddyboo.fr</span>
              </motion.li>
              <motion.li variants={itemVariants}>
                <motion.button 
                  className="mt-4 bg-green-400 hover:bg-green-500 text-black font-bold py-2 px-4 rounded-full transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Contactez-nous
                </motion.button>
              </motion.li>
            </motion.ul>
          </motion.div>
        </div>

        {/* Bottom footer */}
        <motion.div 
          className="mt-12 pt-6 border-t border-gray-800 text-center text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex flex-wrap justify-center mb-4 space-x-4">
            {["Conditions Générales", "Politique de Confidentialité", "Mentions Légales", "Livraisons & Retours"].map((item, index) => (
              <motion.a 
                key={index} 
                href="#" 
                className="hover:text-green-400 transition-colors"
                whileHover={{ y: -2 }}
              >
                {item}
              </motion.a>
            ))}
          </div>
          <p>&copy; {new Date().getFullYear()} BUDDY BOO. Tous droits réservés.</p>
          <p className="mt-2 text-xs">Produits contenant du CBD, déconseillés aux femmes enceintes et enfants. Teneurs en THC inférieures à 0,2%.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
