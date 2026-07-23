import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Service, ServiceAddOn, Address, Coupon } from '@/types';

interface CartItem {
  service: Service;
  addOns: ServiceAddOn[];
  quantity: number;
  address?: Address;
  scheduledDate?: string;
  scheduledTime?: string;
  coupon?: Coupon;
  notes?: string;
}

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (serviceId: string) => void;
  updateItem: (serviceId: string, updates: Partial<CartItem>) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) =>
        set((state) => {
          const existing = state.items.find(
            (i) => i.service.id === item.service.id
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.service.id === item.service.id
                  ? { ...i, ...item }
                  : i
              ),
            };
          }
          return { items: [...state.items, item] };
        }),
      removeItem: (serviceId) =>
        set((state) => ({
          items: state.items.filter((i) => i.service.id !== serviceId),
        })),
      updateItem: (serviceId, updates) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.service.id === serviceId ? { ...i, ...updates } : i
          ),
        })),
      clearCart: () => set({ items: [] }),
      getTotal: () => {
        const { items } = get();
        return items.reduce((total, item) => {
          const servicePrice = item.service.discounted_price || item.service.price;
          const addOnsTotal = item.addOns.reduce((sum, addon) => sum + addon.price, 0);
          return total + (servicePrice + addOnsTotal) * item.quantity;
        }, 0);
      },
      getItemCount: () => {
        return get().items.length;
      },
    }),
    { name: 'cart-storage' }
  )
);