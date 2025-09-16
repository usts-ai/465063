import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaUser, FaArrowRight } from 'react-icons/fa';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
  category: string;
}

const BlogPreview: React.FC = () => {
  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: "Les différentes façons de consommer du CBD",
      excerpt: "Découvrez les multiples méthodes de consommation du CBD et trouvez celle qui convient le mieux à vos besoins.",
      image: "https://images.pexels.com/photos/7667993/pexels-photo-7667993.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      date: "15 Septembre 2023",
      author: "Marie Dupont",
      category: "Guides"
    },
    {
      id: 2,
      title: "CBD et sport : les bienfaits pour la récupération",
      excerpt: "Comment le CBD peut aider les sportifs à améliorer leur récupération et leurs performances globales.",
      image: "https://images.pexels.com/photos/4498151/pexels-photo-4498151.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      date: "2 Septembre 2023",
      author: "Thomas Laurent",
      category: "Bien-être"
    },
    {
      id: 3,
      title: "Comment choisir la concentration idéale de CBD ?",
      excerpt: "Guide pratique pour déterminer quelle concentration de CBD est la plus adaptée à vos besoins spécifiques.",
      image: "https://images.pexels.com/photos/6963870/pexels-photo-6963870.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      date: "24 Août 2023",
      author: "Sophie Martin",
      category: "Conseils"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Notre Blog</h2>
          <div className="w-24 h-1 bg-green-400 mx-auto mb-6"></div>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Informez-vous sur le CBD, ses bienfaits et comment l'intégrer à votre quotidien avec nos articles experts.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {blogPosts.map((post) => (
            <motion.div 
              key={post.id}
              className="bg-black rounded-xl overflow-hidden group"
              variants={itemVariants}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-green-400 text-black text-xs font-bold px-3 py-1 rounded-full">
                  {post.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-400 space-x-4 mb-3">
                  <div className="flex items-center">
                    <FaCalendarAlt className="mr-2 text-green-400" />
                    {post.date}
                  </div>
                  <div className="flex items-center">
                    <FaUser className="mr-2 text-green-400" />
                    {post.author}
                  </div>
                </div>
                <h3 className="text-white text-xl font-bold mb-3 group-hover:text-green-400 transition-colors">{post.title}</h3>
                <p className="text-gray-400 mb-4">{post.excerpt}</p>
                <motion.a 
                  href="#" 
                  className="inline-flex items-center text-green-400 font-medium group"
                  whileHover={{ x: 5 }}
                >
                  Lire l'article 
                  <motion.span 
                    className="ml-2"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <FaArrowRight />
                  </motion.span>
                </motion.a>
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
            Découvrir tous nos articles
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogPreview;
