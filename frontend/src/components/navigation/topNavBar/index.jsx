import React, { useEffect, useRef } from 'react';
import { Layout, Button, message, Modal, Input } from 'antd';
import { LogoutOutlined, PlusOutlined } from '@ant-design/icons';
import { post } from '../../../utils/request';
import { useNavigate } from 'react-router-dom';
import { putStore, getStore } from '../../../utils/store';
import { nanoid } from 'nanoid';

const { Header } = Layout;

function TopNavBar () {
  const navigate = useNavigate();
  const [isModalVisible, setIsModalVisible] = React.useState(false);
  const [slideTitle, setSlideTitle] = React.useState('');
  // https://stackoverflow.com/questions/58979309/checking-if-a-component-is-unmounted-using-react-hooks
  // useRef 用于跟踪组件是否已挂载。这很重要，因为我们要避免更新已卸载组件的状态，否则可能导致内存泄漏和意外行为。
  const isMounted = useRef(true);

  useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  const handleLogout = () => {
    post('/admin/auth/logout', {}).then(() => {
      message.success('Logout successful!');
      navigate('/login');
      window.localStorage.removeItem('token');
    });
  };

  const handleOk = async () => {
    if (!slideTitle) {
      message.warning('Slide title cannot be empty!');
      return;
    }
    // get the current user's store
    const data = await getStore();
    console.log(data);

    // create new slide
    const id = nanoid();
    data[id] = {
      title: slideTitle,
      create_at: Date.now(),
      last_modify: Date.now(),
      description: '',
      content: [{
        id: 0,
        backgroundColor: '#FFFFFF',
        content: [],
      }],
    }
    const result = await putStore(data);
    if (result) {
      // end of creating new slide directly navigate to the new slide
      setTimeout(() => {
        if (isMounted.current) {
          setIsModalVisible(false);
        }
      }, 100);
      message.success('Slide created successfully!');
      setSlideTitle(''); // Clear the title input box
      navigate(`/presentation/${id}`);
    } else {
      message.error('Slide creation failed!');
    }
  };

  const handleCancel = () => {
    setTimeout(() => {
      if (isMounted.current) {
        setIsModalVisible(false);
      }
    }, 100);
  };

  const handleTitleChange = (e) => {
    setSlideTitle(e.target.value);
  };

  return (
    <Layout className="layout">
      <Header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px' }}>
        <div style={{ color: 'white', fontSize: '20px', fontWeight: 'bold' }}>Presto</div>
        <Button type="link" icon={<PlusOutlined />} onClick={() => {
          setTimeout(() => {
            if (isMounted.current) {
              setIsModalVisible(true);
            }
          }, 100);
        }}>
          New presentation
        </Button>
        <Button type="primary" icon={<LogoutOutlined />} onClick={handleLogout}>
          Logout
        </Button>
      </Header>
      <Modal title="New presentation" open={isModalVisible} onOk={handleOk} onCancel={handleCancel}>
        <Input id = "title" placeholder="Enter slide title" value={slideTitle} onChange={handleTitleChange} autoFocus />
      </Modal>
    </Layout>
  );
}

export default TopNavBar;
