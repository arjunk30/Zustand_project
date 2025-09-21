import React from 'react';
import { Button, Typography, Row, Col } from 'antd';
import { Link } from 'react-router-dom';

const { Title, Paragraph } = Typography;

const HomePage = () => {
  return (
    <div
      style={{
        textAlign: 'center',
        padding: '50px 20px',
        backgroundColor: '#f0f2f5',
        minHeight: 'calc(100vh - 130px)', // Adjust based on navbar/footer height
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <Row justify="center">
        <Col xs={24} md={16} lg={12}>
          <Title level={1} style={{ marginBottom: '20px', color: '#333' }}>
            Welcome to ShopOnline!
          </Title>
          <Paragraph style={{ fontSize: '18px', color: '#555', marginBottom: '40px' }}>
            Discover our curated collection of high-quality products.
            From fashion to accessories, find everything you need.
          </Paragraph>
          <Link to="/products">
            <Button type="primary" size="large">
              Explore Products
            </Button>
          </Link>
          <div style={{ marginTop: '50px' }}>
            
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default HomePage;