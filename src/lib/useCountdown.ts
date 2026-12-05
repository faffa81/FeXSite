import { useEffect, useState } from "react";

export type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  unlocked: boolean;
};

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

function read(target: number): Countdown {
  const remaining = target - Date.now();

  if (remaining <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, unlocked: true };
  }

  return {
    days: Math.floor(remaining / DAY),
    hours: Math.floor((remaining % DAY) / HOUR),
    minutes: Math.floor((remaining % HOUR) / MINUTE),
    seconds: Math.floor((remaining % MINUTE) / SECOND),
    unlocked: false,
  };
}

const pad = (value: number): string => String(value).padStart(2, "0");

export function formatCountdown(countdown: Countdown): string {
  return `${countdown.days}d ${pad(countdown.hours)}h ${pad(countdown.minutes)}m ${pad(countdown.seconds)}s`;
}

/** Ticks once a second and flips `unlocked` the moment the target passes. */
export function useCountdown(target: number): Countdown {
  const [value, setValue] = useState<Countdown>(() => read(target));

  useEffect(() => {
    setValue(read(target));
    const timer = window.setInterval(() => setValue(read(target)), SECOND);
    return () => window.clearInterval(timer);
  }, [target]);

  return value;
}
