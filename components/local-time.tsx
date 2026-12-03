"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/profile";

const TICK_INTERVAL = 1000;
const localClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: profile.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(localClock.format(new Date()));
    update();
    const interval = window.setInterval(update, TICK_INTERVAL);
    return () => window.clearInterval(interval);
  }, []);
  return <span className="mono location-time" aria-label={`上海当地时间 ${time}`}>{profile.location}<span aria-hidden="true"> / </span>{time && <time dateTime={time}>{time}</time>}</span>;
}
