import { motion } from 'motion/react';
import { useState } from 'react';
import { 
  Cpu, 
  ShieldCheck, 
  BarChart, 
  PieChart, 
  AlertTriangle,
  CheckCircle2,
  Info
} from 'lucide-react';
import { cn } from '../lib/utils';
import mlData from '../data/ml_outputs.json';

export default function MLModels() {
  const [selectedModel, setSelectedModel] = useState(mlData.models[0]);

  return (
    <div className="p-6 lg:p-12 max-w-7xl mx-auto">
      <header className="mb-12">
        <h1 className="text-4xl font-bold mb-4">ML Models & Decision System</h1>
        <p className="text-white/60 max-w-2xl">
          An ensemble of 7 independent machine learning models providing robust, 
          physics-validated meltwater detection.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Model Selection */}
        <div className="lg:col-span-4 space-y-4">
          <div className="glass-panel p-6 mb-6">
            <div className="flex items-center gap-3 mb-4 text-cyan-400">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-xs font-mono uppercase tracking-widest">Consensus Logic</span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              Final labels are generated via a <span className="text-white font-bold">majority vote (≥2/3)</span> of 
              independent mechanisms: GMM, Isolation Forest, and One-Class SVM.
            </p>
          </div>

          <div className="space-y-2">
            {mlData.models.map((model) => (
              <button
                key={model.id}
                onClick={() => setSelectedModel(model)}
                className={cn(
                  "w-full text-left p-4 rounded-xl border transition-all group",
                  selectedModel.id === model.id 
                    ? "bg-cyan-500/10 border-cyan-500/50 text-white" 
                    : "bg-white/5 border-white/5 text-white/40 hover:bg-white/10"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold">{model.name}</span>
                  {model.consensus && (
                    <div className="px-2 py-0.5 rounded bg-cyan-500/20 text-[10px] text-cyan-400 font-mono">VOTER</div>
                  )}
                </div>
                <div className="text-[10px] uppercase tracking-widest opacity-40 mt-1">{model.type}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Model Details */}
        <div className="lg:col-span-8 space-y-8">
          <motion.div
            key={selectedModel.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-8 lg:p-12"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{selectedModel.name}</h2>
                  <span className="text-xs font-mono text-white/40 uppercase tracking-widest">{selectedModel.type} MODEL</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-cyan-400">{selectedModel.flagged_pct}%</div>
                <div className="text-[10px] uppercase tracking-widest text-white/40">Flagged Traces</div>
              </div>
            </div>

            <p className="text-lg text-white/80 leading-relaxed mb-10">
              {selectedModel.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
                  <BarChart className="w-4 h-4" />
                  Key Parameters
                </h3>
                <div className="space-y-3 font-mono text-sm">
                  <div className="flex justify-between">
                    <span className="opacity-40">K-Components:</span>
                    <span>5</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-40">Initialization:</span>
                    <span className="text-cyan-400">Physics-Based</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-40">Convergence:</span>
                    <span>1e-3</span>
                  </div>
                </div>
              </div>
              <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                <h3 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
                  <PieChart className="w-4 h-4" />
                  Cluster Interpretation
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-2 h-2 rounded-full bg-cyan-500" />
                    <span>C3: Meltwater (Target)</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs opacity-40">
                    <div className="w-2 h-2 rounded-full bg-white/20" />
                    <span>C0: Dry Ice / Firn</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs opacity-40">
                    <div className="w-2 h-2 rounded-full bg-white/20" />
                    <span>C1: Transitional / Noise</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-cyan-500/5 border border-cyan-500/20 rounded-2xl">
              <div className="flex items-start gap-4">
                <Info className="w-5 h-5 text-cyan-400 mt-0.5" />
                <div>
                  <h4 className="font-bold mb-1 text-cyan-400">Explainability Insight</h4>
                  <p className="text-sm text-white/70 leading-relaxed">
                    This model primarily flags traces with high specularity and narrow pulse width. 
                    The physics-based initialization ensures that the "meltwater" cluster aligns with 
                    theoretical electromagnetic expectations rather than arbitrary data density.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Consensus Simulator */}
          <div className="glass-panel p-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-cyan-400" />
              Consensus Decision Simulator
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {['GMM', 'IsoForest', 'OCSVM'].map((m) => (
                <div key={m} className="p-4 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between">
                  <span className="font-bold text-sm">{m}</span>
                  <div className="flex items-center gap-2 text-red-400 font-mono text-xs">
                    <div className="w-2 h-2 rounded-full bg-red-400" />
                    MELT
                  </div>
                </div>
              ))}
            </div>

            <div className="p-8 bg-red-500/10 border border-red-500/30 rounded-2xl flex flex-col items-center text-center">
              <CheckCircle2 className="w-12 h-12 text-red-400 mb-4" />
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-red-400/60 mb-2">Final System Output</div>
              <h3 className="text-3xl font-bold mb-2">MELTWATER DETECTED</h3>
              <p className="text-white/60 max-w-md">
                3/3 models agree on classification. High confidence detection based on 
                specular pulse shape and high dielectric contrast.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
