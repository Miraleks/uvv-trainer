import type { PictoIconType } from '../../../types/trainer';

interface PictoIconProps {
  type: PictoIconType;
  className?: string;
}

export function PictoIcon({ type, className = 'w-16 h-16 mx-auto' }: PictoIconProps) {
  switch (type) {
    case 'forbid':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Prohibition sign">
          <circle cx="50" cy="50" r="42" fill="#ffffff" stroke="#dc2626" strokeWidth="10" />
          <path
            d="M40 62 V34 a3 3 0 0 1 6 0 v16 h2 V28 a3 3 0 0 1 6 0 v22 h2 V31 a3 3 0 0 1 6 0 v21 h2 V37 a3 3 0 0 1 6 0 v25 c0 9-6 15-15 15 h-4 c-8 0-14-5-15-13 l-3-11 a3 3 0 0 1 5-2 l2 7 z"
            fill="#1e293b"
          />
          <line
            x1="21"
            y1="21"
            x2="79"
            y2="79"
            stroke="#dc2626"
            strokeWidth="9"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'aed':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="First aid AED sign">
          <rect x="8" y="8" width="84" height="84" rx="12" fill="#15803d" />
          <path
            d="M50 76 C50 76 22 57 22 39 C22 29 30 23 38 23 C44 23 48 26 50 30 C52 26 56 23 62 23 C70 23 78 29 78 39 C78 57 50 76 50 76 Z"
            fill="#ffffff"
          />
          <polygon points="52,32 42,49 50,49 47,64 59,46 51,46" fill="#15803d" />
          <path
            d="M72 16 v12 M66 22 h12"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'toxic':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Toxic hazard sign">
          <rect
            x="10"
            y="10"
            width="80"
            height="80"
            rx="8"
            fill="#f97316"
            stroke="#1e293b"
            strokeWidth="4"
          />
          <circle cx="50" cy="40" r="15" fill="#1e293b" />
          <rect x="42" y="50" width="16" height="9" rx="2" fill="#1e293b" />
          <circle cx="44" cy="39" r="3.5" fill="#f97316" />
          <circle cx="56" cy="39" r="3.5" fill="#f97316" />
          <line
            x1="28"
            y1="74"
            x2="72"
            y2="62"
            stroke="#1e293b"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <line
            x1="28"
            y1="62"
            x2="72"
            y2="74"
            stroke="#1e293b"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'wash':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Mandatory hand washing sign">
          <circle cx="50" cy="50" r="42" fill="#1d4ed8" />
          <path d="M35 24 h24 v7 H47 v6 h-6 v6 h-6 z" fill="#ffffff" />
          <path
            d="M44 41 c0 0 -4 6 -4 9 a4 4 0 0 0 8 0 c0 -3 -4 -9 -4 -9 z"
            fill="#ffffff"
          />
          <path
            d="M26 64 c8 -4 16 -4 24 0 c8 4 16 4 24 0 v8 c-8 4 -16 4 -24 0 c-8 -4 -16 -4 -24 0 z"
            fill="#ffffff"
          />
        </svg>
      );

    case 'train_warn':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Track hazard warning sign">
          <polygon
            points="50,10 92,84 8,84"
            fill="#facc15"
            stroke="#0f172a"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <rect x="38" y="36" width="24" height="28" rx="4" fill="#0f172a" />
          <rect x="42" y="40" width="16" height="9" rx="1.5" fill="#facc15" />
          <circle cx="43" cy="58" r="2.2" fill="#facc15" />
          <circle cx="57" cy="58" r="2.2" fill="#facc15" />
          <line
            x1="34"
            y1="74"
            x2="42"
            y2="64"
            stroke="#0f172a"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <line
            x1="66"
            y1="74"
            x2="58"
            y2="64"
            stroke="#0f172a"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
