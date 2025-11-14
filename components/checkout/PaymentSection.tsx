'use client';

import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { CreditCard, Trash2, Star, Plus, ShieldCheck } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/libs/store/hooks';
import {
  addCardAsync,
  fetchCardsAsync,
  removeCard,
  setDefaultCard,
  selectCard,
} from '@/libs/store/slices/cardsSlice';
import { paymentService } from '@/libs/services/api.service';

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

const CardList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
`;

const CardItem = styled.div<{ $isSelected: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border: 2px solid ${(props) => (props.$isSelected ? '#3b82f6' : '#e5e7eb')};
  border-radius: 8px;
  background: ${(props) => (props.$isSelected ? '#eff6ff' : 'white')};
  transition: all 0.2s;
  position: relative;
  cursor: pointer;

  &:hover {
    border-color: #3b82f6;
  }
`;

const CardIcon = styled.div`
  width: 40px;
  height: 40px;
  background: #f3f4f6;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  flex-shrink: 0;
`;

const CardInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const CardNumber = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #1a1a1a;
  margin-bottom: 4px;
`;

const CardDetails = styled.div`
  font-size: 12px;
  color: #6b7280;
`;

const CardType = styled.span`
  text-transform: capitalize;
  margin-right: 12px;
`;

const CardActions = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

const IconButton = styled.button`
  padding: 8px;
  background: transparent;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  color: #6b7280;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: #f3f4f6;
    color: #1a1a1a;
  }

  &.delete:hover {
    background: #fee2e2;
    color: #dc2626;
  }

  &.default {
    color: ${(props) => props.color || '#fbbf24'};
  }
`;

const DefaultBadge = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
  background: #3b82f6;
  color: white;
  font-size: 10px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 4px;
  text-transform: uppercase;
`;

const AddCardButton = styled.button`
  width: 100%;
  padding: 14px;
  border: 2px dashed #e5e7eb;
  border-radius: 8px;
  background: white;
  color: #6b7280;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &:hover {
    border-color: #3b82f6;
    color: #3b82f6;
    background: #eff6ff;
  }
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

const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
`;

