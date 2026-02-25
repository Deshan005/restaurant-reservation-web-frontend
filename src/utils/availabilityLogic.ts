import type { Reservation } from "../types/reservation";
import { MAX_CAPACITY } from "../data/availability";

export function isSlotAvailable(
  reservations: Reservation[],
  date: string,
  time: string,
  guests: number
): boolean {
  const totalGuests = reservations
    .filter((r) => r.date === date && r.time === time)
    .reduce((sum, r) => sum + r.guests, 0);

  return totalGuests + guests <= MAX_CAPACITY;
}