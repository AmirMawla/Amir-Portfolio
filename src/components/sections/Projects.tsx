import React, { useState } from 'react';
import { Card, Typography, Row, Col, Button, Space, Tag, Tooltip } from 'antd';
import { 
  GithubOutlined, 
  LinkOutlined, 
  RocketOutlined, 
  CodeOutlined,
  DownOutlined,
  UpOutlined,
  LeftOutlined,
  RightOutlined
} from '@ant-design/icons';
import { motion } from 'framer-motion';

const { Title, Text, Paragraph } = Typography;

const Projects: React.FC = () => {
  const [expandedTechnologies, setExpandedTechnologies] = useState<{ [key: number]: boolean }>({});
  const [currentImageIndex, setCurrentImageIndex] = useState<{ [key: number]: number }>({
    0: 0,
    1: 0,
    2: 0
  });

  const toggleTechnologies = (projectIndex: number) => {
    setExpandedTechnologies(prev => ({
      ...prev,
      [projectIndex]: !prev[projectIndex]
    }));
  };

  const nextImage = (projectIndex: number, totalImages: number) => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [projectIndex]: (prev[projectIndex] + 1) % totalImages
    }));
  };

  const prevImage = (projectIndex: number, totalImages: number) => {
    setCurrentImageIndex(prev => ({
      ...prev,
      [projectIndex]: (prev[projectIndex] - 1 + totalImages) % totalImages
    }));
  };

  const projects = [
    {
      title: "Integrated City Management System",
      description: "I worked as a Backend Developer on an integrated smart city management system that connects government entities, service providers, and citizens through a unified platform. I was responsible for building and maintaining the microservice that handles service provider operations, including cart, categories, offers, and global search.",
      images: [
        "/sp-1 (1).png",
        "/sp-1 (2).png",
        "/sp-1 (3).png",
        "/sp-1 (4).png",
        "/sp-1 (5).png",
        "/sp-1 (6).png",
        "/sp-1 (7).png",
        "/sp-1 (8).png"
      ],
      category: "Enterprise",
      technologies: ["ASP.NET Core Web API", "Linq & Entity Framework",  "SQL Server"],
      // features: [
      //   "Global search for vendors, products, categories, and subcategories",
      //   " Cart management with add, update, delete, and clear functionality",
      //   "Secure payment processing",
      //   "Advanced order tracking system",
      //   "Comprehensive admin dashboard",
      //   "Comprehensive Vendor dashboard" ,
      //   "Offers (banners) system with optional discount codes" , 
      //   "Filtered & sorted listing endpoints" , 
      //   "Secure API access with role-based restrictions"
      // ],
      githubUrl: "https://github.com/AmirMawla/Service-Provider-",
      liveUrl: "https://citio-service-providers.vercel.app/login",
      status: "Completed"
    },
    {
      title: "Online Learning Platform",
      description: " online learning platform that enables users to enroll in structured courses and educational tracks Each course includes chapters, tasks, and achievement tracking, allowing users to monitor progress and improve learning outcomes Admins can manage content, monitor user performance, and assign tasks through a centralized admin panel.",
      images: [
        "/image2345.png",
        "/learn2.png",
        "/learn3png.png",
        "/learn4.png",
        "/Learn5.png",
        "/learn6.png",
        "/learn7.png",
        "/learn8.png",
        "/learn9.png"
      ],
      category: "Real-Time",
      technologies: ["ASP.NET MVC", "Linq & Entity Framework ", "SQL Server","HTML5 & CSS & Bootstrap" ,  "JavaScript & jQuery"],
      // features: [
      //   "Course & Track Management",
      //   "User Enrollment & Progress Tracking",
      //   "Task Assignment System",
      //   "Admin Panel",
      //   "Authentication & Roles"
      // ],
      githubUrl: "https://github.com/AmirMawla/Online-Learning-Platform",
      liveUrl: "https://chat.amirmawla.com",
      status: "Completed"
    },
    {
      title: "Voyage Management",
      description: "I developed a Voyage Management System using Java and JavaFX to manage trip schedules, passenger bookings, vehicle tracking, and route visualization. The system provides an interactive GUI with real-time animations for voyage timelines, vehicle transitions, and boarding flow.",
      images: [
        "/image1234.png",
        "/voyage2.png",
        "/voyage3.png",
        "/voyage4.png",
        "/voyage5.png"
      ],
      category: "Productivity",
      technologies: ["Java SE", "JavaFX", "Scene Builder", "CSS", "SqlLite", "Animation APIs"],
      // features: [
      //   "Voyage Scheduling Module",
      //   "Passenger Booking System",
      //   "Vehicle Management",
      //   "Animated Route Visualization",
      //   "Dashboard with KPIs" , 
      //   "Responsive UI Design"
      // ],
      githubUrl: "https://github.com/AmirMawla/VoyageManagement",
      liveUrl: null,
      status: "Completed"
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
  } as const;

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
  } as const;



  return (
    <section id="projects" style={{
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
            duration: 45,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            position: 'absolute',
            top: '20%',
            left: '10%',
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
            duration: 40,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            position: 'absolute',
            bottom: '10%',
            right: '5%',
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
            background: 'linear-gradient(135deg, var(--color-primary) 0%, #50FA7B 100%)',
            color: 'white',
            padding: '8px 20px',
            borderRadius: '25px',
            fontSize: '0.9rem',
            fontWeight: 600,
            marginBottom: 16,
            boxShadow: '0 4px 15px rgba(18, 153, 144, 0.3)'
          }}>
            🚀 Featured Projects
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
            Portfolio Showcase
          </Title>
          
          <Text style={{
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            color: 'var(--color-text-secondary)',
            maxWidth: 700,
            margin: '0 auto',
            lineHeight: 1.6
          }}>
            A collection of innovative projects showcasing expertise in .NET development, 
            microservices architecture, and modern software engineering practices
          </Text>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Row gutter={[32, 32]} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'stretch' }}>
            {projects.map((project, index) => (
              <Col xs={24} md={12} lg={8} key={index} style={{ display: 'flex', marginBottom: '32px' }}>
                <motion.div variants={cardVariants} style={{ width: '100%', display: 'flex' }}>
                  <Card
                    style={{
                      width: '100%',
                      height: '680px',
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
                    {/* Project Image Header with Carousel */}
                    <div style={{
                      margin: '-24px -24px 0 -24px',
                      padding: 0,
                      position: 'relative',
                      overflow: 'hidden',
                      height: '220px',
                      background: 'var(--color-bg-base)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {/* Image Carousel */}
                      <div style={{
                        width: '100%',
                        height: '100%',
                        position: 'relative',
                        overflow: 'hidden'
                      }}>
                        <motion.img
                          key={currentImageIndex[index]}
                          src={project.images[currentImageIndex[index]]}
                          alt={`${project.title} - Image ${currentImageIndex[index] + 1}`}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            objectPosition: 'center'
                          }}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.3 }}
                        />
                        
                        {/* Navigation Arrows */}
                        {project.images.length > 1 && (
                          <>
                            <Button
                              type="text"
                              icon={<LeftOutlined />}
                              onClick={() => prevImage(index, project.images.length)}
                              style={{
                                position: 'absolute',
                                left: '8px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                background: 'rgba(18, 153, 144, 0.8)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '50%',
                                width: '36px',
                                height: '36px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                zIndex: 3,
                                boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(18, 153, 144, 1)';
                                e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(18, 153, 144, 0.8)';
                                e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
                              }}
                            />
                            <Button
                              type="text"
                              icon={<RightOutlined />}
                              onClick={() => nextImage(index, project.images.length)}
                              style={{
                                position: 'absolute',
                                right: '8px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                background: 'rgba(18, 153, 144, 0.8)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '50%',
                                width: '36px',
                                height: '36px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                zIndex: 3,
                                boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(18, 153, 144, 1)';
                                e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(18, 153, 144, 0.8)';
                                e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
                              }}
                            />
                            
                            {/* Image Indicators */}
                            <div style={{
                              position: 'absolute',
                              bottom: '8px',
                              left: '50%',
                              transform: 'translateX(-50%)',
                              display: 'flex',
                              gap: '6px',
                              zIndex: 3
                            }}>
                              {project.images.map((_, imgIndex) => (
                                <div
                                  key={imgIndex}
                                  onClick={() => setCurrentImageIndex(prev => ({ ...prev, [index]: imgIndex }))}
                                  style={{
                                    width: currentImageIndex[index] === imgIndex ? '24px' : '8px',
                                    height: '8px',
                                    borderRadius: '4px',
                                    background: currentImageIndex[index] === imgIndex 
                                      ? 'rgba(18, 153, 144, 1)' 
                                      : 'rgba(255, 255, 255, 0.5)',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                  }}
                                />
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                      
                      {/* Category and Status Overlay */}
                      <div style={{
                        position: 'absolute',
                        top: '16px',
                        right: '16px',
                        textAlign: 'right',
                        zIndex: 2
                      }}>
                        <Tag style={{
                          background: 'rgba(18, 153, 144, 0.9)',
                          color: 'white',
                          border: 'none',
                          borderRadius: 12,
                          fontWeight: 600,
                          fontSize: '0.75rem',
                          padding: '4px 12px'
                        }}>
                          {project.category}
                        </Tag>
                        <div style={{
                          marginTop: 8,
                          fontSize: '0.7rem',
                          color: 'white',
                          fontWeight: 500,
                          background: 'rgba(0,0,0,0.5)',
                          padding: '4px 8px',
                          borderRadius: 8
                        }}>
                          {project.status}
                        </div>
                      </div>
                    </div>

                    {/* Project Content - Fixed Height */}
                    <div style={{
                      position: 'absolute',
                      top: '220px',
                      left: '24px',
                      right: '24px',
                      height: '220px',
                      padding: '20px 0 12px 0'
                    }}>
                      <Title level={3} style={{
                        color: 'var(--color-text-base)',
                        margin: '0 0 12px 0',
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        lineHeight: 1.3
                      }}>
                        {project.title}
                      </Title>
                      <Paragraph style={{
                        color: 'var(--color-text-secondary)',
                        fontSize: '0.85rem',
                        lineHeight: 1.5,
                        margin: 0,
                        display: '-webkit-box',
                        WebkitLineClamp: 7,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>
                        {project.description}
                      </Paragraph>
                    </div>

                    {/* Technologies Section - Fixed Position */}
                    <div style={{
                      position: 'absolute',
                      top: '460px',
                      left: '24px',
                      right: '24px',
                      height: '120px'
                    }}>
                      <Title level={4} style={{
                        color: 'var(--color-text-base)',
                        marginBottom: 10,
                        fontWeight: 600,
                        fontSize: '0.9rem'
                      }}>
                        <CodeOutlined style={{ marginRight: 6, color: 'var(--color-primary)', fontSize: '0.9rem' }} />
                        Technologies
                      </Title>
                      <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '5px',
                        maxHeight: expandedTechnologies[index] ? 'none' : '90px',
                        overflow: 'hidden'
                      }}>
                        {(expandedTechnologies[index] ? project.technologies : project.technologies.slice(0, 4)).map((tech, idx) => (
                          <Tag key={idx} style={{
                            background: 'var(--color-bg-base)',
                            border: '1px solid var(--color-border)',
                            color: 'var(--color-text-base)',
                            borderRadius: 6,
                            padding: '2px 6px',
                            fontSize: '0.7rem',
                            fontWeight: 500,
                            margin: 0
                          }}>
                            {tech}
                          </Tag>
                        ))}
                        {project.technologies.length > 4 && (
                          <Tag
                            style={{
                              background: 'var(--color-primary)',
                              color: 'white',
                              border: 'none',
                              borderRadius: 6,
                              padding: '2px 6px',
                              fontSize: '0.7rem',
                              fontWeight: 500,
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: 3,
                              transition: 'all 0.3s ease',
                              margin: 0
                            }}
                            onClick={() => toggleTechnologies(index)}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.transform = 'scale(1.05)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.transform = 'scale(1)';
                            }}
                          >
                            {expandedTechnologies[index] ? <UpOutlined /> : <DownOutlined />}
                            {expandedTechnologies[index] ? 'Less' : `+${project.technologies.length - 4}`}
                          </Tag>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons - Fixed Position */}
                    <div style={{
                      position: 'absolute',
                      bottom: '24px',
                      left: '24px',
                      right: '24px',
                      display: 'flex',
                      gap: 12,
                      flexWrap: 'wrap'
                    }}>
                      <Button
                        type="primary"
                        icon={<GithubOutlined />}
                        onClick={() => window.open(project.githubUrl, '_blank')}
                        style={{
                          background: 'var(--color-primary)',
                          border: 'none',
                          borderRadius: 8,
                          fontWeight: 600,
                          flex: 1
                        }}
                      >
                        Code
                      </Button>
                      {project.liveUrl && (
                        <Button
                          icon={<LinkOutlined />}
                          onClick={() => window.open(project.liveUrl, '_blank')}
                          style={{
                            border: '1px solid var(--color-primary)',
                            color: 'var(--color-primary)',
                            borderRadius: 8,
                            fontWeight: 600,
                            flex: 1
                          }}
                        >
                          Live Demo
                        </Button>
                      )}
                    </div>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          style={{ 
            textAlign: 'center', 
            marginTop: 80,
            padding: '40px',
            background: 'linear-gradient(135deg, var(--color-primary) 0%, #50FA7B 100%)',
            borderRadius: 20,
            color: 'white',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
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
            <Title level={2} style={{
              color: 'white',
              marginBottom: 16,
              fontWeight: 700
            }}>
              Ready to Start Your Next Project?
            </Title>
            <Text style={{
              color: 'rgba(255,255,255,0.9)',
              fontSize: '1.1rem',
              lineHeight: 1.6,
              marginBottom: 24,
              display: 'block'
            }}>
              Let's collaborate to bring your ideas to life with cutting-edge .NET solutions
            </Text>
            <Button
              type="primary"
              size="large"
              style={{
                background: 'white',
                color: 'var(--color-primary)',
                border: 'none',
                borderRadius: 12,
                padding: '0 32px',
                height: 48,
                fontWeight: 600,
                fontSize: '1.1rem'
              }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get In Touch
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects; 