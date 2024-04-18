import React, { useState, useRef, useEffect } from 'react';
import { Layout, Button, Modal, message } from 'antd';
import { ArrowLeftOutlined, DeleteOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

import { deleteSlide } from '../../../utils/slide';

const { Header } = Layout;

function EditNavBar ({ id }) {
  const navigate = useNavigate();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const isMounted = useRef(true); // 用来跟踪组件的挂载状态的引用

  useEffect(() => {
    // 组件卸载时的清理函数，设置isMounted为false
    return () => {
      isMounted.current = false;
    };
  }, []);

  // 处理返回操作
  const handleBack = () => {
    navigate('/dashboard');
  };

  const showDeleteConfirm = () => {
    setTimeout(() => {
      if (isMounted.current) {
        setIsModalVisible(true);
      }
    }, 100);
  };

  // 处理删除确认 Modal 的确认操作
  const handleDelete = async () => {
    const result = await deleteSlide(id);
    if (result) {
      message.success('Presentation deleted successfully.');
      navigate('/dashboard'); // After deletion, navigate back to the dashboard
    } else {
      message.error('Presentation deletion failed.');
    }
    setTimeout(() => {
      if (isMounted.current) {
        setIsModalVisible(false);
      }
    }, 100);
  };

  // 处理删除确认 Modal 的取消操作
  const handleCancel = () => {
    setTimeout(() => {
      if (isMounted.current) {
        setIsModalVisible(false);
      }
    }, 100);
  };

  return (
    <Layout className="layout">
      <Header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px' }}>
        <Button type="primary" icon={<ArrowLeftOutlined />} onClick={handleBack}>
          Back
        </Button>
        <div style={{ color: 'white', fontSize: '20px', fontWeight: 'bold' }}>Edit Presentation</div>
        <Button type="primary" danger icon={<DeleteOutlined />} onClick={showDeleteConfirm}>
          Delete
        </Button>
      </Header>
      <Modal
        title="Are you sure you want to delete this presentation?"
        open={isModalVisible}
        onOk={handleDelete}
        onCancel={handleCancel}
        okType="danger"
      >
        <p>Once deleted, the presentation cannot be recovered.</p>
      </Modal>
    </Layout>
  );
}

export default EditNavBar;
