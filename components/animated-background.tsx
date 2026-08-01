"use client";

export function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* soft light blobs */}
      <div className="absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-[110px] animate-float" />
      <div
        className="absolute top-1/3 -right-24 h-[24rem] w-[24rem] rounded-full bg-accent/[0.08] blur-[120px] animate-float"
        style={{ animationDelay: "-3s" }}
      />
      <div className="absolute bottom-0 left-1/4 h-[20rem] w-[20rem] rounded-full bg-success/[0.05] blur-[130px]" />

      {/* faint network / graph lines */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.06] dark:opacity-[0.08]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g stroke="currentColor" className="text-text-primary" strokeWidth="1">
          <line x1="80" y1="120" x2="340" y2="260" />
          <line x1="340" y1="260" x2="220" y2="480" />
          <line x1="340" y1="260" x2="600" y2="200" />
          <line x1="600" y1="200" x2="860" y2="340" />
          <line x1="860" y1="340" x2="1120" y2="220" />
          <line x1="860" y1="340" x2="980" y2="560" />
          <line x1="220" y1="480" x2="480" y2="600" />
          <line x1="480" y1="600" x2="760" y2="700" />
          <line x1="1120" y1="220" x2="1360" y2="360" />
          <line x1="980" y1="560" x2="1240" y2="640" />
        </g>
        <g fill="currentColor" className="text-accent">
          <circle cx="80" cy="120" r="3" />
          <circle cx="340" cy="260" r="3" />
          <circle cx="220" cy="480" r="3" />
          <circle cx="600" cy="200" r="3" />
          <circle cx="860" cy="340" r="3" />
          <circle cx="1120" cy="220" r="3" />
          <circle cx="980" cy="560" r="3" />
          <circle cx="480" cy="600" r="3" />
          <circle cx="760" cy="700" r="3" />
          <circle cx="1360" cy="360" r="3" />
          <circle cx="1240" cy="640" r="3" />
        </g>
      </svg>
    </div>
  );
}
