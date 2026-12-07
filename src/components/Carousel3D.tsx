import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { asset } from '@/lib/utils';

export interface Carousel3DItem {
  id: number;
  title: string;
  brand?: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link: string;
}

interface Carousel3DProps {
  items: Carousel3DItem[];
  autoRotate?: boolean;
  rotateInterval?: number;
  cardHeight?: number;
}

const Carousel3D: React.FC<Carousel3DProps> = ({
  items,
  autoRotate = true,
  rotateInterval = 4000,
  cardHeight = 500
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!autoRotate) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
    }, rotateInterval);

    return () => clearInterval(interval);
  }, [autoRotate, rotateInterval, items.length]);

  const getCardStyle = (index: number) => {
    const totalItems = items.length;
    const angle = (360 / totalItems) * index;
    const currentAngle = angle - (360 / totalItems) * currentIndex;
    const radius = 300;
    
    const x = Math.sin((currentAngle * Math.PI) / 180) * radius;
    const z = Math.cos((currentAngle * Math.PI) / 180) * radius;
    const rotateY = -currentAngle;
    
    const scale = z > 0 ? 1 : 0.8;
    const opacity = z > -200 ? 1 : 0.3;
    
    return {
      transform: `translate3d(${x}px, 0, ${z}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity,
      zIndex: Math.round(z),
    };
  };

  const handleCardClick = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative w-full overflow-hidden" style={{ height: cardHeight + 100 }}>
      <div 
        className="relative w-full h-full flex items-center justify-center"
        style={{ 
          perspective: '1000px',
          transformStyle: 'preserve-3d'
        }}
      >
        {items.map((item, index) => (
          <div
            key={item.id}
            className="absolute cursor-pointer transition-all duration-700 ease-in-out"
            style={{
              ...getCardStyle(index),
              width: '300px',
              height: `${cardHeight}px`,
            }}
            onClick={() => handleCardClick(index)}
          >
            <div className="w-full h-full bg-white rounded-lg shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={asset(item.imageUrl)}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = asset('/placeholder.svg');
                  }}
                />
                {item.brand && (
                  <div className="absolute top-2 left-2 bg-clean-cyan text-white px-2 py-1 rounded text-sm font-medium">
                    {item.brand}
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-clean-black mb-2 line-clamp-2">
                  {item.title}
                </h3>
                
                <p className="text-clean-black text-sm mb-4 line-clamp-3">
                  {item.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.tags.slice(0, 3).map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="bg-clean-gray text-clean-black px-2 py-1 rounded-full text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <Link
                  to={item.link}
                  className="inline-block w-full text-center bg-clean-green hover:bg-clean-green/90 text-white py-2 px-4 rounded transition-colors duration-200"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Navigation dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {items.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-colors duration-200 ${
              index === currentIndex ? 'bg-clean-cyan' : 'bg-gray-300'
            }`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel3D;