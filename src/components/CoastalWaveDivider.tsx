export default function CoastalWaveDivider() {
  return (
    <div
      className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden leading-none z-10"
      aria-hidden="true"
    >
      <div className="relative w-[106%] -left-[3%] h-12 sm:h-20">
        {/* Soft seafoam / sunlit water wash */}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full animate-wave-drift-slow"
        >
          <path
            d="M0,48 C240,95 480,10 720,52 C960,94 1200,20 1440,56 L1440,120 L0,120 Z"
            fill="#DFC89F"
            fillOpacity="0.45"
          />
        </svg>

        {/* Warm beach sand shoreline */}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full animate-wave-drift"
        >
          <path
            d="M0,72 C320,24 620,104 960,58 C1180,28 1340,68 1440,78 L1440,120 L0,120 Z"
            fill="#F2E5D0"
          />
        </svg>
      </div>
    </div>
  );
}
