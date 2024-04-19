import React, { useState, useRef, useEffect } from 'react';
import { Layout, Button, Modal, message } from 'antd';
import { ArrowLeftOutlined, DeleteOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

import { deleteSlide } from '../../../utils/slide';

const { Header } = Layout;

function EditNavBar ({ id }) {
  const navigate = useNavigate();
  const [isModalVisible, setIsModalVisible] = useState(false);
  // https://stackoverflow.com/questions/58979309/checking-if-a-component-is-unmounted-using-react-hooks
  const isMounted = useRef(true); // A reference used to track the mounting status of a component

  useEffect(() => {
    // Execute the cleanup function when the component is unmounted, and set isMounted to false.
    return () => {
      isMounted.current = false;
    };
  }, []);

  // Handle return operation
  const handleBack = () => {
    navigate('/dashboard');
  };

  // Show the deletion confirmation modal
  const showDeleteConfirm = () => {
    setTimeout(() => {
      if (isMounted.current) {
        setIsModalVisible(true);
      }
    }, 100);
  };

  // Confirm the operation of handling deletion confirmation modal.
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

  // Cancel the deletion confirmation modal operation.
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
        okText="Yes"
        cancelText="No"
      >
        <p>Once deleted, the presentation cannot be recovered.</p>
      </Modal>
    </Layout>
  );
}

export default EditNavBar;
