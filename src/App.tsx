import React, { useState, useEffect } from 'react';
import { ConfigProvider, theme } from 'antd';
import { BrowserRouter as Router } from 'react-router-dom';
import Layout from './components/Layout';
import './App.css';

const App: React.FC = () => {
  // Check localStorage for saved theme preference, default to dark
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    // If no saved preference, default to dark mode
    if (saved === null) {
      return true;
    }
    return saved === 'dark';
  });

  useEffect(() => {
    // Update data-theme attribute and localStorage
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const lightTheme = {
    algorithm: theme.defaultAlgorithm,
    token: {
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif',
      borderRadius: 8,
      colorPrimary: '#129990',
      colorSuccess: '#17B978',
      colorWarning: '#E0B252',
      colorError: '#CF2000',
      colorInfo: '#129990',
      colorLink: '#129990',
      colorTextBase: '#000000',
      colorBgBase: '#FFFFFF',
      wireframe: true,
    },
  };

  const darkTheme = {
    algorithm: theme.darkAlgorithm,
    token: {
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif',
      borderRadius: 8,
      colorPrimary: '#129990',
      colorSuccess: '#129990',
      colorWarning: '#129990',
      colorError: '#129990',
      colorInfo: '#129990',
      colorLink: '#129990',
      colorTextBase: '#FFFFFF',
      colorBgBase: '#000000',
      wireframe: false,
    },
  };

  return (
    <ConfigProvider theme={isDarkMode ? darkTheme : lightTheme}>
      <Router>
        <Layout isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      </Router>
    </ConfigProvider>
  );
};

export default App; 