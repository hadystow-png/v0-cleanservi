import React, { createContext, useContext, useState } from 'react';

export interface BookingState {
  step: number;
  address: string;
  date: string;
  time: string;
  cleanerId: string;
  service: string;
  price: number;
}

interface BookingContextType {
  booking: BookingState;
  updateBooking: (updates: Partial<BookingState>) => void;
  nextStep: () => void;
  previousStep: () => void;
  resetBooking: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

const INITIAL_BOOKING: BookingState = {
  step: 1,
  address: '',
  date: '',
  time: '',
  cleanerId: '',
  service: '',
  price: 0,
};

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [booking, setBooking] = useState<BookingState>(INITIAL_BOOKING);

  const updateBooking = (updates: Partial<BookingState>) => {
    setBooking((prev) => ({ ...prev, ...updates }));
  };

  const nextStep = () => {
    if (booking.step < 4) {
      setBooking((prev) => ({ ...prev, step: prev.step + 1 }));
    }
  };

  const previousStep = () => {
    if (booking.step > 1) {
      setBooking((prev) => ({ ...prev, step: prev.step - 1 }));
    }
  };

  const resetBooking = () => {
    setBooking(INITIAL_BOOKING);
  };

  return (
    <BookingContext.Provider value={{ booking, updateBooking, nextStep, previousStep, resetBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within BookingProvider');
  }
  return context;
}
