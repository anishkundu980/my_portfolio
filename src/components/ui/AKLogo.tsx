"use client";

interface AKLogoProps {
  className?: string;
  size?: "sm" | "md";
}

export default function AKLogo({ className = "", size = "md" }: AKLogoProps) {
  const dims = size === "sm" ? "w-9 h-7" : "w-11 h-8";

  return (
    <span className={`inline-flex items-center gap-2 select-none group ${className}`}>
      <svg
        viewBox="0 0 56 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${dims} transition-transform duration-300 group-hover:scale-[1.03]`}
        aria-hidden="true"
      >
        {/* Outer sleek chamfered frame */}
        <path
          d="M6 1H50L55 6V30L50 35H6L1 30V6L6 1Z"
          className="fill-[#0c0c0c] stroke-white/15 group-hover:stroke-[#ff4500]/60 transition-colors duration-300"
          strokeWidth="1.25"
        />
        {/* Modern geometric 'A' */}
        <path
          d="M11 26L18.5 10H21.2L26.5 26H23.2L22 22H15.8L14.2 26H11ZM16.8 19.3H21.1L19.4 13.8L16.8 19.3Z"
          fill="#FFFFFF"
        />
        {/* Modern geometric 'K' vertical stem */}
        <path d="M30 10H33.2V26H30V10Z" fill="#FFFFFF" />
        {/* Upper diagonal of 'K' in electric orange */}
        <path
          d="M33.2 18.2L41.6 10H45.6L36.5 18.6L33.2 18.2Z"
          fill="#FF4500"
        />
        {/* Lower leg of 'K' */}
        <path
          d="M35.4 17.6L45.8 26H41.4L33.2 19.2L35.4 17.6Z"
          fill="#FFFFFF"
        />
        {/* Precision accent dot */}
        <circle cx="48.5" cy="24.5" r="1.6" fill="#FF4500" />
      </svg>
    </span>
  );
}
