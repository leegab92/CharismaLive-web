import React, { useEffect, useRef } from 'react';
import { ANIMATION_PRESETS } from '../data/defaults';
import type { BackgroundConfig } from '../types/worship';

interface LiveBackgroundProps {
  background: BackgroundConfig;
  compact?: boolean;
}

// Renders live animated bright sanctuary backgrounds, uploaded images, or looping videos.
export const LiveBackground: React.FC<LiveBackgroundProps> = ({ background, compact = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const preset =
    ANIMATION_PRESETS.find((p) => p.id === background.animationId) ?? ANIMATION_PRESETS[0];

  // Particle / Sunbeam gentle canvas animation when sanctuary-particles or morning-sunbeams is active
  useEffect(() => {
    if (!background.enabled) return;
    if (background.kind !== 'animation') return;
    if (
      background.animationId !== 'sanctuary-particles' &&
      background.animationId !== 'morning-sunbeams' &&
      background.animationId !== 'golden-radiance'
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = canvas.offsetWidth || 800;
      canvas.height = canvas.offsetHeight || 450;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = compact ? 18 : 34;
    const particles = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: (compact ? 1.5 : 3) + Math.random() * (compact ? 3 : 6),
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.18 - Math.random() * 0.35,
      alpha: 0.2 + Math.random() * 0.4,
      hue: idx % 2 === 0 ? '251, 191, 36' : '255, 255, 255',
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -20) {
          p.y = canvas.height + 20;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -20) p.x = canvas.width + 20;
        if (p.x > canvas.width + 20) p.x = -20;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [background.enabled, background.kind, background.animationId, compact]);

  // When Live Background is toggled OFF, show a clean bright solid ivory canvas
  if (!background.enabled) {
    return (
      <div className="absolute inset-0 bg-[#FAF8F4] pointer-events-none select-none" />
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {background.kind === 'image' && background.customUrl ? (
        <img
          src={background.customUrl}
          alt="Presentation background"
          className="w-full h-full object-cover"
        />
      ) : background.kind === 'video' && background.customUrl ? (
        <video
          src={background.customUrl}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
      ) : (
        <div
          className="w-full h-full animate-cloud-flow"
          style={{ backgroundImage: preset.previewCss }}
        >
          <div
            className="absolute -inset-12 animate-sunbeam"
            style={{
              background:
                'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.65) 0%, rgba(254,243,199,0.35) 35%, transparent 70%)',
            }}
          />
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        </div>
      )}

      {/* Bright luminous veil so words stay crisp and never dampened */}
      {background.brightnessOverlay > 0 && (
        <div
          className="absolute inset-0 bg-white"
          style={{ opacity: background.brightnessOverlay }}
        />
      )}
    </div>
  );
};
