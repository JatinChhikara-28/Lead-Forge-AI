"use client";

import { useEffect, useState } from "react";

/**
 * Returns a debounced value after the specified delay.
 *
 * Example:
 * const debouncedQuery = useDebounce(query, 300);
 */
export function useDebounce<T>(
  value: T,
  delay = 300,
): T {
  const [debouncedValue, setDebouncedValue] =
    useState(value);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      window.clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}