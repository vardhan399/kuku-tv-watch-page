const base = { width: 18, height: 18, viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };

export const HeartIcon = ({ filled }) => (
  <svg {...base} fill={filled ? "#e5322d" : "none"} stroke={filled ? "#e5322d" : "currentColor"}>
    <path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" />
  </svg>
);

export const BookmarkIcon = ({ filled }) => (
  <svg {...base} fill={filled ? "currentColor" : "none"}>
    <path d="M6 3h12v18l-6-4-6 4z" />
  </svg>
);

export const ShareIcon = () => (
  <svg {...base} fill="none">
    <path d="M4 20v-3a8 8 0 0 1 8-8h8M16 4l4 5-4 5" />
  </svg>
);
