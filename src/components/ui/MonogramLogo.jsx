export default function MonogramLogo({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="64" height="64" rx="14" fill="#0e1c1f" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="12.5"
        stroke="#35c9b3"
        strokeOpacity="0.35"
        strokeWidth="2"
      />
      <path
        d="M15.5 20h10.2c7 0 11.6 4.7 11.6 12s-4.6 12-11.6 12H15.5V20zm5.1 4.6v14.8h4.9c4.1 0 6.6-2.9 6.6-7.4s-2.5-7.4-6.6-7.4h-4.9z"
        fill="#eef4f2"
      />
      <path
        d="M48.2 31.2h-8.8v4.2h4.2c-.5 2.4-2.4 4-5.1 4-3.7 0-6.2-2.9-6.2-7.4s2.6-7.4 6.4-7.4c2.4 0 4.2 1 5.2 2.7l4.1-2.5C46.4 21.8 43 20 38.7 20c-6.8 0-11.7 5-11.7 12s4.8 12 11.5 12c6.3 0 10.1-4.1 10.1-10.6 0-.8-.1-1.5-.4-2.2z"
        fill="#ff8a42"
      />
    </svg>
  );
}
