import { BUSINESS_HOURS, type BusinessDayHours } from "../config";

const WEEKDAY_INDEX: Record<string, number> = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
};

interface BusinessHoursConfig {
  readonly timeZone: string;
  readonly weekly: readonly BusinessDayHours[];
}

interface BusinessStatus {
  readonly isOpen: boolean;
  readonly label: string;
  readonly detail: string;
  readonly compact: string;
}

function getTimeParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return {
    weekday: value("weekday"),
    minutes: Number(value("hour")) * 60 + Number(value("minute")),
  };
}

function parseTime(value: string) {
  const [hour = "0", minute = "0"] = value.split(":");
  return Number(hour) * 60 + Number(minute);
}

function formatTime(value: string) {
  const [hourRaw = "0", minute = "0"] = value.split(":");
  const hour = Number(hourRaw);
  const suffix = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minute.padStart(2, "0")} ${suffix}`;
}

function openingLabel(offset: number, day: BusinessDayHours) {
  const time = formatTime(day.open);
  if (offset === 0) return `opens at ${time}`;
  if (offset === 1) return `opens tomorrow at ${time}`;
  return `opens ${day.label.slice(0, 3)} at ${time}`;
}

export function getBusinessStatus(
  now = new Date(),
  config: BusinessHoursConfig = BUSINESS_HOURS
): BusinessStatus {
  const { weekday, minutes } = getTimeParts(now, config.timeZone);
  const todayIndex = WEEKDAY_INDEX[weekday] ?? 0;
  const today = config.weekly[todayIndex];

  if (today && !today.closed) {
    const openMinutes = parseTime(today.open);
    const closeMinutes = parseTime(today.close);
    const closesAfterMidnight = closeMinutes <= openMinutes;
    const isOpen = closesAfterMidnight
      ? minutes >= openMinutes || minutes < closeMinutes
      : minutes >= openMinutes && minutes < closeMinutes;

    if (isOpen) {
      const detail = `until ${formatTime(today.close)}`;
      return {
        isOpen: true,
        label: "Open now",
        detail,
        compact: `Open now - ${detail}`,
      };
    }
  }

  for (let offset = 0; offset < 8; offset += 1) {
    const day = config.weekly[(todayIndex + offset) % config.weekly.length];
    if (!day || day.closed) continue;
    if (offset === 0 && minutes >= parseTime(day.open)) continue;
    const detail = openingLabel(offset, day);
    return {
      isOpen: false,
      label: "Closed",
      detail,
      compact: `Closed - ${detail}`,
    };
  }

  return {
    isOpen: false,
    label: "Closed",
    detail: "hours unavailable",
    compact: "Closed - hours unavailable",
  };
}
