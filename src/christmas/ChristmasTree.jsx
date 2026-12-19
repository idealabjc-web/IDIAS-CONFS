import { useChristmasTheme } from './ChristmasContext.jsx'

const TREE_LIGHTS = [
  { cx: 130, cy: 102, r: 3.1, fill: '#fff8de', dur: '3.6s', delay: '0.2s' },
  { cx: 108, cy: 134, r: 2.8, fill: '#f4d57a', dur: '4.4s', delay: '1.1s' },
  { cx: 148, cy: 142, r: 2.9, fill: '#e85d75', dur: '5.1s', delay: '0.6s' },
  { cx: 122, cy: 168, r: 3.2, fill: '#fff8de', dur: '3.9s', delay: '1.8s' },
  { cx: 92, cy: 186, r: 2.7, fill: '#f4d57a', dur: '4.8s', delay: '0.4s' },
  { cx: 164, cy: 192, r: 3.0, fill: '#fff8de', dur: '4.1s', delay: '1.5s' },
  { cx: 134, cy: 215, r: 3.1, fill: '#e85d75', dur: '5.3s', delay: '0.9s' },
  { cx: 78, cy: 238, r: 3.0, fill: '#fff8de', dur: '4.5s', delay: '2.0s' },
  { cx: 112, cy: 248, r: 2.8, fill: '#f4d57a', dur: '3.7s', delay: '0.3s' },
  { cx: 158, cy: 246, r: 3.1, fill: '#f4d57a', dur: '4.9s', delay: '1.4s' },
  { cx: 182, cy: 256, r: 2.7, fill: '#e85d75', dur: '4.2s', delay: '0.7s' },
  { cx: 66, cy: 294, r: 3.0, fill: '#f4d57a', dur: '5.0s', delay: '1.7s' },
  { cx: 104, cy: 302, r: 3.2, fill: '#fff8de', dur: '3.8s', delay: '0.5s' },
  { cx: 144, cy: 296, r: 2.9, fill: '#e85d75', dur: '4.6s', delay: '2.1s' },
  { cx: 192, cy: 304, r: 3.1, fill: '#fff8de', dur: '4.3s', delay: '1.0s' },
]

const ORNAMENTS = [
  { cx: 120, cy: 148, r: 5.5, fill: 'url(#xmas-orn-gold)' },
  { cx: 146, cy: 182, r: 6.2, fill: 'url(#xmas-orn-crimson)' },
  { cx: 98, cy: 218, r: 6.0, fill: 'url(#xmas-orn-crimson)' },
  { cx: 162, cy: 228, r: 5.6, fill: 'url(#xmas-orn-gold)' },
  { cx: 88, cy: 274, r: 6.4, fill: 'url(#xmas-orn-gold)' },
  { cx: 132, cy: 272, r: 6.5, fill: 'url(#xmas-orn-crimson)' },
  { cx: 174, cy: 282, r: 6.0, fill: 'url(#xmas-orn-gold)' },
]

/**
 * Luxury editorial animated Christmas Tree with layered frosted evergreen boughs,
 * champagne-gold garland ribbons, glowing star topper, and warm twinkling lights.
 */
