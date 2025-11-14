'use client';

import styled from 'styled-components';
import { CreditCard, Trash2, Star } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/libs/store/hooks';
import { removeCard, setDefaultCard } from '@/libs/store/slices/cardsSlice';

const Container = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 480px;
  margin-top: 24px;
`;

const Title = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0 0 20px 0;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
`;

const CardList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const CardItem = styled.div<{ $isDefault: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border: 2px solid ${(props) => (props.$isDefault ? '#3b82f6' : '#e5e7eb')};
  border-radius: 8px;
  background: ${(props) => (props.$isDefault ? '#eff6ff' : 'white')};
  transition: all 0.2s;
  position: relative;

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

export default function SavedCards() {
  const dispatch = useAppDispatch();
  const cards = useAppSelector((state) => state.cards.cards);

  const handleDelete = (cardId: string) => {
    if (confirm('Are you sure you want to delete this card?')) {
      dispatch(removeCard(cardId));
    }
  };

  const handleSetDefault = (cardId: string) => {
    dispatch(setDefaultCard(cardId));
  };

  if (cards.length === 0) {
    return (
      <Container>
        <Title>Saved Cards</Title>
        <EmptyState>
          No saved cards yet. Add a card above to get started.
        </EmptyState>
      </Container>
    );
  }

  return (
    <Container>
      <Title>Saved Cards ({cards.length})</Title>
      <CardList>
        {cards.map((card) => (
          <CardItem key={card.id} $isDefault={card.isDefault}>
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
            <CardActions>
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
    </Container>
  );
}
