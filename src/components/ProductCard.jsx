import React from 'react';
import { Card, Button, message } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { useCartStore } from '../store/useCartStore';

const { Meta } = Card;

const ProductCard = ({ product }) => {
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
    addToCart(product);
    message.success(`${product.name} added to cart!`);
  };

  return (
    <Card
      hoverable
      style={{ width: '100%' }}
      cover={
        <img
          alt={product.name}
          src={product.image}
          style={{ height: 200, objectFit: 'cover' }}
        />
      }
      actions={[
        <Button
          type="primary"
          icon={<ShoppingCartOutlined />}
          onClick={handleAddToCart}
          style={{ width: '90%' }}
        >
          Add to Cart
        </Button>,
      ]}
    >
      <Meta title={product.name} description={`$${product.price.toFixed(2)}`} />
    </Card>
  );
};

export default ProductCard;