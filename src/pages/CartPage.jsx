import React from 'react';
import { Typography, Button, Space, Table, InputNumber, Empty, message } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { useCartStore } from '../store/useCartStore';
import { Link } from 'react-router-dom';

const { Title, Text } = Typography;

const CartPage = () => {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const getTotalItems = useCartStore((state) => state.getTotalItems);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const clearCart = useCartStore((state) => state.clearCart);

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      const currentItem = cart.find(item => item.id === productId);
      if (currentItem && newQuantity > currentItem.quantity) {
        increaseQuantity(productId);
      } else if (currentItem && newQuantity < currentItem.quantity) {
        decreaseQuantity(productId);
      }
    }
  };

  const handleCheckout = () => {
    message.success('Proceeding to checkout! (This is a demo)');
    clearCart(); // Clear cart after "checkout"
  };

  const columns = [
    {
      title: 'Product',
      dataIndex: 'name',
      key: 'name',
      render: (_, record) => (
        <Space>
          <img src={record.image} alt={record.name} style={{ width: 50, height: 50, objectFit: 'cover' }} />
          <Text>{record.name}</Text>
        </Space>
      ),
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `$${price.toFixed(2)}`,
    },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity',
      render: (quantity, record) => (
        <InputNumber
          min={1}
          value={quantity}
          onChange={(value) => handleQuantityChange(record.id, value)}
        />
      ),
    },
    {
      title: 'Total',
      key: 'total',
      render: (_, record) => `$${(record.price * record.quantity).toFixed(2)}`,
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Button
          type="link"
          danger
          icon={<DeleteOutlined />}
          onClick={() => removeFromCart(record.id)}
        >
          Remove
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: '20px', minHeight: 'calc(100vh - 130px)' }}>
      <Title level={2} style={{ textAlign: 'center', marginBottom: '30px' }}>
        Your Cart
      </Title>

      {cart.length === 0 ? (
        <Empty
          description={
            <span>
              Your cart is empty. <Link to="/products">Start shopping!</Link>
            </span>
          }
        />
      ) : (
        <>
          <Table
            columns={columns}
            dataSource={cart}
            rowKey="id"
            pagination={false}
            summary={() => (
              <Table.Summary.Row>
                <Table.Summary.Cell colSpan={3} style={{ textAlign: 'right', fontWeight: 'bold' }}>
                  Total Items:
                </Table.Summary.Cell>
                <Table.Summary.Cell style={{ fontWeight: 'bold' }}>
                  <Text>{getTotalItems()}</Text>
                </Table.Summary.Cell>
                <Table.Summary.Cell></Table.Summary.Cell>
              </Table.Summary.Row>
            )}
            style={{ marginBottom: '20px' }}
          />
          <div style={{ textAlign: 'right', marginTop: '20px' }}>
            <Title level={4}>Subtotal: ${getTotalPrice()}</Title>
            <Button type="primary" size="large" onClick={handleCheckout}>
              Proceed to Checkout
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;