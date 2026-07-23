import { create } from 'zustand';
import { Service, AddOn, BookingAddOn, Coupon, Address } from '../types';

interface CartItem {
  service: Service;
  addOns: BookingAddOn[];
  quantity: number;
}

interface CartState {
  items: CartItem[];
  selectedAddress: Address | null;
  selectedCoupon: Coupon | null;
  scheduledDate: string | null;
  scheduledTime: string | null;
  notes: string;
  addItem: (service: Service) => void;
  removeItem: (serviceId: string) => void;
  addAddOn: (addOn: AddOn, quantity?: number) => void;
  removeAddOn: (addOnId: string) => void;
  updateAddOnQuantity: (addOnId: string, quantity: number) => void;
  setAddress: (address: Address | null) => void;
  setCoupon: (coupon: Coupon | null) => void;
  setSchedule: (date: string | null, time: string | null) => void;
  setNotes: (notes: string) => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getAddOnsTotal: () => number;
  getCouponDiscount: () => number;
  getTaxAmount: () => number;
  getTotal: () => number;
}

export const useCartStore = create<CartState>()((set, get) => ({
  items: [],
  selectedAddress: null,
  selectedCoupon: null,
  scheduledDate: null,
  scheduledTime: null,
  notes: '',

  addItem: (service: Service) =>
    set({ items: [{ service, addOns: [], quantity: 1 }] }),

  removeItem: () => set({ items: [] }),

  addAddOn: (addOn: AddOn, quantity = 1) =>
    set((state) => {
      const updated = state.items.map((item) => {
        const existing = item.addOns.find((a) => a.addOnId === addOn.id);
        if (existing) {
          return {
            ...item,
            addOns: item.addOns.map((a) =>
              a.addOnId === addOn.id
                ? { ...a, quantity: a.quantity + quantity }
                : a
            ),
          };
        }
        return {
          ...item,
          addOns: [
            ...item.addOns,
            {
              id: `ba-${Date.now()}`,
              addOnId: addOn.id,
              name: addOn.name,
              price: addOn.price,
              quantity,
            },
          ],
        };
      });
      return { items: updated };
    }),

  removeAddOn: (addOnId: string) =>
    set((state) => ({
      items: state.items.map((item) => ({
        ...item,
        addOns: item.addOns.filter((a) => a.addOnId !== addOnId),
      })),
    })),

  updateAddOnQuantity: (addOnId: string, quantity: number) =>
    set((state) => ({
      items: state.items.map((item) => ({
        ...item,
        addOns: quantity <= 0
          ? item.addOns.filter((a) => a.addOnId !== addOnId)
          : item.addOns.map((a) =>
              a.addOnId === addOnId ? { ...a, quantity } : a
            ),
      })),
    })),

  setAddress: (address) => set({ selectedAddress: address }),
  setCoupon: (coupon) => set({ selectedCoupon: coupon }),
  setSchedule: (date, time) => set({ scheduledDate: date, scheduledTime: time }),
  setNotes: (notes) => set({ notes }),
  clearCart: () =>
    set({
      items: [],
      selectedAddress: null,
      selectedCoupon: null,
      scheduledDate: null,
      scheduledTime: null,
      notes: '',
    }),

  getSubtotal: () => {
    const { items } = get();
    return items.reduce((sum, item) => sum + item.service.basePrice * item.quantity, 0);
  },

  getAddOnsTotal: () => {
    const { items } = get();
    return items.reduce(
      (sum, item) =>
        sum + item.addOns.reduce((s, a) => s + a.price * a.quantity, 0),
      0
    );
  },

  getCouponDiscount: () => {
    const { selectedCoupon } = get();
    if (!selectedCoupon) return 0;
    const subtotal = get().getSubtotal() + get().getAddOnsTotal();
    if (subtotal < selectedCoupon.minOrderAmount) return 0;
    if (selectedCoupon.discountType === 'percentage') {
      const discount = (subtotal * selectedCoupon.discountValue) / 100;
      return selectedCoupon.maxDiscountAmount
        ? Math.min(discount, selectedCoupon.maxDiscountAmount)
        : discount;
    }
    return selectedCoupon.discountValue;
  },

  getTaxAmount: () => {
    const subtotal = get().getSubtotal() + get().getAddOnsTotal();
    const discount = get().getCouponDiscount();
    return Math.round((subtotal - discount) * 0.18 * 100) / 100;
  },

  getTotal: () => {
    const subtotal = get().getSubtotal() + get().getAddOnsTotal();
    const discount = get().getCouponDiscount();
    const tax = get().getTaxAmount();
    return Math.max(0, subtotal - discount + tax);
  },
}));