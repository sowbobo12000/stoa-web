"use client";

import { useEffect, useRef, useMemo, useState } from "react";

// ============================================================================
// Dot Grid (drawn via canvas for performance)
// ============================================================================

function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const spacing = 40;
    const dotRadius = 1;
    const influenceRadius = 150;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };

    const onMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const { x: mx, y: my } = mouseRef.current;
      const time = frameRef.current * 0.005;
      frameRef.current++;

      for (let x = spacing / 2; x < w; x += spacing) {
        for (let y = spacing / 2; y < h; y += spacing) {
          const dx = x - mx;
          const dy = y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Base opacity with subtle wave
          let opacity = 0.06 + Math.sin(x * 0.01 + time) * Math.cos(y * 0.01 + time * 0.7) * 0.03;
          let radius = dotRadius;
          let r = 255, g = 255, b = 255;

          if (dist < influenceRadius) {
            const factor = 1 - dist / influenceRadius;
            const ease = factor * factor;
            opacity = 0.06 + ease * 0.4;
            radius = dotRadius + ease * 2;
            // Shift color toward primary
            r = Math.round(255 - ease * (255 - 108));
            g = Math.round(255 - ease * (255 - 92));
            b = Math.round(255 - ease * (255 - 231));
          }

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${opacity})`;
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouse);
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: 0.7 }}
    />
  );
}

// ============================================================================
// Aurora Blobs
// ============================================================================

function AuroraBlobs() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Primary aurora — large, slow */}
      <div
        className="absolute w-[900px] h-[600px] rounded-full"
        style={{
          top: "-10%",
          left: "20%",
          background: "radial-gradient(ellipse, rgba(108, 92, 231, 0.15) 0%, rgba(108, 92, 231, 0.05) 40%, transparent 70%)",
          animation: "aurora-drift 25s ease-in-out infinite, aurora-pulse 8s ease-in-out infinite",
          filter: "blur(80px)",
        }}
      />

      {/* Cyan aurora — accent */}
      <div
        className="absolute w-[700px] h-[500px] rounded-full"
        style={{
          top: "30%",
          right: "-10%",
          background: "radial-gradient(ellipse, rgba(0, 240, 255, 0.08) 0%, rgba(0, 240, 255, 0.02) 40%, transparent 70%)",
          animation: "aurora-drift-2 30s ease-in-out infinite",
          animationDelay: "-5s",
          filter: "blur(100px)",
        }}
      />

      {/* Rose accent — subtle */}
      <div
        className="absolute w-[500px] h-[400px] rounded-full"
        style={{
          bottom: "10%",
          left: "10%",
          background: "radial-gradient(ellipse, rgba(255, 59, 122, 0.06) 0%, transparent 60%)",
          animation: "aurora-drift 35s ease-in-out infinite",
          animationDelay: "-12s",
          filter: "blur(90px)",
        }}
      />

      {/* Secondary indigo — mid */}
      <div
        className="absolute w-[600px] h-[400px] rounded-full"
        style={{
          top: "60%",
          left: "40%",
          background: "radial-gradient(ellipse, rgba(162, 155, 254, 0.08) 0%, transparent 60%)",
          animation: "aurora-drift-2 28s ease-in-out infinite",
          animationDelay: "-8s",
          filter: "blur(90px)",
        }}
      />
    </div>
  );
}

// ============================================================================
// Beam Lines (shooting light beams)
// ============================================================================

function BeamLines() {
  const beams = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => ({
        id: i,
        left: `${12 + i * 18}%`,
        delay: `${i * 4}s`,
        duration: `${8 + i * 2}s`,
        width: i % 2 === 0 ? "1px" : "2px",
        opacity: 0.04 + (i % 3) * 0.02,
        color:
          i % 3 === 0
            ? "rgba(108, 92, 231, 0.3)"
            : i % 3 === 1
            ? "rgba(0, 240, 255, 0.2)"
            : "rgba(162, 155, 254, 0.25)",
      })),
    []
  );

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {beams.map((beam) => (
        <div
          key={beam.id}
          className="absolute top-0 h-[40vh]"
          style={{
            left: beam.left,
            width: beam.width,
            background: `linear-gradient(to bottom, transparent, ${beam.color}, transparent)`,
            animation: `beam-move ${beam.duration} linear infinite`,
            animationDelay: beam.delay,
            opacity: beam.opacity,
          }}
        />
      ))}
    </div>
  );
}

// ============================================================================
// Floating Particles
// ============================================================================

function FloatingParticles() {
  const [particles, setParticles] = useState<
    { id: number; left: string; size: number; delay: string; duration: string; opacity: number; color: string }[]
  >([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        size: 2 + Math.random() * 3,
        delay: `${Math.random() * 20}s`,
        duration: `${15 + Math.random() * 20}s`,
        opacity: 0.1 + Math.random() * 0.2,
        color:
          i % 4 === 0
            ? "rgba(108, 92, 231, 0.6)"
            : i % 4 === 1
            ? "rgba(0, 240, 255, 0.5)"
            : i % 4 === 2
            ? "rgba(162, 155, 254, 0.5)"
            : "rgba(255, 178, 36, 0.4)",
      }))
    );
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            bottom: "-5%",
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            animation: `particle-float ${p.duration} linear infinite`,
            animationDelay: p.delay,
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  );
}

// ============================================================================
// Export composite background
// ============================================================================

export function AnimatedBackground() {
  return (
    <>
      <DotGrid />
      <AuroraBlobs />
      <BeamLines />
      <FloatingParticles />
    </>
  );
}
