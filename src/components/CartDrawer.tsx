import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FREE_DELIVERY_THRESHOLD, type ProductItem } from '../data/hmaData';

export interface CartLineItem {
  product: ProductItem;
  size: string;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartLineItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}: CartDrawerProps) {
  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.pricePkr * item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= FREE_DELIVERY_THRESHOLD;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-white border-l border-[#E5E5E5] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#E5E5E5] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-[#111111]" />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#111111]">
              Shopping Cart
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="w-8 h-8 flex items-center justify-center text-[#555555] hover:text-[#111111]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress Strip */}
        <div className="px-6 py-2.5 bg-[#FAFAFA] border-b border-[#E5E5E5] text-center">
          <p className="font-sans tabular-nums text-[11px] font-medium text-[#111111]">
            {subtotal === 0
              ? 'Free Delivery over Rs. 5,000/- across Pakistan'
              : qualifiesFreeShipping
                ? 'You unlocked Free Delivery across Pakistan!'
                : `Add Rs. ${(FREE_DELIVERY_THRESHOLD - subtotal).toLocaleString()} more for Free Delivery`}
          </p>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-sm font-medium text-[#111111]">Your cart is currently empty.</p>
              <p className="text-xs text-[#666666]">
                Browse our Winter and Summer edits to add garments.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => {
                const thumb = item.product.images[0]?.src ?? null;
                return (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex gap-4 pb-4 border-b border-[#EEEEEE]"
                  >
                    <div className="w-20 h-24 bg-[#F5F4F1] border border-[#E5E5E5] shrink-0 overflow-hidden">
                      {thumb && (
                        <img
                          src={thumb}
                          alt={item.product.name}
                          className="w-full h-full object-cover object-top"
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-xs font-semibold text-[#111111] leading-snug">
                            {item.product.name}
                          </h4>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.product.id, item.size)}
                            aria-label="Remove item"
                            className="text-[#888888] hover:text-[#111111]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-[11px] text-[#666666] mt-0.5">Size: {item.size}</p>
                        <p className="font-sans tabular-nums text-xs font-semibold text-[#111111] mt-1">
                          Rs. {(item.product.pricePkr * item.quantity).toLocaleString()}
                        </p>
                      </div>

                      <div className="inline-flex items-center border border-[#D4D4D4] self-start mt-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, item.size, -1)}
                          className="w-7 h-7 flex items-center justify-center text-[#111111] hover:bg-[#F5F5F5]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center font-sans tabular-nums text-xs font-medium text-[#111111]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, item.size, 1)}
                          className="w-7 h-7 flex items-center justify-center text-[#111111] hover:bg-[#F5F5F5]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#E5E5E5] bg-[#FAFAFA] space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-wider font-semibold text-[#555555]">Subtotal</span>
              <span className="font-sans tabular-nums text-sm font-semibold text-[#111111]">
                Rs. {subtotal.toLocaleString()}
              </span>
            </div>
            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full bg-[#301A0A] hover:bg-[#432610] text-white py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              Check Out
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
