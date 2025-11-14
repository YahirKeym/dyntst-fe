'use client';

import { ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import styled from 'styled-components';
import { useAppDispatch } from '@/libs/store/hooks';
import { addCard } from '@/libs/store/slices/cardsSlice';

const Container = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 480px;
`;

const Title = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0 0 8px 0;
`;

const Subtitle = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0 0 24px 0;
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

const HelpText = styled.div`
  font-size: 12px;
  color: #6b7280;
  margin-top: 6px;
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
`;

const SecurityNote = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background: #f9fafb;
  border-radius: 8px;
  margin: 20px 0;
`;

const ShieldIcon = styled.span`
  font-size: 14px;
  color: rgb(76, 170, 80);
`;

const SecurityText = styled.span`
  font-size: 13px;
  color: #6b7280;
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

const SuccessMessage = styled.div`
  padding: 12px 16px;
  background: #dcfce7;
  border: 1px solid #86efac;
  border-radius: 8px;
  color: #166534;
  font-size: 14px;
  margin-bottom: 16px;
  text-align: center;
`;

const ErrorMessage = styled.div`
  padding: 12px 16px;
  background: #fee2e2;
  border: 1px solid #fca5a5;
  border-radius: 8px;
  color: #991b1b;
  font-size: 14px;
  margin-bottom: 16px;
  text-align: left;
`;

export default function PaymentDetails() {
  const dispatch = useAppDispatch();
  const [cardNumber, setCardNumber] = useState('');
  const [cardholderName, setCardholderName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    if (formatted.length <= 19) {
      setCardNumber(formatted);
    }
  };

  const handleExpiryDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiryDate(e.target.value);
    if (formatted.length <= 5) {
      setExpiryDate(formatted);
    }
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/gi, '');
    if (value.length <= 3) {
      setCvv(value);
    }
  };

  const handleSaveCard = () => {
    setFormError('');

    if (!cardNumber || !cardholderName || !expiryDate || !cvv) {
      setFormError('Please fill in all fields');
      return;
    }

    const cleanCardNumber = cardNumber.replace(/\s+/g, '');
    if (cleanCardNumber.length < 13 || cleanCardNumber.length > 16) {
      setFormError('Please enter a valid card number');
      return;
    }

    if (cvv.length !== 3) {
      setFormError('Please enter a valid CVV');
      return;
    }

    dispatch(
      addCard({
        cardNumber: cleanCardNumber,
        cardholderName,
        expiryDate,
        cvv,
      })
    );

    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);

    setCardNumber('');
    setCardholderName('');
    setExpiryDate('');
    setCvv('');
  };

  return (
    <Container>
      <Title>Payment Details</Title>
      <Subtitle>Enter your card information securely</Subtitle>

      {saveSuccess && <SuccessMessage>Card saved successfully!</SuccessMessage>}
      {formError && <ErrorMessage>{formError}</ErrorMessage>}

      <FormGroup>
        <Label>Card Number</Label>
        <Input
          type="text"
          value={cardNumber}
          onChange={handleCardNumberChange}
          placeholder="1234 5678 9012 3456"
        />
        <HelpText>We support Visa, Mastercard, and American Express</HelpText>
      </FormGroup>

      <FormGroup>
        <Label>Cardholder Name</Label>
        <Input
          type="text"
          value={cardholderName}
          onChange={(e) => setCardholderName(e.target.value)}
          placeholder="John Doe"
        />
      </FormGroup>

      <Row>
        <FormGroup>
          <Label>Expiry Date</Label>
          <Input
            type="text"
            value={expiryDate}
            onChange={handleExpiryDateChange}
            placeholder="MM/YY"
          />
        </FormGroup>

        <FormGroup>
          <Label>CVV</Label>
          <Input
            type="text"
            value={cvv}
            onChange={handleCvvChange}
            placeholder="123"
          />
        </FormGroup>
      </Row>

      <SecurityNote>
        <ShieldIcon>
          <ShieldCheck />
        </ShieldIcon>
        <SecurityText>
          Your payment information is encrypted and secure
        </SecurityText>
      </SecurityNote>

      <Button onClick={handleSaveCard}>Save Card</Button>
    </Container>
  );
}
