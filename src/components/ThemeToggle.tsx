import React from 'react';
import { motion } from 'framer-motion';
import { SunOutlined, MoonOutlined } from '@ant-design/icons';
import './ThemeToggle.css';

interface ThemeToggleProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ isDarkMode, toggleTheme }) => {
  return (
    <motion.div
      className={`theme-toggle ${isDarkMode ? 'dark' : 'light'}`}
      onClick={toggleTheme}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={false}
      animate={{
        rotate: isDarkMode ? 180 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 800,
        damping: 30,
        duration: 0.1
      }}
    >
      <div className="theme-toggle-inner">
        {/* Sun Icon */}
        <motion.div
          className="theme-icon sun-icon"
          animate={{
            opacity: isDarkMode ? 0 : 1,
            scale: isDarkMode ? 0 : 1,
            rotate: isDarkMode ? -90 : 0,
          }}
          transition={{ 
            duration: 0.1, 
            ease: [0.4, 0, 0.2, 1]
          }}
        >
          <SunOutlined />
        </motion.div>
        
        {/* Moon Icon */}
        <motion.div
          className="theme-icon moon-icon"
          animate={{
            opacity: isDarkMode ? 1 : 0,
            scale: isDarkMode ? 1 : 0,
            rotate: isDarkMode ? 0 : 90,
          }}
          transition={{ 
            duration: 0.1, 
            ease: [0.4, 0, 0.2, 1] 
          }}
        >
          <MoonOutlined />
        </motion.div>
        
        {/* Simple glow effect */}
        <motion.div
          className="theme-glow"
          animate={{
            opacity: isDarkMode ? [0.5, 0.7, 0.5] : [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </motion.div>
  );
};

export default ThemeToggle;

