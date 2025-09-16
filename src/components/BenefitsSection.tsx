import React from 'react';
import { motion } from 'framer-motion';
import { FaBrain, FaHeartbeat, FaMoon, FaSmile } from 'react-icons/fa';

interface Benefit {
  id: number;
  icon: JSX.Element;
  title: string;
  description: string;
}

const BenefitsSection: React.FC = () => {
  const benefits: Benefit[] = [
    {
      id: 1,
      icon: <FaBrain className="text-4xl text-green-400" />,
      title: "Réduit le Stress",
      description: "Nos produits CBD contribuent à diminuer l'anxiété et à favoriser une sensation de calme et de détente."
    },
    {
      id: 2,
      icon: <FaHeartbeat className="text-4xl text-green-400" />,
      title: "Soulage les Douleurs",
      description: "Le CBD possède des propriétés anti-inflammatoires qui peuvent aider à soulager les douleurs chroniques."
    },
    {
      id: 3,
      icon: <FaMoon className="text-4xl text-green-400" />,
      title: "Améliore le Sommeil",
      description: "Profitez d'un sommeil plus réparateur et plus profond grâce aux effets relaxants du CBD."
    },
    {
      id: 4,
      icon: <FaSmile className="text-4xl text-green-400" />,
      title: "Bien-être Général",
      description: "Intégrez le CBD dans votre routine quotidienne pour un équilibre naturel et un meilleur bien-être."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.2,
        delayChildren: 0.3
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
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Les Bienfaits du CBD</h2>
          <div className="w-24 h-1 bg-green-400 mx-auto mb-6"></div>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Découvrez comment notre CBD de qualité supérieure peut améliorer votre qualité de vie au quotidien.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {benefits.map((benefit) => (
            <motion.div 
              key={benefit.id}
              className="bg-black p-8 rounded-xl text-center"
              variants={itemVariants}
              whileHover={{ y: -10, boxShadow: '0 10px 25px -5px rgba(74, 222, 128, 0.4)' }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="flex justify-center mb-6"
                whileHover={{ rotate: 5, scale: 1.1 }}
                transition={{ duration: 0.2 }}
              >
                {benefit.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-4">{benefit.title}</h3>
              <p className="text-gray-400">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="mt-16 bg-gradient-to-r from-green-900/50 to-black rounded-2xl p-8 md:p-12"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div className="mb-6 md:mb-0 md:mr-8">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Prêt à améliorer votre bien-être ?</h3>
              <p className="text-gray-300">
                Consultez notre guide complet sur le CBD et trouvez les produits adaptés à vos besoins spécifiques.
              </p>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a 
                href="#" 
                className="inline-block bg-green-400 hover:bg-green-500 text-black font-bold py-3 px-8 rounded-full transition-colors"
              >
                Guide du CBD
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BenefitsSection;
