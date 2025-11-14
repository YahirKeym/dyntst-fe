import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Card, CardsState, CardFormData } from '../../types/card.types';
import {
  createCardFromFormData,
  detectCardType,
} from '../../utils/cardHelpers';
import { creditCardService } from '../../services/api.service';

const initialState: CardsState = {
  cards: [],
  selectedCardId: null,
  isLoading: false,
  error: null,
};

export const addCardAsync = createAsyncThunk(
  'cards/addCard',
  async (formData: CardFormData, { rejectWithValue }) => {
    try {
      const [month, year] = formData.expiryDate.split('/');
      const fullYear = year.length === 2 ? `20${year}` : year;

      const cardType = detectCardType(formData.cardNumber);

      const apiCard = await creditCardService.register({
        cardHolderName: formData.cardholderName,
        cardNumber: formData.cardNumber,
        cardType,
        expiryMonth: month.padStart(2, '0'),
        expiryYear: fullYear,
        cvv: formData.cvv,
      });

      const card: Card = {
        id: apiCard.id,
        cardNumber: `•••• •••• •••• ${apiCard.cardNumberLast4}`,
        cardholderName: apiCard.cardHolderName,
        expiryDate: `${apiCard.expiryMonth}/${apiCard.expiryYear.slice(-2)}`,
        cardType: apiCard.cardType,
        isDefault: false,
        createdAt: apiCard.createdAt,
      };

      return card;
    } catch (error: unknown) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('Failed to add card');
    }
  }
);

export const fetchCardsAsync = createAsyncThunk(
  'cards/fetchCards',
  async (_, { rejectWithValue }) => {
    try {
      const apiCards = await creditCardService.getMyCards();

      const cards: Card[] = apiCards.map((apiCard) => ({
        id: apiCard.id,
        cardNumber: `•••• •••• •••• ${apiCard.cardNumberLast4}`,
        cardholderName: apiCard.cardHolderName,
        expiryDate: `${apiCard.expiryMonth}/${apiCard.expiryYear.slice(-2)}`,
        cardType: apiCard.cardType,
        isDefault: false,
        createdAt: apiCard.createdAt,
      }));

      return cards;
    } catch (error: unknown) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('Failed to fetch cards');
    }
  }
);

export const deleteCardAsync = createAsyncThunk(
  'cards/deleteCard',
  async (cardId: string, { rejectWithValue }) => {
    try {
      return cardId;
    } catch (error: unknown) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('Failed to delete card');
    }
  }
);

const cardsSlice = createSlice({
  name: 'cards',
  initialState,
  reducers: {
    addCard: (state, action: PayloadAction<CardFormData>) => {
      const newCard = createCardFromFormData(action.payload);

      if (state.cards.length === 0) {
        newCard.isDefault = true;
        state.selectedCardId = newCard.id;
      }

      state.cards.push(newCard);
    },

    removeCard: (state, action: PayloadAction<string>) => {
      const cardIndex = state.cards.findIndex((c) => c.id === action.payload);

      if (cardIndex !== -1) {
        const wasDefault = state.cards[cardIndex].isDefault;
        state.cards.splice(cardIndex, 1);

        if (wasDefault && state.cards.length > 0) {
          state.cards[0].isDefault = true;
          state.selectedCardId = state.cards[0].id;
        } else if (state.cards.length === 0) {
          state.selectedCardId = null;
        }
      }
    },

    setDefaultCard: (state, action: PayloadAction<string>) => {
      state.cards.forEach((card) => {
        card.isDefault = card.id === action.payload;
      });
      state.selectedCardId = action.payload;
    },

    selectCard: (state, action: PayloadAction<string>) => {
      state.selectedCardId = action.payload;
    },

    clearCards: (state) => {
      state.cards = [];
      state.selectedCardId = null;
    },

    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(addCardAsync.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(addCardAsync.fulfilled, (state, action) => {
      state.isLoading = false;

      if (state.cards.length === 0) {
        action.payload.isDefault = true;
        state.selectedCardId = action.payload.id;
      }

      state.cards.push(action.payload);
    });
    builder.addCase(addCardAsync.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    builder.addCase(fetchCardsAsync.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchCardsAsync.fulfilled, (state, action) => {
      state.isLoading = false;
      state.cards = action.payload;

      if (action.payload.length > 0) {
        const defaultCard = action.payload.find((c) => c.isDefault);
        state.selectedCardId = defaultCard
          ? defaultCard.id
          : action.payload[0].id;
      }
    });
    builder.addCase(fetchCardsAsync.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });

    builder.addCase(deleteCardAsync.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(deleteCardAsync.fulfilled, (state, action) => {
      state.isLoading = false;
      const cardIndex = state.cards.findIndex((c) => c.id === action.payload);

      if (cardIndex !== -1) {
        const wasDefault = state.cards[cardIndex].isDefault;
        state.cards.splice(cardIndex, 1);

        if (wasDefault && state.cards.length > 0) {
          state.cards[0].isDefault = true;
          state.selectedCardId = state.cards[0].id;
        } else if (state.cards.length === 0) {
          state.selectedCardId = null;
        }
      }
    });
    builder.addCase(deleteCardAsync.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });
  },
});

export const {
  addCard,
  removeCard,
  setDefaultCard,
  selectCard,
  clearCards,
  clearError,
} = cardsSlice.actions;

export default cardsSlice.reducer;
