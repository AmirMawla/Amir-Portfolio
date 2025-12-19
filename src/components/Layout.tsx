import React from 'react';
import { Layout as AntLayout, Button, Space, Tooltip } from 'antd';
import { 
  GithubOutlined, 
  LinkedinOutlined, 
  DownloadOutlined 
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import Header from './Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Contact from './sections/Contact';

const { Content } = AntLayout;

interface LayoutProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const Layout: React.FC<LayoutProps> = ({ isDarkMode, toggleTheme }) => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadResume = () => {
    // Create a link to download the CV file
    const link = document.createElement('a');
    link.href = '/AmirMawla_Resume.pdf'; //Make sure to place your CV file in the public folder
    link.download = 'Amir_Abdelmawla_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AntLayout style={{ minHeight: 100 }}>
      <Header 
        isDarkMode={isDarkMode} 
        toggleTheme={toggleTheme}
        onNavigate={scrollToSection}
      />
      
      <Content style={{ 
        background: 'var(--color-bg-base)',
        width: '100%',
        minHeight: '100vh',
        margin: 0,
        padding: 0
      }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{ width: '100%' }}
        >
          <Hero onContactClick={() => scrollToSection('contact')} />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </motion.div>
      </Content>

      {/* Floating Action Buttons */}
      <div style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 1000,
      }}>
        <Space direction="vertical" size="small">
          <Tooltip title="GitHub" placement="left">
            <Button
              type="primary"
              shape="circle"
              icon={<GithubOutlined />}
              onClick={() => window.open('https://github.com/AmirMawla', '_blank')}
              style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.15)', background: '#129990', borderColor: '#129990', width: 50, height: 50, fontSize: 18 }}
            />
          </Tooltip>
          <Tooltip title="LinkedIn" placement="left">
            <Button
              type="primary"
              shape="circle"
              icon={<LinkedinOutlined />}
              onClick={() => window.open('https://linkedin.com/in/amirabdelmawla/', '_blank')}
              style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.15)', background: '#129990', borderColor: '#129990', width: 50, height: 50, fontSize: 18 }}
            />
          </Tooltip>
          <Tooltip title="Download CV" placement="left">
            <Button
              type="primary"
              shape="circle"
              icon={<DownloadOutlined />}
              onClick={handleDownloadResume}
              style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.15)', background: '#129990', borderColor: '#129990', width: 50, height: 50, fontSize: 18 }}
            />
          </Tooltip>
        </Space>
      </div>
    </AntLayout>
  );
};

export default Layout; 