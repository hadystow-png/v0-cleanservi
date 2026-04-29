// Backwards-compatible shim. Booking state is now managed by AppContext.
export { AppProvider as BookingProvider, useBooking } from './AppContext';
export type { BookingState } from './AppContext';