const SecondaryButton = styled(Button)`
  background: white;
  color: #1a1a1a;
  border: 1px solid #e5e7eb;

  &:hover {
    background: #f9fafb;
  }

  &:active {
    background: #f3f4f6;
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

export default function PaymentSection() {
  const dispatch = useAppDispatch();
  const cards = useAppSelector((state) => state.cards.cards);
  const selectedCardId = useAppSelector((state) => state.cards.selectedCardId);

  const [showAddForm, setShowAddForm] = useState(false);
  const [showCvvConfirm, setShowCvvConfirm] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardholderName, setCardholderName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [confirmCvv, setConfirmCvv] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const hasCards = cards.length > 0;
  const showForm = !hasCards || showAddForm;

  useEffect(() => {
    dispatch(fetchCardsAsync());
  }, [dispatch]);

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

  const handleSaveCard = async () => {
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

    const result = await dispatch(
      addCardAsync({
        cardNumber: cleanCardNumber,
        cardholderName,
        expiryDate,
        cvv,
      })
    );

    if (addCardAsync.fulfilled.match(result)) {
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);

      setCardNumber('');
      setCardholderName('');
      setExpiryDate('');
      setCvv('');
      setShowAddForm(false);
    } else {
      setFormError(`Failed to save card: ${result.payload}`);
    }
  };

  const handleDelete = (cardId: string) => {
    dispatch(removeCard(cardId));
  };

  const handleSetDefault = (cardId: string) => {
    dispatch(setDefaultCard(cardId));
  };

  const handleSelectCard = (cardId: string) => {
    dispatch(selectCard(cardId));
  };

  const handleCompletePayment = () => {
    setPaymentError('');
    if (!selectedCardId) {
      setPaymentError('Please select a card');
      return;
    }
    setShowCvvConfirm(true);
  };

  const handleConfirmPayment = async () => {
    setPaymentError('');

    if (!confirmCvv || confirmCvv.length !== 3) {
      setPaymentError('Please enter a valid CVV');
      return;
    }

    if (!selectedCardId) return;

    setPaymentLoading(true);

    try {
      await paymentService.processPayment({
        creditCardId: selectedCardId,
        amount: 164.98,
        currency: 'USD',
        description: 'Premium Subscription + Additional Features',
        cvv: confirmCvv,
      });

      setPaymentSuccess(true);
      setConfirmCvv('');
      setShowCvvConfirm(false);

      setTimeout(() => {
        setPaymentSuccess(false);
      }, 5000);
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      setPaymentError(`Payment failed: ${errorMessage}`);
    } finally {
      setPaymentLoading(false);
    }
  };

  const handleCancelCvvConfirm = () => {
    setConfirmCvv('');
    setShowCvvConfirm(false);
    setPaymentError('');
  };

  const handleConfirmCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/gi, '');
    if (value.length <= 3) {
      setConfirmCvv(value);
    }
  };

  return (
    <Container>
      <Title>{hasCards ? 'Payment Method' : 'Payment Details'}</Title>
      <Subtitle>
        {hasCards
          ? 'Select a card or add a new one'
          : 'Enter your card information securely'}
      </Subtitle>

      {saveSuccess && <SuccessMessage>Card saved successfully!</SuccessMessage>}
      {paymentSuccess && (
        <SuccessMessage>Payment processed successfully!</SuccessMessage>
      )}

      {hasCards && !showAddForm && !showCvvConfirm && (
        <>
          <CardList>
            {cards.map((card) => (
              <CardItem
                key={card.id}
                $isSelected={selectedCardId === card.id}
                onClick={() => handleSelectCard(card.id)}
              >
                {card.isDefault && <DefaultBadge>Default</DefaultBadge>}
                <CardIcon>
                  <CreditCard size={20} />
                </CardIcon>
                <CardInfo>
                  <CardNumber>{card.cardNumber}</CardNumber>
                  <CardDetails>
                    <CardType>{card.cardType}</CardType>
                    <span>{card.cardholderName}</span>
                    <span> • Exp: {card.expiryDate}</span>
                  </CardDetails>
                </CardInfo>
                <CardActions onClick={(e) => e.stopPropagation()}>
                  {!card.isDefault && (
                    <IconButton
                      className="default"
                      onClick={() => handleSetDefault(card.id)}
                      title="Set as default"
                    >
                      <Star size={18} />
                    </IconButton>
                  )}
                  <IconButton
                    className="delete"
                    onClick={() => handleDelete(card.id)}
                    title="Delete card"
                  >
                    <Trash2 size={18} />
                  </IconButton>
                </CardActions>
              </CardItem>
            ))}
          </CardList>

          <AddCardButton
            onClick={() => {
              setShowAddForm(true);
              setFormError('');
            }}
          >
            <Plus size={18} />
            Add New Card
          </AddCardButton>

          <SecurityNote>
            <ShieldIcon>
              <ShieldCheck />
            </ShieldIcon>
            <SecurityText>
              Your payment information is encrypted and secure
            </SecurityText>
          </SecurityNote>

          <Button onClick={handleCompletePayment} disabled={!selectedCardId}>
            Complete Payment
          </Button>
        </>
      )}

      {hasCards && showCvvConfirm && (
        <>
          {paymentError && <ErrorMessage>{paymentError}</ErrorMessage>}

          <FormGroup>
            <Label>Confirm CVV</Label>
            <Input
              type="text"
              value={confirmCvv}
              onChange={handleConfirmCvvChange}
              placeholder="123"
              autoFocus
            />
            <HelpText>Enter the CVV for security verification</HelpText>
          </FormGroup>

          <SecurityNote>
            <ShieldIcon>
              <ShieldCheck />
            </ShieldIcon>
            <SecurityText>
              CVV is required for each transaction for your security
            </SecurityText>
          </SecurityNote>

          <ButtonGroup>
            <SecondaryButton
              onClick={handleCancelCvvConfirm}
              disabled={paymentLoading}
            >
              Cancel
            </SecondaryButton>
            <Button onClick={handleConfirmPayment} disabled={paymentLoading}>
              {paymentLoading ? 'Processing...' : 'Confirm Payment'}
            </Button>
          </ButtonGroup>
        </>
      )}

      {showForm && (
        <>
          {formError && <ErrorMessage>{formError}</ErrorMessage>}

          <FormGroup>
            <Label>Card Number</Label>
            <Input
              type="text"
              value={cardNumber}
              onChange={handleCardNumberChange}
              placeholder="1234 5678 9012 3456"
            />
            <HelpText>
              We support Visa, Mastercard, and American Express
            </HelpText>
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

          {hasCards ? (
            <ButtonGroup>
              <SecondaryButton
                onClick={() => {
                  setShowAddForm(false);
                  setFormError('');
                }}
              >
                Cancel
              </SecondaryButton>
              <Button onClick={handleSaveCard}>Save Card</Button>
            </ButtonGroup>
          ) : (
            <Button onClick={handleSaveCard}>Save Card</Button>
          )}
        </>
      )}
    </Container>
  );
}
