import eddyrusMediaLogo from "../assets/logos/eddyrus-media.webp";

type MarkProps = { size?: number; className?: string };

// Eddyrus Media's official logo (white background), shown in small round spots.
export function EddyrusMediaMark({ size = 32, className }: MarkProps) {
  return (
    <img
      className={`media-logo${className ? ` ${className}` : ""}`}
      src={eddyrusMediaLogo}
      alt=""
      width={size}
      height={size}
    />
  );
}

// A small drawn megaphone for the "Let's connect" card (public relations, the PRO run).
export function MegaphoneArt({ size = 64, className }: MarkProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="mega-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5aa9ff" />
          <stop offset="1" stopColor="#0a6cf0" />
        </linearGradient>
        <linearGradient id="mega-bell" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c9e1ff" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
      </defs>
      {/* handle and back cap */}
      <path d="M20.5 36.5l3.6 12.2a3 3 0 0 0 2.9 2.2h2.4a2 2 0 0 0 1.9-2.6L28 38.4z" fill="#1d2b45" />
      <rect x="6.5" y="23" width="11" height="17" rx="4.5" fill="#1d2b45" />
      <rect x="8.5" y="25" width="3" height="13" rx="1.5" fill="#fff" fillOpacity="0.18" />
      {/* cone */}
      <path d="M15 23.5L40.5 10.5c1.6-.8 3.5.4 3.5 2.2v38.6c0 1.8-1.9 3-3.5 2.2L15 40.5z" fill="url(#mega-body)" />
      <path d="M18 25.5l21-10.5" stroke="#fff" strokeOpacity="0.55" strokeWidth="2.4" strokeLinecap="round" />
      {/* bell opening */}
      <ellipse cx="43" cy="32" rx="5.5" ry="20.5" fill="#0753bd" />
      <ellipse cx="43.8" cy="32" rx="3.6" ry="17" fill="url(#mega-bell)" />
      {/* sound */}
      <g fill="none" stroke="#2f8bff" strokeWidth="3.2" strokeLinecap="round">
        <path d="M52 25q4 7 0 14" />
        <path d="M57 20q7.5 12 0 24" />
      </g>
    </svg>
  );
}
