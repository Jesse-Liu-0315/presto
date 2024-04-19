import React, { useEffect, useState, useRef } from 'react';
import { Button, Card, message, Modal, Input, Checkbox, Select } from 'antd';
import { PlusOutlined, DeleteOutlined, LeftOutlined, RightOutlined } from '@ant-design/icons';
import styled from 'styled-components';

import { getSlideDeatil, addNewPage, deletePage, addNewTextBox, deleteBox, addNewImgBox, addNewVideoBox, moveBox, editDetail, editTextBox, editImgBox, editVideoBox, setBackground, setAllBackground } from '../../../utils/slide';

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
  border: ${({ active }) => active === 'true' ? '2px solid #1677FF' : '1px solid #f0f0f0'}; // selected status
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
  background-color: ${props => props.$backgroundcolor};
  overflow: hidden;
`;
const DropdownContainer = styled.div`
  position: absolute;
  right: 10px;
  top: 10px;
  z-index: 100;
`;
const StyledSelect = styled(Select)`
  width: 100%;
`;
const TextContainer = styled.div`
  width: ${props => props.width}%;
  height: ${props => props.height}%;
  font-size: ${props => props.fontSize}em;
  color: ${props => props.color};
  position: absolute;
  left: ${props => props.x}%;
  top: ${props => props.y}%;
  overflow: hidden;
  border: 1px solid rgba(220, 220, 220, 0.8);
  display: flex;
  flex-direction: column;
  align-items: flex-start; // Left align
  justify-content: flex-start; // Start from the top
  font-family: ${props => props.fontFamily};
`;
const ImageContainer = styled.div`
  width: ${props => props.width}%;
  height: ${props => props.height}%;
  position: absolute;
  left: ${props => props.x}%;
  top: ${props => props.y}%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: flex-start; // Left align
  justify-content: flex-start; // Start from the top
`;
const VideoContainer = styled.div`
  width: ${props => props.width}%;
  height: ${props => props.height}%;
  position: absolute;
  left: ${props => props.x}%;
  top: ${props => props.y}%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: flex-start; // Left align
  justify-content: flex-start; // Start from the top
