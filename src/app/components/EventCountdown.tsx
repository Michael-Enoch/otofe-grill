import { useEffect, useState } from "react";
import type { EventStatus } from "../data/eventConfig";

interface CountdownValue {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  hasEnded: boolean;
}

interface EventCountdownProps {
  eventDate: string;
  status: EventStatus;
}

const EMPTY_COUNTDOWN: CountdownValue = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  hasEnded: false,
};

export function getCountdownValue(eventDate: string, now = Date.now()): CountdownValue {
  const target = Date.parse(eventDate);
  if (!Number.isFinite(target)) return { ...EMPTY_COUNTDOWN, hasEnded: true };

  const distance = target - now;
  if (distance <= 0) return { ...EMPTY_COUNTDOWN, hasEnded: true };

  return {
    days: Math.floor(distance / 86_400_000),
    hours: Math.floor((distance / 3_600_000) % 24),
    minutes: Math.floor((distance / 60_000) % 60),
    seconds: Math.floor((distance / 1_000) % 60),
    hasEnded: false,
  };
}

const COUNTDOWN_UNITS: readonly [keyof Omit<CountdownValue, "hasEnded">, string][] = [
  ["days", "Days"],
  ["hours", "Hours"],
  ["minutes", "Minutes"],
  ["seconds", "Seconds"],
];

export function EventCountdown({ eventDate, status }: EventCountdownProps) {
  const [countdown, setCountdown] = useState<CountdownValue>(() =>
    status === "upcoming" ? getCountdownValue(eventDate) : EMPTY_COUNTDOWN
  );

  useEffect(() => {
    if (status !== "upcoming") {
      setCountdown({ ...EMPTY_COUNTDOWN, hasEnded: status === "ended" });
      return;
    }

    const interval = window.setInterval(() => {
      const next = getCountdownValue(eventDate);
      setCountdown(next);
      if (next.hasEnded) window.clearInterval(interval);
    }, 1_000);
    setCountdown(getCountdownValue(eventDate));
    return () => window.clearInterval(interval);
  }, [eventDate, status]);

  if (status === "ended" || countdown.hasEnded) {
    return (
      <p className="border-y border-[#C58B42]/35 py-8 text-center text-sm leading-7 text-[#BDB0A3]">
        This experience has ended. Follow Otofe Grill for the next one.
      </p>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3" aria-label="Countdown to Otofe Grill Night">
        {COUNTDOWN_UNITS.map(([key, label]) => (
          <div key={key} className="flex min-h-28 flex-col items-center justify-center border border-[#C58B42]/75 px-2 py-4 text-center sm:min-h-36">
            <span className="text-4xl tabular-nums text-[#D7A45E] sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
              {String(countdown[key]).padStart(2, "0")}
            </span>
            <span className="mt-2 text-[10px] uppercase tracking-[0.14em] text-[#D1C5B7] sm:text-xs">{label}</span>
          </div>
        ))}
      </div>
      {status === "coming-soon" ? (
        <p className="mt-4 text-center text-xs uppercase tracking-[0.14em] text-[#786C61]">Countdown begins when the event date is confirmed.</p>
      ) : null}
    </div>
  );
}

