import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon, NewTwitterIcon, TiktokIcon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { footerNote, socials, type SocialKind } from "../content/profile";

const ICONS: Record<SocialKind, typeof WhatsappIcon> = {
  whatsapp: WhatsappIcon,
  x: NewTwitterIcon,
  tiktok: TiktokIcon,
};

// pixelwrld.co's bottom pill: a 66 x 29 "..." that grows upward into the links panel.
// Desktop opens on hover, phones on tap.
export function BottomNav() {
  const [open, setOpen] = useState(false);
  const dock = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onDown = (event: PointerEvent) => {
      if (dock.current && !dock.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <nav ref={dock} className={`dock${open ? " is-open" : ""}`} aria-label="Links">
      <div className="dock-pill">
        <button
          type="button"
          className="dock-dots"
          aria-expanded={open}
          aria-controls="dock-links"
          aria-label="Show links"
          onClick={() => setOpen(true)}
        >
          <i />
          <i />
          <i />
        </button>

        <div className="dock-panel" id="dock-links">
          <ul>
            {socials.map((social) => (
              <li key={social.kind}>
                <a href={social.url} target="_blank" rel="noreferrer">
                  <span className={`dock-icon dock-icon--${social.kind}`}>
                    <HugeiconsIcon icon={ICONS[social.kind]} size={20} strokeWidth={1.8} />
                  </span>
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="dock-note">{footerNote}</p>
        </div>

        <button type="button" className="dock-close" onClick={() => setOpen(false)} aria-label="Close links">
          <HugeiconsIcon icon={Cancel01Icon} size={12} strokeWidth={2.4} />
        </button>
      </div>
    </nav>
  );
}
