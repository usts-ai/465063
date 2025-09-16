import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight, FaStar } from 'react-icons/fa';

interface Testimonial {
  id: number;
  name: string;
  position: string;
  avatar: string;
  rating: number;
  text: string;
}

const TestimonialsSection: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Sophie Martin",
      position: "Cliente fidèle",
      avatar: "https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      rating: 5,
      text: "L'huile CBD de BUDDY BOO a complètement transformé mes nuits. Je dors enfin profondément et me réveille reposée. La qualité est exceptionnelle et le service client est remarquable."
    },
    {
      id: 2,
      name: "Thomas Dubois",
      position: "Sportif",
      avatar: "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      rating: 5,
      text: "En tant qu'athlète, j'utilise régulièrement la crème CBD pour récupérer après mes entraînements. Les résultats sont impressionnants, mes muscles récupèrent beaucoup plus rapidement!"
    },
    {
      id: 3,
      name: "Émilie Rousseau",
      position: "Professeure",
      avatar: "https://images.pexels.com/photos/3785424/pexels-photo-3785424.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      rating: 4,
      text: "Le stress du travail était devenu insupportable avant que je ne découvre les produits BUDDY BOO. Les gummies CBD sont devenus une partie essentielle de ma routine bien-être."
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0
    })
  };

  const [direction, setDirection] = useState(1);

  const nextTestimonial = () => {
    setDirection(1);
    handleNext();
  };

  const prevTestimonial = () => {
    setDirection(-1);
    handlePrev();
  };

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-20 left-10 w-40 h-40 rounded-full bg-green-400/10 blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-60 h-60 rounded-full bg-green-400/10 blur-3xl"></div>
      
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ce que nos clients disent</h2>
          <div className="w-24 h-1 bg-green-400 mx-auto mb-6"></div>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Découvrez comment nos produits CBD ont aidé nos clients à améliorer leur qualité de vie.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="relative h-[400px] md:h-[300px] overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="absolute top-0 left-0 w-full h-full"
              >
                <div className="bg-gray-900 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-center">
                  <div className="md:w-1/3 mb-6 md:mb-0 flex justify-center">
                    <motion.div 
                      className="relative"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2, duration: 0.4 }}
                    >
                      <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden ring-4 ring-green-400 p-1">
                        <img 
                          src={testimonials[currentIndex].avatar} 
                          alt={testimonials[currentIndex].name}
                          className="w-full h-full object-cover rounded-full"
                        />
                      </div>
                      <motion.div 
                        className="absolute -top-2 -left-2 bg-green-400 rounded-full w-10 h-10 flex items-center justify-center"
                        animate={{ rotate: [0, 10, 0, -10, 0] }}
                        transition={{ duration: 5, repeat: Infinity }}
                      >
                        <FaQuoteLeft className="text-black" />
                      </motion.div>
                    </motion.div>
                  </div>
                  <div className="md:w-2/3 md:pl-8 text-center md:text-left">
                    <div className="flex justify-center md:justify-start mb-3">
                      {[...Array(5)].map((_, i) => (
                        <FaStar 
                          key={i} 
                          className={i < testimonials[currentIndex].rating ? "text-amber-400" : "text-gray-600"}
                          size={18}
                        />
                      ))}
                    </div>
                    <blockquote className="text-gray-300 text-lg italic mb-6">
                      "{testimonials[currentIndex].text}"
                    </blockquote>
                    <div>
                      <h4 className="text-white font-bold text-lg">{testimonials[currentIndex].name}</h4>
                      <p className="text-green-400">{testimonials[currentIndex].position}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation arrows */}
          <div className="flex justify-center mt-8 space-x-4">
            <motion.button 
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-gray-800 hover:bg-green-400 flex items-center justify-center text-white hover:text-black transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaChevronLeft />
            </motion.button>
            
            <motion.button 
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-gray-800 hover:bg-green-400 flex items-center justify-center text-white hover:text-black transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaChevronRight />
            </motion.button>
          </div>
          
          {/* Dots indicator */}
          <div className="flex justify-center mt-6">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                className={`w-3 h-3 rounded-full mx-1 ${index === currentIndex ? 'bg-green-400' : 'bg-gray-600'}`}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
