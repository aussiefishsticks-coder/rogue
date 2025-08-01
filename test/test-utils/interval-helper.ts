/** An array of pending timeouts and intervals to clear on test end. */
const allTimeouts: NodeJS.Timeout[] = [];

/**
 * Set a temporary timeout that will be cleared upon test end.
 * @param args - The arguments to the original function
 * @returns The newly created timeout
 */
export function setTempTimeout<TArgs extends any[]>(
  ...args: Parameters<typeof setTimeout<TArgs>>
): ReturnType<typeof setTimeout<TArgs>>;
export function setTempTimeout(...args: Parameters<typeof setTimeout>): ReturnType<typeof setTimeout>;
export function setTempTimeout(...args: Parameters<typeof setTimeout>): ReturnType<typeof setTimeout> {
  const timeout = global.setTimeout(...args);
  allTimeouts.push(timeout);
  return timeout;
}

/**
 * Set a temporary interval that will be cleared upon test end.
 * @param args - The arguments to the original function
 * @returns The newly created interval
 */
export function setTempInterval<TArgs extends any[]>(
  ...args: Parameters<typeof setInterval<TArgs>>
): ReturnType<typeof setInterval<TArgs>>;
export function setTempInterval(...args: Parameters<typeof setInterval>): ReturnType<typeof setInterval>;
export function setTempInterval(...args: Parameters<typeof setInterval>): ReturnType<typeof setInterval> {
  const interval = global.setInterval(...args);
  allTimeouts.push(interval);
  return interval;
}

/** Clear all lingering timeouts on test end. */
export function clearAllTimeouts() {
  // NB: The absolute WORST CASE SCENARIO for this is us clearing a timeout twice in a row
  // (behavior which MDN web docs has certified to be a no-op)
  for (const timeout of allTimeouts) {
    // clearTimeout works on both intervals and timeouts
    clearTimeout(timeout);
  }
  allTimeouts.splice(0);
}
