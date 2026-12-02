/**
 * Reusable colorful SVG Birthday Party illustrations:
 * - Dancing / Cheering Teddy Bears (empty paws, holding cake, or holding gift)
 * - 3-Tier Pastel Birthday Cake with flickering candles & extinguished smoke puffs
 */

export function TeddyBear({ variant = 'left', holding = 'none', cheering = false }) {
  const bellyHeartColor = variant === 'left' ? '#ff4d8d' : '#a855f7';
  const hatMain = variant === 'left' ? '#ff4d8d' : '#38bdf8';
  const hatStripe = variant === 'left' ? '#ffd166' : '#ff4d8d';
  const bowColor = variant === 'left' ? '#06d6a0' : '#ffb703';

  return (
    <div
      className={`dancing-teddy teddy-${variant} ${cheering ? 'is-cheering' : ''}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 160 175" className="teddy-svg">
        {/* Party Hat */}
        <polygon points="80,6 56,42 104,42" fill={hatMain} />
        <polygon points="80,6 68,42 84,42" fill={hatStripe} opacity="0.9" />
        <circle cx="80" cy="6" r="7" fill="#06d6a0" />

        {/* Ears */}
        <circle cx="50" cy="48" r="16" fill="#c68642" />
        <circle cx="50" cy="48" r="9" fill="#f7c59f" />
        <circle cx="110" cy="48" r="16" fill="#c68642" />
        <circle cx="110" cy="48" r="9" fill="#f7c59f" />

        {/* Head */}
        <circle cx="80" cy="64" r="30" fill="#d99552" />

        {/* Rosy Cheeks */}
        <circle cx="60" cy="70" r="6" fill="#ff7aa2" opacity="0.72" />
        <circle cx="100" cy="70" r="6" fill="#ff7aa2" opacity="0.72" />

        {/* Eyes */}
        <circle cx="68" cy="58" r="4.2" fill="#2c1810" />
        <circle cx="69.5" cy="56.5" r="1.4" fill="#ffffff" />
        <circle cx="92" cy="58" r="4.2" fill="#2c1810" />
        <circle cx="93.5" cy="56.5" r="1.4" fill="#ffffff" />

        {/* Snout & Happy Smile */}
        <ellipse cx="80" cy="72" rx="12" ry="9" fill="#fde2c8" />
        <ellipse cx="80" cy="68.5" rx="5" ry="3.5" fill="#4a2511" />
        <path
          d={cheering ? 'M73 74 Q80 82 87 74' : 'M75 75 Q80 80 85 75'}
          fill="none"
          stroke="#4a2511"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Arms */}
        <g className="teddy-arm-left">
          <ellipse
            cx="38"
            cy={cheering ? '88' : '102'}
            rx="12"
            ry="18"
            transform={cheering ? 'rotate(-55 38 88)' : 'rotate(-35 38 102)'}
            fill="#c68642"
          />
        </g>
        <g className="teddy-arm-right">
          <ellipse
            cx="122"
            cy={cheering ? '88' : '102'}
            rx="12"
            ry="18"
            transform={cheering ? 'rotate(55 122 88)' : 'rotate(35 122 102)'}
            fill="#c68642"
          />
        </g>

        {/* Body */}
        <ellipse cx="80" cy="116" rx="28" ry="30" fill="#d99552" />
        <ellipse cx="80" cy="118" rx="18" ry="20" fill="#fde2c8" />

        {/* Heart Belly Badge */}
        <path
          d="M80 126 C71 119 67 112 73 108 C76.5 105.5 80 109 80 111 C80 109 83.5 105.5 87 108 C93 112 89 119 80 126 Z"
          fill={bellyHeartColor}
        />

        {/* Bow Tie */}
        <polygon points="80,93 66,86 66,100" fill={bowColor} />
        <polygon points="80,93 94,86 94,100" fill={bowColor} />
        <circle cx="80" cy="93" r="4" fill="#ffffff" />

        {/* Dancing Feet */}
        <g className="teddy-foot-left">
          <ellipse cx="61" cy="147" rx="14" ry="10" fill="#c68642" />
          <ellipse cx="61" cy="147" rx="8" ry="5.5" fill="#fde2c8" />
        </g>
        <g className="teddy-foot-right">
          <ellipse cx="99" cy="147" rx="14" ry="10" fill="#c68642" />
          <ellipse cx="99" cy="147" rx="8" ry="5.5" fill="#fde2c8" />
        </g>

        {/* Held Props in Paws (Step 7) */}
        {holding === 'cake' && (
          <g className="teddy-prop" transform="translate(96, 62)">
            {/* Plate */}
            <ellipse cx="26" cy="52" rx="24" ry="6" fill="#ffffff" />
            {/* Cake Base */}
            <rect x="7" y="28" width="38" height="22" rx="6" fill="#ff85b3" />
            <path
              d="M7 33 Q15 41 26 33 Q37 41 45 33 L45 28 L7 28 Z"
              fill="#fff5fa"
            />
            {/* Sprinkles */}
            <circle cx="16" cy="43" r="2.2" fill="#ffd166" />
            <circle cx="26" cy="45" r="2.2" fill="#38bdf8" />
            <circle cx="36" cy="42" r="2.2" fill="#06d6a0" />
            {/* Candle + Flame */}
            <rect x="23" y="13" width="6" height="15" rx="2" fill="#ffd166" />
            <path d="M26 2 C29 7 29 12 26 13 C23 12 23 7 26 2 Z" fill="#ff6b00" />
            <path d="M26 5 C27.5 8 27.5 11 26 12 C24.5 11 24.5 8 26 5 Z" fill="#fff59d" />
          </g>
        )}

        {holding === 'gift' && (
          <g className="teddy-prop" transform="translate(8, 66)">
            {/* Gift Box */}
            <rect x="4" y="14" width="40" height="34" rx="6" fill="#a855f7" />
            <rect x="2" y="8" width="44" height="10" rx="4" fill="#ff4d8d" />
            {/* Ribbon */}
            <rect x="21" y="8" width="6" height="40" fill="#ffd166" />
            <rect x="4" y="27" width="40" height="5" fill="#ffd166" />
            {/* Bow */}
            <ellipse cx="18" cy="5" rx="7" ry="4.5" transform="rotate(-20 18 5)" fill="#ffd166" />
            <ellipse cx="30" cy="5" rx="7" ry="4.5" transform="rotate(20 30 5)" fill="#ffd166" />
            <circle cx="24" cy="7" r="3.5" fill="#ffffff" />
          </g>
        )}
      </svg>
    </div>
  );
}

export function BirthdayCakeSvg({ candlesLit = true, showSmoke = false, className = 'cake-svg' }) {
  return (
    <svg viewBox="0 0 240 230" className={className} aria-hidden="true">
      {/* 5 Glowing Candles */}
      {[72, 96, 120, 144, 168].map((cx, idx) => (
        <g key={cx} className="candle-group">
          <rect
            x={cx - 4}
            y="38"
            width="8"
            height="30"
            rx="3"
            fill={['#ff4d8d', '#38bdf8', '#ffd166', '#06d6a0', '#a855f7'][idx]}
          />
          <rect x={cx - 4} y="44" width="8" height="4" fill="#ffffff" opacity="0.55" />

          {candlesLit && (
            <g
              className="candle-flame"
              style={{
                transformOrigin: `${cx}px 34px`,
                animationDelay: `${idx * 0.14}s`,
              }}
            >
              <ellipse cx={cx} cy="27" rx="8" ry="12" fill="#ff9f1c" opacity="0.48" />
              <path
                d={`M${cx} 16 C${cx + 5.5} 24 ${cx + 5.5} 34 ${cx} 35 C${cx - 5.5} 34 ${cx - 5.5} 24 ${cx} 16 Z`}
                fill="#ff6b00"
              />
              <path
                d={`M${cx} 21 C${cx + 3} 27 ${cx + 3} 33 ${cx} 34 C${cx - 3} 33 ${cx - 3} 27 ${cx} 21 Z`}
                fill="#fff59d"
              />
            </g>
          )}

          {!candlesLit && showSmoke && (
            <g
              className="candle-smoke"
              style={{ animationDelay: `${idx * 0.12}s` }}
            >
              <path
                d={`M${cx} 36 Q${cx - 4} 26 ${cx + 2} 18 Q${cx + 6} 10 ${cx} 4`}
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.85"
              />
            </g>
          )}
        </g>
      ))}

      {/* Top Tier */}
      <rect x="60" y="66" width="120" height="44" rx="14" fill="#ff85b3" />
      <path
        d="M60 76 Q75 90 90 78 Q105 92 120 78 Q135 92 150 78 Q165 90 180 76 L180 66 Q180 60 120 60 Q60 60 60 66 Z"
        fill="#fff5fa"
      />
      <circle cx="82" cy="96" r="3.5" fill="#ffd166" />
      <circle cx="105" cy="94" r="3.5" fill="#38bdf8" />
      <circle cx="128" cy="98" r="3.5" fill="#06d6a0" />
      <circle cx="152" cy="93" r="3.5" fill="#a855f7" />

      {/* Middle Tier */}
      <rect x="42" y="108" width="156" height="46" rx="14" fill="#ffd166" />
      <path
        d="M42 120 Q62 135 82 121 Q102 136 120 121 Q138 136 158 121 Q178 135 198 120 L198 108 L42 108 Z"
        fill="#ff4d8d"
      />
      <circle cx="70" cy="140" r="4" fill="#ffffff" />
      <circle cx="96" cy="138" r="4" fill="#38bdf8" />
      <circle cx="120" cy="141" r="4" fill="#a855f7" />
      <circle cx="144" cy="138" r="4" fill="#06d6a0" />
      <circle cx="170" cy="140" r="4" fill="#ffffff" />

      {/* Bottom Tier */}
      <rect x="24" y="152" width="192" height="46" rx="16" fill="#38bdf8" />
      <path
        d="M24 164 Q48 180 72 165 Q96 181 120 165 Q144 181 168 165 Q192 180 216 164 L216 152 L24 152 Z"
        fill="#a855f7"
      />
      <circle cx="52" cy="184" r="4.5" fill="#ffd166" />
      <circle cx="86" cy="184" r="4.5" fill="#ff4d8d" />
      <circle cx="120" cy="184" r="4.5" fill="#ffffff" />
      <circle cx="154" cy="184" r="4.5" fill="#06d6a0" />
      <circle cx="188" cy="184" r="4.5" fill="#ffd166" />

      {/* Cake Plate */}
      <ellipse cx="120" cy="202" rx="108" ry="12" fill="#f8fafc" />
      <ellipse cx="120" cy="206" rx="92" ry="7" fill="#cbd5e1" opacity="0.65" />
    </svg>
  );
}
