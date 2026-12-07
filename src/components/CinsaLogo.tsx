interface CinsaLogoProps {
  className?: string;
}

export function CinsaLogo({ className = 'w-[125px] h-[34px] lg:w-[170px] lg:h-[45px]' }: CinsaLogoProps) {
  return (
    <a
      href="#inicio"
      aria-label="CINSA — Envases y Empaques, ir al inicio"
      className={`inline-flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#203C33] rounded-sm ${className}`}
    >
      <svg
        viewBox="0 0 170 45"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        role="img"
        aria-hidden="true"
      >
        {/* Minimalist geometric vessel emblem */}
        <rect
          x="1.5"
          y="4.5"
          width="36"
          height="36"
          rx="9"
          stroke="#203C33"
          strokeWidth="1.6"
        />
        <path
          d="M15.5 11.5H23.5M16.5 11.5V15.5L13 20.5V31.5C13 33.1569 14.3431 34.5 16 34.5H23C24.6569 34.5 26 33.1569 26 31.5V20.5L22.5 15.5V11.5"
          stroke="#203C33"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="19.5" cy="26" r="2.2" fill="#CDA45D" />

        {/* Corporate Wordmark */}
        <text
          x="47"
          y="25"
          fill="#203C33"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="24"
          fontWeight="600"
          letterSpacing="0.16em"
        >
          CINSA
        </text>
        <text
          x="48"
          y="37"
          fill="#53685A"
          fontFamily="'Manrope', sans-serif"
          fontSize="7.4"
          fontWeight="600"
          letterSpacing="0.22em"
        >
          ENVASES Y EMPAQUES
        </text>
      </svg>
    </a>
  );
}
