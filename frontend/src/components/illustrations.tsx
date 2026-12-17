/*
 * The drawings on the page, as inline SVG: no image files, no client JavaScript. They are decorative, so screen readers
 * skip them and the text next to each one has to stand on its own.
 */

/** The homelab on its shelf, next to a mug for scale. Its cable drops to the floor and leaves through a tunnel. */
export function TinyComputer() {
  const cable = "M196 204 C196 300 300 268 300 330 C300 392 214 386 92 386";

  return (
    <svg aria-hidden="true" className="w-full" viewBox="0 0 440 400" xmlns="http://www.w3.org/2000/svg">
      <g fill="#94a3b8">
        <circle cx="52" cy="46" r="2" />
        <circle cx="150" cy="22" r="1.5" />
        <circle cx="246" cy="62" r="2" />
        <circle cx="318" cy="18" r="1.5" />
        <circle cx="408" cy="84" r="2" />
        <circle cx="30" cy="130" r="1.5" />
      </g>

      {/* Shelf */}
      <rect x="16" y="230" width="408" height="10" rx="3" fill="#33486f" />
      <path d="M64 240v34l34-34zM376 240v34l-34-34z" fill="#1d2f50" />

      {/* Computer */}
      <rect x="92" y="224" width="26" height="6" fill="#0b162c" />
      <rect x="238" y="224" width="26" height="6" fill="#0b162c" />
      <rect x="72" y="126" width="212" height="98" rx="12" fill="#22375e" />
      <rect x="72" y="126" width="212" height="22" rx="11" fill="#2f4878" />
      <g stroke="#0f1d38" strokeLinecap="round" strokeWidth="5">
        <path d="M222 166v34M236 166v34M250 166v34M264 166v34" />
      </g>
      <circle className="motion-safe:animate-pulse" cx="94" cy="168" r="5" fill="#4ade80" />
      <rect x="90" y="188" width="34" height="12" rx="2" fill="#0f1d38" />
      <rect x="132" y="188" width="34" height="12" rx="2" fill="#0f1d38" />
      <rect x="184" y="186" width="24" height="18" rx="2" fill="#0f1d38" />

      {/* Swiss sticker */}
      <g transform="rotate(-9 138 167)">
        <rect x="127" y="156" width="22" height="22" rx="4" fill="#e11d2a" />
        <path d="M136 160h4v5h5v4h-5v5h-4v-5h-5v-4h5z" fill="#fff" />
      </g>

      {/* Mug */}
      <path d="M368 182h10a14 14 0 0 1 0 28h-10" fill="none" stroke="#dbe4f0" strokeWidth="7" />
      <path d="M322 170h48v46a14 14 0 0 1-14 14h-20a14 14 0 0 1-14-14z" fill="#dbe4f0" />
      <path
        d="M337 158c-6-9 6-13 0-24M354 158c-6-9 6-13 0-24"
        fill="none"
        stroke="#4a6190"
        strokeLinecap="round"
        strokeWidth="3"
      />

      {/* Floor, tunnel, and cable. The second path is the packet traveling along the first. */}
      <path d="M0 395h440" stroke="#1d2f50" strokeWidth="6" />
      <path d="M44 392v-30a34 34 0 0 1 68 0v30z" fill="#020611" stroke="#33486f" strokeWidth="8" />
      <path d={cable} fill="none" stroke="#fb923c" strokeLinecap="round" strokeWidth="6" />
      <path
        className="motion-safe:animate-packet"
        d={cable}
        fill="none"
        pathLength="100"
        stroke="#fff7ed"
        strokeDasharray="3 200"
        strokeDashoffset="8"
        strokeLinecap="round"
        strokeWidth="6"
      />
      <rect x="186" y="188" width="20" height="20" rx="3" fill="#fdba74" />
    </svg>
  );
}

/** Night turning into day. The snow in front has the color of the daylight section, so the page continues into it. */
export function Sunrise() {
  return (
    <svg
      aria-hidden="true"
      className="block h-72 w-full sm:h-112"
      preserveAspectRatio="xMidYMax slice"
      viewBox="0 0 1440 448"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="dawn" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--color-night)" />
          <stop offset="0.4" stopColor="#1f2f5c" />
          <stop offset="0.52" stopColor="#54406f" />
          <stop offset="0.67" stopColor="#b05f6c" />
          <stop offset="0.85" stopColor="#fdba74" />
        </linearGradient>
      </defs>
      <rect width="1440" height="448" fill="url(#dawn)" />
      <circle cx="806" cy="266" r="54" fill="#ffedd5" />
      <path
        d="M0 330L120 262l84 44 130-112 96 78 92-58 112 92 78-40 96 46 112-76 82 52 140-126 118 98 78-44 102 62v270H0z"
        fill="#5b5f8c"
      />
      <path
        d="M0 392l150-74 96 44 128-84 118 82 108-30 120 46 134-34 112 34 150-92 112 76 92-34 120 50v72H0z"
        fill="#34456f"
      />
      <path d="M0 420C220 372 380 396 560 414S880 366 1060 372s260 30 380 22v56H0z" fill="var(--color-day)" />
      <g transform="translate(762 405) rotate(-8.6)">
        <Cyclist />
      </g>
    </svg>
  );
}

