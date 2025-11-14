'use client';

import { useState } from 'react';
import styled from 'styled-components';
import { useAppDispatch, useAppSelector } from '@/libs/store/hooks';
import {
  loginAsync,
  registerAsync,
  clearError,
} from '@/libs/store/slices/authSlice';

const Container = styled.div`
  background: white;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 420px;
`;

const Title = styled.h2`
  font-size: 24px;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0 0 8px 0;
  text-align: center;
`;

const Subtitle = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0 0 32px 0;
  text-align: center;
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
`;

const Label = styled.label`
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #1a1a1a;
  margin-bottom: 8px;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  color: #1a1a1a;
  transition: border-color 0.2s;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: #3b82f6;
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 14px 24px;
  background: #1a1a1a;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
  margin-top: 8px;

  &:hover {
    background: #2a2a2a;
  }

  &:active {
    background: #000000;
  }

  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
`;

const SecondaryButton = styled(Button)`
  background: white;
  color: #1a1a1a;
  border: 1px solid #e5e7eb;
  margin-top: 12px;

  &:hover {
    background: #f9fafb;
  }

  &:active {
    background: #f3f4f6;
  }
`;

const ErrorMessage = styled.div`
  padding: 12px 16px;
  background: #fee2e2;
  border: 1px solid #fca5a5;
  border-radius: 8px;
  color: #dc2626;
  font-size: 14px;
  margin-bottom: 16px;
`;

export default function LoginForm() {
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector((state) => state.auth);

  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isRegister) {
      await dispatch(registerAsync({ email, password, fullName, phone }));
    } else {
      await dispatch(loginAsync({ email, password }));
    }
  };

  return (
    <Container>
      <Title>{isRegister ? 'Create Account' : 'Welcome Back'}</Title>
      <Subtitle>
        {isRegister
          ? 'Register to start managing your payments'
          : 'Login to continue with your payment'}
      </Subtitle>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      <form onSubmit={handleSubmit}>
        {isRegister && (
          <>
            <FormGroup>
              <Label>Full Name</Label>
              <Input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John Doe"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label>Phone (Optional)</Label>
              <Input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1234567890"
              />
            </FormGroup>
          </>
        )}

        <FormGroup>
          <Label>Email</Label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="user@example.com"
            required
          />
        </FormGroup>

        <FormGroup>
          <Label>Password</Label>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </FormGroup>

        <Button type="submit" disabled={isLoading}>
          {isLoading
            ? 'Processing...'
            : isRegister
            ? 'Create Account'
            : 'Login'}
        </Button>

        <SecondaryButton
          type="button"
          onClick={() => {
            setIsRegister(!isRegister);
            dispatch(clearError());
          }}
        >
          {isRegister
            ? 'Already have an account? Login'
            : "Don't have an account? Register"}
        </SecondaryButton>
      </form>
    </Container>
  );
}
