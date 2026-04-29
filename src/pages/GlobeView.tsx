import { motion } from 'motion/react';
import { ExternalLink, Info, Filter, Layers } from 'lucide-react';

export default function GlobeView() {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <header className="p-6 lg:px-12 border-b border-white/5 flex items-center justify-between bg-black/50 backdrop-blur-md z-20">
        <div>
          <h1 className="text-2xl font-bold">Interactive 3D Globe</h1>
          <p className="text-xs text-white/40 font-mono uppercase tracking-widest">CesiumJS Visualization Engine</p>
        </div>
        <a 
          href="https://radar-fxqr.onrender.com/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-bold transition-all flex items-center gap-2"
        >
          Open Full Screen
          <ExternalLink className="w-4 h-4" />
        </a>
      </header>

      <div className="flex-1 relative">
        <iframe 
          src="https://radar-fxqr.onrender.com/" 
          className="w-full h-full border-none"
          title="Antarctic Meltwater Globe"
        />

        {/* Floating Controls Overlay */}
        <div className="absolute top-6 left-6 z-10 space-y-4 pointer-events-none">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-panel p-6 w-72 pointer-events-auto"
          >
            <div className="flex items-center gap-3 mb-6 text-cyan-400">
              <Filter className="w-5 h-5" />
              <span className="text-xs font-mono uppercase tracking-widest">Visualization Filters</span>
            </div>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-white/40">P(melt) Threshold</span>
                  <span className="font-mono">0.50</span>
                </div>
                <input type="range" className="w-full accent-cyan-500" />
              </div>

              <div className="space-y-2">
                <div className="text-[10px] uppercase tracking-widest text-white/40 mb-2">Colour Mode</div>
                <div className="grid grid-cols-2 gap-2">
                  <button className="px-3 py-2 bg-cyan-500 text-black text-[10px] font-bold rounded-lg">CONSENSUS</button>
                  <button className="px-3 py-2 bg-white/5 text-white/40 text-[10px] font-bold rounded-lg">PROBABILITY</button>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5">
                <div className="flex items-center gap-2 text-[10px] text-white/40">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  CONFIRMED MELT
                </div>
                <div className="flex items-center gap-2 text-[10px] text-white/40 mt-1">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                  DRY ICE / FIRN
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-panel p-6 w-72 pointer-events-auto"
          >
            <div className="flex items-center gap-3 mb-4 text-cyan-400">
              <Info className="w-5 h-5" />
              <span className="text-xs font-mono uppercase tracking-widest">Globe Info</span>
            </div>
            <p className="text-xs text-white/60 leading-relaxed">
              Each dot represents a single radar trace. Hover over a point to see 
              georeferenced metadata, including latitude, longitude, and RSR specularity.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
