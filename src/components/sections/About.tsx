import React from 'react';
import { Typography, Row, Col, Card, Avatar } from 'antd';
import { motion } from 'framer-motion';
import { 
  UserOutlined, 
  TrophyOutlined, 
  BookOutlined, 
  TeamOutlined,
  RocketOutlined,
  HeartOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

const About: React.FC = () => {
  const achievements = [
    { icon: <TrophyOutlined />, title: "2+ Years", description: "Professional Experience" },
    { icon: <BookOutlined />, title: "5+ Projects", description: "Successfully Delivered" },
    { icon: <TeamOutlined />, title: "15+ Teams", description: "Led & Collaborated" },
    { icon: <RocketOutlined />, title: "100%", description: "Client Satisfaction" }
  ];

  const values = [
    {
      icon: <HeartOutlined />,
      title: "Passion for Excellence",
      description: "Committed to delivering the highest quality solutions with attention to every detail."
    },
    {
      icon: <RocketOutlined />,
      title: "Innovation Driven",
      description: "Always exploring new technologies and methodologies to create better solutions."
    },
    {
      icon: <TeamOutlined />,
      title: "Collaborative Spirit",
      description: "Thriving in team environments and fostering knowledge sharing and mentorship."
    },
    {
      icon: <TrophyOutlined />,
      title: "Continuous Learning",
      description: "Dedicated to staying current with industry trends and best practices."
    }
  ];

  return (
    <section id="about" style={{
      padding: '120px 0',
      background: 'var(--color-bg-base)',
      position: 'relative',
      overflow: 'hidden',
      width: '100%'
    }}>
      {/* Background Elements */}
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
            duration: 35,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            position: 'absolute',
            top: '15%',
            left: '5%',
            width: 250,
            height: 250,
            background: 'linear-gradient(135deg, var(--color-primary) 0%, transparent 70%)',
            borderRadius: '50%',
            opacity: 0.06,
            filter: 'blur(35px)'
          }}
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            position: 'absolute',
            bottom: '20%',
            right: '8%',
            width: 180,
            height: 180,
            background: 'linear-gradient(135deg, transparent 30%, var(--color-primary) 100%)',
            borderRadius: '50%',
            opacity: 0.05,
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
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: 80 }}
        >
          <div style={{
            display: 'inline-block',
            background: 'linear-gradient(135deg, var(--color-primary) 0%, rgba(18, 153, 144, 0.7) 100%)',
            color: 'white',
            padding: '8px 20px',
            borderRadius: '25px',
            fontSize: '0.9rem',
            fontWeight: 600,
            marginBottom: 16,
            boxShadow: '0 4px 15px rgba(18, 153, 144, 0.3)'
          }}>
            👨‍💻 About Me
          </div>
          
          <Title level={1} style={{
            fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
            fontWeight: 900,
            marginBottom: 16,
            color: 'var(--color-text-base)',
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            textShadow: '0 0 20px rgba(18, 153, 144, 0.1)'
          }}>
            Crafting Digital Excellence
          </Title>
          
          <Text style={{
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            color: 'var(--color-text-secondary)',
            maxWidth: 700,
            margin: '0 auto',
            lineHeight: 1.6
          }}>
            A passionate .NET developer dedicated to building robust, scalable, and innovative solutions
          </Text>
        </motion.div>

        <Row gutter={[48, 48]} align="middle">
          {/* Left Column - Image and Stats */}
          <Col xs={24} lg={12}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              {/* Profile Card */}
              <Card style={{
                background: 'var(--color-bg-container)',
                border: '1px solid var(--color-border)',
                borderRadius: 24,
                boxShadow: '0 16px 48px rgba(0,0,0,0.1)',
                overflow: 'hidden',
                position: 'relative'
              }}>
                {/* Gradient Background */}
                <div style={{
                  background: 'linear-gradient(135deg, var(--color-primary) 0%, rgba(18, 153, 144, 0.7) 100%)',
                  height: 120,
                  position: 'relative',
                  margin: '-24px -24px 0 -24px'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '-50%',
                    right: '-50%',
                    width: '100%',
                    height: '100%',
                    background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
                    borderRadius: '50%'
                  }} />
                </div>

                {/* Avatar */}
                <div style={{
                  textAlign: 'center',
                  marginTop: -60,
                  marginBottom: 24,
                  position: 'relative',
                  zIndex: 1
                }}>
                  <Avatar
                    size={120}
                    src={process.env.PUBLIC_URL + '/صورة واتساب بتاريخ 2025-01-14 في 18.50.32_56be2702.jpg'}
                    style={{
                      background: 'var(--color-bg-container)',
                      border: '4px solid var(--color-border)',
                      boxShadow: '0 8px 32px rgba(0,0,0,0.15)'
                    }}
                  />
                </div>

                {/* Name and Title */}
                <div style={{ textAlign: 'center', marginBottom: 32 }}>
                  <Title level={2} style={{
                    color: 'var(--color-text-base)',
                    marginBottom: 8,
                    fontWeight: 700
                  }}>
                    Amir Abdelmawla
                  </Title>
                  <Text style={{
                    color: 'var(--color-primary)',
                    fontSize: '1.1rem',
                    fontWeight: 600
                  }}>
                     .NET Full-stack Developer
                  </Text>
                </div>

                {/* Achievement Stats */}
                <Row gutter={[16, 16]}>
                  {achievements.map((achievement, index) => (
                    <Col xs={12} key={index}>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        style={{
                          textAlign: 'center',
                          padding: '16px',
                          background: 'var(--color-bg-base)',
                          borderRadius: 16,
                          border: '1px solid var(--color-border)'
                        }}
                      >
                        <div style={{
                          fontSize: '2rem',
                          color: 'var(--color-primary)',
                          marginBottom: 8
                        }}>
                          {achievement.icon}
                        </div>
                        <div style={{
                          fontSize: '1.5rem',
                          fontWeight: 700,
                          color: 'var(--color-text-base)',
                          marginBottom: 4
                        }}>
                          {achievement.title}
                        </div>
                        <Text style={{
                          color: 'var(--color-text-secondary)',
                          fontSize: '0.9rem'
                        }}>
                          {achievement.description}
                        </Text>
                      </motion.div>
                    </Col>
                  ))}
                </Row>
              </Card>
            </motion.div>
          </Col>

          {/* Right Column - Content */}
          <Col xs={24} lg={12}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              {/* <Title level={2} style={{
                fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                fontWeight: 700,
                marginBottom: 24,
                color: 'var(--color-text-base)',
                lineHeight: 1.3
              }}>
                Transforming Ideas Into Powerful Solutions
              </Title> */}

              {/* <Paragraph style={{
                fontSize: '1.1rem',
                lineHeight: 1.8,
                marginBottom: 32,
                color: 'var(--color-text-secondary)'
              }}>
                Experienced .NET Developer Proficient in C#, ASP.NET Core, and SQL Server, with a strong background in RESTful API development, database 
                design. Adept at optimizing performance, ensuring security compliance
              </Paragraph> */}

              <Paragraph style={{
                fontSize: '1.1rem',
                lineHeight: 1.8,
                marginBottom: 32,
                color: 'var(--color-text-secondary)'
              }}>
                I believe in the power of clean architecture, SOLID principles, and continuous learning. 
                Every project is an opportunity to push boundaries, and deliver 
                exceptional user experiences through well-designed APIs .
              </Paragraph>

              {/* Core Values */}
              <div style={{ marginBottom: 32 }}>
                <Title level={3} style={{
                  color: 'var(--color-text-base)',
                  marginBottom: 24,
                  fontWeight: 600
                }}>
                  Core Values
                </Title>
                <Row gutter={[16, 16]}>
                  {values.map((value, index) => (
                    <Col xs={24} sm={12} key={index}>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        style={{
                          padding: '20px',
                          background: 'var(--color-bg-container)',
                          borderRadius: 16,
                          border: '1px solid var(--color-border)',
                          height: '100%',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'translateY(-4px)';
                          e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.1)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      >
                        <div style={{
                          fontSize: '1.5rem',
                          color: 'var(--color-primary)',
                          marginBottom: 12
                        }}>
                          {value.icon}
                        </div>
                        <Title level={4} style={{
                          color: 'var(--color-text-base)',
                          marginBottom: 8,
                          fontSize: '1.1rem',
                          fontWeight: 600
                        }}>
                          {value.title}
                        </Title>
                        <Text style={{
                          color: 'var(--color-text-secondary)',
                          fontSize: '0.9rem',
                          lineHeight: 1.5
                        }}>
                          {value.description}
                        </Text>
                      </motion.div>
                    </Col>
                  ))}
                </Row>
              </div>

              {/* Current Focus
              <div style={{
                padding: '24px',
                background: 'linear-gradient(135deg, var(--color-primary) 0%, rgba(18, 153, 144, 0.7) 100%)',
                borderRadius: 16,
                color: 'white',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute',
                  top: '-50%',
                  right: '-50%',
                  width: '100%',
                  height: '100%',
                  background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
                  borderRadius: '50%'
                }} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <Title level={4} style={{
                    color: 'white',
                    marginBottom: 12,
                    fontWeight: 600
                  }}>
                    🎯 Current Focus
                  </Title>
                  <Text style={{
                    color: 'rgba(255,255,255,0.9)',
                    fontSize: '1rem',
                    lineHeight: 1.6
                  }}>
                    I'm currently focused on strengthening my JavaScript fundamentals and enhancing 
                    my frontend skills with Angular to deepen my understanding of UI and components.
                  </Text>
                </div>
              </div> */}
            </motion.div>
          </Col>
        </Row>
      </div>
    </section>
  );
};

export default About; 