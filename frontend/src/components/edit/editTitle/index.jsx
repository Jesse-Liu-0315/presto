import React, { useState, useEffect } from 'react';
import { Button, message, Modal, Input } from 'antd';
import styled from 'styled-components';
import { changeSlideTitle, getSlideDeatil } from '../../../utils/slide';

const TitleContainer = styled.h1`
  display: flex;
  align-items: center; // 垂直居中
  justify-content: space-between; // 水平分布
  margin: 20px 50px; // 增加上下边距以确保有足够的空间
`;

const UpdatateButton = styled(Button)`
  margin-right: 50px;
`;

function EditTitle ({ id }) {
  const [title, setTitle] = useState(''); // 初始化为空字符串
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [descriptions, setDescriptions] = useState('');

  useEffect(() => {
    async function fetchData () {
      const store = await getSlideDeatil(id);
      const initialTitle = store.title;
      const initialDescriptions = store.descriptions;
      setTitle(initialTitle);
      setNewTitle(initialTitle);
      setDescriptions(initialDescriptions);
    }
    fetchData();
  }, [id]); // 依赖项id，当id变化时重新加载数据

  const showModal = () => {
    setNewTitle(title); // 重置输入字段为当前标题
    setTimeout(() => {
      setIsModalVisible(true);
    }, 100);
  };

  const handleOk = async () => {
    if (!newTitle) {
      message.warning('Title cannot be empty!');
      return;
    }
    setTitle(newTitle); // 设置新标题
    if (changeSlideTitle(id, newTitle, descriptions)) {
      setTimeout(() => {
        setIsModalVisible(false);
      }, 100);
      message.success('Title updated successfully!');
    } else {
      message.error('Title update failed!');
    }
  };

  const handleCancel = () => {
    setTimeout(() => {
      setIsModalVisible(false);
    }, 100);
  };

  const handleChangeTitle = (e) => {
    setNewTitle(e.target.value);
  };

  const handleChangeDescription = (e) => {
    setDescriptions(e.target.value)
  }

  return (
    <div>
      <TitleContainer>{title}
        <UpdatateButton type="primary" onClick={showModal}>
          Modify Title
        </UpdatateButton>
      </TitleContainer>
      <Modal
        title="Edit Title"
        open={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="Update"
        cancelText="Cancel"
      >
        <div>Title</div>
        <Input value={newTitle} onChange={handleChangeTitle} autoFocus />
        <div>Description</div>
        <Input value={descriptions} onChange={handleChangeDescription} autoFocus/>
      </Modal>
    </div>
  );
}

export default EditTitle;
