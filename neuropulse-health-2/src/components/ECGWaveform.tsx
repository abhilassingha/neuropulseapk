import React, { useEffect, useRef } from 'react';

interface ECGProps {
  data: number[];
  color?: string;
  height?: number;
  width?: number;
  showGrid?: boolean;
}

export const ECGWaveform: React.FC<ECGProps> = ({ 
  data, 
  color = "#2dd4bf", 
  height = 150,
  showGrid = true 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.getScenePoint ? null : canvasRef.current; // Simple check for canvas
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    ctx.scale(dpr, dpr);

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;

    ctx.clearRect(0, 0, w, h);

    if (showGrid) {
      ctx.strokeStyle = '#ffffff05';
      ctx.lineWidth = 1;
      
      // Vertical grid (time markers every 200ms)
      // Total points = 200, each 20ms. Total = 4000ms.
      // 200ms is 1/20 of the total width.
      const timeStep = w / 20;
      for (let x = 0; x <= w; x += timeStep) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      // Horizontal grid (amplitude markers every 0.2mV)
      // y = h/2 - (val * h/3). 1.0 unit = h/3 pixels.
      // 0.2 units = h/15 pixels.
      const ampStep = h / 15;
      for (let y = h / 2; y <= h; y += ampStep) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      for (let y = h / 2; y >= 0; y -= ampStep) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      
      // Major grid lines (1s markers)
      ctx.strokeStyle = '#ffffff10';
      const majorTimeStep = w / 4;
      for (let x = 0; x <= w; x += majorTimeStep) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      
      // Major amplitude lines (1mV markers)
      const majorAmpStep = h / 3;
      for (let y = h / 2; y <= h; y += majorAmpStep) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      for (let y = h / 2; y >= 0; y -= majorAmpStep) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    }

    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.lineJoin = 'round';
    ctx.beginPath();

    const step = w / (data.length - 1);
    data.forEach((val, i) => {
      const x = i * step;
      const y = h / 2 - (val * h / 3);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
      
      // R-peak marker simulation (simple threshold)
      if (val > 0.8) {
        ctx.save();
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(x, y - 10, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    });
    ctx.stroke();

  }, [data, color, showGrid]);

  return (
    <canvas 
      ref={canvasRef} 
      className="w-full h-full block" 
      style={{ height: `${height}px` }}
    />
  );
};
