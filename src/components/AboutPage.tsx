import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";
import { EddyrusMediaMark, MegaphoneArt } from "./Marks";
import photo from "../assets/photos/edison.webp";
import nacosLogo from "../assets/logos/nacos-sticker.webp";
import oauLogo from "../assets/logos/oau-sticker.webp";
import testflowIcon from "../assets/logos/testflow-icon.webp";
import iphoneFrame from "../assets/iphone-frame.webp";
import mediaChannel from "../assets/eddyrus-media-channel.webp";
import testflowHome from "../assets/screens/testflow-home.webp";
import testflowSubjects from "../assets/screens/testflow-subjects.webp";
import testflowProfile from "../assets/screens/testflow-profile.webp";
import { about, movementLink, socials, type Service } from "../content/profile";

type Props = { open: boolean; onClose: () => void };

// Logos for the list. Eddyrus Media uses its drawn mark.
const SERVICE_LOGOS: Partial<Record<Service["icon"], string>> = {
  testflow: testflowIcon,
  nacos: nacosLogo,
  rep: oauLogo,
};

const whatsapp = socials.find((social) => social.kind === "whatsapp")?.url ?? movementLink;

// pixelwrld.co's collab page: a full-screen sheet that springs up from below the screen
// and slides back down on close. The home page stays underneath.
export function AboutPage({ open, onClose }: Props) {
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);
  const [slide, setSlide] = useState(0);
  const sheet = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Mount first in the closed position, then open so the slide-up runs.
  useEffect(() => {
    if (open) setMounted(true);
    else setShown(false);
  }, [open]);

  useEffect(() => {
    if (!open || !mounted) return;
    sheet.current?.getBoundingClientRect(); // commit the closed position before opening
    setShown(true);
  }, [open, mounted]);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    scroller.current?.scrollTo({ top: 0 });
    closeButton.current?.focus({ preventScroll: true });
    document.documentElement.classList.add("is-locked");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("is-locked");
      opener?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  if (!mounted) return null;

  const step = (by: number) => setSlide((current) => (current + by + about.slides.length) % about.slides.length);

  return (
    <div
      ref={sheet}
      className={`page${shown ? " is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-title"
      onTransitionEnd={(event) => {
        if (event.target === sheet.current && event.propertyName === "transform" && !open) setMounted(false);
      }}
    >
      <button ref={closeButton} type="button" className="page-close" onClick={onClose} aria-label="Close">
        <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={2.4} />
      </button>

      <div ref={scroller} className="page-scroll">
        <header className="page-hero">
          <div className="page-avatar">
            <img className="page-avatar-photo" src={photo} alt="" width={640} height={758} />
            <img className="page-avatar-badge" src={nacosLogo} alt="NACOS" width={192} height={192} />
          </div>
          <h1 id="about-title">{about.headline}</h1>
          <a className="page-button page-button--blue" href={movementLink} target="_blank" rel="noreferrer">
            {about.cta}
          </a>
        </header>

        <section className="page-show" aria-label="Projects">
          <div className="page-show-stage">
            {about.slides.map((item, index) => (
              <div key={item.kind} className={`page-slide page-slide--${item.kind}`} aria-hidden={index !== slide}>
                {item.kind === "testflow" ? <TestflowScreen /> : <MediaScreen />}
              </div>
            ))}
            <button type="button" className="page-arrow page-arrow--prev" onClick={() => step(-1)} aria-label="Previous project">
              <HugeiconsIcon icon={ArrowLeft01Icon} size={22} strokeWidth={1.6} />
            </button>
            <button type="button" className="page-arrow page-arrow--next" onClick={() => step(1)} aria-label="Next project">
              <HugeiconsIcon icon={ArrowRight01Icon} size={22} strokeWidth={1.6} />
            </button>
          </div>
          <p className="page-caption" aria-live="polite">
            {about.slides[slide]?.caption}
          </p>
        </section>

        <section className="page-section">
          <h2>{about.build.title}</h2>
          <div className="page-columns">
            <p>{about.build.left}</p>
            <p>{about.build.right}</p>
          </div>
        </section>

        <section className="page-section">
          <h2>{about.serve.title}</h2>
          <p className="page-lede">{about.serve.body}</p>
          <ul className="page-list">
            {about.serve.items.map((item) => (
              <li key={item.title}>
                <span className={`page-list-icon page-list-icon--${item.icon}`}>
                  {SERVICE_LOGOS[item.icon] ? (
                  <img src={SERVICE_LOGOS[item.icon]} alt="" width={128} height={128} />
                ) : (
                  <EddyrusMediaMark size={40} />
                )}
                </span>
                <span>
                  <strong>{item.title}</strong>
                  <span>{item.note}</span>
                </span>
              </li>
            ))}
          </ul>
          <a className="page-button page-button--gray" href={whatsapp} target="_blank" rel="noreferrer">
            {about.serve.button}
          </a>
        </section>

        <section className="page-section">
          <h2>{about.story.title}</h2>
          <div className="page-columns">
            <p>{about.story.left}</p>
            <p>{about.story.right}</p>
          </div>
        </section>

        <section className="page-connect">
          <MegaphoneArt size={72} className="page-connect-art" />
          <h2>{about.connect.title}</h2>
          <p>{about.connect.body}</p>
          <a className="page-button page-button--blue" href={movementLink} target="_blank" rel="noreferrer">
            {about.cta}
          </a>
        </section>

        <footer className="page-end">
          <p>{about.location}</p>
          <p className="page-signoff">
            {about.signoff[0]}
            <br />
            {about.signoff[1]}
          </p>
        </footer>
      </div>
    </div>
  );
}

// Placeholder screens until Edison sends real screenshots.
// TestFlow: three real app screens, the middle one in front.
function TestflowScreen() {
  return (
    <div className="phones" aria-hidden="true">
      <Phone shot={testflowSubjects} theme="light" className="phone--side" />
      <Phone shot={testflowHome} theme="light" className="phone--front" />
      <Phone shot={testflowProfile} theme="light" className="phone--side" />
    </div>
  );
}

function MediaScreen() {
  return <Phone shot={mediaChannel} theme="dark" />;
}

// A real screenshot inside an iPhone frame (Lumo's: its screen area is see-through,
// 5.32% in from the sides and 2.5% from top and bottom), with an iOS status bar on top.
function Phone({ shot, theme, className }: { shot: string; theme: "light" | "dark"; className?: string }) {
  return (
    <div className={`iphone iphone--${theme}${className ? ` ${className}` : ""}`}>
      <div className="iphone-screen">
        <div className="ios-bar">
          <span>9:41</span>
          <span className="ios-bar-right">
            <svg viewBox="0 0 19 12" aria-hidden="true"><rect x="0" y="8" width="3.4" height="4" rx="1" /><rect x="5" y="5.5" width="3.4" height="6.5" rx="1" /><rect x="10" y="3" width="3.4" height="9" rx="1" /><rect x="15" y="0" width="3.4" height="12" rx="1" /></svg>
            <svg viewBox="0 0 17 12" aria-hidden="true"><path d="M8.5 2.6c2.3 0 4.4.9 6 2.4l1.2-1.2A10.2 10.2 0 0 0 8.5.9 10.2 10.2 0 0 0 1.3 3.8L2.5 5a8.5 8.5 0 0 1 6-2.4Zm0 3.4c1.4 0 2.6.5 3.6 1.4l1.2-1.2A6.8 6.8 0 0 0 8.5 4.3 6.8 6.8 0 0 0 3.7 6.2l1.2 1.2c1-.9 2.2-1.4 3.6-1.4Zm0 3.4c-.5 0-1 .2-1.3.5L8.5 11.2l1.3-1.3c-.3-.3-.8-.5-1.3-.5Z" /></svg>
            <svg viewBox="0 0 27 13" aria-hidden="true"><rect x=".5" y=".5" width="23" height="12" rx="3.6" fill="none" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="20" height="9" rx="2.2" /><path d="M25 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" opacity=".45" /></svg>
          </span>
        </div>
        <img className="iphone-shot" src={shot} alt="" draggable={false} />
        <span className="ios-home" />
      </div>
      <img className="iphone-frame" src={iphoneFrame} alt="" draggable={false} />
    </div>
  );
}
