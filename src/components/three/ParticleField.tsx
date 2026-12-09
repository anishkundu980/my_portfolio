"use client";

export default function ParticleField() {
  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#050505]"
      aria-hidden="true"
    >
      {/* 3D Fluted Striped Architectural Plane (Upper-Right Depth Layer) */}
      <div
        className="animate-stripe-plane absolute -top-24 -right-24 w-[780px] h-[520px] opacity-75"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255, 69, 0, 0.24) 0px, rgba(255, 69, 0, 0.24) 2px, rgba(255, 255, 255, 0.04) 2px, rgba(255, 255, 255, 0.04) 8px, rgba(5, 5, 5, 0.92) 8px, rgba(5, 5, 5, 0.92) 22px, rgba(255, 106, 43, 0.08) 22px, rgba(255, 106, 43, 0.08) 24px, transparent 24px, transparent 34px)",
          maskImage:
            "radial-gradient(ellipse 75% 75% at 55% 45%, #000 15%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 75% at 55% 45%, #000 15%, transparent 78%)",
        }}
      />

      {/* Secondary 3D Striped Ribbed Ribbon (Mid-Left Depth Layer) */}
      <div
        className="absolute top-[28%] -left-36 w-[560px] h-[420px] opacity-55"
        style={{
          transform:
            "perspective(1000px) rotateX(-16deg) rotateY(28deg) rotateZ(18deg)",
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255, 69, 0, 0.2) 0px, rgba(255, 69, 0, 0.2) 1.5px, rgba(255, 255, 255, 0.03) 1.5px, rgba(255, 255, 255, 0.03) 9px, rgba(5, 5, 5, 0.9) 9px, rgba(5, 5, 5, 0.9) 28px)",
          maskImage:
            "radial-gradient(ellipse 70% 70% at 45% 50%, #000 10%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 70% at 45% 50%, #000 10%, transparent 75%)",
        }}
      />

      {/* 3D Perspective Receding Striped Floor */}
      <div
        className="absolute inset-x-[-20%] bottom-[-12%] h-[58vh] opacity-70"
        style={{
          perspective: "680px",
          perspectiveOrigin: "50% 0%",
        }}
      >
        <div
          className="animate-stripe-floor w-full h-full origin-top"
          style={{
            transform: "rotateX(70deg)",
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(255, 69, 0, 0.24) 0px, rgba(255, 69, 0, 0.24) 1.5px, transparent 1.5px, transparent 56px), repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.05) 0px, rgba(255, 255, 255, 0.05) 1px, transparent 1px, transparent 56px)",
            maskImage:
              "radial-gradient(ellipse 78% 85% at 50% 60%, #000 10%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 78% 85% at 50% 60%, #000 10%, transparent 80%)",
          }}
        />
      </div>

      {/* Top-right vibrant orange atmospheric glow */}
      <div
        className="animate-ember-drift absolute -top-40 -right-24 w-[520px] h-[520px] rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 69, 0, 0.24) 0%, rgba(255, 42, 0, 0.08) 45%, transparent 72%)",
        }}
      />

      {/* Mid-left warm dark-orange ambient wash */}
      <div
        className="animate-ember-drift absolute top-[44%] -left-44 w-[460px] h-[460px] rounded-full blur-[140px]"
        style={{
          animationDelay: "-6s",
          background:
            "radial-gradient(circle, rgba(255, 77, 0, 0.16) 0%, rgba(204, 41, 0, 0.06) 50%, transparent 75%)",
        }}
      />

      {/* Subtle vignette so center typography stays razor-sharp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 38% 45%, rgba(5, 5, 5, 0.45) 0%, rgba(5, 5, 5, 0.15) 55%, rgba(5, 5, 5, 0.72) 100%)",
        }}
      />
    </div>
  );
}
