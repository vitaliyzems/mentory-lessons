export const validateSeats = (seats: string) => {
  if (!seats.trim() || Number(seats) < 0 || !Number.isInteger(Number(seats))) {
    return false;
  }
  return true;
};
