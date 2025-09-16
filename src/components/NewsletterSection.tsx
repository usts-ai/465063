import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaCheck } from 'react-icons/fa';

const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Simulation d'un envoi de formulaire
      setTimeout(() => {
        setIsSubmitted(true);
        setEmail('');
      }, 500);
    }
  };
  
  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Background design elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-green-900/20 to-transparent"></div>
      <div className="absolute bottom-0 left-20 w-40 h-40 rounded-full bg-green-400/10 blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Rejoignez Notre Newsletter</h2>
            <div className="w-24 h-1 bg-green-400 mx-auto mb-6"></div>
            <p className="text-gray-300 mb-8">
              Inscrivez-vous pour recevoir les dernières actualités, des offres exclusives et des conseils sur le CBD directement dans votre boîte mail.
            </p>
            
            <div className="relative max-w-xl mx-auto">
              {isSubmitted ? (
                <motion.div 
                  className="bg-green-400/20 border border-green-400 rounded-lg p-6 text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaCheck className="text-black text-2xl" />
                  </div>
                  <h3 className="text-white text-xl font-bold mb-2">Merci pour votre inscription !</h3>
                  <p className="text-gray-300">
                    Vous recevrez prochainement nos actualités et offres exclusives.
                  </p>
                  <motion.button
                    className="mt-4 text-green-400 underline"
                    onClick={() => setIsSubmitted(false)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Retour
                  </motion.button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-grow">
                      <input
                        type="email"
                        placeholder="Votre adresse email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-6 py-4 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-green-400 focus:ring-2 focus:ring-green-400/30 focus:outline-none transition-all"
                        required
                      />
                    </div>
                    <motion.button
                      type="submit"
                      className="bg-green-400 hover:bg-green-500 text-black font-bold px-6 py-4 rounded-lg flex items-center justify-center transition-colors group"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <span>S'inscrire</span>
                      <motion.span 
                        className="ml-2"
                        initial={{ x: 0 }}
                        animate={{ x: [0, 5, 0] }}
                        transition={{ 
                          repeat: Infinity, 
                          duration: 1.5,
                          repeatType: 'loop'
                        }}
                      >
                        <FaPaperPlane />
                      </motion.span>
                    </motion.button>
                  </div>
                  <p className="text-xs text-gray-500 mt-3">
                    En vous inscrivant, vous acceptez notre politique de confidentialité et de recevoir nos communications marketing.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
