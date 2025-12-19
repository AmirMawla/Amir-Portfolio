import React, { useState } from 'react';
import { Typography, Row, Col, Card, Form, Input, Button, Space, message } from 'antd';
import { motion } from 'framer-motion';
import { 
  MailOutlined, 
  PhoneOutlined, 
  EnvironmentOutlined, 
  LinkedinOutlined,
  GithubOutlined,
  SendOutlined,
  UserOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

const Contact: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const contactInfo = [
    {
      icon: <MailOutlined />,
      title: "Email",
      value: "amirmawla27@gmail.com",
      link: "mailto:amirmawla27@gmail.com",
      color: "#129990"
    },
    {
      icon: <PhoneOutlined />,
      title: "Phone",
      value: "+20 10 1891 0486",
      link: "tel:+201018910486",
      color: "#129990"
    },
    {
      icon: <EnvironmentOutlined />,
      title: "Location",
      value: "Sharqia, Egypt",
      link: null,
      color: "#129990"
    }
  ];

  const socialLinks = [
    {
      icon: <LinkedinOutlined />,
      title: "LinkedIn",
      url: "https://linkedin.com/in/amirabdelmawla/",
      color: "#0077B5"
    },
    {
      icon: <GithubOutlined />,
      title: "GitHub",
      url: "https://github.com/AmirMawla",
      color: "#129990"
    }
  ];

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      // Create email content
      const subject = encodeURIComponent(`Portfolio Contact: ${values.subject || 'New Message'}`);
      const body = encodeURIComponent(`
Name: ${values.name}
Email: ${values.email}
Subject: ${values.subject || 'No subject'}

Message:
${values.message}
      `);
      
      // Open email client with pre-filled content
      const mailtoLink = `mailto:amirmawla27@gmail.com?subject=${subject}&body=${body}`;
      window.open(mailtoLink, '_blank');
      
      message.success('Email client opened! Please send the message to complete your contact request.');
      form.resetFields();
    } catch (error) {
      console.error('Error:', error);
      message.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
    <section id="contact" style={{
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
            duration: 50,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            position: 'absolute',
            top: '15%',
            right: '10%',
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
            duration: 45,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            position: 'absolute',
            bottom: '20%',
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
            📧 Let's Connect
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
            Get In Touch
          </Title>
          
          <Text style={{
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            color: 'var(--color-text-secondary)',
            maxWidth: 700,
            margin: '0 auto',
            lineHeight: 1.6
          }}>
            Ready to start your next project? Let's discuss how I can help bring your ideas to life 
            with cutting-edge .NET solutions and innovative architecture.
          </Text>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Row gutter={[48, 48]} align="top">
            {/* Contact Information */}
            <Col xs={24} lg={10}>
              <motion.div variants={itemVariants}>
                <Card style={{
                  background: 'var(--color-bg-container)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 20,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
                  height: '100%'
                }}>
                  <Title level={2} style={{
                    color: 'var(--color-text-base)',
                    marginBottom: 32,
                    fontWeight: 700,
                    fontSize: '1.8rem'
                  }}>
                    Let's Start a Conversation
                  </Title>

                  <Paragraph style={{
                    color: 'var(--color-text-secondary)',
                    fontSize: '1.1rem',
                    lineHeight: 1.7,
                    marginBottom: 40
                  }}>
                    I'm always excited to discuss new opportunities and innovative projects. 
                    Whether you have a specific project in mind or just want to explore possibilities, 
                    I'd love to hear from you.
                  </Paragraph>

                  {/* Contact Info Cards */}
                  <Space direction="vertical" size="large" style={{ width: '100%', marginBottom: 40 }}>
                    {contactInfo.map((info, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 16,
                          padding: '16px',
                          background: 'var(--color-bg-base)',
                          borderRadius: 12,
                          border: '1px solid var(--color-border)',
                          transition: 'all 0.3s ease',
                          cursor: info.link ? 'pointer' : 'default'
                        }}
                        onMouseEnter={(e) => {
                          if (info.link) {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (info.link) {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                          }
                        }}
                        onClick={() => info.link && window.open(info.link, '_blank')}
                      >
                        <div style={{
                          width: 48,
                          height: 48,
                          borderRadius: 12,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginRight: 16,
                          background: info.color,
                          color: 'white',
                          fontSize: '1.5rem'
                        }} className="contact-info">
                          {info.icon}
                        </div>
                        <div>
                          <Text style={{
                            color: 'var(--color-text-base)',
                            fontWeight: 600,
                            fontSize: '1rem',
                            display: 'block',
                            marginBottom: 4
                          }}>
                            {info.title}
                          </Text>
                          <Text style={{
                            color: 'var(--color-text-secondary)',
                            fontSize: '0.95rem'
                          }}>
                            {info.value}
                          </Text>
                        </div>
                      </motion.div>
                    ))}
                  </Space>

                  {/* Social Links */}
                  <div>
                    <Title level={4} style={{
                      color: 'var(--color-text-base)',
                      marginBottom: 16,
                      fontWeight: 600
                    }}>
                      Connect With Me
                    </Title>
                    <Space size="large">
                      {socialLinks.map((social, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          viewport={{ once: true }}
                        >
                          <Button
                            type="text"
                            icon={social.icon}
                            onClick={() => window.open(social.url, '_blank')}
                            style={{
                              width: 48,
                              height: 48,
                              borderRadius: '50%',
                              background: 'var(--color-bg-base)',
                              border: '1px solid var(--color-border)',
                              color: 'var(--color-text-secondary)',
                              fontSize: '1.5rem',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = social.color;
                              e.currentTarget.style.color = 'white';
                              e.currentTarget.style.transform = 'translateY(-2px)';
                              e.currentTarget.style.boxShadow = `0 8px 24px ${social.color}40`;
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = 'var(--color-bg-base)';
                              e.currentTarget.style.color = 'var(--color-text-secondary)';
                              e.currentTarget.style.transform = 'translateY(0)';
                              e.currentTarget.style.boxShadow = 'none';
                            }}
                          />
                        </motion.div>
                      ))}
                    </Space>
                  </div>
                </Card>
              </motion.div>
            </Col>

            {/* Contact Form */}
            <Col xs={24} lg={14}>
              <motion.div variants={itemVariants}>
                <Card style={{
                  background: 'var(--color-bg-container)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 20,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
                  overflow: 'hidden',
                  position: 'relative'
                }}>
                  {/* Gradient Header */}
                  <div style={{
                    background: 'linear-gradient(135deg, var(--color-primary) 0%, rgba(18, 153, 144, 0.7) 100%)',
                    margin: '-24px -24px 32px -24px',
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
                      <Title level={2} style={{
                        color: 'white',
                        marginBottom: 8,
                        fontWeight: 700,
                        fontSize: '1.8rem'
                      }}>
                        Send Me a Message
                      </Title>
                      <Text style={{
                        color: 'rgba(255,255,255,0.9)',
                        fontSize: '1rem'
                      }}>
                        I'll get back to you within 24 hours
                      </Text>
                    </div>
                  </div>

                  <Form
                    form={form}
                    layout="vertical"
                    onFinish={onFinish}
                    style={{ padding: '0 8px' }}
                  >
                    <Row gutter={[16, 16]}>
                      <Col xs={24} sm={12}>
                        <Form.Item
                          name="name"
                          label="Full Name"
                          rules={[{ required: true, message: 'Please enter your name' }]}
                        >
                          <Input
                            size="large"
                            prefix={<UserOutlined style={{ color: 'var(--color-text-secondary)' }} />}
                            placeholder="Your full name"
                            style={{
                              borderRadius: 8,
                              border: '1px solid var(--color-border)',
                              background: 'var(--color-bg-base)',
                              color: 'var(--color-text-base)'
                            }}
                          />
                        </Form.Item>
                      </Col>
                      <Col xs={24} sm={12}>
                        <Form.Item
                          name="email"
                          label="Email Address"
                          rules={[
                            { required: true, message: 'Please enter your email' },
                            { type: 'email', message: 'Please enter a valid email' }
                          ]}
                        >
                          <Input
                            size="large"
                            prefix={<MailOutlined style={{ color: 'var(--color-text-secondary)' }} />}
                            placeholder="your.email@example.com"
                            style={{
                              borderRadius: 8,
                              border: '1px solid var(--color-border)',
                              background: 'var(--color-bg-base)',
                              color: 'var(--color-text-base)'
                            }}
                          />
                        </Form.Item>
                      </Col>
                    </Row>

                    <Form.Item
                      name="subject"
                      label="Subject"
                      rules={[{ required: true, message: 'Please enter a subject' }]}
                    >
                      <Input
                        size="large"
                        placeholder="What's this about?"
                        style={{
                          borderRadius: 8,
                          border: '1px solid var(--color-border)',
                          background: 'var(--color-bg-base)',
                          color: 'var(--color-text-base)'
                        }}
                      />
                    </Form.Item>

                    <Form.Item
                      name="message"
                      label="Message"
                      rules={[{ required: true, message: 'Please enter your message' }]}
                    >
                      <TextArea
                        rows={6}
                        placeholder="Tell me about your project or how I can help..."
                        style={{
                          borderRadius: 8,
                          border: '1px solid var(--color-border)',
                          background: 'var(--color-bg-base)',
                          color: 'var(--color-text-base)',
                          resize: 'vertical'
                        }}
                      />
                    </Form.Item>

                    <Form.Item>
                      <Button
                        type="primary"
                        htmlType="submit"
                        size="large"
                        loading={loading}
                        icon={<SendOutlined />}
                        style={{
                          width: '100%',
                          height: 48,
                          background: 'linear-gradient(135deg, var(--color-primary) 0%, rgba(18, 153, 144, 0.7) 100%)',
                          border: 'none',
                          borderRadius: 12,
                          fontWeight: 600,
                          fontSize: '1.1rem',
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
                        {loading ? 'Sending...' : 'Send Message'}
                      </Button>
                    </Form.Item>
                  </Form>
                </Card>
              </motion.div>
            </Col>
          </Row>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          style={{ 
            textAlign: 'center', 
            marginTop: 60,
            padding: '24px',
            background: 'var(--color-bg-container)',
            borderRadius: 16,
            border: '1px solid var(--color-border)'
          }}
        >
          <Text style={{
            color: 'var(--color-text-secondary)',
            fontSize: '1rem',
            lineHeight: 1.6
          }}>
            💡 Have a specific project in mind? I'm always open to discussing new opportunities 
            and exploring innovative solutions. Let's create something amazing together!
          </Text>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact; 