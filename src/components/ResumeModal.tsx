import React from 'react';
import { Modal, Button, Typography, Space, Divider } from 'antd';
import { DownloadOutlined, MailOutlined, PhoneOutlined, LinkedinOutlined, GithubOutlined } from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

interface ResumeModalProps {
  visible: boolean;
  onClose: () => void;
}

const ResumeModal: React.FC<ResumeModalProps> = ({ visible, onClose }) => {
  const handleDownload = () => {
    // Download the CV file from the public folder
    const link = document.createElement('a');
    link.href = '/cv.pdf'; //Make sure to place your CV file in the public folder
    link.download = 'Amir_Abdelmawla_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Modal
      title="Professional Resume"
      open={visible}
      onCancel={onClose}
      footer={[
        <Button key="download" type="primary" icon={<DownloadOutlined />} onClick={handleDownload}>
          Download CV
        </Button>,
        <Button key="close" onClick={onClose}>
          Close
        </Button>
      ]}
      width={800}
    >
      <div style={{ padding: '20px 0' }}>
        <Title level={2} style={{ textAlign: 'center', marginBottom: 20, color: '#129990'}}>
          Amir Abdelmawla
        </Title>
        <Text style={{ textAlign: 'center', display: 'block', marginBottom: 30, fontSize: '1.1rem', color: '#666'}}>
          Senior Backend Developer | .NET Specialist
        </Text>
        
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          {/* Contact Information */}
          <div>
            <Title level={4}>Contact Information</Title>
            <Space direction="vertical" size="small">             <Text><MailOutlined /> amir.abdelmawla@example.com</Text>
              <Text><PhoneOutlined /> +155) 123-4567</Text>
              <Text><LinkedinOutlined /> linkedin.com/in/amirabdelmawla</Text>
              <Text><GithubOutlined /> github.com/AmirMawla</Text>
            </Space>
          </div>

          <Divider />

          {/* Summary */}
          <div>
            <Title level={4}>Professional Summary</Title>
            <Paragraph>
              Experienced Senior Backend Developer with 5+ years of expertise in .NET technologies, specializing in building scalable APIs, microservices, and enterprise applications. Proven track record of delivering high-performance solutions and leading development teams. Strong focus on clean architecture, performance optimization, and best practices in software development.
            </Paragraph>
          </div>

          <Divider />

          {/* Technical Skills */}
          <div>
            <Title level={4}>Technical Skills</Title>
            <Paragraph>
              <strong>Backend Development:</strong> C#, .NET Core/5/6/7, ASP.NET Core Web API, Entity Framework Core, LINQ, AutoMapper, FluentValidation, Serilog, Swagger<br/>
              <strong>Databases:</strong> SQL Server, PostgreSQL, MongoDB, Redis, Entity Framework Core, Dapper<br/>
              <strong>Cloud & DevOps:</strong> Azure, Docker, Kubernetes, Azure DevOps, Azure Functions, CI/CD<br/>
              <strong>Frontend:</strong> React, JavaScript/TypeScript, HTML5, CSS3, Ant Design<br/>
              <strong>Tools & Others:</strong> Git, Postman, Visual Studio, VS Code, Jira, Confluence, Unit Testing, Microservices Architecture
            </Paragraph>
          </div>

          <Divider />

          {/* Experience */}
          <div>
            <Title level={4}>Work Experience</Title>
            <div style={{ marginBottom: '20px' }}>
              <Title level={5}>Senior Backend Developer</Title>
              <Text type="secondary">Tech Solutions Inc. • 2022 - Present</Text>
              <Paragraph>
                • Led development of microservices architecture using .NET Core and Azure<br/>
                • Designed and implemented RESTful APIs serving 100 daily requests<br/>
                • Mentored junior developers and conducted code reviews<br/>
                • Optimized database performance and implemented caching strategies<br/>
                • Collaborated with cross-functional teams to deliver high-quality products
              </Paragraph>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <Title level={5}>Full Stack Developer</Title>
              <Text type="secondary">Digital Innovations • 2020 - 2022</Text>
              <Paragraph>
                • Developed enterprise applications using ASP.NET Core and React<br/>
                • Implemented authentication and authorization systems<br/>
                • Created comprehensive API documentation using Swagger<br/>
                • Participated in Agile development processes and sprint planning
              </Paragraph>
            </div>
            <div>
              <Title level={5}>Software Developer</Title>
              <Text type="secondary">StartupTech • 2019 - 2020</Text>
              <Paragraph>
                • Built and maintained web applications using .NET Framework<br/>
                • Worked with SQL Server and Entity Framework<br/>
                • Collaborated with UI/UX teams to implement responsive designs
              </Paragraph>
            </div>
          </div>

          <Divider />

          {/* Education */}
          <div>
            <Title level={4}>Education</Title>
            <Title level={5}>Bachelor of Science in Computer Science</Title>
            <Text type="secondary">University of Technology • 2015 - 2019</Text>
            <Paragraph>
              Graduated with honors. Focused on software engineering, algorithms, and database systems.
            </Paragraph>
          </div>

          <Divider />

          {/* Certifications */}
          <div>
            <Title level={4}>Certifications</Title>
            <Paragraph>
              • Microsoft Certified: Azure Developer Associate<br/>
              • Microsoft Certified: .NET Developer<br/>
              • AWS Certified Developer Associate<br/>
              • Certified Scrum Master (CSM)
            </Paragraph>
          </div>
        </Space>
      </div>
    </Modal>
  );
};

export default ResumeModal; 