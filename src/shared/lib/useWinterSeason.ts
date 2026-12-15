import { useEffect, useState } from 'react';

export function isWinter(date: Date) {
  const month = date.getMonth();
  return month === 11 || month === 0 || month === 1;
}

// Use the visitor's local calendar, including February 29 in leap years.
export function useWinterSeason() {
  const [winter, setWinter] = useState(() => isWinter(new Date()));

  useEffect(() => {
    const refresh = () => setWinter(isWinter(new Date()));
    const timer = window.setInterval(refresh, 60_000);
    window.addEventListener('focus', refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', refresh);
    };
  }, []);

  return winter;
}