export default function ChristmasTree({ className = '' }) {
  const { isActive } = useChristmasTheme()
  if (!isActive) return null

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <svg viewBox="0 0 260 370" className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id="xmas-tree-halo" cx="50%" cy="48%" r="50%">
            <stop offset="0%" stopColor="#d4af37" stopOpacity="0.32" />
            <stop offset="55%" stopColor="#133e30" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#133e30" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="xmas-bough-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1d5b45" />
            <stop offset="60%" stopColor="#10382b" />
            <stop offset="100%" stopColor="#082019" />
          </linearGradient>

          <linearGradient id="xmas-bough-2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#236a51" />
            <stop offset="55%" stopColor="#134233" />
            <stop offset="100%" stopColor="#0a261e" />
          </linearGradient>

          <linearGradient id="xmas-gold-ribbon" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f5e6b3" stopOpacity="0.25" />
            <stop offset="45%" stopColor="#f3d67d" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#b58d26" stopOpacity="0.3" />
          </linearGradient>

          <radialGradient id="xmas-orn-gold" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#fff9e2" />
            <stop offset="45%" stopColor="#e5c158" />
            <stop offset="100%" stopColor="#8d6815" />
          </radialGradient>

          <radialGradient id="xmas-orn-crimson" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#ff9db0" />
            <stop offset="40%" stopColor="#c42440" />
            <stop offset="100%" stopColor="#640d1d" />
          </radialGradient>

          <filter id="xmas-soft-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Warm ambient halo behind tree */}
        <ellipse cx="130" cy="190" rx="126" ry="152" fill="url(#xmas-tree-halo)" />

        {/* Subtle frosted ground shadow */}
        <ellipse cx="130" cy="348" rx="76" ry="11" fill="rgba(244, 226, 173, 0.14)" />

        {/* Sculpted trunk / gold pedestal */}
        <path d="M118 312 H142 L147 346 H113 Z" fill="#4f3524" />
        <rect x="111" y="341" width="38" height="6" rx="3" fill="url(#xmas-gold-ribbon)" />

        {/* Tier 4 (bottom evergreen bough) */}
        <path
          d="M130 202 L222 316 Q176 326 130 322 Q84 326 38 316 Z"
          fill="url(#xmas-bough-1)"
          stroke="rgba(244, 226, 173, 0.22)"
          strokeWidth="1"
        />
        {/* Frosted snow rim tier 4 */}
        <path
          d="M42 314 Q86 323 130 319 Q174 323 218 314"
          fill="none"
          stroke="rgba(255, 255, 255, 0.26)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Tier 3 */}
        <path
          d="M130 148 L204 256 Q167 265 130 262 Q93 265 56 256 Z"
          fill="url(#xmas-bough-2)"
          stroke="rgba(244, 226, 173, 0.24)"
          strokeWidth="1"
        />
        <path
          d="M60 254 Q95 262 130 259 Q165 262 200 254"
          fill="none"
          stroke="rgba(255, 255, 255, 0.26)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Tier 2 */}
        <path
          d="M130 100 L185 194 Q158 202 130 200 Q102 202 75 194 Z"
          fill="url(#xmas-bough-1)"
          stroke="rgba(244, 226, 173, 0.26)"
          strokeWidth="1"
        />

        {/* Tier 1 (crown) */}
        <path
          d="M130 58 L167 136 Q149 143 130 141 Q111 143 93 136 Z"
          fill="url(#xmas-bough-2)"
          stroke="rgba(244, 226, 173, 0.3)"
          strokeWidth="1"
        />

        {/* Sweeping champagne-gold garland ribbons */}
        <path
          d="M104 128 Q132 146 164 134 M88 184 Q134 210 180 188 M70 244 Q134 274 196 248 M54 302 Q132 330 208 304"
          fill="none"
          stroke="url(#xmas-gold-ribbon)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Luxury glass ornaments */}
        {ORNAMENTS.map((o, idx) => (
          <g key={idx}>
            <circle cx={o.cx} cy={o.cy} r={o.r} fill={o.fill} />
            <circle cx={o.cx - o.r * 0.28} cy={o.cy - o.r * 0.28} r={o.r * 0.24} fill="rgba(255,255,255,0.65)" />
          </g>
        ))}

        {/* Warm glowing fairy lights */}
        {TREE_LIGHTS.map((l, idx) => (
          <g
            key={idx}
            className="xmas-twinkle"
            style={{
              '--twinkle-dur': l.dur,
              '--twinkle-delay': l.delay,
              transformOrigin: `${l.cx}px ${l.cy}px`,
            }}
          >
            <circle cx={l.cx} cy={l.cy} r={l.r * 2.5} fill={l.fill} opacity="0.22" />
            <circle cx={l.cx} cy={l.cy} r={l.r} fill={l.fill} filter="url(#xmas-soft-glow)" />
          </g>
        ))}

        {/* Glowing star topper */}
        <g className="xmas-star-pulse">
          <circle cx="130" cy="48" r="22" fill="rgba(244, 226, 173, 0.24)" />
          <path
            d="M130 24 L135.2 40.2 L152 40.6 L138.6 50.4 L143.4 66.5 L130 57 L116.6 66.5 L121.4 50.4 L108 40.6 L124.8 40.2 Z"
            fill="#fff6d4"
            stroke="#d4af37"
            strokeWidth="1.2"
            filter="url(#xmas-soft-glow)"
          />
        </g>
      </svg>
    </div>
  )
}
