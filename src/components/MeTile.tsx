import nacosLogo from "../assets/logos/nacos-sticker.webp";
import { EddyrusMediaMark } from "./Marks";
import oauLogo from "../assets/logos/oau-sticker.webp";
import photo from "../assets/photos/edison.webp";
import { home, profile } from "../content/profile";

type Props = { onOpen: () => void };

// The single home tile. On desktop hover the photo grows out of its circle, stickers pop in
// and a handwritten line appears (measured from pixelwrld.co's "Me" tile).
export function MeTile({ onOpen }: Props) {
  return (
    <button type="button" className="me" onClick={onOpen} aria-label={`${home.tileHoverLabel}: ${profile.name}`}>
      <span className="me-stickers" aria-hidden="true">
        <span className="me-sticker me-sticker--tag">
          <img className="me-tag-logo" src={oauLogo} alt="" width={128} height={128} />
          <span>
            Class
            <br />
            Rep
          </span>
        </span>

        <span className="me-sticker me-sticker--bubble">
          <EddyrusMediaMark size={26} className="me-bubble-mark" />
          Eddyrus
          <br />
          Media
          <small>21.7k followers</small>
        </span>

        <span className="me-sticker me-sticker--window">
          <span className="me-window-bar">
            <i />
            <i />
            <i />
          </span>
          <span className="me-window-body">
            TestFlow
            <small>6,000+ users</small>
          </span>
        </span>

        <span className="me-sticker me-sticker--nacos">
          <img src={nacosLogo} alt="" width={192} height={192} />
        </span>
      </span>

      <span className="me-circle" aria-hidden="true" />
      <span className="me-photo" aria-hidden="true">
        <img src={photo} alt="" width={640} height={758} />
      </span>

      <span className="me-line" aria-hidden="true">
        {profile.quote}
      </span>

      <span className="me-hint" aria-hidden="true">
        <span className="me-hint-text">
          <span className="me-hint-click">click me</span>
          <span className="me-hint-tap">tap me</span>
        </span>
        <svg className="me-hint-arrow" viewBox="0 0 48 32" width="40" height="27">
          <path d="M44 6C34 4 22 8 12 22" />
          <path d="M8 13 11 23 21 21" />
        </svg>
      </span>

      <span className="me-pill">
        <span className="me-pill-label">{home.tileLabel}</span>
        <span className="me-pill-hover" aria-hidden="true">
          {home.tileHoverLabel}
        </span>
      </span>
    </button>
  );
}
