import React, { useEffect } from 'react';
import { getStore } from '../../utils/store';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { Card, Tooltip } from 'antd';

const CardContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 10px;
  overflow-x: auto;
  padding: 10px 0;
  flex-wrap: wrap;
  margin: 30px;
`;

const StyledCard = styled(Card)`
  flex: 0 1 300px;
  min-width: 100px;
  max-width: 300px;
  aspect-ratio: 2 / 1;
  background-color: #f0f0f0;

  &:hover {
    cursor: pointer;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.5);
  }
`;

export default function PresentationList () {
  const navigate = useNavigate();
  const [slides, setSlides] = React.useState([]);

  // 获取当前用户的 store 数据，并将其转换为 slides 数组，按最后修改时间降序排序
  useEffect(() => {
    async function fetchData () {
      const store = await getStore();
      const _slides = Object.keys(store).map(id => ({
        id,
        ...store[id]
      }));
      setSlides(_slides.sort((a, b) => b.last_modify - a.last_modify));
    }
    fetchData();
  }, []);

  return (
    <CardContainer>
      {slides.map((slide) => (
        <Tooltip title="Click to edit" key={slide.id}>
          <StyledCard
            key={slide.id}
            title={slide.title}
            bordered={false}
            onClick={() => navigate(`/presentation/${slide.id}`)}
          >
            <p>{slide.description}</p>
            <p>Content length: {slide.content.length}</p>
            <p>Last modify: {new Date(slide.last_modify).toLocaleString()}</p>
          </StyledCard>
        </Tooltip>
      ))}
    </CardContainer>
  );
}
