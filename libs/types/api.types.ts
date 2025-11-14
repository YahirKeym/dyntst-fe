export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
}

export interface AuthResponse {
  user: AuthUser;
  access_token: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}

export interface RegisterDTO {
  email: string;
  password: string;
  fullName: string;
  phone?: string;
}

export interface ApiCreditCard {
  id: string;
  userId: string;
  cardHolderName: string;
  cardNumberLast4: string;
  cardNumberEncrypted?: string;
  cardType: 'visa' | 'mastercard' | 'american_express';

  expiryMonth: string;
  expiryYear: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiPayment {
  id: string;
  creditCardId: string;
  amount: number;
  currency: string;
  status:
    | 'pending'
    | 'processing'
    | 'completed'
    | 'failed'
    | 'refunded'
    | 'cancelled';
  description?: string;
  transactionId?: string;
  errorMessage?: string;
  processedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface RegisterCardDTO {
  cardHolderName: string;
  cardNumber: string;
  cardType?: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
}

export interface ValidateCardDTO {
  creditCardId: string;
  cvv: string;
}

export interface ValidateCardResponse {
  valid: boolean;
  message: string;
}

export interface ProcessPaymentDTO {
  creditCardId: string;
  amount: number;
  currency?: string;
  description?: string;
  cvv: string;
}

export interface ApiErrorResponse {
  statusCode: number;
  message: string;
  error: string;
}
