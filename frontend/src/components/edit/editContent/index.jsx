import React, { useEffect, useState, useRef } from 'react';
import { Button, Card, message, Dropdown, Space, Modal, Input } from 'antd';
import { PlusOutlined, DeleteOutlined, LeftOutlined, RightOutlined, DownOutlined } from '@ant-design/icons';
import styled from 'styled-components';

import { getSlideDeatil, addNewPage, deletePage, addNewTextBox, deleteTextBox } from '../../../utils/slide';

const ContainerSlide = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  height: 100%;
  padding-bottom: 161px;
`;

const ScreenLeft = styled.div`
  width: 20%;
  height: 100%;
  background-color: #f0f0f0;
  overflow-y: scroll;
  padding: 10px;
  border-right: 1px solid #ccc;
  display: flex;
  flex-direction: column;
`;

const ScreenRight = styled.div`
  width: 80%;
  height: 100%;
  background-color: #f0f0f0;
  padding: 30px;
  flex: 1;
`;

const StyledCardList = styled(Card)`
  margin-bottom: 10px;
  cursor: pointer;
  border: ${({ active }) => active === 'true' ? '2px solid #1677FF' : '1px solid #f0f0f0'};
`;

const LeftRightButton = styled.div`
  position: absolute;
  right: 20px;
  bottom: 20px;
  z-index: 100;

  
`;
const TitleContainer = styled.div`
  position: absolute;
  left: 10px;
  bottom: 10px;
  font-size: 1em;
  color: black;
  width: 50px;
  height: 50px;
  overflow: hidden;
  display: flex;
  align-items: center; // Center content vertically
  justify-content: center; // Center content horizontally
`;

const SlideContent = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  background-color: white;
`;
const DropdownContainer = styled.div`
  position: absolute;
  right: 10px;
  top: 10px;
  z-index: 100;
  
  &:hover {
    cursor: pointer;
  }
`;
const StyledSpace = styled(Space)`
  color: #1677FF;
`;
const TextContainer = styled.div`
  width: ${props => props.width}%;
  height: ${props => props.height}%;
  font-size: ${props => props.fontSize}em;
  color: ${props => props.color};
  position: absolute;
  left: ${props => props.x}px;
  top: ${props => props.y}px;
  overflow: hidden;
  border: 1px solid rgba(220, 220, 220, 0.8);
  display: flex;
  flex-direction: column;
  align-items: flex-start; // 左对齐
  justify-content: flex-start; // 从顶部开始
`;

