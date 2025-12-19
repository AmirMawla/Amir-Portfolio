import React from 'react';
import { Typography, Row, Col, Card, Tag, Space, Timeline } from 'antd';
import { motion } from 'framer-motion';
import {
  CalendarOutlined,
  EnvironmentOutlined,
  TrophyOutlined,
  RocketOutlined,
  CodeOutlined,
  TeamOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

const Experience: React.FC = () => {
  const experiences = [
    {
      period: "Mar 2024 - Feb 2024",
      company: "Digital Egypt Pioneers Initiative - DEPI",
      location: "Hybrid",
      description: "Full-stack .Net Development | Training and Internship.",
      achievements: [
        "I gained hands-on experience in .NET development",
        "enhancing my technical skills in C#, ASP.NET, SQL Server, and web development",
        "I worked on real-world projects, applying best coding practices and problem-solving techniques",
        " I developed strong soft skills, including teamwork, communication, and time management",
        "The program also included English language training"
      ],
      technologies: ["ASP.NET ", "C#", "OOP", "HTML5", "CSS", "JS", "SQL Server", "LINQ & Entity Framework", "Soft Skills", "English language training"

      ]
    },
    {
      period: "Oct 2025 - Present",
      company: "Information Technology Institute (ITI)",
      location: "Hybrid",
      description: " 9-Months Scoolarship Open Source (ITI).",
      achievements: [
        "I built a strong foundation in open-source technologies by learning C++ programming and OOP concepts",
        "I gained solid experience in database design and management, working with SQL and relational database systems",
        "I studied computer networks and operating systems to understand how systems communicate and work at a low level",
        "I learned Red Hat system administration and Bash scripting to automate tasks and manage Linux environments efficiently",
        "I worked with PHP and Laravel to build dynamic, secure, and scalable web applications",
        "I strengthened my front-end skills by developing responsive interfaces using HTML, CSS, Bootstrap, Angular, and React"
      ],
      technologies: ["C++ && ALG && DS", "OOP", "DataBase" ,"Computer Networks",  "Operating Systems", "Red Hat System Administration", "Bash Scripting", "PHP", "Laravel", "HTML5", "CSS", "Bootstrap", "Angular", "React", "Soft Skills", "English language training"]
    },
    {
      period: "Jul 2024 - Sep 2024",
      company: "Information Technology Institute (ITI)",
      location: "Hybrid",
      description: " Summer Training Internship .Net Development (ITI).",
      achievements: [
        "I focused on developing strong technical and professional skills in software development",
        "My hands-on learning included SQL for data management, C# programming, LINQ for data querying, and Entity Framework (EF)",
        "I worked extensively with ASP.NET MVC to build scalable web applications, implementing core MVC principles",
        "I enhanced my soft skills, such as problem-solving, effective communication, and teamwork",
        "work collaboratively on projects and present solutions confidently"
      ],
      technologies: ["ASP.NET MVC", "C#", "SQL Server", "Entity Framework", "LINQ", "Soft Skills"]
    },
    {
      period: "Jul 2024 - Sep 2024",
      company: "Digital Egypt Cubs Initiative (DECI)",
      location: "On-Site.",
      description: "Instructor at DECI Almentor.",
      achievements: [
        "I have a passion for teaching children the fundamentals of programming",
        "introducing them to different programming languages ",
        "I also explain concepts like artificial intelligence and mobile development",
        "ensuring they build a strong foundation and start exploring the field early",
        "I’m dedicated to helping them in the same way I needed guidance when I was starting out"
      ],
      technologies: ["Scratch", "Robo Mind", "Blockly Demo", "Mit App", "Quizziz"]
    }
  ];

  const education = [
    {
      period: "2020 - 2025",
      degree: "Bachelor of Computer & Systems Engineering",
      institution: "Zagazig University",
      location: "Zagazig, Egypt",
      description: "Focused on software engineering principles, algorithms, data structures, and system design.",
      achievements: [
        "Graduated with distinction",
        "Completed capstone project on microservices architecture",
        "Participated in programming competitions",
        "Member of Computer Science Club"
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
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
    <section id="experience" style={{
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
            duration: 40,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            position: 'absolute',
            top: '10%',
            right: '15%',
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
            duration: 35,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            position: 'absolute',
            bottom: '15%',
            left: '5%',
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
            💼 Professional Journey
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
            Experience & Education
          </Title>

          <Text style={{
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            color: 'var(--color-text-secondary)',
            maxWidth: 700,
            margin: '0 auto',
            lineHeight: 1.6
          }}>
            A progressive journey from junior developer to senior backend specialist,
            continuously evolving with technology and best practices
          </Text>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Professional Experience */}
          <motion.div variants={itemVariants} style={{ marginBottom: 80 }}>
            <Title level={2} style={{
              color: 'var(--color-text-base)',
              marginBottom: 40,
              fontWeight: 700,
              textAlign: 'center'
            }}>
              <RocketOutlined style={{ marginRight: 12, color: 'var(--color-primary)' }} />
              Professional Experience
            </Title>

            <Timeline
              mode="left"
              items={experiences.map((exp, index) => ({
                children: (
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card style={{
                      background: 'var(--color-bg-container)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 16,
                      boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
                      marginBottom: 24,
                      transition: 'all 0.3s ease'
                    }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-4px)';
                        e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,0.12)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.08)';
                      }}
                    >
                      {/* Header */}
                      <div style={{ marginBottom: 20 }}>
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          marginBottom: 12,
                          flexWrap: 'wrap',
                          gap: 12
                        }}>
                          <div>
                            <Title level={3} style={{
                              color: 'var(--color-text-base)',
                              marginBottom: 8,
                              fontWeight: 700,
                              fontSize: '1.3rem'
                            }}>
                              {exp.company}
                            </Title>
                            <div style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 16,
                              flexWrap: 'wrap'
                            }}>
                              <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 6,
                                color: 'var(--color-primary)',
                                fontWeight: 600
                              }}>
                                <CalendarOutlined />
                                <Text style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                                  {exp.period}
                                </Text>
                              </div>
                              <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 6,
                                color: 'var(--color-text-secondary)'
                              }}>
                                <EnvironmentOutlined />
                                <Text style={{ color: 'var(--color-text-secondary)' }}>
                                  {exp.location}
                                </Text>
                              </div>
                            </div>
                          </div>
                        </div>

                        <Paragraph style={{
                          color: 'var(--color-text-secondary)',
                          fontSize: '1rem',
                          lineHeight: 1.6,
                          marginBottom: 0
                        }}>
                          {exp.description}
                        </Paragraph>
                      </div>

                      {/* Achievements */}
                      <div style={{ marginBottom: 20 }}>
                        <Title level={4} style={{
                          color: 'var(--color-text-base)',
                          marginBottom: 12,
                          fontWeight: 600,
                          fontSize: '1rem'
                        }}>
                          <TrophyOutlined style={{ marginRight: 8, color: 'var(--color-primary)' }} />
                          Key Achievements
                        </Title>
                        <ul style={{
                          color: 'var(--color-text-secondary)',
                          paddingLeft: 20,
                          margin: 0
                        }}>
                          {exp.achievements.map((achievement, idx) => (
                            <li key={idx} style={{
                              marginBottom: 8,
                              lineHeight: 1.5
                            }}>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div>
                        <Title level={4} style={{
                          color: 'var(--color-text-base)',
                          marginBottom: 12,
                          fontWeight: 600,
                          fontSize: '1rem'
                        }}>
                          <CodeOutlined style={{ marginRight: 8, color: 'var(--color-primary)' }} />
                          Technologies Used
                        </Title>
                        <Space wrap size={[8, 8]}>
                          {exp.technologies.map((tech, idx) => (
                            <Tag key={idx} style={{
                              background: 'var(--color-bg-base)',
                              border: '1px solid var(--color-border)',
                              color: 'var(--color-text-base)',
                              borderRadius: 12,
                              padding: '4px 12px',
                              fontSize: '0.85rem',
                              fontWeight: 500
                            }}>
                              {tech}
                            </Tag>
                          ))}
                        </Space>
                      </div>
                    </Card>
                  </motion.div>
                )
              }))}
            />
          </motion.div>

          {/* Education */}
          <motion.div variants={itemVariants}>
            <Title level={2} style={{
              color: 'var(--color-text-base)',
              marginBottom: 40,
              fontWeight: 700,
              textAlign: 'center'
            }}>
              <TeamOutlined style={{ marginRight: 12, color: 'var(--color-primary)' }} />
              Education
            </Title>

            <Row gutter={[32, 32]} justify="center">
              {education.map((edu, index) => (
                <Col xs={24} md={20} lg={16} key={index}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card style={{
                      background: 'var(--color-bg-container)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 20,
                      boxShadow: '0 12px 40px rgba(0,0,0,0.1)',
                      overflow: 'hidden',
                      position: 'relative'
                    }}>
                      {/* Gradient Header */}
                      <div style={{
                        background: 'linear-gradient(135deg, var(--color-primary) 0%, rgba(18, 153, 144, 0.7) 100%)',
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

                        <div style={{ position: 'relative', zIndex: 1 }}>
                          <Title level={3} style={{
                            color: 'white',
                            marginBottom: 8,
                            fontWeight: 700,
                            fontSize: '1.4rem'
                          }}>
                            {edu.degree}
                          </Title>
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 16,
                            flexWrap: 'wrap'
                          }}>
                            <div style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 6,
                              color: 'rgba(255,255,255,0.9)'
                            }}>
                              <CalendarOutlined />
                              <Text style={{ color: 'rgba(255,255,255,0.9)' }}>
                                {edu.period}
                              </Text>
                            </div>
                            <div style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 6,
                              color: 'rgba(255,255,255,0.9)'
                            }}>
                              <EnvironmentOutlined />
                              <Text style={{ color: 'rgba(255,255,255,0.9)' }}>
                                {edu.institution}
                              </Text>
                            </div>
                          </div>
                        </div>
                      </div>

                      <Paragraph style={{
                        color: 'var(--color-text-secondary)',
                        fontSize: '1rem',
                        lineHeight: 1.6,
                        marginBottom: 20
                      }}>
                        {edu.description}
                      </Paragraph>

                      <div>
                        <Title level={4} style={{
                          color: 'var(--color-text-base)',
                          marginBottom: 12,
                          fontWeight: 600,
                          fontSize: '1rem'
                        }}>
                          <TrophyOutlined style={{ marginRight: 8, color: 'var(--color-primary)' }} />
                          Achievements
                        </Title>
                        <ul style={{
                          color: 'var(--color-text-secondary)',
                          paddingLeft: 20,
                          margin: 0
                        }}>
                          {edu.achievements.map((achievement, idx) => (
                            <li key={idx} style={{
                              marginBottom: 8,
                              lineHeight: 1.5
                            }}>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience; 