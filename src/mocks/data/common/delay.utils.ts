// Delay utility for simulating network latency
export const delay = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// Random delay between min and max
export const randomDelay = (min: number = 100, max: number = 2000): Promise<void> => {
  const randomMs = Math.floor(Math.random() * (max - min + 1)) + min;
  return delay(randomMs);
};

// Progressive delay based on attempt count
export const progressiveDelay = (attempt: number, baseDelay: number = 1000): Promise<void> => {
  const delayMs = baseDelay * Math.pow(2, attempt - 1);
  return delay(Math.min(delayMs, 10000)); // Cap at 10 seconds
};
