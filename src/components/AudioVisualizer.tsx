import React, { useEffect, useRef } from 'react';

interface AudioVisualizerProps {
  isActive: boolean;
  activeSpeaker: 'A' | 'B' | 'NONE';
  partyAName: string;
  partyBName: string;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({
  isActive,
  activeSpeaker,
  partyAName,
  partyBName
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const centerY = height / 2;

      // Draw middle baseline
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(width, centerY);
      ctx.stroke();
      ctx.setLineDash([]);

      const bars = 48;
      const barWidth = width / bars;

      for (let i = 0; i < bars; i++) {
        const x = i * barWidth;
        const normalizedX = i / bars;

        let amplitude = 4;
        let color = '#475569';

        if (isActive) {
          if (activeSpeaker === 'A') {
            // Party A waveform (Amber / Saffron)
            amplitude = Math.sin(phase + i * 0.4) * 28 + Math.cos(phase * 1.5 + i * 0.2) * 16;
            color = normalizedX < 0.5 ? '#f59e0b' : '#64748b';
          } else if (activeSpeaker === 'B') {
            // Party B waveform (Emerald Green)
            amplitude = Math.sin(phase + i * 0.45) * 32 + Math.cos(phase * 1.8 + i * 0.3) * 18;
            color = normalizedX >= 0.5 ? '#10b981' : '#64748b';
          } else {
            // Ambient background listening
            amplitude = Math.sin(phase + i * 0.2) * 10;
            color = '#38bdf8';
          }
        }

        const barHeight = Math.max(4, Math.abs(amplitude));

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(x + 2, centerY - barHeight / 2, barWidth - 4, barHeight, 3);
        ctx.fill();
      }

      phase += 0.08;
      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [isActive, activeSpeaker]);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl backdrop-blur-md">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className={`inline-block w-2.5 h-2.5 rounded-full ${activeSpeaker === 'A' ? 'bg-amber-400 animate-ping' : 'bg-slate-600'}`} />
          <span className={`text-xs font-semibold uppercase tracking-wider ${activeSpeaker === 'A' ? 'text-amber-400' : 'text-slate-400'}`}>
            Speaker 1: {partyAName || 'Party A'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-slate-400 uppercase tracking-widest px-2 py-0.5 rounded bg-slate-800/80 border border-slate-700">
            {isActive ? (activeSpeaker !== 'NONE' ? `LIVE STREAMING [${activeSpeaker}]` : 'AMBIENT LISTENING') : 'IDLE / READY'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className={`text-xs font-semibold uppercase tracking-wider ${activeSpeaker === 'B' ? 'text-emerald-400' : 'text-slate-400'}`}>
            Speaker 2: {partyBName || 'Party B'}
          </span>
          <span className={`inline-block w-2.5 h-2.5 rounded-full ${activeSpeaker === 'B' ? 'bg-emerald-400 animate-ping' : 'bg-slate-600'}`} />
        </div>
      </div>

      <div className="relative h-24 w-full bg-slate-950/70 rounded-xl overflow-hidden border border-slate-800/80 flex items-center justify-center">
        <canvas
          ref={canvasRef}
          width={640}
          height={96}
          className="w-full h-full block"
        />

        {!isActive && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/60 backdrop-blur-[2px]">
            <p className="text-xs text-slate-400 font-mono tracking-wide">
              Press "Start Ambient Listening" or choose a Scenario below to activate dual stream
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
