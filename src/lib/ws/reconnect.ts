interface ReconnectOptions {
  maxAttempts: number;
  baseDelayMs: number;
  maxDelayMs: number;
}

export interface ReconnectStrategy {
  attempt: (callback: () => void) => void;
  reset: () => void;
  getAttempt: () => number;
}

export function createReconnectStrategy(
  options: ReconnectOptions
): ReconnectStrategy {
  let attempt = 0;
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  function calculateDelay(): number {
    const exponential = Math.min(
      options.baseDelayMs * Math.pow(2, attempt),
      options.maxDelayMs
    );
    // Add jitter: +/- 25%
    const jitter = exponential * 0.25 * (Math.random() * 2 - 1);
    return Math.floor(exponential + jitter);
  }

  return {
    attempt(callback: () => void) {
      if (attempt >= options.maxAttempts) {
        console.error(
          `[WS] Max reconnection attempts reached (${options.maxAttempts})`
        );
        return;
      }

      const delay = calculateDelay();
      console.log(
        `[WS] Reconnecting in ${delay}ms (attempt ${attempt + 1}/${options.maxAttempts})`
      );

      timeoutId = setTimeout(() => {
        attempt++;
        callback();
      }, delay);
    },

    reset() {
      attempt = 0;
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
    },

    getAttempt: () => attempt,
  };
}
