import React from 'react';
import { Layout, Button, Modal, message } from 'antd';
import { ArrowLeftOutlined, DeleteOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

import { deleteSlide } from '../../../utils/slide';

const { Header } = Layout;

function EditNavBar ({ id }) {
  const navigate = useNavigate();

  // 处理返回操作
  const handleBack = () => {
    navigate('/dashboard'); // 使用 navigate(-1) 返回上一页
  };

  // 处理删除操作
  const handleDelete = async () => {
    Modal.confirm({
      title: 'Are you sure delete this presentation?',
      content: 'Once deleted, the presentation cannot be recovered.',
      okText: 'Yes',
      okType: 'danger',
      cancelText: 'No',
      onOk: async () => {
        if (await deleteSlide(id)) {
          message.success('Presentation deleted successfully.');
          navigate('/dashboard'); // After deletion, navigate back to the dashboard
        } else {
          message.error('Presentation deletion failed.');
        }
      },
      onCancel () {
      },
    });
  };

  return (
    <Layout className="layout">
      <Header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px' }}>
        <Button type="primary" icon={<ArrowLeftOutlined />} onClick={handleBack}>
          Back
        </Button>
        <div style={{ color: 'white', fontSize: '20px', fontWeight: 'bold' }}>Edit Presentation</div>
        <Button type="primary" danger icon={<DeleteOutlined />} onClick={handleDelete}>
          Delete
        </Button>
      </Header>
    </Layout>
  );
}

export default EditNavBar;
