import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface InventoryCardProps {
  name?: string;
  quantity?: number;
  sku?: string;
}

export const InventoryCard: React.FC<InventoryCardProps> = ({
  name = 'Product',
  quantity = 0,
  sku = 'N/A',
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{name}</CardTitle>
        <CardDescription>SKU: {sku}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold">{quantity}</p>
        <p className="text-xs text-gray-500">Items in stock</p>
      </CardContent>
    </Card>
  );
};

export default InventoryCard;