function EditContent ({ id }) {
  const [slides, setSlides] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTextModalVisible, setIsTextModalVisible] = useState(false);
  const [text, setText] = useState('');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [fontSize, setFontSize] = useState('');
  const [color, setColor] = useState('');

  const isMounted = useRef(true);

  // for dropdown
  const items = [
    {
      key: '1',
      label: (
        <a target="_blank" onClick={() => setIsTextModalVisible(true)}>
          Add Text Box
        </a>
      )
    }
  ]
  useEffect(() => {
    const fetchData = async () => {
      const store = await getSlideDeatil(id);
      if (isMounted.current) {
        setSlides(store.content);
      }
    };
    fetchData();

    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight' && currentSlide < slides.length - 1) {
        setCurrentSlide(currentSlide + 1);
      }
      if (event.key === 'ArrowLeft' && currentSlide > 0) {
        setCurrentSlide(currentSlide - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      isMounted.current = false;
    }
  }, [id, slides, currentSlide]);

  const addNewSlidePage = () => {
    const newSlide = {
      id: slides.length,
      content: [],
    };
    const updatedSlides = [...slides, newSlide];
    setSlides(updatedSlides);
    if (addNewPage(id, newSlide)) {
      message.success('Add new slide page successfully!');
      console.log(updatedSlides);
    } else {
      message.error('Add new slide page failed!');
    }
  }

  const deleteSlidePage = async (slideId, event) => {
    event.stopPropagation();
    if (slides.length > 1) {
      setCurrentSlide(0);
      const result = await deletePage(id, slideId);
      if (result) {
        setCurrentSlide(0);
        const updatedSlides = slides.filter((slide) => slide.id !== slideId);
        updatedSlides.forEach((slide, index) => {
          slide.id = index;
        });
        setSlides(updatedSlides);
        message.success('Delete slide page successfully!');
      } else {
        message.error('Delete slide page failed!');
      }
    } else {
      message.error('At least one slide is required!');
    }
  };

  const handleCancel = () => {
    setTimeout(() => {
      setText('');
      setWidth('');
      setHeight('');
      setFontSize('');
      setColor('');
      setIsTextModalVisible(false);
    }, 100);
  };

  const handleTextChange = (e) => {
    setText(e.target.value);
  };

  const handleWidthChange = (e) => {
    setWidth(e.target.value);
  };

  const handleHeightChange = (e) => {
    setHeight(e.target.value);
  };

  const handleFontSizeChange = (e) => {
    setFontSize(e.target.value);
  }

  const handleColorChange = (e) => {
    setColor(e.target.value);
  }

  const handleOk = async () => {
    if (!text) {
      message.warning('Text cannot be empty!');
      return;
    }
    if (!width) {
      message.warning('Width cannot be empty!');
      return;
    }
    if (!height) {
      message.warning('Height cannot be empty!');
      return;
    }
    if (!fontSize) {
      message.warning('Font size cannot be empty!');
      return;
    }
    if (!color) {
      message.warning('Color cannot be empty!');
      return;
    }
    const hexRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
    if (hexRegex.test(color) === false) {
      message.warning('Invalid color format!');
      return;
    }
    if (width < 0 || height < 0 || fontSize < 0) {
      message.warning('Width, height and font size cannot be negative!');
      return;
    }
    if (typeof Number(width) !== 'number' || typeof Number(height) !== 'number' || typeof Number(fontSize) !== 'number') {
      message.warning('Width, height and font size must be numbers!');
      return;
    }
    const result = await addNewTextBox(id, currentSlide, text, width, height, fontSize, color);
    if (result) {
      setTimeout(() => {
        setIsTextModalVisible(false);
        setText('');
        setWidth('');
        setHeight('');
        setFontSize('');
        setColor('');
      }, 100);
      const store = await getSlideDeatil(id);
      setSlides(store.content);
      message.success('Add text box successfully!');
    } else {
      message.error('Add text box failed!');
    }
  }

  const handleRightClick = async (e, itemId) => {
    e.preventDefault();
    const result = await deleteTextBox(id, currentSlide, itemId);
    if (result) {
      const store = await getSlideDeatil(id);
      setSlides(store.content);
      message.success('Delete text box successfully!');
    } else {
      message.error('Delete text box failed!');
    }
  }

  const generateActiveItems = (content) => {
    console.log(content);
    return content.map(item => (
      <TextContainer
        key={item.id}
        width={item.style.width}
        height={item.style.height}
        fontSize={item.style.fontSize}
        color={item.style.color}
        x={item.style.x}
        y={item.style.y}
        onContextMenu={(e) => handleRightClick(e, item.id)}
      >
        {item.content}
      </TextContainer>
    ));
  }

  return (
    <ContainerSlide>
      <ScreenLeft>
        {slides.map((slide, index) => (
          <StyledCardList
            key={index}
            bordered={true}
            onClick={() => setCurrentSlide(index)}
            title={`${slide.id + 1}`}
            extra={<DeleteOutlined onClick={(e) => deleteSlidePage(index, e)} />}
            active={(currentSlide === index).toString()}
            ></StyledCardList>
        ))}
        <Button type="primary" icon={<PlusOutlined />} onClick={addNewSlidePage}>
          New Slide
        </Button>
      </ScreenLeft>
      <ScreenRight>
        <SlideContent>
          {slides.length > 0 && (
            <>
              <TitleContainer>{`${slides[currentSlide].id + 1}`}</TitleContainer>
              <DropdownContainer>
                <Dropdown
                  menu={{
                    items,
                  }}
                >
                  <a onClick={(e) => e.preventDefault()}>
                    <StyledSpace>
                      Action
                      <DownOutlined />
                    </StyledSpace>
                  </a>
                </Dropdown>
              </DropdownContainer>
              {generateActiveItems(slides[currentSlide].content)}
            </>
          )}
          {slides.length > 1 && (
            <LeftRightButton>
              {currentSlide > 0 && (
                <Button icon={<LeftOutlined />} onClick={() => setCurrentSlide(currentSlide - 1)} />
              )}
              {currentSlide < slides.length - 1 && (
                <Button icon={<RightOutlined />} onClick={() => setCurrentSlide(currentSlide + 1)} />
              )}
            </LeftRightButton>
          )}
        </SlideContent>
      </ScreenRight>
      <Modal
        title="Add Text Box"
        open={isTextModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="Add"
        cancelText="Cancel"
      >
        <Input placeholder="Enter text" value={text} onChange={handleTextChange} autoFocus />
        <Input placeholder='Enter width' value={width} onChange={handleWidthChange} autoFocus />
        <Input placeholder='Enter height' value={height} onChange={handleHeightChange} autoFocus />
        <Input placeholder='Enter font size' value={fontSize} onChange={handleFontSizeChange} autoFocus />
        <Input placeholder='Enter color' value={color} onChange={handleColorChange} autoFocus />
      </Modal>
    </ContainerSlide>
  );
}

export default EditContent;
