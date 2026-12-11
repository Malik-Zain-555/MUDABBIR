// Hand-drawn line icons for the navbar quick links (40x40 grid, 1.6 stroke).
// The main lines use currentColor (emerald); <Accent> parts use the gold token.
// Decorative only: the link label next to each icon is the accessible name.

function Icon({ className, children }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const Accent = ({ children }) => <g className="text-gold-accent">{children}</g>;

// Open mushaf resting on a rehal (folding Quran stand).
export function QuranIcon({ className = "h-9 w-9" }) {
  return (
    <Icon className={className}>
      <path d="M20 12.5c-4.5-2.6-9.2-2.8-14-1.2v15.2c4.8-1.6 9.5-1.4 14 1.2" />
      <path d="M20 12.5c4.5-2.6 9.2-2.8 14-1.2v15.2c-4.8-1.6-9.5-1.4-14 1.2" />
      <path d="M20 12.5v15.2" />
      <Accent>
        <path d="M9 15.6c2.6-.7 5.2-.5 7.8.4M9 19.2c2.6-.7 5.2-.5 7.8.4M9 22.8c2.6-.7 5.2-.5 7.8.4" />
        <path d="M31 15.6c-2.6-.7-5.2-.5-7.8.4M31 19.2c-2.6-.7-5.2-.5-7.8.4M31 22.8c-2.6-.7-5.2-.5-7.8.4" />
        <path d="M12 28.5 27 37M28 28.5 13 37M9.5 37h6M24.5 37h6" />
        <path d="M20 4.2v3.2M18.4 5.8h3.2" />
      </Accent>
    </Icon>
  );
}

// Bound book with themed bookmark ribbons and a khatam star on the cover.
export function SubjectsIcon({ className = "h-9 w-9" }) {
  return (
    <Icon className={className}>
      <rect x="8" y="7" width="23" height="28" rx="2" />
      <path d="M12.5 7v28M8 31h23" />
      <Accent>
        <path d="M17 7V2.8h3V7M22 7V4.2h3V7M27 7V3.5h2.6V7" />
        <rect x="18.2" y="15" width="7.6" height="7.6" />
        <rect x="18.2" y="15" width="7.6" height="7.6" transform="rotate(45 22 18.8)" />
      </Accent>
    </Icon>
  );
}

// Course certificate with a ribboned seal.
export function CoursesIcon({ className = "h-9 w-9" }) {
  return (
    <Icon className={className}>
      <rect x="5" y="7" width="30" height="21" rx="1.6" />
      <rect x="8" y="10" width="24" height="15" rx="0.8" strokeDasharray="1.6 1.8" strokeWidth="1" />
      <path d="M12 14.5h12M12 18h9M12 21.5h6" />
      <Accent>
        <circle cx="28" cy="25.5" r="4.6" />
        <circle cx="28" cy="25.5" r="2" />
        <path d="M25.6 29.4 24.2 36l2.3-1.2 1.5 2M30.4 29.4l1.4 6.6-2.3-1.2-1.5 2" />
      </Accent>
    </Icon>
  );
}

// Minbar: stairs rising to a domed canopy, where the khutbah is delivered.
export function KhutbaatIcon({ className = "h-9 w-9" }) {
  return (
    <Icon className={className}>
      <path d="M4 35.5h32" />
      <path d="M7 35.5V31h4v-4h4v-4h4v-4h5" />
      <path d="M24 19v16.5M32 11v24.5M24 11h8" />
      <path d="M23.4 11c.4-4.4 2.4-6.6 4.6-7.6 2.2 1 4.2 3.2 4.6 7.6" />
      <Accent>
        <path d="M28 3.4V1.6" />
        <path d="M8 28.5 22.5 14" />
        <path d="M12 24.5V27M16 20.5V23M20 16.5V19" />
        <path d="M26 35.5v-6.2c0-1.4.9-2.6 2-3.2 1.1.6 2 1.8 2 3.2v6.2" />
      </Accent>
    </Icon>
  );
}