/** An RSVP card, with an edit code in the format the wedding site uses. */
export function Invitation() {
  return (
    <svg aria-hidden="true" className="w-full" viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg">
      <rect width="480" height="270" fill="#f4a698" />
      <path d="M96 128L240 40l144 88v150H96z" fill="#b8584f" />
      <g transform="rotate(-4 240 130)">
        <rect x="122" y="48" width="236" height="150" rx="4" fill="#fff" />
        <text x="240" y="92" fill="#7a2f2a" fontSize="20" fontWeight="700" textAnchor="middle">
          See you there?
        </text>
        <text x="240" y="124" className="font-mono" fill="#7a2f2a" fontSize="17" letterSpacing="1" textAnchor="middle">
          YES2-THE4-CAKE
        </text>
      </g>
      <path d="M96 128l144 92 144-92v150H96z" fill="#d9776c" />
      <path d="M96 278l116-84 28 26 28-26 116 84z" fill="#cb675d" />
      <path d="M240 226c-10-16-32-8-26 8 4 10 16 16 26 24 10-8 22-14 26-24 6-16-16-24-26-8z" fill="#fff" />
    </svg>
  );
}

/** A page of writing that is also a plowed field, with the pencil standing in it like a tree. */
export function WrittenField() {
  return (
    <svg aria-hidden="true" className="w-full" viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg">
      <rect width="480" height="270" fill="#8c2f2b" />
      <circle cx="118" cy="76" r="30" fill="#f6c453" />
      <path d="M0 176C120 118 300 112 480 168v102H0z" fill="#f7efe2" />
      <g fill="none" stroke="#8c2f2b" strokeLinecap="round" strokeWidth="3">
        <path d="M44 184C150 144 260 138 312 144" />
        <path d="M30 206C150 164 320 158 440 186" />
        <path d="M26 229C150 188 330 182 452 208" />
        <path d="M22 252C120 218 220 206 286 208" />
      </g>
      <g transform="rotate(5 372 150)">
        <path d="M360 48h24v92l-12 26-12-26z" fill="#f6c453" />
        <path d="M360 140h24l-12 26z" fill="#f7dcb4" />
        <path d="M368 157h8l-4 9z" fill="#3b1210" />
        <path d="M360 48v-12a6 6 0 0 1 6-6h12a6 6 0 0 1 6 6v12z" fill="#e58f86" />
      </g>
    </svg>
  );
}

/** The computer from the top of the page as a blueprint, because the real one is also built from a description. */
export function Blueprint() {
  return (
    <svg aria-hidden="true" className="w-full" viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse" x="12" y="15">
          <path d="M24 0H0V24" fill="none" stroke="#fff" strokeOpacity="0.16" />
        </pattern>
      </defs>
      <rect width="480" height="270" fill="#2456c7" />
      <rect width="480" height="270" fill="url(#grid)" />
      <g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
        <rect x="108" y="87" width="264" height="120" rx="14" />
        <path d="M132 207v8h32v-8M316 207v8h32v-8" />
        <circle cx="138" cy="135" r="7" />
        <rect x="132" y="165" width="42" height="16" rx="2" />
        <rect x="186" y="165" width="42" height="16" rx="2" />
        <rect x="246" y="159" width="30" height="24" rx="2" />
        <path d="M300 123v60M318 123v60M336 123v60M354 123v60" />
        <rect x="171" y="122" width="26" height="26" rx="4" />
        <path d="M184 129v12M178 135h12" />
      </g>
      {/* Dimension lines */}
      <g fill="none" stroke="#fdba74" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
        <path d="M108 72V48M372 72V48M112 60h256M122 53l-10 7 10 7M358 53l10 7-10 7" />
        <path d="M387 87h24M387 207h24M399 91v112M392 101l7-10 7 10M392 193l7 10 7-10" />
      </g>
    </svg>
  );
}

/** Coins stacked into a bar chart. */
export function CoinChart() {
  const stacks = [
    { x: 60, coins: 3 },
    { x: 122, coins: 5 },
    { x: 184, coins: 4 },
    { x: 246, coins: 7 },
    { x: 308, coins: 6 },
    { x: 370, coins: 9 },
  ];

  return (
    <svg aria-hidden="true" className="w-full" viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* One coin, 20 units tall with its gap. Each stack is a rectangle filled with it. */}
        <pattern id="coin" width="50" height="20" patternContentUnits="userSpaceOnUse" patternUnits="userSpaceOnUse">
          <rect y="1" width="50" height="18" rx="5" fill="#facc15" />
          <path d="M12 6v8M21 6v8M30 6v8M39 6v8" stroke="#b98a06" strokeWidth="3" />
        </pattern>
      </defs>
      <rect width="480" height="270" fill="#0f5c4d" />
      <rect y="232" width="480" height="38" fill="#0a4237" />
      {stacks.map(({ x, coins }) => (
        <g key={x} transform={`translate(${x} ${232 - coins * 20})`}>
          <rect width="50" height={coins * 20} fill="url(#coin)" />
        </g>
      ))}
    </svg>
  );
}

/** A rider heading right, 50 by 36 units, with the wheels touching y = 0. */
function Cyclist() {
  return (
    <g fill="none" stroke="#fdba74" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
      <circle cx="-15" cy="-10" r="9" />
      <circle cx="15" cy="-10" r="9" />
      <path d="M-15-10l7-12h16L0-10zM8-22l7 12M6-26h6" />
      <path d="M-8-24L2-35l8 9M-8-24l8 6-1 9" strokeWidth="4" />
      <circle cx="7" cy="-41" r="4" fill="#fdba74" />
    </g>
  );
}
