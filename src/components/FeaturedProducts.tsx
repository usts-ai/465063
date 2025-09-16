import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaCartPlus, FaRegHeart } from 'react-icons/fa';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  image: string;
  isNew?: boolean;
  isBestseller?: boolean;
}

const FeaturedProducts: React.FC = () => {
  const products: Product[] = [
    {
      id: 1,
      name: 'Huile CBD Premium 10%',
      category: 'Huiles',
      price: 49.95,
      oldPrice: 59.95,
      rating: 4.8,
      image: 'https://images.pexels.com/photos/4431044/pexels-photo-4431044.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      isBestseller: true
    },
    {
      id: 2,
      name: 'Fleurs CBD Lemon Haze',
      category: 'Fleurs',
      price: 12.90,
      rating: 4.5,
      image: 'https://images.pexels.com/photos/606506/pexels-photo-606506.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    },
    {
      id: 3,
      name: 'Gummies CBD Relaxants',
      category: 'Comestibles',
      price: 24.95,
      oldPrice: 29.95,
      rating: 4.6,
      image: 'https://images.pexels.com/photos/7667417/pexels-photo-7667417.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      isNew: true
    },
    {
      id: 4,
      name: 'Crème CBD Anti-douleur',
      category: 'Cosmétiques',
      price: 34.90,
      rating: 4.7,
      image: 'https://images.pexels.com/photos/6693654/pexels-photo-6693654.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      isBestseller: true
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  };

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Nos Produits Populaires</h2>
          <div className="w-24 h-1 bg-green-400 mx-auto mb-6"></div>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Découvrez notre sélection de produits CBD premium, soigneusement élaborés pour votre bien-être et votre satisfaction.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              className="bg-gray-900 rounded-xl overflow-hidden group"
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="relative">
                <div className="h-60 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                
                {/* Quick action buttons */}
                <div className="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <motion.button
                    className="bg-white p-2 rounded-full text-black hover:bg-green-400 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaRegHeart />
                  </motion.button>
                </div>
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col space-y-2">
                  {product.isNew && (
                    <span className="bg-green-400 text-black text-xs font-bold px-3 py-1 rounded-full">
                      NOUVEAU
                    </span>
                  )}
                  
                  {product.isBestseller && (
                    <span className="bg-amber-400 text-black text-xs font-bold px-3 py-1 rounded-full">
                      BEST-SELLER
                    </span>
                  )}
                </div>
                
                {/* Add to cart overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-75 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <motion.button
                    className="flex items-center justify-center w-full bg-green-400 hover:bg-green-500 text-black font-medium py-2 px-4 rounded-lg transition-colors"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <FaCartPlus className="mr-2" /> Ajouter au panier
                  </motion.button>
                </div>
              </div>
              
              <div className="p-4">
                <div className="mb-2 text-sm text-green-400">{product.category}</div>
                <h3 className="text-white text-lg font-semibold mb-1">{product.name}</h3>
                <div className="flex items-center mb-3">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={i < Math.floor(product.rating) ? "text-amber-400" : "text-gray-600"}
                        size={14}
                      />
                    ))}
                  </div>
                  <span className="text-gray-400 text-sm ml-2">{product.rating.toFixed(1)}</span>
                </div>
                <div className="flex items-center">
                  <span className="text-white font-bold text-lg">{product.price.toFixed(2)} €</span>
                  {product.oldPrice && (
                    <span className="text-gray-500 line-through text-sm ml-2">
                      {product.oldPrice.toFixed(2)} €
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <motion.button
            className="bg-transparent hover:bg-green-400 text-green-400 hover:text-black border border-green-400 font-bold py-3 px-8 rounded-full transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir tous nos produits
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
