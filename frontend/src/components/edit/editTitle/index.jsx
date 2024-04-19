import React, { useState, useEffect } from 'react';
import { Button, message, Modal, Input } from 'antd';
import styled from 'styled-components';
import { changeSlideTitle, getSlideDeatil } from '../../../utils/slide';

const TitleContainer = styled.h1`
  display: flex;
  align-items: center; // Vertical center
  justify-content: space-between; // Horizontal distribution
  margin: 20px 50px; // Increase top and bottom margins to ensure there is enough space.
`;

const UpdatateButton = styled(Button)`
  margin-right: 50px;
`;

function EditTitle ({ id }) {
  const [title, setTitle] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [descriptions, setDescriptions] = useState('');

  // Dependency id, update data when id changes.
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
  }, [id]);

  const showModal = () => {
    setNewTitle(title); // Reset input field to current title
    setTimeout(() => {
      setIsModalVisible(true);
    }, 100);
  };

  // Update title
  const handleOk = async () => {
    if (!newTitle) {
      message.warning('Title cannot be empty!');
      return;
    }
    setTitle(newTitle);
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
