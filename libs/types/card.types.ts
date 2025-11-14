export interface Card {
  id: string;
  cardNumber: string;
  cardholderName: string;
  expiryDate: string;
  cardType: 'visa' | 'mastercard' | 'american_express';
  isDefault: boolean;
  createdAt: string;
}

export interface CardFormData {
  cardNumber: string;
  cardholderName: string;
  expiryDate: string;
  cvv: string;
}

export interface CardsState {
  cards: Card[];
  selectedCardId: string | null;
  isLoading: boolean;
  error: string | null;
}
