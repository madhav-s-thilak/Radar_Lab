import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { Settings, Eye, EyeOff, Info, Maximize2, MousePointer2 } from 'lucide-react';
import { cn } from '../lib/utils';
import radargramsData from '../data/radargrams.json';

export default function RadargramViewer() {
  const [selectedRadargram] = useState(radargramsData.radargrams[0]);
  const [showSurface, setShowSurface] = useState(true);
  const [showMelt, setShowMelt] = useState(false);
  const [hoverTrace, setHoverTrace] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Simulate radargram drawing
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background noise
    for (let x = 0; x < canvas.width; x += 2) {
      for (let y = 0; y < canvas.height; y += 2) {
        const val = Math.random() * 50;
        ctx.fillStyle = `rgb(${val}, ${val}, ${val})`;
        ctx.fillRect(x, y, 2, 2);
      }
    }

    // Draw surface echo
    ctx.beginPath();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    for (let x = 0; x < canvas.width; x++) {
      const surfaceY = 100 + Math.sin(x * 0.02) * 10 + Math.random() * 2;
      if (x === 0) ctx.moveTo(x, surfaceY);
      else ctx.lineTo(x, surfaceY);
      
      // Draw bright echo
      const gradient = ctx.createLinearGradient(x, surfaceY - 5, x, surfaceY + 20);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
      gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.8)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(x, surfaceY - 5, 1, 25);
    }
    ctx.stroke();

    // Draw Melt Overlay if enabled
    if (showMelt) {
      ctx.fillStyle = 'rgba(239, 68, 68, 0.3)';
      ctx.fillRect(0, 80, canvas.width * 0.4, 60);
      
      ctx.strokeStyle = '#ef4444';
      ctx.setLineDash([5, 5]);
      ctx.strokeRect(0, 80, canvas.width * 0.4, 60);
      ctx.setLineDash([]);
    }

    // Draw Surface Line if enabled
    if (showSurface) {
      ctx.beginPath();
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x++) {
        const surfaceY = 100 + Math.sin(x * 0.02) * 10;
        if (x === 0) ctx.moveTo(x, surfaceY);
        else ctx.lineTo(x, surfaceY);
      }
      ctx.stroke();
    }
  }, [showSurface, showMelt]);

  return (
    <div className="p-6 lg:p-12 max-w-7xl mx-auto h-full flex flex-col">
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold mb-2">Radargram Viewer</h1>
          <div className="flex items-center gap-2 text-white/40 font-mono text-xs">
            <span className="px-2 py-0.5 bg-white/5 rounded border border-white/10 uppercase tracking-widest">Active File</span>
            {selectedRadargram.filename}
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowSurface(!showSurface)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl border transition-all font-bold text-sm",
              showSurface ? "bg-cyan-500/10 border-cyan-500/50 text-cyan-400" : "bg-white/5 border-white/5 text-white/40"
            )}
          >
            {showSurface ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            Surface Detection
          </button>
          <button 
            onClick={() => setShowMelt(!showMelt)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl border transition-all font-bold text-sm",
              showMelt ? "bg-red-500/10 border-red-500/50 text-red-400" : "bg-white/5 border-white/5 text-white/40"
            )}
          >
            {showMelt ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            Meltwater Overlay
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 flex-1">
        {/* Main Viewer */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <div className="glass-panel p-4 flex-1 relative overflow-hidden group cursor-crosshair">
            <div className="absolute top-6 right-6 z-20 flex gap-2">
              <button className="p-2 bg-black/50 backdrop-blur-md rounded-lg border border-white/10 hover:bg-black/80 transition-colors">
                <Maximize2 className="w-4 h-4" />
              </button>
              <button className="p-2 bg-black/50 backdrop-blur-md rounded-lg border border-white/10 hover:bg-black/80 transition-colors">
                <Settings className="w-4 h-4" />
              </button>
            </div>

            <canvas 
              ref={canvasRef}
              width={800}
              height={500}
              className="w-full h-full object-cover rounded-lg"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                setHoverTrace(Math.floor((x / rect.width) * selectedRadargram.total_traces));
              }}
              onMouseLeave={() => setHoverTrace(null)}
            />

            {/* Hover Info Overlay */}
            <AnimatePresence>
              {hoverTrace !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute bottom-8 left-8 z-20 glass-panel p-6 min-w-[240px]"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-xs font-mono text-white/40 uppercase tracking-widest">Trace Analysis</div>
                    <div className="text-cyan-400 font-mono font-bold">#{hoverTrace}</div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-white/60">Melt Probability</span>
                      <span className={cn(
                        "font-mono font-bold",
                        hoverTrace < 1500 ? "text-red-400" : "text-green-400"
                      )}>{hoverTrace < 1500 ? '0.98' : '0.02'}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-white/60">Specularity</span>
                      <span className="font-mono font-bold">4.7 dB</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-white/60">Peak Power</span>
                      <span className="font-mono font-bold">-82.3 dB</span>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-white/30">
                    <MousePointer2 className="w-3 h-3" />
                    Real-time trace lookup
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <div className="glass-panel p-4 flex items-center justify-between text-xs font-mono text-white/40">
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cyan-500" />
                SURFACE DETECTED
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                MELTWATER CONFIRMED
              </div>
            </div>
            <div>
              SAMPLING: 1.25km | RESOLUTION: 3.75km
            </div>
          </div>
        </div>

        {/* Sidebar Stats */}
        <div className="space-y-6">
          <div className="glass-panel p-6">
            <div className="flex items-center gap-3 mb-6 text-cyan-400">
              <Info className="w-5 h-5" />
              <span className="text-xs font-mono uppercase tracking-widest">File Metadata</span>
            </div>
            <div className="space-y-4">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Total Traces</div>
                <div className="text-xl font-bold">{selectedRadargram.total_traces.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Melt Fraction</div>
                <div className="text-xl font-bold text-red-400">{selectedRadargram.melt_pct}%</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Instrument</div>
                <div className="text-sm font-medium">MCoRDS 2016 DC8</div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4">Meltwater Regions</h3>
            <div className="space-y-2">
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex justify-between items-center">
                <span className="text-xs font-bold">Region A</span>
                <span className="text-[10px] font-mono opacity-60">0 - 1500</span>
              </div>
              <div className="p-3 bg-white/5 border border-white/5 rounded-lg flex justify-between items-center opacity-40">
                <span className="text-xs font-bold">Region B</span>
                <span className="text-[10px] font-mono">1600 - 4057</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
