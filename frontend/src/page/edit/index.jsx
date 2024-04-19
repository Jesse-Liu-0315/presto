import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';

import { getStore } from '../../utils/store';

import EditNavBar from '../../components/navigation/editNavBar';
import EditTitle from '../../components/edit/editTitle';
import EditContent from '../../components/edit/editContent';
import styled from 'styled-components';
import { message } from 'antd';

const StyledDiv = styled.div`
  width: 100%;
  height: 100%;
  overflow: hidden;
`;

function Edit () {
  const { id } = useParams(); // Using the useParams hook to get route parameters

  // prevent invalid url
  useEffect(async () => {
    const fetchData = async () => {
      const store = await getStore();
      if (store[id] === undefined) {
        window.location.href = '/dashboard';
        message.error('Invalid slide ID!');
      }
    };
    fetchData();
  }, [id]);

  return (
    <StyledDiv>
      <EditNavBar id={id}/>
      <EditTitle id={id}/>
      <EditContent id={id}/>
    </StyledDiv>
  );
}

export default Edit;
