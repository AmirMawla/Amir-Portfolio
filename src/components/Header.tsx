import React, { useState } from 'react';
import { Layout, Menu, Button, Space, Drawer } from 'antd';
import {
  MenuOutlined
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import './Header.css';

const { Header: AntHeader } = Layout;

interface HeaderProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onNavigate: (sectionId: string) => void;
}

const Header: React.FC<HeaderProps> = ({ 
  isDarkMode, 
  toggleTheme, 
  onNavigate
}) => {
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);

  const menuItems = [
    { key: 'about', label: 'About' },
    { key: 'skills', label: 'Skills' },
    { key: 'experience', label: 'Experience' },
    { key: 'projects', label: 'Projects' },
    { key: 'contact', label: 'Contact' },
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    onNavigate(key);
    setMobileMenuVisible(false);
  };

  const handleNavClick = (sectionId: string) => {
    onNavigate(sectionId);
  };

  return (
    <AntHeader style={{
      position: 'fixed',
      zIndex: 100,
      width: '100%',
      left: 0,
      right: 0,
      background: isDarkMode ? 'rgba(10, 10, 15, 0.95)' : 'rgba(255, 255, 255, 0.8)',
      backdropFilter: 'blur(15px)',
      borderBottom: 'none',
      boxShadow: isDarkMode ? '0 2px 8px rgba(18, 153, 144, 0.1)' : '0 2px 8px rgba(0, 0, 0, 0.06)',
      padding: 0,
      margin: 0,
    }}>
      {/* Header Container - matches content width */}
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 24px',
        width: '100%',
        height: 70,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
        boxSizing: 'border-box',
        background: 'transparent',
        backgroundColor: 'transparent',
      }}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, transition: { duration: 0.5 } }}
          style={{
            background: 'transparent',
            backgroundColor: 'transparent',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            height: '100%',
          }}
        >
          <img
            src={isDarkMode 
              ? require('../Yellow and Black Modern Personal Logo.svg').default
              : require('../Yellow and Black Modern Personal Logo (1).svg').default
            }
            alt="Logo"
            className="header-logo"
            style={{
              height: 100,
              width: 130,
              cursor: 'pointer',
              display: 'block',
              background: 'transparent',
              backgroundColor: 'transparent',
              objectFit: 'contain',
              verticalAlign: 'middle',
              transition: 'opacity 0.3s ease',
            }}
            onClick={() => onNavigate('home')}
          />
        </motion.div>

        {/* Desktop Navigation */}
        <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', flex: 1, justifyContent: 'flex-end' }}>
          <nav style={{ display: 'flex', alignItems: 'center', gap: '24px', marginRight: 32 }}>
            {menuItems.map((item) => (
              <motion.button
                key={item.key}
                className="nav-item"
                onClick={() => handleNavClick(item.key)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '15px',
                  fontWeight: 600,
                  color: isDarkMode ? '#FFFFFF' : '#000000',
                  cursor: 'pointer',
                  padding: '10px 16px',
                  position: 'relative',
                  borderRadius: '8px',
                  transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
                whileHover={{ 
                  color: '#129990',
                  y: -2,
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span>{item.label}</span>
              </motion.button>
            ))}
          </nav>
          <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        </div>

        {/* Mobile Menu Button */}
        <Button
          type="text"
          icon={<MenuOutlined />}
          onClick={() => setMobileMenuVisible(true)}
          className="mobile-menu-btn"
          style={{ 
            fontSize: '20px',
            color: isDarkMode ? '#ffffff' : '#333333'
          }}
        />
      </div>

      {/* Mobile Drawer */}
      <Drawer
        title="Menu"
        placement="right"
        onClose={() => setMobileMenuVisible(false)}
        open={mobileMenuVisible}
        width={280}
          styles={{
          body: { padding: 0 },
          header: {
            background: isDarkMode ? '#000000' : '#ffffff',
            color: isDarkMode ? '#FFFFFF' : '#000000',
            borderBottom: isDarkMode ? '1px solid rgba(18, 153, 144, 0.2)' : '1px solid rgba(0, 0, 0, 0.08)'
          }
        }}
      >
        <Menu
          mode="vertical"
          items={menuItems}
          onClick={handleMenuClick}
          style={{ 
            border: 'none', 
            fontSize: '16px',
            background: isDarkMode ? '#000000' : '#ffffff',
            color: isDarkMode ? '#FFFFFF' : '#000000'
          }}
        />
        <div style={{ padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        </div>
      </Drawer>
    </AntHeader>
  );
};

export default Header; 