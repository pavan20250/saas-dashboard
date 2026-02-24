/**
 * Simulates async delay. Used by services to mimic network latency.
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Simulates random failure for testing error states.
 * @param failureRate 0-1, probability of throwing
 */
export function maybeFail(failureRate: number, message = "Simulated error"): void {
  if (Math.random() < failureRate) {
    throw new Error(message);
  }
}
