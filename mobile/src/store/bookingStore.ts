import { create } from 'zustand';
import { Booking } from '../types';

interface BookingState {
  activeBooking: Booking | null;
  recentBookings: Booking[];
  setActiveBooking: (booking: Booking | null) => void;
  setRecentBookings: (bookings: Booking[]) => void;
  addRecentBooking: (booking: Booking) => void;
  updateBooking: (id: string, updates: Partial<Booking>) => void;
}

export const useBookingStore = create<BookingState>()((set) => ({
  activeBooking: null,
  recentBookings: [],
  setActiveBooking: (booking) => set({ activeBooking: booking }),
  setRecentBookings: (bookings) => set({ recentBookings: bookings }),
  addRecentBooking: (booking) =>
    set((state) => ({
      recentBookings: [booking, ...state.recentBookings].slice(0, 10),
    })),
  updateBooking: (id, updates) =>
    set((state) => ({
      activeBooking:
        state.activeBooking?.id === id
          ? { ...state.activeBooking, ...updates }
          : state.activeBooking,
      recentBookings: state.recentBookings.map((b) =>
        b.id === id ? { ...b, ...updates } : b
      ),
    })),
}));