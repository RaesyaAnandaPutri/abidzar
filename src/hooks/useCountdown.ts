import { useEffect, useMemo, useState } from "react";

export interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isConfigured: boolean;
  isPast: boolean;
}

/**
 * Real-time countdown hook driven by a single ISO event date from configuration.
 */
export function useCountdown(eventDate: string): CountdownValues {
  const targetTimestamp = useMemo(() => {
    if (!eventDate) return null;
    const parsed = new Date(eventDate).getTime();
    return Number.isNaN(parsed) ? null : parsed;
  }, [eventDate]);

  const compute = (): CountdownValues => {
    if (targetTimestamp === null) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isConfigured: false,
        isPast: false,
      };
    }

    const diff = targetTimestamp - Date.now();
    if (diff <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isConfigured: true,
        isPast: true,
      };
    }

    return {
      days: Math.floor(diff / 86_400_000),
      hours: Math.floor((diff / 3_600_000) % 24),
      minutes: Math.floor((diff / 60_000) % 60),
      seconds: Math.floor((diff / 1_000) % 60),
      isConfigured: true,
      isPast: false,
    };
  };

  const [values, setValues] = useState<CountdownValues>(compute);

  useEffect(() => {
    setValues(compute());
    if (targetTimestamp === null) return;

    const timer = window.setInterval(() => {
      setValues(compute());
    }, 1000);

    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetTimestamp]);

  return values;
}
