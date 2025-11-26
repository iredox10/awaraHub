import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { products } from '../../data/products';
import Card from '../Card';
import Button from '../Button';
import AnimatedView from '../AnimatedView';
import { ShoppingCartIcon } from '../icons';

const ProductSelection = ({ addToCart }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1000);

  React.useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <AnimatedView className="flex flex-col h-[calc(100vh-5rem)] overflow-hidden">
      <div className="pt-4 pb-2 z-20 text-center w-full px-4 shrink-0">
        <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-400 drop-shadow-sm">
          What are you craving?
        </h2>
      </div>

      <div className="relative w-full h-[70vh] min-h-[600px] flex items-center justify-center [perspective:1000px] my-auto">
        {products.map((product, index) => {
          const isActive = index === activeIndex;
          const offset = index - activeIndex;
          
          // Only show current, previous, and next cards
          if (Math.abs(offset) > 1) return null;

          return (
            <motion.div
              key={product.id}
              initial={false}
              animate={{
                scale: isActive ? 1 : 0.85,
                x: offset * (windowWidth < 768 ? windowWidth * 0.65 : 450),
                y: 0,
                opacity: isActive ? 1 : 0.6,
                zIndex: isActive ? 10 : 0,
                rotateY: offset * -5
              }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              className="absolute top-0 h-full w-[75vw] md:w-[85vw] max-w-[400px] cursor-pointer"
              onClick={() => setActiveIndex(index)}
              style={{ touchAction: "pan-y" }}
            >
              <Card className={`h-full flex flex-col items-center justify-between bg-gray-800/90 border-white/10 ${isActive ? 'shadow-2xl shadow-orange-500/20 ring-1 ring-orange-500/50' : ''}`}>
                <div className="flex-1 w-full flex items-center justify-center p-4">
                  <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-orange-500 to-yellow-500 p-1 shadow-[0_0_30px_rgba(249,115,22,0.3)]">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover rounded-full bg-gray-900"
                    />
                  </div>
                </div>
                
                <div className="text-center w-full pb-6 px-2">
                  <h3 className="text-3xl font-bold text-white mb-2">{product.name}</h3>
                  <p className="text-gray-400 text-base mb-4 line-clamp-2">{product.description}</p>
                  <p className="text-4xl font-bold text-yellow-400 mb-6">₦{product.price}</p>
                  
                  {isActive && (
                    <Button 
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                      }}
                      className="w-full text-lg py-4"
                    >
                      Add to Cart <ShoppingCartIcon className="w-6 h-6" />
                    </Button>
                  )}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="pb-8 pt-4 flex justify-center gap-3 z-20 shrink-0">
        {products.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              idx === activeIndex ? 'bg-orange-500 w-8' : 'bg-gray-600 hover:bg-gray-500'
            }`}
          />
        ))}
      </div>
    </AnimatedView>
  );
};

export default ProductSelection;
