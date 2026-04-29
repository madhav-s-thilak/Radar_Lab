import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { 
  Database, 
  Zap, 
  Search, 
  Layers, 
  Cpu, 
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  Activity
} from 'lucide-react';
import { cn } from '../lib/utils';

const steps = [
  {
    id: 'raw',
    title: 'Raw Radar Data',
    icon: Database,
    description: 'Complex-valued I/Q data from NASA CReSIS MCoRDS VHF sounder.',
    details: '100 radargrams comprising 336,252 traces over the Antarctic Peninsula.'
  },
  {
    id: 'power',
    title: 'Power Conversion',
    icon: Zap,
    description: 'I/Q → Linear Power → Decibel Conversion with Depth-Gain Compensation.',
    details: 'Corrects for range-dependent amplitude falloff using a z^1.5 gain factor.'
  },
  {
    id: 'surface',
    title: 'Surface Detection',
    icon: Search,
    description: 'Automated identification of the ice-air interface.',
    details: 'Uses peak power detection with median filtering and jump clipping.'
  },
  {
    id: 'features',
    title: 'Feature Extraction',
    icon: Layers,
    description: '16 physics-informed waveform and RSR features.',
    details: 'Includes FWHM, abruptness, skewness, and RSR specularity.'
  },
  {
    id: 'ml',
    title: 'ML Ensemble',
    icon: Cpu,
    description: '7-model semi-supervised classification system.',
    details: 'GMM, RF, XGBoost, IsoForest, OCSVM, and HDBSCAN.'
  },
  {
    id: 'consensus',
    title: 'Consensus Output',
    icon: CheckCircle2,
    description: 'Final meltwater labels via majority vote.',
    details: 'Requires consensus from independent detection mechanisms.'
  }
];

export default function Pipeline() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="p-6 lg:p-12 max-w-7xl mx-auto">
      <header className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Interactive Pipeline</h1>
        <p className="text-white/60 max-w-2xl">
          Follow the data flow from raw electromagnetic pulses to final meltwater classification.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Step Navigation */}
        <div className="lg:col-span-4 space-y-4">
          {steps.map((step, index) => (
            <button
              key={step.id}
              onClick={() => setActiveStep(index)}
              className={cn(
                "w-full text-left p-6 rounded-2xl border transition-all duration-300 group relative overflow-hidden",
                activeStep === index 
                  ? "bg-cyan-500/10 border-cyan-500/50 text-white" 
                  : "bg-white/5 border-white/5 text-white/40 hover:bg-white/10 hover:border-white/10"
              )}
            >
              <div className="flex items-center gap-4 relative z-10">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                  activeStep === index ? "bg-cyan-500 text-black" : "bg-white/10 text-white/60 group-hover:text-white"
                )}>
                  <step.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono opacity-50 mb-1">STEP 0{index + 1}</div>
                  <div className="font-bold tracking-tight">{step.title}</div>
                </div>
                {activeStep === index && (
                  <motion.div 
                    layoutId="step-indicator"
                    className="ml-auto"
                  >
                    <ChevronRight className="w-5 h-5 text-cyan-400" />
                  </motion.div>
                )}
              </div>
              
              {activeStep === index && (
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  className="absolute bottom-0 left-0 h-1 bg-cyan-500"
                />
              )}
            </button>
          ))}
        </div>

        {/* Step Visualization */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-panel p-8 lg:p-12 min-h-[500px] flex flex-col"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 flex items-center justify-center">
                  {(() => {
                    const Icon = steps[activeStep].icon;
                    return <Icon className="w-8 h-8 text-cyan-400" />;
                  })()}
                </div>
                <div>
                  <h2 className="text-3xl font-bold">{steps[activeStep].title}</h2>
                  <p className="text-white/60">{steps[activeStep].description}</p>
                </div>
              </div>

              <div className="flex-1 bg-black/40 rounded-2xl border border-white/5 p-8 mb-8 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg opacity-10" />
                
                {/* Visual Representation based on step */}
                <div className="relative z-10 h-full flex items-center justify-center">
                  {activeStep === 0 && (
                    <div className="font-mono text-cyan-400/80 text-xs space-y-2">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div key={i} className="flex gap-4">
                          <span className="opacity-40">[{i.toString().padStart(4, '0')}]</span>
                          <span>{Math.random().toString(16).slice(2, 18).toUpperCase()}</span>
                          <span className="text-white/20">|</span>
                          <span className="text-blue-400">{Math.random().toFixed(4)} + {Math.random().toFixed(4)}j</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {activeStep === 1 && (
                    <div className="w-full max-w-md space-y-6">
                      <div className="h-4 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: '75%' }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-center font-mono text-xs">
                        <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                          <div className="opacity-40 mb-1">LINEAR</div>
                          <div className="text-lg">1.24e-4</div>
                        </div>
                        <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                          <div className="opacity-40 mb-1">DECIBEL</div>
                          <div className="text-lg">-82.3 dB</div>
                        </div>
                      </div>
                    </div>
                  )}
                  {activeStep === 3 && (
                    <div className="grid grid-cols-4 gap-4 w-full">
                      {Array.from({ length: 12 }).map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.05 }}
                          className="h-16 bg-cyan-500/10 border border-cyan-500/20 rounded-lg flex items-center justify-center font-mono text-[10px] text-cyan-400"
                        >
                          F_{i+1}
                        </motion.div>
                      ))}
                    </div>
                  )}
                  {/* Default placeholder for other steps */}
                  {![0, 1, 3].includes(activeStep) && (
                    <div className="text-white/20 flex flex-col items-center gap-4">
                      <Activity className="w-16 h-16 animate-pulse" />
                      <span className="font-mono text-xs tracking-widest uppercase">Processing Signal...</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-auto">
                <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4">Technical Details</h3>
                <p className="text-white/80 leading-relaxed mb-8">
                  {steps[activeStep].details}
                </p>
                
                <div className="flex justify-between items-center">
                  <button 
                    onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
                    disabled={activeStep === 0}
                    className="text-sm font-bold text-white/40 hover:text-white disabled:opacity-0 transition-all"
                  >
                    Previous Step
                  </button>
                  <button 
                    onClick={() => setActiveStep(prev => Math.min(steps.length - 1, prev + 1))}
                    className="px-6 py-3 bg-cyan-500 text-black font-bold rounded-xl flex items-center gap-2 hover:bg-cyan-400 transition-all"
                  >
                    {activeStep === steps.length - 1 ? 'Finish Pipeline' : 'Next Step'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
