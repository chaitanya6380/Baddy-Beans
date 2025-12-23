import React, { useEffect, useRef } from 'react';

const BackgroundStorm: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    interface Bolt {
      x: number;
      y: number;
      segments: { x: number; y: number }[];
      alpha: number;
      life: number;
    }

    const bolts: Bolt[] = [];

    const createBolt = (x: number, y: number): Bolt => {
      const segments = [{ x, y }];
      let currentX = x;
      let currentY = y;
      const length = Math.random() * h * 0.5 + 200; // Variable length

      for (let i = 0; i < 20; i++) {
        currentY += length / 20;
        currentX += (Math.random() - 0.5) * 50; // Zigzag
        segments.push({ x: currentX, y: currentY });
      }

      return {
        x,
        y,
        segments,
        alpha: 1,
        life: Math.random() * 10 + 5,
      };
    };

    const loop = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)'; // Fade effect
      ctx.fillRect(0, 0, w, h);

      // Random lightning generation
      if (Math.random() < 0.02) { // Chance of lightning
         bolts.push(createBolt(Math.random() * w, 0));
      }

      // Draw bolts
      for (let i = bolts.length - 1; i >= 0; i--) {
        const bolt = bolts[i];
        ctx.beginPath();
        ctx.moveTo(bolt.segments[0].x, bolt.segments[0].y);
        for (const p of bolt.segments) {
          ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = `rgba(255, 0, 0, ${bolt.alpha})`;
        ctx.lineWidth = 2;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#FF0000';
        ctx.stroke();
        ctx.shadowBlur = 0;

        bolt.alpha -= 0.05;
        bolt.life--;

        if (bolt.life <= 0 || bolt.alpha <= 0) {
          bolts.splice(i, 1);
        }
      }

      // Static noise/dust
      for (let i = 0; i < 5; i++) {
         const x = Math.random() * w;
         const y = Math.random() * h;
         ctx.fillStyle = `rgba(255, 0, 0, ${Math.random() * 0.2})`;
         ctx.fillRect(x, y, 2, 2);
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-40 mix-blend-screen"
    />
  );
};

export default BackgroundStorm;