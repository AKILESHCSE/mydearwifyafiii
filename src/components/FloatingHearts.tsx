/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";

interface FloatingHeartsProps {
  intensity?: number;
}

export default function FloatingHearts({ intensity = 15 }: FloatingHeartsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let hearts: Array<{
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      opacity: number;
      angle: number;
      pulseSpeed: number;
      color: string;
    }> = [];

    const colors = [
      "rgba(244, 63, 94, 0.6)",   // Rose
      "rgba(236, 72, 153, 0.5)",  // Pink
      "rgba(168, 85, 247, 0.45)", // Purple
      "rgba(192, 132, 252, 0.4)", // Light Purple
      "rgba(251, 113, 133, 0.5)", // Soft Pink
    ];

    const resizeCanvas = () => {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Function to draw a standard heart vector on canvas
    const drawHeart = (
      context: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      color: string,
      opacity: number,
      angle: number
    ) => {
      context.save();
      context.translate(x, y);
      context.rotate(angle);
      context.globalAlpha = opacity;
      context.beginPath();
      
      // Heart path
      const topCurveHeight = size * 0.3;
      context.moveTo(0, topCurveHeight);
      
      // Left side curve
      context.bezierCurveTo(
        -size / 2, 
        -size / 2, 
        -size, 
        topCurveHeight, 
        0, 
        size
      );
      
      // Right side curve
      context.bezierCurveTo(
        size, 
        topCurveHeight, 
        size / 2, 
        -size / 2, 
        0, 
        topCurveHeight
      );

      context.closePath();
      context.fillStyle = color;
      
      // Glow effect for interactive feel
      context.shadowBlur = size * 0.8;
      context.shadowColor = color;
      
      context.fill();
      context.restore();
    };

    // Initialize hearts
    for (let i = 0; i < intensity; i++) {
      hearts.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight + window.innerHeight,
        size: Math.random() * 12 + 6,
        speedY: -(Math.random() * 0.8 + 0.3),
        speedX: Math.random() * 0.4 - 0.2,
        opacity: Math.random() * 0.6 + 0.3,
        angle: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.02 + 0.005,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      hearts.forEach((heart) => {
        // Move heart
        heart.y += heart.speedY;
        heart.x += heart.speedX;
        heart.angle += 0.002;
        
        // Soft swaying
        heart.speedX = Math.sin(heart.y * 0.01) * 0.2;

        // Reset if goes off screen
        if (heart.y < -30) {
          heart.y = canvas.height + 30;
          heart.x = Math.random() * canvas.width;
          heart.opacity = Math.random() * 0.6 + 0.3;
        }

        // Pulse size slightly
        const scale = 1 + Math.sin(Date.now() * heart.pulseSpeed) * 0.1;

        drawHeart(
          ctx,
          heart.x,
          heart.y,
          heart.size * scale,
          heart.color,
          heart.opacity,
          heart.angle
        );
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [intensity]);

  return (
    <canvas
      id="floating-hearts-canvas"
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-10 block h-full w-full opacity-60"
    />
  );
}
