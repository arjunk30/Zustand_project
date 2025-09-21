import React from 'react';
import { Row, Col, Typography } from 'antd';
import ProductCard from '../components/ProductCard';
import { useCartStore } from '../store/useCartStore';

const { Title } = Typography;

const ProductsPage = () => {
  const products = useCartStore((state) => state.products);

  return (
    <div style={{ padding: '20px', minHeight: 'calc(100vh - 130px)' }}>
      <Title level={2} style={{ textAlign: 'center', marginBottom: '30px' }}>
        Our Products
      </Title>
      <Row gutter={[16, 16]} justify="center">
        {products.map((product) => (
          <Col
            key={product.id}
            xs={24} // 1 product per row on extra small screens
            sm={12} // 2 products per row on small screens
            md={8}  // 3 products per row on medium screens
            lg={6}  // 4 products per row on large screens
          >
            <ProductCard product={product} />
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default ProductsPage;