import React, { useEffect, useRef } from 'react';

interface CursorEffectProps {
  theme: 'dark' | 'light' | 'neon';
  onCursorMove?: (x: number, y: number) => void;
}

const CursorEffect: React.FC<CursorEffectProps> = ({ theme, onCursorMove }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const ripples = useRef<Array<{
    x: number;
    y: number;
    radius: number;
    maxRadius: number;
    alpha: number;
    speed: number;
  }>>([]);
  const lastRippleTime = useRef(0);
  const typewriterEffect = useRef({
    lastX: 0,
    lastY: 0,
    typing: false,
    keystrokes: [] as Array<{
      x: number;
      y: number;
      alpha: number;
      char: string;
    }>
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      
      // Notify parent component of cursor movement
      if (onCursorMove) {
        onCursorMove(e.clientX, e.clientY);
      }
      
      // Create ripple effect on movement
      const now = Date.now();
      if (now - lastRippleTime.current > 100) { // Reduced frequency for cleaner look
        ripples.current.push({
          x: e.clientX,
          y: e.clientY,
          radius: 0,
          maxRadius: 80 + Math.random() * 40,
          alpha: 0.15,
          speed: 3 + Math.random() * 3
        });
        lastRippleTime.current = now;
        
        // Limit ripples
        if (ripples.current.length > 6) {
          ripples.current.shift();
        }
      }
      
      // Detect typing motion
      const distance = Math.sqrt(
        Math.pow(e.clientX - typewriterEffect.current.lastX, 2) + 
        Math.pow(e.clientY - typewriterEffect.current.lastY, 2)
      );
      
      if (distance > 5) {
        typewriterEffect.current.typing = true;
        
        // Add keystroke effect occasionally
        if (Math.random() > 0.8) {
          const chars = ['_', '.', '|', '-'];
          typewriterEffect.current.keystrokes.push({
            x: e.clientX + (Math.random() - 0.5) * 20,
            y: e.clientY + (Math.random() - 0.5) * 20,
            alpha: 0.8,
            char: chars[Math.floor(Math.random() * chars.length)]
          });
        }
        
        // Limit keystrokes
        if (typewriterEffect.current.keystrokes.length > 20) {
          typewriterEffect.current.keystrokes.splice(0, typewriterEffect.current.keystrokes.length - 20);
        }
        
        typewriterEffect.current.lastX = e.clientX;
        typewriterEffect.current.lastY = e.clientY;
      } else {
        typewriterEffect.current.typing = false;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const getColors = () => {
      switch (theme) {
        case 'dark':
          return { primary: '#8b5cf6', secondary: '#7c3aed', ink: '#f1f5f9' };
        case 'light':
          return { primary: '#6366f1', secondary: '#4f46e5', ink: '#1e293b' };
        case 'neon':
          return { primary: '#00ff88', secondary: '#00cc6a', ink: '#ffffff' };
        default:
          return { primary: '#8b5cf6', secondary: '#7c3aed', ink: '#f1f5f9' };
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const colors = getColors();

      // Draw ripple effects
      ripples.current.forEach((ripple, index) => {
        ripple.radius += ripple.speed;
        ripple.alpha -= 0.008;
        
        if (ripple.alpha <= 0 || ripple.radius >= ripple.maxRadius) {
          ripples.current.splice(index, 1);
          return;
        }
        
        ctx.save();
        ctx.globalAlpha = ripple.alpha;
        ctx.strokeStyle = colors.primary;
        ctx.lineWidth = 1;
        ctx.setLineDash([8, 8]);
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        ctx.stroke();
        
        // Inner ripple
        ctx.globalAlpha = ripple.alpha * 0.3;
        ctx.strokeStyle = colors.secondary;
        ctx.lineWidth = 0.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.radius * 0.6, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      // Draw enhanced cursor glow effect
      ctx.save();
      
      // Outer glow
      ctx.globalAlpha = 0.08;
      const outerGradient = ctx.createRadialGradient(
        mousePos.current.x, mousePos.current.y, 0,
        mousePos.current.x, mousePos.current.y, 60
      );
      outerGradient.addColorStop(0, colors.primary);
      outerGradient.addColorStop(1, 'transparent');
      ctx.fillStyle = outerGradient;
      ctx.beginPath();
      ctx.arc(mousePos.current.x, mousePos.current.y, 60, 0, Math.PI * 2);
      ctx.fill();
      
      // Inner bright core
      ctx.globalAlpha = 0.2;
      const innerGradient = ctx.createRadialGradient(
        mousePos.current.x, mousePos.current.y, 0,
        mousePos.current.x, mousePos.current.y, 20
      );
      innerGradient.addColorStop(0, colors.primary);
      innerGradient.addColorStop(1, 'transparent');
      ctx.fillStyle = innerGradient;
      ctx.beginPath();
      ctx.arc(mousePos.current.x, mousePos.current.y, 20, 0, Math.PI * 2);
      ctx.fill();
      
      // Bright center dot
      ctx.globalAlpha = 0.6;
      ctx.fillStyle = colors.primary;
      ctx.beginPath();
      ctx.arc(mousePos.current.x, mousePos.current.y, 2, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.restore();

      // Update and draw keystroke effects
      typewriterEffect.current.keystrokes.forEach((keystroke, index) => {
        keystroke.alpha -= 0.03;
        
        if (keystroke.alpha <= 0) {
          typewriterEffect.current.keystrokes.splice(index, 1);
          return;
        }

        ctx.save();
        ctx.globalAlpha = keystroke.alpha;
        ctx.fillStyle = colors.ink;
        ctx.font = '12px monospace';
        ctx.fillText(keystroke.char, keystroke.x, keystroke.y);
        ctx.restore();
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-10"
    />
  );
};

export default CursorEffect;