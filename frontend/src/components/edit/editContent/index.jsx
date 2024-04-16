import React, { useEffect, useState, useRef } from 'react';
import { Button, Card, message } from 'antd';
import { PlusOutlined, DeleteOutlined, LeftOutlined, RightOutlined } from '@ant-design/icons';
import styled from 'styled-components';

import { getSlideDeatil, addNewPage, deletePage } from '../../../utils/slide';

const ContainerSlide = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  height: 100%;
  padding-bottom: 161px;
`;

const ScreenLeft = styled.div`
  width: 30%;
  height: 100%;
  background-color: #f0f0f0;
  overflow-y: scroll;
  padding: 10px;
  border-right: 1px solid #ccc;
  display: flex;
  flex-direction: column;
`;

const ScreenRight = styled.div`
  width: 70%;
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

function EditContent ({ id }) {
  const [slides, setSlides] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const isMounted = useRef(true);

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
              <p>{slides[currentSlide].content}</p>
              <TitleContainer>{`${slides[currentSlide].id + 1}`}</TitleContainer>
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

    </ContainerSlide>
  );
}

export default EditContent;
