import React from 'react';
import { Button, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import style from 'styled-components'
import { post } from '../../utils/request';

// style-components
const Div = style.div`
  color: red;
`;

const StyledButton = style(Button)`
  background-color: yellow;
`;
function counter () {
  const [num, setNum] = React.useState(0);
  React.useEffect(() => {
    console.log('num', num);
  }, [num]);

  const navigate = useNavigate();
  const goLogin = () => {
    post('/admin/auth/logout', {}).then(() => {
      message.success('Logout successful!');
      navigate('/login');
      window.localStorage.removeItem('token');
    });
  };

  return (
    <div>
      <Button onClick={goLogin} danger>Logout</Button>
      <StyledButton onClick={() => setNum(num + 1)}>+</StyledButton>
      <Div>{num}</Div>
      <Button onClick={() => setNum(num - 1)}>-</Button>
    </div>
  );
}

export default counter;
