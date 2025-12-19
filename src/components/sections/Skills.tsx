import React from 'react';
import { Typography, Row, Col, Card, Tag, Space } from 'antd';
import { motion } from 'framer-motion';
import { 
  CodeOutlined, 
  DatabaseOutlined, 
  CloudOutlined, 
  ToolOutlined,
  RocketOutlined,
  SafetyOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: "Backend Development",
      icon: <CodeOutlined />,
      color: "#129990",
      skills: [
        { name: "C#", level: 95 },
        { name: "Linq", level: 94 },
        { name: "Entity Framework", level: 93 },
        { name: "MVC", level: 95 },
        { name: "Web API", level: 95 }
      ]
    },
    {
      title: "Database & ORM",
      icon: <DatabaseOutlined />,
      color: "#129990",
      skills: [
        { name: "SQL", level: 98 },
        { name: "Database Design", level: 93 },
        { name: "Relational Databases", level: 94 },
        { name: "Procedures&Triggers", level: 90 },
        { name: "Validation&Hooks", level: 92 }
      ]
    },
    {
      title: "Frontend Development",
      icon: <CloudOutlined />,
      color: "#129990",
      skills: [
        { name: "HTML", level: 92 },
        { name: "CSS", level: 91 },
        { name: "BootStrap", level: 80 },
        { name: "JS", level: 80 },
        { name: "Angular", level: 85 }
      ]
    },
    {
      title: "Tools & Frameworks",
      icon: <ToolOutlined />,
      color: "#129990",
      skills: [
        { name: "Git", level: 90 },
        { name: "Visual Studio", level: 92 },
        { name: "Swagger", level: 85 },
        { name: "JWT", level: 88 },
        { name: "SSMS", level: 85 }
      ]
    },
    {
      title: "Performance & Security",
      icon: <SafetyOutlined />,
      color: "#129990",
      skills: [
        { name: "Caching", level: 85 },
        { name: "Authentication", level: 90 },
        { name: "Authorization", level: 88 },
        { name: "API Security", level: 85 },
        { name: "Performance Tuning", level: 82 }
      ]
    },
    {
      title: "Architecture & Design",
      icon: <RocketOutlined />,
      color: "#129990",
      skills: [
        { name: "Clean Architecture", level: 88 },
        { name: "SOLID Principles", level: 90 },
        { name: "Design Patterns", level: 85 },
        { name: "SingleR", level: 80 },
        { name: "RESTful APIs", level: 92 }
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };

  return (
    <section id="skills" style={{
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
            scale: [1, 1.1, 1],
            rotate: [0, 90, 180],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            position: 'absolute',
            top: '20%',
            right: '5%',
            width: 200,
            height: 200,
            background: 'linear-gradient(135deg, var(--color-primary) 0%, transparent 70%)',
            borderRadius: '50%',
            opacity: 0.05,
            filter: 'blur(30px)'
          }}
        />
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            rotate: [180, 90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            position: 'absolute',
            bottom: '10%',
            left: '10%',
            width: 150,
            height: 150,
            background: 'linear-gradient(135deg, transparent 30%, var(--color-primary) 100%)',
            borderRadius: '50%',
            opacity: 0.04,
            filter: 'blur(25px)'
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
            🚀 Technical Expertise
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
            Skills & Technologies
          </Title>
          
          <Text style={{
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            color: 'var(--color-text-secondary)',
            maxWidth: 600,
            margin: '0 auto',
            lineHeight: 1.6
          }}>
            Mastery of modern backend technologies and best practices, 
            delivering scalable and maintainable solutions
          </Text>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Row gutter={[32, 32]}>
            {skillCategories.map((category, index) => (
              <Col xs={24} md={12} lg={8} key={index}>
                <motion.div variants={cardVariants}>
                  <Card
                    style={{
                      height: '100%',
                      background: 'var(--color-bg-container)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 20,
                      boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
                      transition: 'all 0.3s ease',
                      overflow: 'hidden',
                      position: 'relative'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-8px)';
                      e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,0.12)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.08)';
                    }}
                  >
                    {/* Gradient Header */}
                    <div style={{
                      background: `linear-gradient(135deg, ${category.color} 0%, ${category.color}80 100%)`,
                      margin: '-24px -24px 24px -24px',
                      padding: '24px',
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
                      
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: 16
                      }}>
                        <div style={{
                          width: 48,
                          height: 48,
                          borderRadius: 12,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginRight: 16,
                          background: category.color,
                          color: 'white',
                          fontSize: '1.5rem'
                        }} className="skill-category">
                          {category.icon}
                        </div>
                        <Title level={3} style={{
                          color: 'white',
                          margin: 0,
                          fontSize: '1.3rem',
                          fontWeight: 700,
                          textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                        }}>
                          {category.title}
                        </Title>
                      </div>
                    </div>

                    {/* Skills List */}
                    <div style={{ padding: '0 8px' }}>
                      {category.skills.map((skill, skillIndex) => (
                        <motion.div
                          key={skillIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: skillIndex * 0.1 }}
                          viewport={{ once: true }}
                          style={{ marginBottom: 20 }}
                        >
                          <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: 8
                          }}>
                            <Text style={{
                              color: 'var(--color-text-base)',
                              fontWeight: 600,
                              fontSize: '0.95rem'
                            }}>
                              {skill.name}
                            </Text>
                            <Tag color={category.color} style={{
                              borderRadius: 12,
                              fontWeight: 600,
                              fontSize: '0.8rem',
                              border: 'none'
                            }}>
                              {skill.level}%
                            </Tag>
                          </div>
                          
                          <div 
                            className="progress-bar-container"
                            style={{
                              background: 'var(--color-border)',
                              height: 6,
                              borderRadius: 3,
                              overflow: 'hidden',
                              position: 'relative'
                            }}
                          >
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              transition={{ duration: 1, delay: skillIndex * 0.1 + 0.3 }}
                              viewport={{ once: true }}
                              style={{
                                height: '100%',
                                background: `linear-gradient(90deg, ${category.color} 0%, ${category.color}80 100%)`,
                                borderRadius: 3,
                                boxShadow: `0 0 10px ${category.color}40`
                              }}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* Additional Skills Tags */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          style={{ marginTop: 80, textAlign: 'center' }}
        >
          <Title level={3} style={{
            color: 'var(--color-text-base)',
            marginBottom: 32,
            fontWeight: 700
          }}>
            Additional Technologies
          </Title>
          
          <Space size={[12, 16]} wrap style={{ justifyContent: 'center' }}>
            {[
              'Algorithms', 'OOP', 'DataStructure','RabbitMQ', 'FluentValidation', 
              'Self-motivated', 'Critical-thinking', 'Problem-Solving', 'TeamWork ', 'Time-Management',
              'Leadership', 'Communication-Skills', 'Presentation-Skills', 'Emotional-Intelligence'
            ].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Tag style={{
                  background: 'var(--color-bg-container)',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-text-base)',
                  padding: '8px 16px',
                  borderRadius: 20,
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--color-primary)';
                  e.currentTarget.style.color = 'white';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--color-bg-container)';
                  e.currentTarget.style.color = 'var(--color-text-base)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
                >
                  {tech}
                </Tag>
              </motion.div>
            ))}
          </Space>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills; 