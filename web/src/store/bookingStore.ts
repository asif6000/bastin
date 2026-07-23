import { create } from 'zustand';

interface BookingFilter {
  status?: string;
  date_from?: string;
  date_to?: string;
  employee_id?: string;
  search?: string;
  page?: number;
  limit?: number;
}

interface BookingState {
  filters: BookingFilter;
  selectedBookingId: string | null;
  setFilters: (filters: Partial<BookingFilter>) => void;
  resetFilters: () => void;
  setSelectedBooking: (id: string | null) => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  filters: { page: 1, limit: 10 },
  selectedBookingId: null,
  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),
  resetFilters: () =>
    set({
      filters: { page: 1, limit: 10 },
    }),
  setSelectedBooking: (id) => set({ selectedBookingId: id }),
}));