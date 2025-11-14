import { Card, CardFormData } from '../types/card.types';

export const detectCardType = (cardNumber: string): Card['cardType'] => {
  const number = cardNumber.replace(/\s+/g, '');

  if (/^4/.test(number)) return 'visa';
  if (/^5[1-5]/.test(number)) return 'mastercard';
  if (/^3[47]/.test(number)) return 'american_express';

  return 'visa';
};

export const maskCardNumber = (cardNumber: string): string => {
  const cleaned = cardNumber.replace(/\s+/g, '');
  const last4 = cleaned.slice(-4);
  return `•••• •••• •••• ${last4}`;
};

export const generateCardId = (): string => {
  return `card_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const createCardFromFormData = (formData: CardFormData): Card => {
  const cardType = detectCardType(formData.cardNumber);
  const maskedNumber = maskCardNumber(formData.cardNumber);

  return {
    id: generateCardId(),
    cardNumber: maskedNumber,
    cardholderName: formData.cardholderName,
    expiryDate: formData.expiryDate,
    cardType,
    isDefault: false,
    createdAt: new Date().toISOString(),
  };
};
