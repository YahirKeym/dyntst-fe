'use client';

import { Check, Package } from 'lucide-react';
import styled from 'styled-components';

const Container = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 420px;
`;

const Title = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0 0 24px 0;
`;

const Item = styled.div`
  margin-bottom: 16px;
`;

const ItemHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
`;

const ItemName = styled.div`
  font-size: 15px;
  color: #1a1a1a;
  font-weight: 500;
`;

const ItemPrice = styled.div`
  font-size: 15px;
  color: #1a1a1a;
  font-weight: 600;
`;

const ItemQuantity = styled.div`
  font-size: 13px;
  color: #6b7280;
`;

const Divider = styled.div`
  height: 1px;
  background: #e5e7eb;
  margin: 20px 0;
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`;

const SummaryLabel = styled.div`
  font-size: 14px;
  color: #6b7280;
`;

const SummaryValue = styled.div`
  font-size: 14px;
  color: #1a1a1a;
`;

const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #e5e7eb;
`;

const TotalLabel = styled.div`
  font-size: 16px;
  color: #1a1a1a;
  font-weight: 600;
`;

const TotalValue = styled.div`
  font-size: 24px;
  color: #1a1a1a;
  font-weight: 700;
`;

const Feature = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 16px;
`;

const FeatureIcon = styled.div`
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 2px;
  color: rgb(76, 128, 170);
`;

const FeatureContent = styled.div`
  flex: 1;
`;

const FeatureTitle = styled.div`
  font-size: 14px;
  color: #1a1a1a;
  font-weight: 500;
  margin-bottom: 2px;
`;

const FeatureDescription = styled.div`
  font-size: 12px;
  color: #6b7280;
  line-height: 1.5;
`;

export default function OrderSummary() {
  return (
    <Container>
      <Title>Order Summary</Title>

      <Item>
        <ItemHeader>
          <ItemName>Premium Subscription</ItemName>
          <ItemPrice>$99.99</ItemPrice>
        </ItemHeader>
        <ItemQuantity>Qty: 1</ItemQuantity>
      </Item>

      <Item>
        <ItemHeader>
          <ItemName>Additional Features</ItemName>
          <ItemPrice>$49.99</ItemPrice>
        </ItemHeader>
        <ItemQuantity>Qty: 1</ItemQuantity>
      </Item>

      <Divider />

      <SummaryRow>
        <SummaryLabel>Subtotal</SummaryLabel>
        <SummaryValue>$149.98</SummaryValue>
      </SummaryRow>

      <SummaryRow>
        <SummaryLabel>Tax (10%)</SummaryLabel>
        <SummaryValue>$15.00</SummaryValue>
      </SummaryRow>

      <SummaryRow>
        <SummaryLabel>Shipping</SummaryLabel>
        <SummaryValue>FREE</SummaryValue>
      </SummaryRow>

      <TotalRow>
        <TotalLabel>Total</TotalLabel>
        <TotalValue>$164.98</TotalValue>
      </TotalRow>

      <Divider />

      <Feature>
        <FeatureIcon>
          <Check />
        </FeatureIcon>
        <FeatureContent>
          <FeatureTitle>Instant Activation</FeatureTitle>
          <FeatureDescription>Access granted immediately</FeatureDescription>
        </FeatureContent>
      </Feature>

      <Feature>
        <FeatureIcon>
          <Package />
        </FeatureIcon>
        <FeatureContent>
          <FeatureTitle>Free Shipping</FeatureTitle>
          <FeatureDescription>On orders over $100</FeatureDescription>
        </FeatureContent>
      </Feature>

      <Feature>
        <FeatureIcon>
          <Check />
        </FeatureIcon>
        <FeatureContent>
          <FeatureTitle>Satisfaction Guaranteed</FeatureTitle>
          <FeatureDescription>30-day money back guarantee</FeatureDescription>
        </FeatureContent>
      </Feature>
    </Container>
  );
}
