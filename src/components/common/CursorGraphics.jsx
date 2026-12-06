import React, { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

const TRAIL_COLORS = [
  [99, 102, 241],  // Soft Indigo
  [6, 182, 212],   // Crisp Cyan
  [139, 92, 246],  // Soft Violet
  [20, 184, 166],  // Mint Teal
  [56, 189, 248]   // Sky Blue
];

/**
 * Renders lightweight, pointer-transparent cursor trail particles,
 * a smooth dual-shade cursor aura, and subtle click ripples across the viewport.
 */
const CursorGraphics = () => {
  const canvasRef = useRef(null);
  const { darkMode } = useTheme();
  const darkModeRef = useRef(darkMode);

  useEffect(() => {
    darkModeRef.current = darkMode;
  }, [darkMode]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const pointer = { x: -200, y: -200, active: false };
    const aura = { x: -200, y: -200 };
    const particles = [];
    const ripples = [];
    let colorCursor = 0;
    let lastSpawnX = -200;
    let lastSpawnY = -200;

    const spawnParticles = (x, y, count = 2) => {
      for (let i = 0; i < count; i++) {
        const rgb = TRAIL_COLORS[colorCursor % TRAIL_COLORS.length];
        colorCursor++;
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.4 + Math.random() * 1.1;
        particles.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.25,
          radius: 3 + Math.random() * 4.5,
          life: 1,
          decay: 0.02 + Math.random() * 0.015,
          rgb
        });
      }
      if (particles.length > 75) {
        particles.splice(0, particles.length - 75);
      }
    };

    const handleMouseMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!pointer.active) {
        aura.x = e.clientX;
        aura.y = e.clientY;
        pointer.active = true;
      }

      const dx = e.clientX - lastSpawnX;
      const dy = e.clientY - lastSpawnY;
      if (dx * dx + dy * dy >= 36) {
        lastSpawnX = e.clientX;
        lastSpawnY = e.clientY;
        spawnParticles(e.clientX, e.clientY, 2);
      }
    };

    const handleMouseDown = (e) => {
      const rgb = TRAIL_COLORS[colorCursor % TRAIL_COLORS.length];
      colorCursor++;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: 48,
        life: 1,
        rgb
      });
      spawnParticles(e.clientX, e.clientY, 6);
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    let rafId = null;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        aura.x += (pointer.x - aura.x) * 0.16;
        aura.y += (pointer.y - aura.y) * 0.16;

        const isDark = darkModeRef.current;
        const grad = ctx.createRadialGradient(aura.x, aura.y, 4, aura.x, aura.y, 130);
        grad.addColorStop(0, isDark ? 'rgba(99, 102, 241, 0.20)' : 'rgba(99, 102, 241, 0.14)');
        grad.addColorStop(0.5, isDark ? 'rgba(6, 182, 212, 0.12)' : 'rgba(6, 182, 212, 0.08)');
        grad.addColorStop(1, 'rgba(6, 182, 212, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(aura.x, aura.y, 130, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update & draw floating cursor trail particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.98;
        p.vy *= 0.98;
        p.life -= p.decay;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const [r, g, b] = p.rgb;
        const alpha = p.life * (darkModeRef.current ? 0.65 : 0.5);
        const currentRadius = Math.max(0.6, p.radius * p.life);

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, currentRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Connect adjacent trail points with subtle gradient ribbon
      if (particles.length > 2) {
        for (let i = 1; i < particles.length; i++) {
          const prev = particles[i - 1];
          const curr = particles[i];
          const dx = curr.x - prev.x;
          const dy = curr.y - prev.y;
          if (dx * dx + dy * dy < 1800) {
            const [r, g, b] = curr.rgb;
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(prev.life, curr.life) * 0.28})`;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(curr.x, curr.y);
            ctx.stroke();
          }
        }
      }

      // Click ripple rings
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += (rp.maxRadius - rp.radius) * 0.14;
        rp.life -= 0.035;
        if (rp.life <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        const [r, g, b] = rp.rgb;
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${rp.life * 0.45})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-40"
    />
  );
};

export default CursorGraphics;
