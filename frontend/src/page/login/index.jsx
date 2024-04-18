
import React from 'react';

import { Button, Form, Input, message } from 'antd';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { post } from '../../utils/request';

const LoginContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const GoRegisterDiv = styled.div`
  font-size: 16px;
`;

const H1 = styled.h1`
  font-size: 32px;
  margin-bottom: 20px;
`;

const LoginButton = styled(Button)`
  width: 100%;
  margin-top: 20px;
`;

const onFinishFailed = (errorInfo) => {
  console.log('Failed:', errorInfo);
};

function Login () {
  const navigate = useNavigate();
  const onFinish = (values) => {
    post('/admin/auth/login', {
      email: values['E-mail'],
      password: values.password,
    }).then((res) => {
      console.log(res);
      message.success('Login success!');
      window.localStorage.setItem('token', res.token);
      navigate('/dashboard');
    });
  };
  return (
    <LoginContainer>
      <H1>Login</H1>
      <Form
        name="login"
        labelCol={{
          span: 8,
        }}
        wrapperCol={{
          span: 16,
        }}
        style={{
          width: 400,
          marginRight: '130px',
        }}
        initialValues={{
          remember: true,
        }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Form.Item
          label="E-mail"
          name="E-mail"
          rules={[
            {
              required: true,
              message: 'Please input your email!',
            },
            {
              type: 'email',
              message: 'The input is not valid E-mail!',
            }
          ]}
        >
          <Input id = 'email' placeholder = 'example@email.com' />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[
            {
              required: true,
              message: 'Please input your password!',
            },
          ]}
        >
          <Input.Password id = 'password'/>
        </Form.Item>

        <Form.Item
          wrapperCol={{
            offset: 8,
            span: 16,
          }}
        >
          <LoginButton type="primary" htmlType="submit">
            Login
          </LoginButton>
        </Form.Item>
      </Form>
      <GoRegisterDiv> Do not have an account? <Link to="/register">Register</Link></GoRegisterDiv>
    </LoginContainer>
  );
}

export default Login;
