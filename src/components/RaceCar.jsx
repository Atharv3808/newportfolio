// Scarlet-red Italian-racing-inspired open-wheel race car (original design,
// no team logos/livery; same SVG as the built site). `variant` keeps the
// gradient ids unique between the loader and home instances, as on the site.
export default function RaceCar({ variant = 'Loader' }) {
  return (
    <svg className="f1-car" viewBox="0 0 230 88" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={`rosso${variant}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FF3B26"/><stop offset=".45" stopColor="#E10600"/><stop offset="1" stopColor="#9E0400"/>
            </linearGradient>
            <linearGradient id={`carbon${variant}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3A3A44"/><stop offset="1" stopColor="#101016"/>
            </linearGradient>
          </defs>
          <g className="f1-speed" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round">
            <line x1="2" y1="36" x2="20" y2="36"/><line x1="0" y1="49" x2="18" y2="49"/><line x1="4" y1="62" x2="22" y2="62"/>
          </g>
          
          <path d="M52 44 L40 24" stroke="#101016" strokeWidth="5" strokeLinecap="round"/>
          <path d="M27 8 L43 10 L41 40 L25 38 Z" fill={`url(#carbon${variant})`} stroke="#101016" strokeWidth="2.5" strokeLinejoin="round"/>
          <path d="M29 12 L41 13.5" stroke="#E10600" strokeWidth="3" strokeLinecap="round"/>
          <path d="M18 17 L60 11 L62 19 L22 26 Z" fill={`url(#carbon${variant})`} stroke="#101016" strokeWidth="2.5" strokeLinejoin="round"/>
          <path d="M20 18.5 L58 13" stroke="#E10600" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M26 30 L58 25 L59 31 L28 36 Z" fill="#17171F" stroke="#101016" strokeWidth="2" strokeLinejoin="round"/>
          
          <path d="M34 66 L52 58 L54 74 L38 76 Z" fill={`url(#carbon${variant})`} stroke="#101016" strokeWidth="2" strokeLinejoin="round"/>
          <path d="M40 67 L46 74 M47 64 L51 73" stroke="#E10600" strokeWidth="2" strokeLinecap="round"/>
          
          <path d="M50 52 Q64 30 92 21 L104 30 Q82 36 66 52 Z" fill={`url(#rosso${variant})`} stroke="#7A0300" strokeWidth="2.5" strokeLinejoin="round"/>
          <path d="M58 46 Q74 30 92 24" fill="none" stroke="#FFFFFF" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round"/>
          
          <path d="M46 58 Q50 44 72 38 L96 32 Q116 29 134 37 L158 46 Q186 54 204 59 Q211 61 209 65 L200 69 L68 69 Q48 67 46 58 Z" fill={`url(#rosso${variant})`} stroke="#7A0300" strokeWidth="2.5" strokeLinejoin="round"/>
          
          <path d="M66 69 Q72 56 94 53 L132 55 Q146 58 144 69 Z" fill="#8F0400" opacity=".55"/>
          <path d="M86 49 Q104 43 120 47 L117 59 Q100 62 87 57 Z" fill="#101016" stroke="#7A0300" strokeWidth="2" strokeLinejoin="round"/>
          <path d="M86 49 Q104 43 120 47" fill="none" stroke="#FFD200" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M72 44 Q96 37 122 41" fill="none" stroke="#FFFFFF" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round"/>
          
          <path d="M138 42 Q172 51 202 59" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round"/>
          <path d="M196 57 Q206 59 209 62 L207 66 Q200 64 195 62 Z" fill="#FFD200" stroke="#7A0300" strokeWidth="2" strokeLinejoin="round"/>
          
          <path d="M148 54 L158 69 L150 69 L143 57 Z" fill={`url(#carbon${variant})`} stroke="#101016" strokeWidth="2" strokeLinejoin="round"/>
          
          <path d="M42 70 L198 70 L204 76 L48 76 Z" fill={`url(#carbon${variant})`} stroke="#101016" strokeWidth="2" strokeLinejoin="round"/>
          <path d="M50 73.5 L196 73.5" stroke="#E10600" strokeWidth="2" strokeLinecap="round"/>
          
          <path d="M94 34 Q95 16 109 14 Q122 15 122 30 L114 37 L100 37 Z" fill={`url(#rosso${variant})`} stroke="#7A0300" strokeWidth="2.5" strokeLinejoin="round"/>
          <ellipse cx="108" cy="23" rx="8.5" ry="5" fill="#101016" transform="rotate(-8 108 23)"/>
          <path d="M98 18 Q104 15 112 16" fill="none" stroke="#FFFFFF" strokeOpacity=".6" strokeWidth="2.5" strokeLinecap="round"/>
          
          <ellipse cx="126" cy="39" rx="19" ry="6" fill="#101016"/>
          <circle cx="126" cy="32" r="10.5" fill={`url(#rosso${variant})`} stroke="#7A0300" strokeWidth="2.5"/>
          <path d="M117 28 Q126 22 135 28" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round"/>
          <path d="M120 32 Q128 28 136 32 L135 36 Q127 34 120 36 Z" fill="#101016"/>
          <path d="M106 42 Q112 22 130 22 Q145 23 150 40" fill="none" stroke="#101016" strokeWidth="5" strokeLinecap="round"/>
          <path d="M136 23 L143 40" stroke="#101016" strokeWidth="4" strokeLinecap="round"/>
          
          <path d="M142 40 L150 34" stroke="#101016" strokeWidth="3" strokeLinecap="round"/>
          <rect x="148" y="29" width="11" height="7" rx="3" fill="#FFD200" stroke="#101016" strokeWidth="2"/>
          
          <path d="M138 50 L172 60 M140 60 L172 63 M82 50 L62 58 M84 62 L64 63" stroke="#101016" strokeWidth="3.5" strokeLinecap="round"/>
          
          <path d="M190 66 L220 64 L222 70 L192 72 Z" fill={`url(#carbon${variant})`} stroke="#101016" strokeWidth="2.5" strokeLinejoin="round"/>
          <path d="M192 67.5 L218 66" stroke="#E10600" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M186 74 L224 72 L226 79 L188 81 Z" fill={`url(#carbon${variant})`} stroke="#101016" strokeWidth="2.5" strokeLinejoin="round"/>
          <path d="M218 58 L225 58 L226 79 L219 79 Z" fill="#17171F" stroke="#101016" strokeWidth="2.5" strokeLinejoin="round"/>
          <path d="M221.5 61 L222 76" stroke="#FFD200" strokeWidth="2.5" strokeLinecap="round"/>
          
          <circle cx="58" cy="62" r="19" fill="#101016"/>
          <path d="M45 50 A19 19 0 0 1 66 45" fill="none" stroke="#FFFFFF" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round"/>
          <circle cx="58" cy="62" r="11" fill="#1E1E28" stroke="#E10600" strokeWidth="3"/>
          <g className="f1-wheel" stroke="#C9C9D4" strokeWidth="3.5" strokeLinecap="round">
            <line x1="49" y1="62" x2="67" y2="62"/><line x1="53.5" y1="54.2" x2="62.5" y2="69.8"/><line x1="62.5" y1="54.2" x2="53.5" y2="69.8"/>
            <circle cx="65" cy="55" r="2.8" fill="#FFD200" stroke="#101016" strokeWidth="1.5"/>
          </g>
          <circle cx="58" cy="62" r="3.2" fill="#E10600" stroke="#101016" strokeWidth="1.5"/>
          
          <circle cx="176" cy="64" r="17" fill="#101016"/>
          <path d="M164 54 A17 17 0 0 1 182 49" fill="none" stroke="#FFFFFF" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round"/>
          <circle cx="176" cy="64" r="9.5" fill="#1E1E28" stroke="#E10600" strokeWidth="3"/>
          <g className="f1-wheel" stroke="#C9C9D4" strokeWidth="3.5" strokeLinecap="round">
            <line x1="168" y1="64" x2="184" y2="64"/><line x1="172" y1="57" x2="180" y2="71"/><line x1="180" y1="57" x2="172" y2="71"/>
            <circle cx="182.5" cy="58" r="2.5" fill="#FFD200" stroke="#101016" strokeWidth="1.5"/>
          </g>
          <circle cx="176" cy="64" r="3" fill="#E10600" stroke="#101016" strokeWidth="1.5"/>
        </svg>
  );
}
