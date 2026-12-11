import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { VolumeHighIcon, VolumeOffIcon } from "@hugeicons/core-free-icons";
import song from "../assets/audio/chill-lofi.m4a";

// Soft lo-fi in the background ("Chill lofi inspired" by omfgdude, CC0).
// Browsers block sound until the visitor interacts, so it starts on the first tap,
// click or key press anywhere. Nothing downloads before that. The button turns it
// off and on, and the choice is remembered. The file itself is mixed quiet, because
// iPhones ignore volume set from code.
const STORAGE_KEY = "music";
const VOLUME = 0.6;

export function BackgroundMusic() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);

  const getAudio = () => {
    if (!audio.current) {
      const el = new Audio(song);
      el.loop = true;
      el.preload = "auto";
      el.volume = 0;
      audio.current = el;
    }
    return audio.current;
  };

  const start = () => {
    const el = getAudio();
    el.play()
      .then(() => {
        setPlaying(true);
        fadeTo(el, VOLUME);
      })
      .catch(() => setPlaying(false));
  };

  const stop = () => {
    const el = audio.current;
    setPlaying(false);
    if (el) fadeTo(el, 0, () => el.pause());
  };

  // First interaction anywhere starts the music, unless the visitor turned it off before.
  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) === "off") return;
    const begin = (event: Event) => {
      if (button.current?.contains(event.target as Node)) return;
      remove();
      start();
    };
    const remove = () => {
      window.removeEventListener("pointerdown", begin);
      window.removeEventListener("keydown", begin);
    };
    window.addEventListener("pointerdown", begin);
    window.addEventListener("keydown", begin);
    return remove;
  }, []);

  // Pause while the tab is hidden, pick up again when it comes back.
  useEffect(() => {
    const onVisibility = () => {
      const el = audio.current;
      if (!el || !playing) return;
      if (document.hidden) el.pause();
      else void el.play().catch(() => setPlaying(false));
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [playing]);

  useEffect(() => () => audio.current?.pause(), []);

  const toggle = () => {
    if (playing) {
      localStorage.setItem(STORAGE_KEY, "off");
      stop();
    } else {
      localStorage.removeItem(STORAGE_KEY);
      start();
    }
  };

  return (
    <button
      ref={button}
      type="button"
      className={`music${playing ? " is-playing" : ""}`}
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? "Turn music off" : "Turn music on"}
    >
      <HugeiconsIcon icon={playing ? VolumeHighIcon : VolumeOffIcon} size={18} strokeWidth={1.8} />
    </button>
  );
}

// Smooth volume change over about a second (ignored on iPhones, which is fine).
// A newer fade cancels an older one, so a quick off-then-on never ends paused.
const fades = new WeakMap<HTMLAudioElement, number>();

function fadeTo(el: HTMLAudioElement, target: number, done?: () => void) {
  const id = (fades.get(el) ?? 0) + 1;
  fades.set(el, id);
  const from = el.volume;
  const startTime = performance.now();
  const duration = 1000;
  const step = (now: number) => {
    if (fades.get(el) !== id) return;
    const t = Math.min(1, (now - startTime) / duration);
    el.volume = from + (target - from) * t;
    if (t < 1) requestAnimationFrame(step);
    else done?.();
  };
  requestAnimationFrame(step);
}
