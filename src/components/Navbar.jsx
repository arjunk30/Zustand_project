import React from 'react';
import { Layout, Menu, Badge, Space } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import Logo from '../assets/logo.png'

const { Header } = Layout;

const Navbar = () => {
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <Header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
        backgroundColor: '#fff',
        borderBottom: '1px solid #f0f0f0',
      }}
    >
      <div style={{ float: 'left', display: 'flex', alignItems: 'center' }}>
        <Link to="/">
          <img
            src={Logo} // Ant Design logo or your own
            alt="Logo"
            style={{ height: '32px', marginInlineEnd: '24px' }}
          />
        </Link>
        <span style={{ color: '#000', fontSize: '18px', fontWeight: 'bold' }}>ShopOnline</span>
      </div>
      <Menu
        theme="light"
        mode="horizontal"
        defaultSelectedKeys={['1']}
        style={{ flex: 1, minWidth: 0, justifyContent: 'flex-end' }}
      >
        <Menu.Item key="1">
          <Link to="/">Home</Link>
        </Menu.Item>
        <Menu.Item key="2">
          <Link to="/products">Products</Link>
        </Menu.Item>
        <Menu.Item key="3">
          <Link to="/cart">
            <Space>
              <Badge count={totalItems} offset={[5, 0]}>
                <ShoppingCartOutlined style={{ fontSize: '20px' }} />
              </Badge>
              Cart
            </Space>
          </Link>
        </Menu.Item>
      </Menu>
    </Header>
  );
};

export default Navbar;