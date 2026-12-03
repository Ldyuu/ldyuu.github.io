"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNotify } from "./feedback";

const TONES = [820, 1380] as const;
const LENGTH = 0.13;
const PEAK = 0.02;
const QUIET = 0.0001;

function chime(context: AudioContext) {
  const start = context.currentTime;
  const envelope = context.createGain();
  envelope.gain.setValueAtTime(PEAK, start);
  envelope.gain.exponentialRampToValueAtTime(QUIET, start + LENGTH);
  envelope.connect(context.destination);

  for (const frequency of TONES) {
    const oscillator = context.createOscillator();
    oscillator.frequency.value = frequency;
    oscillator.connect(envelope);
    oscillator.start(start);
    oscillator.stop(start + LENGTH);
  }
}

export function SoundToggle() {
  const [enabled, setEnabled] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const notify = useNotify();

  useEffect(() => {
    if (!enabled) return;
    const play = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest("a, button");
      if (target && target !== button.current && audio.current?.state === "running") chime(audio.current);
    };
    document.addEventListener("click", play);
    return () => document.removeEventListener("click", play);
  }, [enabled]);

  async function toggle() {
    if (enabled) {
      setEnabled(false);
      return;
    }
    try {
      audio.current ??= new AudioContext();
      await audio.current.resume();
      chime(audio.current);
      setEnabled(true);
    } catch (error) {
      console.error("Terminal audio could not be started", error);
      notify({ message: "浏览器未能启动终端音效。", error: true });
    }
  }

  return (
    <button ref={button} className="icon-button sound-toggle" type="button" aria-pressed={enabled} aria-label="终端音效"
      title={enabled ? "关闭终端音效" : "开启终端音效"} onClick={toggle}>
      {enabled ? <Volume2 size={17} /> : <VolumeX size={17} />}
    </button>
  );
}
