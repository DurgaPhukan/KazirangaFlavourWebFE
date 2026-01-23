import React from 'react';
import { Button } from '@/components/common';
import { Trash2, Minus, Plus } from 'lucide-react';

interface CartItemProps {
  name?: string;
  price?: number;
  quantity?: number;
  image?: string;
  onQuantityChange?: (quantity: number) => void;
  onRemove?: () => void;
  item?: {
    id: string;
    product: any;
    quantity: number;
    price: number;
  };
}

const CartItem: React.FC<CartItemProps> = ({
  name: propName,
  price: propPrice,
  quantity: propQuantity,
  image: propImage,
  onQuantityChange: propOnQuantityChange,
  onRemove: propOnRemove,
  item,
}) => {
  // Use item prop if provided, otherwise use individual props
  const name = item?.product?.name || propName || 'Product';
  const price = item?.price || propPrice || 0;
  const quantity = item?.quantity || propQuantity || 0;
  const image = item?.product?.image || propImage;
  const onQuantityChange = propOnQuantityChange || (() => {});
  const onRemove = propOnRemove || (() => {});
  return (
    <div className="flex gap-4 py-4 border-b last:border-b-0">
      {image && (
        <div className="w-20 h-20 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
          <img src={image} alt={name} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="flex-1">
        <h3 className="font-semibold text-sm">{name}</h3>
        <p className="text-gray-600 text-sm">${price.toFixed(2)}</p>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => quantity > 1 && onQuantityChange(quantity - 1)}
          disabled={quantity <= 1}
        >
          <Minus className="w-4 h-4" />
        </Button>
        <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
        <Button variant="outline" size="sm" onClick={() => onQuantityChange(quantity + 1)}>
          <Plus className="w-4 h-4" />
        </Button>
      </div>
      <Button variant="destructive" size="sm" onClick={onRemove}>
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
};

export default CartItem;
