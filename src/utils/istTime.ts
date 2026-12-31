export interface ISTCountdownState {
  isPastMidnight: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMsRemaining: number;
  istClockString: string;
  istDateString: string;
  daysInNewYear: number;
}

/**
 * Computes exact countdown against an explicit IST target ISO timestamp
 * (e.g. "2027-01-01T00:00:00+05:30") regardless of the visitor's timezone.
 */
export function getISTCountdown(targetIsoIST: string): ISTCountdownState {
  const now = new Date();
  const targetMs = new Date(targetIsoIST).getTime();
  const diff = targetMs - now.getTime();

  const istClockString = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  })
    .format(now)
    .toUpperCase();

  const istDateString = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(now);

  if (diff <= 0) {
    const elapsedDays = Math.floor(Math.abs(diff) / (1000 * 60 * 60 * 24)) + 1;
    return {
      isPastMidnight: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalMsRemaining: 0,
      istClockString,
      istDateString,
      daysInNewYear: elapsedDays,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    isPastMidnight: false,
    days,
    hours,
    minutes,
    seconds,
    totalMsRemaining: diff,
    istClockString,
    istDateString,
    daysInNewYear: 0,
  };
}

/**
 * Calculates live relationship elapsed duration from start date (YYYY-MM-DD) in IST.
 */
export function getRelationshipDuration(startDate: string) {
  const normalized = startDate.includes('T') ? startDate : `${startDate}T00:00:00+05:30`;
  const startMs = new Date(normalized).getTime();
  const nowMs = Date.now();
  const diff = Math.max(0, nowMs - startMs);

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor(totalSeconds / 60);
  const remHours = Math.floor((totalSeconds % 86400) / 3600);
  const remMinutes = Math.floor((totalSeconds % 3600) / 60);
  const remSeconds = totalSeconds % 60;

  return {
    days: Math.max(1, days),
    hours,
    minutes,
    totalSeconds,
    remHours,
    remMinutes,
    remSeconds,
  };
}

export function pad2(n: number): string {
  return String(Math.max(0, n)).padStart(2, '0');
}
