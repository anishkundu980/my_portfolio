"use client";

const frames = [
  { left: "5%", top: "16%", width: 140, height: 140, duration: 32, delay: -8 },
  { left: "22%", top: "62%", width: 210, height: 130, duration: 38, delay: -16 },
  { left: "38%", top: "12%", width: 100, height: 180, duration: 30, delay: -4 },
  { left: "56%", top: "68%", width: 160, height: 160, duration: 36, delay: -22 },
  { left: "72%", top: "20%", width: 230, height: 150, duration: 40, delay: -12 },
  { left: "88%", top: "58%", width: 110, height: 190, duration: 34, delay: -28 },
  { left: "10%", top: "82%", width: 180, height: 110, duration: 42, delay: -20 },
  { left: "48%", top: "40%", width: 90, height: 90, duration: 28, delay: -10 },
];

export default function ParticleField() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
      {frames.map((frame, index) => (
        <div
          key={index}
          className="ambient-frame"
          style={{
            left: frame.left,
            top: frame.top,
            width: frame.width,
            height: frame.height,
            animationDuration: `${frame.duration}s`,
            animationDelay: `${frame.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
