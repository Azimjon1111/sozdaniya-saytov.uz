/** Анимированная «водная» подложка — векторная замена фото из макета. */
export function Waves({ className = "" }: { className?: string }) {
  return (
    <div className={`wave-field ${className}`} aria-hidden="true">
      <div className="ripples" />
      <svg
        className="absolute bottom-0 left-0 w-full h-[38%] min-h-[120px]"
        viewBox="0 0 2880 320"
        preserveAspectRatio="none"
        fill="none"
      >
        <g className="wave-line wave-line--slow" opacity="0.22">
          <path
            d="M0 190 C 240 130, 480 250, 720 190 S 1200 130, 1440 190 S 1920 250, 2160 190 S 2640 130, 2880 190 L2880 320 L0 320Z"
            fill="#ffffff"
          />
        </g>
        <g className="wave-line" opacity="0.16">
          <path
            d="M0 230 C 300 170, 600 290, 900 230 S 1500 170, 1800 230 S 2400 290, 2880 230 L2880 320 L0 320Z"
            fill="#ffffff"
          />
        </g>
        <g className="wave-line wave-line--fast" opacity="0.28">
          <path
            d="M0 268 C 200 238, 400 300, 720 268 S 1160 238, 1440 268 S 1880 300, 2160 268 S 2600 238, 2880 268 L2880 320 L0 320Z"
            fill="#041f34"
          />
        </g>
      </svg>
    </div>
  );
}
