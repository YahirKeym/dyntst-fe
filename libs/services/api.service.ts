import {
  AuthResponse,
  LoginDTO,
  RegisterDTO,
  ApiCreditCard,
  ApiPayment,
  RegisterCardDTO,
  ValidateCardDTO,
  ValidateCardResponse,
  ProcessPaymentDTO,
  ApiErrorResponse,
} from '../types/api.types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3003';

class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public error: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

let authToken: string | null = null;

export function setAuthToken(token: string | null) {
  authToken = token;
  if (typeof window !== 'undefined') {
    if (token) {
      localStorage.setItem('auth_token', token);
    } else {
      localStorage.removeItem('auth_token');
    }
  }
}

export function getAuthToken(): string | null {
  if (authToken) return authToken;
  if (typeof window !== 'undefined') {
    authToken = localStorage.getItem('auth_token');
  }
  return authToken;
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorData: ApiErrorResponse = await response.json();
    throw new ApiError(errorData.statusCode, errorData.message, errorData.error);
  }
  return await response.json();
}

function getAuthHeaders(): HeadersInit {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return headers;
}

export const authService = {
  async register(data: RegisterDTO): Promise<AuthResponse> {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await handleResponse<AuthResponse>(response);
    setAuthToken(result.access_token);
    return result;
  },

  async login(data: LoginDTO): Promise<AuthResponse> {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await handleResponse<AuthResponse>(response);
    setAuthToken(result.access_token);
    return result;
  },

  logout() {
    setAuthToken(null);
  },
};

export const creditCardService = {
  async register(data: RegisterCardDTO): Promise<ApiCreditCard> {
    const response = await fetch(`${API_URL}/payments/credit-cards/register`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<ApiCreditCard>(response);
  },

  async validate(data: ValidateCardDTO): Promise<ValidateCardResponse> {
    const response = await fetch(`${API_URL}/payments/credit-cards/validate`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<ValidateCardResponse>(response);
  },

  async getMyCards(): Promise<ApiCreditCard[]> {
    const response = await fetch(`${API_URL}/payments/my-cards`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<ApiCreditCard[]>(response);
  },
};

export const paymentService = {
  async processPayment(data: ProcessPaymentDTO): Promise<ApiPayment> {
    const response = await fetch(`${API_URL}/payments/process`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        ...data,
        currency: data.currency || 'USD',
      }),
    });
    return handleResponse<ApiPayment>(response);
  },

  async getPayment(paymentId: string): Promise<ApiPayment> {
    const response = await fetch(`${API_URL}/payments/${paymentId}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<ApiPayment>(response);
  },

  async getMyPayments(): Promise<ApiPayment[]> {
    const response = await fetch(`${API_URL}/payments/my-payments`, {
      headers: getAuthHeaders(),
    });
    return handleResponse<ApiPayment[]>(response);
  },
};

export { ApiError };
