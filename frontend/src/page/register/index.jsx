import React from 'react';

import { Button, Form, Input, message } from 'antd';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { post } from '../../utils/request';

const RegisterContainer = styled.div`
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

const RegisterButton = styled(Button)`
  width: 100%;
  margin-top: 20px;
`;

const onFinishFailed = (errorInfo) => {
  console.log('Failed:', errorInfo);
};

function Register () {
  const navate = useNavigate();
  const onFinish = (values) => {
    const { password, 'confirm-password': confirmPassword } = values;
    if (password !== confirmPassword) {
      message.error('The two passwords that you entered do not match!');
    } else {
      post('/admin/auth/register', {
        name: values.name,
        email: values['e-mail'],
        password: values.password,
      }).then((res) => {
        console.log(res);
        message.success('Register success!');
        window.localStorage.setItem('token', res.token);
        navate('/dashboard');
      });
    }
  };
  return (
    <RegisterContainer>
      <H1>Register</H1>
      <Form
        name="register"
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
          label="Name"
          name="name"
          rules={[
            {
              required: true,
              message: 'Please input your name!',
            },
          ]}
        >
          <Input id = 'name' placeholder = 'Jack' />
        </Form.Item>

        <Form.Item
          label="E-mail"
          name="e-mail"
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
            // min length of 6
            {
              min: 6,
              message: 'The password must be at least 6 characters!',
            },
            // max length of 20
            {
              max: 20,
              message: 'The password must be at most 20 characters!',
            }
          ]}
        >
          <Input.Password id = 'password' />
        </Form.Item>

        <Form.Item
          label="ConfirmPassword"
          name="confirm-password"
          rules={[
            {
              required: true,
              message: 'Please input your password again!',
            },
            // min length of 6
            {
              min: 6,
              message: 'The password must be at least 6 characters!',
            },
            // max length of 20
            {
              max: 20,
              message: 'The password must be at most 20 characters!',
            }
          ]}
        >
          <Input.Password id = 'confirm-password' />
        </Form.Item>

        <Form.Item
          wrapperCol={{
            offset: 8,
            span: 16,
          }}
        >
          <RegisterButton type="primary" htmlType="submit">
            Register
          </RegisterButton>
        </Form.Item>
      </Form>
      <GoRegisterDiv> Have an account? <Link to="/login">Login</Link></GoRegisterDiv>
    </RegisterContainer>
  );
}

export default Register;
