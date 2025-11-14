'use client';

import { useEffect } from 'react';
import styled from 'styled-components';
import PaymentSection from './PaymentSection';
import OrderSummary from './OrderSummary';
import LoginForm from '../auth/LoginForm';
import { useAppDispatch, useAppSelector } from '@/libs/store/hooks';
import { initializeAuth, logout } from '@/libs/store/slices/authSlice';

const PageContainer = styled.div`
  min-height: 100vh;
  background: #f9fafb;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
`;

const CheckoutContainer = styled.div`
  display: flex;
  gap: 32px;
  max-width: 1200px;
  width: 100%;
  align-items: flex-start;

  @media (max-width: 968px) {
    flex-direction: column;
    align-items: center;
  }
`;

const LogoutButton = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  padding: 10px 20px;
  background: white;
  color: #1a1a1a;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #f9fafb;
  }
`;

export default function CheckoutPage() {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(initializeAuth());
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logout());
  };

  if (!isAuthenticated) {
    return (
      <PageContainer>
        <LoginForm />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <LogoutButton onClick={handleLogout}>Logout</LogoutButton>
      <CheckoutContainer>
        <PaymentSection />
        <OrderSummary />
      </CheckoutContainer>
    </PageContainer>
  );
}
