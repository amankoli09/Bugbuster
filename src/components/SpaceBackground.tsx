import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const SpaceBackground: React.FC = () => {
  const [stars, setStars] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    const generateStars = () => {
      const newStars = [];
      for (let i = 0; i < 100; i++) {
        newStars.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          delay: Math.random() * 3,
        });
      }
      setStars(newStars);
    };

    generateStars();
  }, []);

  return (
    <div className="stars">
      {/* Animated Stars */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="star"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
          }}
          animate={{
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: star.delay,
          }}
        />
      ))}

      {/* Earth (center reference for satellite) */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          {/* Earth */}
          <motion.div
            className="w-28 h-28 rounded-full bg-gradient-to-br from-primary to-secondary shadow-2xl"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {/* Earth details */}
            <div className="absolute inset-2 rounded-full bg-gradient-to-br from-primary/80 to-secondary/80 opacity-90">
              <div className="absolute top-2 left-3 w-3 h-2 bg-accent rounded-full opacity-80"></div>
              <div className="absolute bottom-3 right-2 w-4 h-3 bg-accent rounded-full opacity-80"></div>
              <div className="absolute top-1/2 left-1 w-2 h-4 bg-accent rounded-full opacity-80"></div>
            </div>
          </motion.div>

          {/* Orbiting Satellite */}
          <motion.div
            className="absolute top-1/2 left-1/2 w-4 h-4 -mt-2 -ml-2"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <motion.div
              className="satellite"
              style={{
                transformOrigin: "0 0",
              }}
            >
              {/* Satellite body */}
              <div className="w-3 h-3 bg-gray-300 rounded-sm relative">
                {/* Solar panels */}
                <div className="absolute -left-1 top-0 w-1 h-3 bg-blue-400"></div>
                <div className="absolute -right-1 top-0 w-1 h-3 bg-blue-400"></div>
                {/* Antenna */}
                <div className="absolute top-0 left-1/2 w-0.5 h-2 bg-gray-400 -translate-x-1/2 -translate-y-2"></div>
              </div>
            </motion.div>
          </motion.div>

          {/* Orbital path indicator */}
          <div className="absolute top-1/2 left-1/2 w-80 h-80 border border-primary/30 rounded-full -translate-x-1/2 -translate-y-1/2 shadow-lg shadow-primary/10"></div>
        </div>
      </div>

      {/* Additional space elements */}
      <motion.div
        className="absolute top-20 right-20 w-3 h-3 bg-primary rounded-full"
        animate={{
          scale: [1, 1.8, 1],
          opacity: [0.4, 1, 0.4],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      />
      
      <motion.div
        className="absolute bottom-32 left-16 w-2 h-2 bg-accent rounded-full"
        animate={{
          scale: [1, 2.5, 1],
          opacity: [0.3, 1, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          delay: 2,
        }}
      />
      
      <motion.div
        className="absolute top-1/3 left-1/4 w-1 h-1 bg-secondary rounded-full"
        animate={{
          scale: [1, 3, 1],
          opacity: [0.2, 0.8, 0.2],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          delay: 1,
        }}
      />
    </div>
  );
};

export default SpaceBackground;
