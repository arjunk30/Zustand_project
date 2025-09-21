import React from 'react';
import { Layout } from 'antd';

const { Footer: AntFooter } = Layout; // Renamed to avoid conflict with `Footer` tag

const Footer = () => {
  return (
    <AntFooter style={{ textAlign: 'center', padding: '24px 0' }}>
      ShopOnline ©2024 Created by Arjun
    </AntFooter>
  );
};

export default Footer;