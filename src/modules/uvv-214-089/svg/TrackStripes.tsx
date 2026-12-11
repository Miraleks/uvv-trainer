import { useId } from 'react';
import type { TrackStripeType } from '../../../types/trainer';

interface TrackStripeProps {
  type: TrackStripeType;
  className?: string;
}

export function TrackStripe({
  type,
  className = 'w-24 h-20 shrink-0 rounded-lg bg-slate-100 border border-slate-300',
}: TrackStripeProps) {
  const uniqueId = useId();
  const patternId = `track-stripe-${type}-${uniqueId}`;

  const renderStripeOverlay = () => {
    if (type === 'yellow_black') {
      return (
        <>
          <defs>
            <pattern
              id={patternId}
              width="8"
              height="8"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <rect width="4" height="8" fill="#facc15" />
              <rect x="4" width="4" height="8" fill="#0f172a" />
            </pattern>
          </defs>
          <rect
            x="14"
            y="18"
            width="12"
            height="54"
            fill={`url(#${patternId})`}
            stroke="#334155"
            strokeWidth="1"
          />
        </>
      );
    }

    if (type === 'orange_white') {
      return (
        <>
          <defs>
            <pattern
              id={patternId}
              width="8"
              height="8"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <rect width="4" height="8" fill="#f97316" />
              <rect x="4" width="4" height="8" fill="#ffffff" />
            </pattern>
          </defs>
          <rect
            x="14"
            y="18"
            width="12"
            height="54"
            fill={`url(#${patternId})`}
            stroke="#334155"
            strokeWidth="1"
          />
        </>
      );
    }

    if (type === 'red_white') {
      return (
        <>
          <defs>
            <pattern
              id={patternId}
              width="8"
              height="8"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <rect width="4" height="8" fill="#dc2626" />
              <rect x="4" width="4" height="8" fill="#ffffff" />
            </pattern>
          </defs>
          <rect
            x="14"
            y="18"
            width="12"
            height="54"
            fill={`url(#${patternId})`}
            stroke="#334155"
            strokeWidth="1"
          />
        </>
      );
    }

    if (type === 'white_ne8') {
      return (
        <rect
          x="14"
          y="18"
          width="12"
          height="54"
          fill="#ffffff"
          stroke="#0f172a"
          strokeWidth="1.5"
        />
      );
    }

    return (
      <rect
        x="14"
        y="18"
        width="12"
        height="54"
        fill="#f97316"
        stroke="#0f172a"
        strokeWidth="1.5"
      />
    );
  };

  return (
    <svg viewBox="0 0 110 90" className={className} aria-label={`Track warning marking ${type}`}>
      {/* Platform / structure wall on left */}
      <rect x="4" y="8" width="22" height="74" fill="#94a3b8" />
      {renderStripeOverlay()}
      {/* Locomotive front silhouette */}
      <rect x="34" y="12" width="56" height="62" rx="10" fill="#334155" />
      <rect x="41" y="20" width="42" height="18" rx="4" fill="#cbd5e1" />
      <circle cx="44" cy="58" r="4" fill="#fef08a" />
      <circle cx="80" cy="58" r="4" fill="#fef08a" />
      <rect x="46" y="74" width="6" height="8" fill="#0f172a" />
      <rect x="72" y="74" width="6" height="8" fill="#0f172a" />
    </svg>
  );
}
