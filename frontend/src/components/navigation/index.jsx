import React from 'react';
import { Layout, Menu, Button, message } from 'antd';
import { LogoutOutlined, PlusOutlined } from '@ant-design/icons';
import { post } from '../../utils/request';
import { useNavigate } from 'react-router-dom';

const { Header } = Layout;

function TopNavBar () {
  const navigate = useNavigate();
  const handleLogout = () => {
    post('/admin/auth/logout', {}).then(() => {
      message.success('Logout successful!');
      navigate('/login');
      window.localStorage.removeItem('token');
    });
  };

  const handleNewSlide = () => {
    console.log('Create new slide');
    // 实现新建slide的逻辑
  };

  return (
    <Layout className="layout">
      <Header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 50px' }}>
        <div style={{ color: 'white', fontSize: '20px', fontWeight: 'bold' }}>Presto</div>
        <Menu theme="dark" mode="horizontal" defaultSelectedKeys={['2']} style={{ flex: 1 }}>
          <Menu.Item key="1" onClick={handleNewSlide} icon={<PlusOutlined />}>
            New Slide
          </Menu.Item>
        </Menu>
        <Button type="primary" icon={<LogoutOutlined />} onClick={handleLogout}>
          Logout
        </Button>
      </Header>
    </Layout>
  );
}

export default TopNavBar;
