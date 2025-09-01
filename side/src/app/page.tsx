"use client";
import { Card, Col, Row, Typography, Space, Button } from "antd";
import { UnorderedListOutlined, AppstoreAddOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

export default function Home() {
  return (
    <main style={{ padding: '40px 20px', backgroundColor: '#f4f6f9' }}>
      {/* Header Section */}
      <div style={{ marginBottom: 40, textAlign: 'center' }}>
        <Title level={1} style={{ fontWeight: 'bold', fontSize: '36px', color: '#333' }}>
          Welcome to AppEng Web Portal
        </Title>
        <Paragraph style={{ fontSize: '18px', color: '#6c757d' }}>
          Your go-to platform for data exploration and manipulation. Explore user data, mix arrays, and more!
        </Paragraph>
      </div>

      {/* Feature Cards */}
      <Row gutter={[16, 16]} justify="center">
        {/* Random Users Feature */}
        <Col xs={24} sm={12} md={8} lg={6}>
          <Card
            hoverable
            style={{
              width: '100%',
              borderRadius: '8px',
              display: 'flex',
              flexDirection: 'column',
              height: '300px', // Fixed height for consistency
              transition: 'transform 0.3s ease, box-shadow 0.3s ease', // Smooth transition for hover effect
            }}
            className="card-effect"
          >
            <Card.Meta
              title="List"
              description="Explore and search through randomly generated user data."
            />
            <Space direction="vertical" style={{ width: '100%', marginTop: '15px', flex: 1 }}>
              <Button 
                type="primary" 
                href="/random-users" 
                block 
                icon={<UnorderedListOutlined />} 
                style={{ borderRadius: '4px' }}
              >
                View Users
              </Button>
            </Space>
          </Card>
        </Col>

        {/* Array Mixer Feature */}
        <Col xs={24} sm={12} md={8} lg={6}>
          <Card
            hoverable
            style={{
              width: '100%',
              borderRadius: '8px',
              display: 'flex',
              flexDirection: 'column',
              height: '300px', // Fixed height for consistency
              transition: 'transform 0.3s ease, box-shadow 0.3s ease', // Smooth transition for hover effect
            }}
            className="card-effect"
          >
            <Card.Meta
              title="Array Mixer"
              description="Mix and manipulate arrays with dynamic inputs."
            />
            <Space direction="vertical" style={{ width: '100%', marginTop: '15px', flex: 1 }}>
              <Button 
                type="primary" 
                href="/mix" 
                block 
                icon={<AppstoreAddOutlined />} 
                style={{ borderRadius: '4px' }}
              >
                Try Array Mixer
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>

      {/* Footer Section */}
      <div style={{ textAlign: 'center', marginTop: '50px', color: '#6c757d' }}>
        <Paragraph>© 2025 Fadjardev. All rights reserved.</Paragraph>
      </div>
    </main>
  );
}