`;

function EditContent ({ id }) {
  const [slides, setSlides] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTextModalVisible, setIsTextModalVisible] = useState(false);
  const [isImageModalVisible, setIsImageModalVisible] = useState(false);
  const [isVideoModalVisible, setIsVideoModalVisible] = useState(false);
  const [isPositionModalVisible, setIsPositionModalVisible] = useState(false);

  const [isEditTextModalVisible, setIsEditTextModalVisible] = useState(false);
  const [isEditImageModalVisible, setIsEditImageModalVisible] = useState(false);
  const [isEditVideoModalVisible, setIsEditVideoModalVisible] = useState(false);

  const [isBackgroundModalVisible, setIsBackgroundModalVisible] = useState(false);
  const [text, setText] = useState('');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [fontSize, setFontSize] = useState('');
  const [color, setColor] = useState('');
  const [url, setURL] = useState('');
  const [description, setDescription] = useState('');
  const [autoPlay, setAutoPlay] = useState(false);
  const [positionX, setPositionX] = useState('');
  const [positionY, setPositionY] = useState('');
  const [fontFamily, setFontFamily] = useState('');
  const [backgroundColor, setBackgroundColor] = useState('');
  const [currentItemId, setCurrentItemId] = useState(0);
  const [setAllBackgroundColor, setSetAllBackgroundColor] = useState(false);
  // https://stackoverflow.com/questions/58979309/checking-if-a-component-is-unmounted-using-react-hooks
  const isMounted = useRef(true);

  // fetch data every time that [id, slides, currentSlide] changes
  useEffect(() => {
    const fetchData = async () => {
      const store = await getSlideDeatil(id);
      if (isMounted.current) {
        setSlides(store.content);
      }
    };
    fetchData();

    const handleKeyDown = (event) => {
      if (isTextModalVisible || isImageModalVisible || isVideoModalVisible || isPositionModalVisible || isEditTextModalVisible || isEditImageModalVisible || isEditVideoModalVisible) {
        return;
      }
      if (event.key === 'ArrowRight' && currentSlide < slides.length - 1) {
        setCurrentSlide(currentSlide + 1);
      }
      if (event.key === 'ArrowLeft' && currentSlide > 0) {
        setCurrentSlide(currentSlide - 1);
      }
      if (event.key === 'ArrowDown' && currentSlide < slides.length - 1) {
        setCurrentSlide(currentSlide + 1);
      }
      if (event.key === 'ArrowUp' && currentSlide > 0) {
        setCurrentSlide(currentSlide - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      isMounted.current = false;
    }
  }, [id, slides, currentSlide]);

  // add new slide page
  const addNewSlidePage = () => {
    const newSlide = {
      id: slides.length,
      backgroundColor: '#FFFFFF',
      content: [],
    };
    const updatedSlides = [...slides, newSlide];
    setSlides(updatedSlides);
    if (addNewPage(id, newSlide)) {
      message.success('Add new slide page successfully!');
    } else {
      message.error('Add new slide page failed!');
    }
  }

  // delete slide page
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

  // for text box
  const handleTextChange = e => setText(e.target.value);
  const handleTextWidthChange = e => setWidth(e.target.value);
  const handleTextHeightChange = e => setHeight(e.target.value);
  const handleTextFontSizeChange = e => setFontSize(e.target.value);
  const handleTextColorChange = e => setColor(e.target.value);
  const handleTextFontFamilyChange = value => setFontFamily(value);
  const handleTextCancel = () => {
    setText('');
    setWidth('');
    setHeight('');
    setFontSize('');
    setColor('');
    setTimeout(() => {
      setIsTextModalVisible(false);
    }, 100);
  };

  const handleEditTextCancel = () => {
    setText('');
    setWidth('');
    setHeight('');
    setFontSize('');
    setColor('');
    setFontFamily('');
    setTimeout(() => {
      setIsEditTextModalVisible(false);
    }, 100);
  };

  // edit text modal operation
  const handleEditTextOk = async () => {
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
    if (!fontFamily) {
      message.warning('Font family cannot be empty!');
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
    const result = await editTextBox(id, currentSlide, text, width, height, fontSize, color, fontFamily, currentItemId);
    if (result) {
      handleEditTextCancel();
      const store = await getSlideDeatil(id);
      setSlides(store.content);
      message.success('Edit text box successfully!');
    } else {
      message.error('Edit text box failed!');
    }
  }

  // add text modal operation
  const handleTextOk = async () => {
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
      handleTextCancel();
      const store = await getSlideDeatil(id);
      setSlides(store.content);
      message.success('Add text box successfully!');
    } else {
      message.error('Add text box failed!');
    }
  }

  // for img
  const handleImgChange = e => setURL(e.target.value);
  const handleImgWidthChange = e => setWidth(e.target.value);
  const handleImgHeightChange = e => setHeight(e.target.value);
  const handleImgDescriptionChange = e => setDescription(e.target.value);
  const handleImgCancel = () => {
    setTimeout(() => {
      setIsImageModalVisible(false);
    }, 100);
    setURL('');
    setDescription('');
    setWidth('');
    setHeight('');
  };

  const handleEditImgCancel = () => {
    setTimeout(() => {
      setIsEditImageModalVisible(false);
    }, 100);
    setURL('');
    setDescription('');
    setWidth('');
    setHeight('');
  };

  // edit img modual operation
  const handleEditImgOk = async () => {
    if (!url) {
      message.warning('URL cannot be empty!');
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
    if (!description) {
      message.warning('Description cannot be empty!');
      return;
    }
    if (width < 0 || height < 0) {
      message.warning('Width and height cannot be negative!');
      return;
    }
    if (typeof Number(width) !== 'number' || typeof Number(height) !== 'number') {
      message.warning('Width and height must be numbers!');
      return;
    }
    const result = await editImgBox(id, currentSlide, url, width, height, description, currentItemId);
    if (result) {
      handleEditImgCancel();
      const store = await getSlideDeatil(id);
      setSlides(store.content);
      message.success('Edit image box successfully!');
    } else {
      message.error('Edit image box failed!');
    }
  }

  // add img modal operation
  const handleImgOk = async () => {
    if (!url) {
      message.warning('URL cannot be empty!');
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
    if (!description) {
      message.warning('Description cannot be empty!');
      return;
    }
    if (width < 0 || height < 0) {
      message.warning('Width and height cannot be negative!');
      return;
    }
    if (typeof Number(width) !== 'number' || typeof Number(height) !== 'number') {
      message.warning('Width and height must be numbers!');
      return;
    }
    const result = await addNewImgBox(id, currentSlide, url, width, height, description);
    if (result) {
      handleImgCancel();
      const store = await getSlideDeatil(id);
      setSlides(store.content);
      message.success('Add image box successfully!');
    } else {
      message.error('Add image box failed!');
    }
  }

  // for video
  const handleVideoChange = e => setURL(e.target.value);
  const handleVideoWidthChange = e => setWidth(e.target.value);
  const handleVideoHeightChange = e => setHeight(e.target.value);
  const toggleAutoplay = () => setAutoPlay(!autoPlay);
  const handleVideoCancel = () => {
    setAutoPlay(false);
    setURL('');
    setWidth('');
    setHeight('');
    setTimeout(() => {
      setIsVideoModalVisible(false);
    }, 100);
  }

  const handleEditVideoCancel = () => {
    setAutoPlay(false);
    setURL('');
    setWidth('');
    setHeight('');
    setTimeout(() => {
      setIsEditVideoModalVisible(false);
    }, 100);
  }

  // edit video modual operation
  const handleEditVideoOk = async () => {
    if (!url) {
      message.warning('URL cannot be empty!');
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
    if (width < 0 || height < 0) {
      message.warning('Width and height cannot be negative!');
      return;
    }
    if (typeof Number(width) !== 'number' || typeof Number(height) !== 'number') {
      message.warning('Width and height must be numbers!');
      return;
    }
    const result = await editVideoBox(id, currentSlide, url, width, height, autoPlay, currentItemId);
    if (result) {
      handleEditVideoCancel();
      const store = await getSlideDeatil(id);
      setSlides(store.content);
      message.success('Edit video box successfully!');
    } else {
      message.error('Edit video box failed!');
    }
  }

  // add video modal operation
  const handleVideoOk = async () => {
    if (!url) {
      message.warning('URL cannot be empty!');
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
    if (width < 0 || height < 0) {
      message.warning('Width and height cannot be negative!');
      return;
    }
    if (typeof Number(width) !== 'number' || typeof Number(height) !== 'number') {
      message.warning('Width and height must be numbers!');
      return;
    }
    const result = await addNewVideoBox(id, currentSlide, url, width, height, autoPlay);
    if (result) {
      handleVideoCancel();
      const store = await getSlideDeatil(id);
      setSlides(store.content);
      message.success('Add video box successfully!');
    } else {
      message.error('Add video box failed!');
    }
  }

  // for position
  const handlePositionXChange = e => setPositionX(e.target.value);
  const handlePositionYChange = e => setPositionY(e.target.value);
  const handlePositionCancel = () => {
    setPositionX('');
    setPositionY('');
    setCurrentItemId(0);
    setTimeout(() => {
      setIsPositionModalVisible(false);
    }, 100);
  }
  // edit position modal operation
  const handlePositionOk = async () => {
    if (!positionX) {
      message.warning('X cannot be empty!');
      return;
    }
    if (!positionY) {
      message.warning('Y cannot be empty!');
      return;
    }
    if (typeof Number(positionX) !== 'number' || typeof Number(positionY) !== 'number') {
      message.warning('X and Y must be numbers!');
      return;
    }
    const result = await moveBox(id, currentSlide, currentItemId, positionX, positionY);
    if (result) {
      handlePositionCancel();
      const store = await getSlideDeatil(id);
      setSlides(store.content);
      message.success('Move box successfully!');
    } else {
      message.error('Move box failed!');
    }
  }

  // for background
  const handleBackgroundColorChange = e => setBackgroundColor(e.target.value);
  const handleSetAllBackgroundColor = () => setSetAllBackgroundColor(!setAllBackgroundColor);
  const handleBackgroundCancel = () => {
    setBackgroundColor('');
    setSetAllBackgroundColor('');
    setTimeout(() => {
      setIsBackgroundModalVisible(false);
    }, 100);
  }
  // edit background modal operation
  const handleBackgroundOk = async () => {
    if (!backgroundColor) {
      message.warning('Background color cannot be empty!');
      return;
    }
    let result;
    if (setAllBackgroundColor) {
      result = await setAllBackground(id, backgroundColor);
    } else {
      result = await setBackground(id, currentSlide, backgroundColor);
    }
    if (result) {
      handleBackgroundCancel();
      const store = await getSlideDeatil(id);
      setSlides(store.content);
      message.success('Set background successfully!');
    } else {
      message.error('Set background failed!');
    }
  }

  // for all item in current slide
  const generateActiveItems = (content) => {
    return content.map(item => {
      if (item.type === 'text') {
        return (
          <TextContainer
            key={item.id}
            width={item.style.width}
            height={item.style.height}
            fontSize={item.style.fontSize}
            color={item.style.color}
            x={item.style.x}
            y={item.style.y}
            fontFamily={item.style.fontFamily}
            onContextMenu={(e) => handleRightClick(e, item.id)}
            onDoubleClick={() => handleDoubleClick(item.id, item.type)}
          >
            {item.content}
          </TextContainer>
        );
      } else if (item.type === 'image') {
        return (
          <ImageContainer
            key={item.id}
            width={item.style.width}
            height={item.style.height}
            x={item.style.x}
            y={item.style.y}
            onContextMenu={(e) => handleRightClick(e, item.id)}
            onDoubleClick={() => handleDoubleClick(item.id, item.type)}
          >
            <img src={item.content} alt={item.description} style={{ width: '100%', height: '100%' }} />
          </ImageContainer>
        );
      } else if (item.type === 'video') {
        return (
          <VideoContainer
            key={item.id}
            width={item.style.width}
            height={item.style.height}
            x={item.style.x}
            y={item.style.y}
            onContextMenu={(e) => handleRightClick(e, item.id)}
            onDoubleClick={() => handleDoubleClick(item.id, item.type)}
          >
            <video width="100%" height="100%" controls={true} autoPlay={item.autoPlay}>
              <source src={item.content} type="video/mp4" />
            </video>
          </VideoContainer>
        )
      }
      return null;
    });
  }

  // edit item
  const handleDoubleClick = async (ItemId, ItemType) => {
    if (ItemType === 'text') {
      const result = await editDetail(id, currentSlide, ItemId);
      if (result) {
        const text = result.content;
        const width = result.style.width;
        const height = result.style.height;
        const fontSize = result.style.fontSize;
        const color = result.style.color;
        const x = result.style.x;
        const y = result.style.y;
        const frontFamily = result.style.fontFamily;
        setText(text);
        setWidth(width);
        setHeight(height);
        setFontSize(fontSize);
        setColor(color);
        setPositionX(x);
        setPositionY(y);
        setFontFamily(frontFamily);
        setCurrentItemId(ItemId);
        setTimeout(() => {
          setIsPositionModalVisible(true);
          setIsEditTextModalVisible(true);
        }, 100);
      } else {
        message.error('Edit text box failed!');
      }
    } else if (ItemType === 'image') {
      const result = await editDetail(id, currentSlide, ItemId);
      if (result) {
        const url = result.content;
        const width = result.style.width;
        const height = result.style.height;
        const description = result.description;
        const x = result.style.x;
        const y = result.style.y;
        setURL(url);
        setWidth(width);
        setHeight(height);
        setDescription(description);
        setPositionX(x);
        setPositionY(y);
        setCurrentItemId(ItemId);
        setTimeout(() => {
          setIsPositionModalVisible(true);
          setIsEditImageModalVisible(true);
        }, 100);
      } else {
        message.error('Edit image box failed!');
      }
    } else if (ItemType === 'video') {
      const result = await editDetail(id, currentSlide, ItemId);
      if (result) {
        const url = result.content;
        const width = result.style.width;
        const height = result.style.height;
        const autoPlay = result.autoPlay;
        const x = result.style.x;
        const y = result.style.y;
        setURL(url);
        setWidth(width);
        setHeight(height);
        setAutoPlay(autoPlay);
        setPositionX(x);
        setPositionY(y);
        setCurrentItemId(ItemId);
        setTimeout(() => {
          setIsPositionModalVisible(true);
          setIsEditVideoModalVisible(true);
        }, 100);
      } else {
        message.error('Edit video box failed!');
      }
    }
  }
  // delete item
  const handleRightClick = async (e, itemId) => {
    e.preventDefault();
    const result = await deleteBox(id, currentSlide, itemId);
    if (result) {
      const store = await getSlideDeatil(id);
      setSlides(store.content);
      message.success('Delete text box successfully!');
    } else {
      message.error('Delete text box failed!');
    }
  }

  const { Option } = Select;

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
          Create New Slide
        </Button>
      </ScreenLeft>
      <ScreenRight>
        <SlideContent
          $backgroundcolor={slides[currentSlide]?.backgroundColor}
        >
          {slides.length > 0 && (
            <>
              <TitleContainer>{`${slides[currentSlide].id + 1}`}</TitleContainer>
              <DropdownContainer>
                <Button onClick={() => setTimeout(() => { setIsTextModalVisible(true) }, 100)}>
                  Add Text Box
                </Button>
                <Button onClick={() => setTimeout(() => { setIsImageModalVisible(true) }, 100)}>
                  Add Image
                </Button>
                <Button onClick={() => setTimeout(() => { setIsVideoModalVisible(true) }, 100)}>
                  Add Video
                </Button>
                <Button onClick={() => setTimeout(() => { setIsBackgroundModalVisible(true) }, 100)}>
                  Change Background
                </Button>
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
        onOk={handleTextOk}
        onCancel={handleTextCancel}
        okText="Ok"
        cancelText="Cancel"
      >
        <div>Enter text:</div>
        <Input placeholder="Enter text" value={text} onChange={handleTextChange} autoFocus />
        <div>Enter width:</div>
        <Input placeholder='Enter width' value={width} onChange={handleTextWidthChange} autoFocus />
        <div>Enter height:</div>
        <Input placeholder='Enter height' value={height} onChange={handleTextHeightChange} autoFocus />
        <div>Enter font size:</div>
        <Input placeholder='Enter font size' value={fontSize} onChange={handleTextFontSizeChange} autoFocus />
        <div>Enter color:</div>
        <Input placeholder='Enter color' value={color} onChange={handleTextColorChange} autoFocus />
      </Modal>
      <Modal
        title="Edit Text Box"
        open={isEditTextModalVisible}
        onOk={handleEditTextOk}
        onCancel={handleEditTextCancel}
        okText="Ok"
        cancelText="Cancel"
      >
        <div>Enter new text:</div>
        <Input placeholder="Enter text" value={text} onChange={handleTextChange} autoFocus />
        <div>Enter new width:</div>
        <Input placeholder='Enter width' value={width} onChange={handleTextWidthChange} autoFocus />
        <div>Enter new height:</div>
        <Input placeholder='Enter height' value={height} onChange={handleTextHeightChange} autoFocus />
        <div>Enter new font size:</div>
        <Input placeholder='Enter font size' value={fontSize} onChange={handleTextFontSizeChange} autoFocus />
        <div>Enter new color:</div>
        <Input placeholder='Enter color' value={color} onChange={handleTextColorChange} autoFocus />
        <div>Select font family:</div>
        <StyledSelect value={fontFamily} onChange={handleTextFontFamilyChange}>
          <Option value="Arial">Arial</Option>
          <Option value="Georgia">Georgia</Option>
          <Option value="Times New Roman">Times New Roman</Option>
          <Option value="Courier New">Courier New</Option>
          <Option value="Verdana">Verdana</Option>
          <Option value="Trebuchet MS">Trebuchet MS</Option>
          <Option value="Garamond">Garamond</Option>
          <Option value="Comic Sans MS">Comic Sans MS</Option>
        </StyledSelect>
      </Modal>

      <Modal
        title="Add Image"
        open={isImageModalVisible}
        onOk={handleImgOk}
        onCancel={handleImgCancel}
        okText="Ok"
        cancelText="Cancel"
      >
        <div>Enter URL:</div>
        <Input placeholder="Enter URL or a base64" value={url} onChange={handleImgChange} autoFocus />
        <div>Enter width:</div>
        <Input placeholder='Enter width' value={width} onChange={handleImgWidthChange} autoFocus />
        <div>Enter height:</div>
        <Input placeholder='Enter height' value={height} onChange={handleImgHeightChange} autoFocus />
        <div>Enter description:</div>
        <Input placeholder='Enter description' value={description} onChange={handleImgDescriptionChange} autoFocus />
      </Modal>
      <Modal
        title="Edit Image"
        open={isEditImageModalVisible}
        onOk={handleEditImgOk}
        onCancel={handleEditImgCancel}
        okText="Ok"
        cancelText="Cancel"
      >
        <div>Enter new URL:</div>
        <Input placeholder="Enter URL or a base64" value={url} onChange={handleImgChange} autoFocus />
        <div>Enter width:</div>
        <Input placeholder='Enter width' value={width} onChange={handleImgWidthChange} autoFocus />
        <div>Enter height:</div>
        <Input placeholder='Enter height' value={height} onChange={handleImgHeightChange} autoFocus />
        <div>Enter description:</div>
        <Input placeholder='Enter description' value={description} onChange={handleImgDescriptionChange} autoFocus />
      </Modal>

      <Modal
        title="Add Video"
        open={isVideoModalVisible}
        onOk={handleVideoOk}
        onCancel={handleVideoCancel}
        okText="Ok"
        cancelText="Cancel"
      >
        <div>Enter URL:</div>
        <Input placeholder="Enter URL" value={url} onChange={handleVideoChange} autoFocus />
        <div>Enter width:</div>
        <Input placeholder='Enter width' value={width} onChange={handleVideoWidthChange} autoFocus />
        <div>Enter height:</div>
        <Input placeholder='Enter height' value={height} onChange={handleVideoHeightChange} autoFocus />
        <Checkbox checked={autoPlay} onChange={toggleAutoplay}>Autoplay</Checkbox>
      </Modal>
      <Modal
        title="Edit Video"
        open={isEditVideoModalVisible}
        onOk={handleEditVideoOk}
        onCancel={handleEditVideoCancel}
        okText="Ok"
        cancelText="Cancel"
      >
        <div>Enter new URL:</div>
        <Input placeholder="Enter URL" value={url} onChange={handleVideoChange} autoFocus />
        <div>Enter new width:</div>
        <Input placeholder='Enter width' value={width} onChange={handleVideoWidthChange} autoFocus />
        <div>Enter new height:</div>
        <Input placeholder='Enter height' value={height} onChange={handleVideoHeightChange} autoFocus />
        <Checkbox checked={autoPlay} onChange={toggleAutoplay}>Autoplay</Checkbox>
      </Modal>

      <Modal
        title="Edit Position"
        open={isPositionModalVisible}
        onOk={handlePositionOk}
        onCancel={handlePositionCancel}
        okText="Update"
        cancelText="Cancel"
      >
        <div>Enter new position X:</div>
        <Input placeholder='Enter x' value={positionX} onChange={handlePositionXChange} autoFocus />
        <div>Enter new position Y:</div>
        <Input placeholder='Enter y' value={positionY} onChange={handlePositionYChange} autoFocus />
      </Modal>
      <Modal
        title="Change Background"
        open={isBackgroundModalVisible}
        onOk={handleBackgroundOk}
        onCancel={handleBackgroundCancel}
        okText="Update"
        cancelText="Cancel"
      >
        <div>Enter new background color:</div>
        <Input placeholder='Enter color' value={backgroundColor} onChange={handleBackgroundColorChange} autoFocus />
        <Checkbox checked={setAllBackgroundColor} onChange={handleSetAllBackgroundColor}>Set all</Checkbox>
      </Modal>
    </ContainerSlide>
  );
}

export default EditContent;
