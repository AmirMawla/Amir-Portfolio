import React from 'react';
import { Button, Typography, Space, Row, Col, Card } from 'antd';
import { MailOutlined, DownloadOutlined, GithubOutlined, LinkedinOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';

const { Title, Text, Paragraph } = Typography;

const handleDownloadResume = () => {
  // Create a link to download the CV file
  const link = document.createElement('a');
  link.href = '/AmirMawla_Resume.pdf'; //Make sure to place your CV file in the public folder
  link.download = 'Amir_Abdelmawla_CV.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

interface HeroProps {
  onContactClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onContactClick }) => {
  return (
    <section id="hero" style={{ 
      minHeight: '100vh',
      background: 'var(--color-bg-base)',
      position: 'relative',
      overflow: 'hidden',
      width: '100%'
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'var(--color-bg-base)',
        zIndex: 0
      }}>
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            position: 'absolute',
            top: '10%',
            right: '10%',
            width: 300,
            height: 300,
            background: 'linear-gradient(135deg, var(--color-primary) 0%, transparent 70%)',
            borderRadius: '50%',
            opacity: 0.1,
            filter: 'blur(40px)'
          }}
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            position: 'absolute',
            bottom: '20%',
            left: '5%',
            width: 200,
            height: 200,
            background: 'linear-gradient(135deg, transparent 30%, var(--color-primary) 100%)',
            borderRadius: '50%',
            opacity: 0.08,
            filter: 'blur(30px)'
          }}
        />
      </div>

      <div style={{ 
        maxWidth: 1200, 
        margin: '0 auto', 
        padding: '0 24px',
        position: 'relative',
        zIndex: 1
      }}>
        <Row gutter={[48, 48]} align="middle" style={{ minHeight: '100vh' }}>
          <Col xs={24} lg={14}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              {/* Greeting Badge */}
              <motion.div
                className="welcome-badge"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{
                  display: 'inline-block',
                  background: 'linear-gradient(135deg, var(--color-primary) 0%, rgba(18, 153, 144, 0.7) 100%)',
                  color: 'white',
                  padding: '8px 20px',
                  borderRadius: '25px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  marginBottom: 24,
                  boxShadow: '0 4px 15px rgba(18, 153, 144, 0.3)'
                }}
              >
                👋 Welcome to my portfolio
              </motion.div>

              <Title level={1} style={{ 
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                fontWeight: 900,
                marginBottom: 16,
                color: 'var(--color-text-base)',
                lineHeight: 1.1,
                background: 'linear-gradient(135deg, var(--color-text-base) 0%, var(--color-primary) 50%, var(--color-text-base) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                backgroundSize: '200% 200%',
                animation: 'gradientShift 3s ease infinite',
                textShadow: '0 0 30px rgba(18, 153, 144, 0.3)',
                letterSpacing: '-0.02em'
              }}>
                Amir Abdelmawla
              </Title>
              
              <Title level={2} className="hero-subtitle" style={{ 
                fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                fontWeight: 700,
                marginBottom: 24,
                color: '#000000',
                lineHeight: 1.2,
                textShadow: '0 0 20px rgba(18, 153, 144, 0.4)',
                letterSpacing: '0.01em'
              }}>
              .NET Full-Stack Developer
              </Title>
              
              <Paragraph style={{ 
                fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                lineHeight: 1.9,
                marginBottom: 40,
                color: 'var(--color-text-secondary)',
                maxWidth: 600,
                fontWeight: 400,
                letterSpacing: '0.01em',
                textShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
              }}>
                .NET Developer | Expert in C#, ASP.NET | 
                Crafting Scalable and High-Performance Applications | 
                Passionate About Clean Code & Best Practices
              </Paragraph>

              {/* Stats Cards */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                style={{ marginBottom: 40 }}
              >
                {/* <Row gutter={[16, 16]}>
                  <Col xs={12} sm={8}>
                    <Card style={{
                      background: 'var(--color-bg-container)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 12,
                      textAlign: 'center',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
                    }}>
                      <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: 8 }}>
                        2+
                      </div>
                      <Text style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                        Years Experience
                      </Text>
                    </Card>
                  </Col>
                  <Col xs={12} sm={8}>
                    <Card style={{
                      background: 'var(--color-bg-container)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 12,
                      textAlign: 'center',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
                    }}>
                      <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: 8 }}>
                        5+
                      </div>
                      <Text style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                        Projects Completed
                      </Text>
                    </Card>
                  </Col>
                  <Col xs={12} sm={8}>
                    <Card style={{
                      background: 'var(--color-bg-container)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 12,
                      textAlign: 'center',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
                    }}>
                      <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: 8 }}>
                        15+
                      </div>
                      <Text style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                        Technologies
                      </Text>
                    </Card>
                  </Col>
                </Row> */}
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <Space size="large" wrap>
                  <Button
                    type="primary"
                    size="large"
                    icon={<MailOutlined />}
                    onClick={onContactClick}
                    style={{
                      height: 56,
                      padding: '0 40px',
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      borderRadius: 12,
                      background: 'linear-gradient(135deg, var(--color-primary) 0%, rgba(18, 153, 144, 0.7) 100%)',
                      border: 'none',
                      boxShadow: '0 8px 25px rgba(18, 153, 144, 0.3)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 12px 35px rgba(18, 153, 144, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 8px 25px rgba(18, 153, 144, 0.3)';
                    }}
                  >
                    Let's Talk
                  </Button>
                  
                  <Button
                    size="large"
                    icon={<DownloadOutlined />}
                    onClick={handleDownloadResume}
                    style={{
                      height: 56,
                      padding: '0 40px',
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      borderRadius: 12,
                      border: '2px solid var(--color-primary)',
                      color: 'var(--color-primary)',
                      background: 'transparent',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'var(--color-primary)';
                      e.currentTarget.style.color = 'white';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'var(--color-primary)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    Download CV
                  </Button>
                </Space>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                style={{ marginTop: 40 }}
              >
                <Space size="large">
                  <Button
                    type="text"
                    icon={<GithubOutlined />}
                    onClick={() => window.open('https://github.com/AmirMawla', '_blank')}
                    style={{
                      fontSize: '1.5rem',
                      color: 'var(--color-text-secondary)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = 'var(--color-primary)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'var(--color-text-secondary)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  />
                  <Button
                    type="text"
                    icon={<LinkedinOutlined />}
                    onClick={() => window.open('https://linkedin.com/in/amirabdelmawla/', '_blank')}
                    style={{
                      fontSize: '1.5rem',
                      color: 'var(--color-text-secondary)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = 'var(--color-primary)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'var(--color-text-secondary)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  />
                </Space>
              </motion.div>
            </motion.div>
          </Col>
          
          <Col xs={24} lg={10}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              style={{ textAlign: 'center' }}
            >
              {/* Main Hero Visual */}
              <div style={{
                position: 'relative',
                width: '100%',
                maxWidth: 500,
                margin: '0 auto'
              }}>
                {/* Central Circle */}
                <motion.div
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  style={{
                    width: 400,
                    height: 400,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--color-primary) 0%, rgba(18, 153, 144, 0.7) 50%, var(--color-primary) 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto',
                    boxShadow: '0 20px 60px rgba(18, 153, 144, 0.3)',
                    position: 'relative'
                  }}
                >
                  {/* Inner Content */}
                  <div style={{
                    width: 320,
                    height: 320,
                    borderRadius: '50%',
                    background: 'var(--color-bg-container)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '4px solid var(--color-border)',
                    position: 'relative'
                  }}>
                    <div style={{
                      fontSize: '120px',
                      filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))'
                    }}>
                      💻
                    </div>
                  </div>
                </motion.div>

                {/* Floating Elements */}
                <motion.div
                  className="floating-label floating-label-fullstack"
                  animate={{
                    y: [-10, 10, -10],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  style={{
                    position: 'absolute',
                    top: '10%',
                    right: '10%',
                    background: 'var(--color-primary)',
                    color: 'white',
                    padding: '12px 20px',
                    borderRadius: '25px',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    boxShadow: '0 8px 25px rgba(18, 153, 144, 0.3)'
                  }}
                >
                  🚀 Full Stack
                </motion.div>

                <motion.div
                  className="floating-label floating-label-performance"
                  animate={{
                    y: [10, -10, 10],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  style={{
                    position: 'absolute',
                    bottom: '15%',
                    left: '5%',
                    background: 'var(--color-primary)',
                    color: 'white',
                    padding: '12px 20px',
                    borderRadius: '25px',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    boxShadow: '0 8px 25px rgba(18, 153, 144, 0.3)'
                  }}
                >
                  ⚡ Performance
                </motion.div>

                <motion.div
                  className="floating-label floating-label-dotnet"
                  animate={{
                    y: [-5, 15, -5],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    right: '-10%',
                    background: 'var(--color-primary)',
                    color: 'white',
                    padding: '12px 20px',
                    borderRadius: '25px',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    boxShadow: '0 8px 25px rgba(18, 153, 144, 0.3)'
                  }}
                >
                  🔧 .NET Core
                </motion.div>
              </div>
            </motion.div>
          </Col>
        </Row>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          style={{
            position: 'absolute',
            bottom: 40,
            left: '50%',
            transform: 'translateX(-50%)',
            textAlign: 'center'
          }}
        >
          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <ArrowDownOutlined style={{
              fontSize: '2rem',
              color: 'var(--color-primary)',
              cursor: 'pointer'
            }} />
            <div style={{
              marginTop: 8,
              color: 'var(--color-text-secondary)',
              fontSize: '0.9rem'
            }}>
              Scroll to explore
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero; 