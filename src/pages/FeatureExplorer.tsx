import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import { Play, RotateCcw, Info, Code, BarChart3 } from 'lucide-react';
import featuresData from '../data/features.json';
import { cn } from '../lib/utils';

export default function FeatureExplorer() {
  const [selectedFeature, setSelectedFeature] = useState(featuresData.features[0]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simStep, setSimStep] = useState(0);

  const runSimulation = () => {
    setIsSimulating(true);
    setSimStep(0);
  };

  useEffect(() => {
    if (isSimulating) {
      const interval = setInterval(() => {
        setSimStep(prev => {
          if (prev >= 5) {
            setIsSimulating(false);
            return prev;
          }
          return prev + 1;
        });
      }, 800);
      return () => clearInterval(interval);
    }
  }, [isSimulating]);

  return (
    <div className="p-6 lg:p-12 max-w-7xl mx-auto">
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold mb-4">Feature Explorer</h1>
          <p className="text-white/60 max-w-2xl">
            Deep dive into the 16 physics-informed features that drive the detection pipeline.
          </p>
        </div>
        <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/5">
          {featuresData.features.map((f) => (
            <button
              key={f.id}
              onClick={() => {
                setSelectedFeature(f);
                setSimStep(0);
                setIsSimulating(false);
              }}
              className={cn(
                "px-4 py-2 rounded-lg text-xs font-bold transition-all",
                selectedFeature.id === f.id ? "bg-cyan-500 text-black" : "text-white/40 hover:text-white"
              )}
            >
              {f.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Panel: Physics & Math */}
        <div className="lg:col-span-5 space-y-8">
          <motion.div 
            key={selectedFeature.id + 'math'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-8"
          >
            <div className="flex items-center gap-3 mb-6 text-cyan-400">
              <Info className="w-5 h-5" />
              <span className="text-xs font-mono uppercase tracking-widest">Physics Foundation</span>
            </div>
            <h2 className="text-2xl font-bold mb-4">{selectedFeature.name}</h2>
            <div className="bg-white/5 p-6 rounded-xl border border-white/5 mb-6 overflow-x-auto">
              <BlockMath math={selectedFeature.equation} />
            </div>
            <p className="text-white/70 leading-relaxed">
              {selectedFeature.description}
            </p>
            
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Melt Direction</div>
                <div className="font-bold text-cyan-400">{selectedFeature.melt_direction}</div>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Physical Meaning</div>
                <div className="font-bold">{selectedFeature.physical_meaning}</div>
              </div>
            </div>
          </motion.div>

          {/* Simulation Controls */}
          <div className="glass-panel p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3 text-cyan-400">
                <Play className="w-5 h-5" />
                <span className="text-xs font-mono uppercase tracking-widest">Execution Simulator</span>
              </div>
              <button 
                onClick={() => { setSimStep(0); setIsSimulating(false); }}
                className="p-2 hover:bg-white/5 rounded-lg transition-colors"
              >
                <RotateCcw className="w-4 h-4 opacity-40" />
              </button>
            </div>
            
            <button
              onClick={runSimulation}
              disabled={isSimulating}
              className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-black font-bold rounded-xl transition-all flex items-center justify-center gap-2"
            >
              {isSimulating ? 'Simulating...' : 'Run Physics Simulation'}
              <Play className="w-4 h-4 fill-current" />
            </button>
            
            <div className="mt-6 space-y-3">
              {['Load Waveform', 'Apply Filter', 'Compute Gradients', 'Normalize Output', 'Final Feature Value'].map((step, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={cn(
                    "w-2 h-2 rounded-full transition-all duration-300",
                    simStep > i ? "bg-cyan-400" : simStep === i ? "bg-cyan-400 animate-pulse scale-125" : "bg-white/10"
                  )} />
                  <span className={cn(
                    "text-xs font-mono transition-colors",
                    simStep >= i ? "text-white" : "text-white/20"
                  )}>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel: Code & Visuals */}
        <div className="lg:col-span-7 space-y-8">
          <motion.div 
            key={selectedFeature.id + 'code'}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-panel overflow-hidden flex flex-col h-full"
          >
            <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-3">
                <Code className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-mono uppercase tracking-widest">Implementation (Python)</span>
              </div>
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
              </div>
            </div>
            <div className="flex-1 p-4 bg-[#0d1117]">
              <SyntaxHighlighter 
                language="python" 
                style={atomDark}
                customStyle={{ background: 'transparent', padding: 0, fontSize: '13px' }}
              >
                {selectedFeature.python}
              </SyntaxHighlighter>
            </div>
          </motion.div>

          <div className="glass-panel p-8 flex-1">
            <div className="flex items-center gap-3 mb-6 text-cyan-400">
              <BarChart3 className="w-5 h-5" />
              <span className="text-xs font-mono uppercase tracking-widest">Visual Output</span>
            </div>
            
            <div className="h-64 bg-black/40 rounded-xl border border-white/5 p-6 flex items-end gap-1 relative overflow-hidden">
              <div className="absolute inset-0 grid-bg opacity-10" />
              
              <AnimatePresence mode="wait">
                <motion.div 
                  key={selectedFeature.id + simStep}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full h-full flex items-end gap-1 relative z-10"
                >
                  {Array.from({ length: 40 }).map((_, i) => {
                    const isMelt = selectedFeature.melt_direction === 'High';
                    const baseHeight = 20 + Math.sin(i * 0.2) * 10;
                    const meltHeight = i > 15 && i < 25 ? (isMelt ? 80 : 10) : baseHeight;
                    const currentHeight = simStep > 0 ? meltHeight : baseHeight;
                    
                    return (
                      <motion.div
                        key={i}
                        initial={{ height: baseHeight + '%' }}
                        animate={{ height: currentHeight + '%' }}
                        className={cn(
                          "flex-1 rounded-t-sm transition-colors duration-500",
                          simStep > 4 && i > 15 && i < 25 
                            ? (isMelt ? "bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.3)]" : "bg-red-400/50") 
                            : "bg-white/10"
                        )}
                      />
                    );
                  })}
                </motion.div>
              </AnimatePresence>

              {simStep > 4 && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
                >
                  <div className="px-6 py-3 bg-cyan-500 text-black font-bold rounded-full shadow-2xl shadow-cyan-500/20 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5" />
                    FEATURE COMPUTED: {selectedFeature.id === 'echo_width_fwhm' ? '4.2 bins' : '0.31'}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckCircle2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
