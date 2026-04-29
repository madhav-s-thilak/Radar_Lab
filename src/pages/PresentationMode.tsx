import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, useCallback } from 'react';
import {
  ChevronLeft, ChevronRight, Maximize2, Minimize2,
  Activity, Database, Layers, Cpu, Globe,
  Zap, Search, CheckCircle2,
  Droplets, ExternalLink, BarChart3, Shield, AlertTriangle
} from 'lucide-react';
import { cn } from '../lib/utils';

const MELTWATCH_URL = 'https://radar-fxqr.onrender.com/';
const TOTAL = 14;

// ─── Shared helpers ────────────────────────────────────────────────────────

function SlideTag({ n }: { n: number }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-5 select-none">
      SLIDE {String(n).padStart(2, '0')} / {String(TOTAL).padStart(2, '0')}
    </div>
  );
}

function SH({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-8">
      <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-2 leading-tight">{title}</h2>
      <p className="text-cyan-400 font-mono text-sm uppercase tracking-widest">{sub}</p>
    </div>
  );
}

function GlassCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('bg-white/5 border border-white/10 rounded-2xl p-6', className)}>
      {children}
    </div>
  );
}

// ─── Slide 1: Title ────────────────────────────────────────────────────────
function S01() {
  return (
    <div className="flex flex-col items-center justify-center text-center h-full space-y-8 py-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-widest">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
        Research Presentation · 30 April 2026
      </motion.div>

      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="text-4xl lg:text-7xl font-bold tracking-tight leading-tight max-w-4xl">
        Physics-Driven Radar Detection of{' '}
        <span className="text-cyan-400">Antarctic Surface Meltwater</span>
      </motion.h1>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
        className="text-xl text-white/50 font-light max-w-xl">
        A semi-supervised ML pipeline for the Antarctic Peninsula using airborne VHF radar
      </motion.p>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
        className="flex gap-3 flex-wrap justify-center">
        {['NASA CReSIS MCoRDS', '336,252 Radar Traces', '16 Physics Features', '7-Model Ensemble'].map(b => (
          <div key={b} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-mono text-white/60">{b}</div>
        ))}
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
        className="w-full max-w-2xl h-20 flex items-end gap-0.5">
        {Array.from({ length: 80 }).map((_, i) => (
          <motion.div key={i}
            animate={{ height: [`${10 + Math.random() * 15}%`, `${i > 28 && i < 52 ? 55 + Math.random() * 35 : 10 + Math.random() * 20}%`, `${10 + Math.random() * 15}%`] }}
            transition={{ duration: 2 + Math.random(), repeat: Infinity, ease: 'easeInOut' }}
            className={cn('flex-1 rounded-t-sm', i > 28 && i < 52 ? 'bg-cyan-400/80' : 'bg-white/10')}
          />
        ))}
      </motion.div>
    </div>
  );
}

// ─── Slide 2: Motivation ───────────────────────────────────────────────────
function S02() {
  const cards = [
    { icon: Droplets, color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20', title: 'Sea-Level Rise', body: 'Antarctic ice sheets hold the equivalent of 58 m of global sea-level rise. Surface meltwater accelerates drainage and dynamic ice loss.' },
    { icon: Activity, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20', title: 'Ice-Sheet Instability', body: 'Meltwater fills crevasses and drives hydrofracture — the mechanism that collapsed Larsen B (3,250 km²) in 35 days in 2002.' },
    { icon: AlertTriangle, color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20', title: 'Detection Gap', body: 'Optical satellites are blocked by cloud cover and polar night. SAR cannot distinguish wet snow from liquid water at depth.' },
  ];
  return (
    <div className="h-full flex flex-col">
      <SlideTag n={2} />
      <SH title="Why Does Meltwater Matter?" sub="Motivation & Scientific Context" />
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map(({ icon: Icon, color, bg, title, body }, i) => (
          <motion.div key={title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className={cn('rounded-2xl p-6 border flex flex-col gap-4', bg)}>
            <Icon className={cn('w-8 h-8', color)} />
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="text-white/60 leading-relaxed flex-1">{body}</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-3 gap-4">
        {[['58 m', 'Potential sea-level rise locked in Antarctic ice'], ['35 days', 'Larsen B collapse duration (2002)'], ['4.2 %', 'Melt fraction detected in this study']].map(([val, label]) => (
          <GlassCard key={val} className="text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-1">{val}</div>
            <div className="text-xs text-white/40 uppercase tracking-wider">{label}</div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

// ─── Slide 3: Research Gap ────────────────────────────────────────────────
function S03() {
  const rows = [
    ['Cloud cover / polar night', '✗ Blocked', '✓ Penetrates'],
    ['Wet-snow ambiguity', '✗ Cannot resolve', '✓ Dielectric contrast'],
    ['Large-scale coverage', '✓ Wide swath', '✓ Flight transects'],
    ['Label acquisition', '✗ Manual / sparse', '✓ Physics-informed ML'],
    ['Depth sensitivity', '✗ Surface only', '✓ Sub-surface layers'],
  ];
  return (
    <div className="h-full flex flex-col">
      <SlideTag n={3} />
      <SH title="The Research Gap" sub="Why Airborne VHF Radar?" />
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 overflow-hidden rounded-2xl border border-white/10">
          <div className="grid grid-cols-3 bg-white/5 border-b border-white/10 text-xs font-mono uppercase tracking-widest">
            <div className="p-4 text-white/40">Capability</div>
            <div className="p-4 text-white/40 border-x border-white/10">Optical / SAR</div>
            <div className="p-4 text-cyan-400">Radar Sounder</div>
          </div>
          {rows.map(([cap, opt, radar], i) => (
            <div key={i} className={cn('grid grid-cols-3 text-sm', i % 2 === 0 ? 'bg-white/[0.02]' : '')}>
              <div className="p-4 text-white/70 border-b border-white/5">{cap}</div>
              <div className="p-4 text-red-400/70 border-x border-white/5 border-b font-mono text-xs">{opt}</div>
              <div className="p-4 text-cyan-400/80 border-b border-white/5 font-mono text-xs">{radar}</div>
            </div>
          ))}
        </div>
        <div className="lg:col-span-2 flex flex-col gap-4">
          <GlassCard className="flex-1">
            <div className="text-xs font-mono text-white/40 uppercase tracking-widest mb-3">Our Approach</div>
            <div className="space-y-3">
              {[
                ['VHF Sounder (140–160 MHz)', 'Penetrates clouds, detects liquid H₂O'],
                ['16 Physics Features', 'Waveform shape, energy, RSR specularity'],
                ['7-Model Semi-supervised ML', 'No hand-labels required'],
                ['Consensus Voting', 'Robust, artifact-free classification'],
              ].map(([k, v]) => (
                <div key={k} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                  <div>
                    <div className="text-sm font-bold">{k}</div>
                    <div className="text-xs text-white/40">{v}</div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

// ─── Slide 4: Dataset ─────────────────────────────────────────────────────
function S04() {
  const specs = [
    ['Instrument', 'NASA CReSIS MCoRDS VHF Sounder'],
    ['Frequency Band', '140 – 160 MHz (20 MHz bandwidth)'],
    ['Acquisition Year', '2016 Antarctic Campaign'],
    ['Radargrams', '100 flight segments'],
    ['Total Traces', '336,252 individual soundings'],
    ['Spatial Coverage', 'Antarctic Peninsula + Larsen Ice Shelf'],
    ['Vertical Resolution', '~4 m (in ice)'],
    ['Data Format', 'Complex I/Q (HDF5 / MAT)'],
  ];
  return (
    <div className="h-full flex flex-col">
      <SlideTag n={4} />
      <SH title="The Dataset" sub="NASA CReSIS MCoRDS · 2016 Antarctic Campaign" />
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="overflow-hidden rounded-2xl border border-white/10">
          {specs.map(([k, v], i) => (
            <div key={k} className={cn('flex justify-between items-center px-6 py-3 text-sm border-b border-white/5', i % 2 === 0 ? 'bg-white/[0.02]' : '')}>
              <span className="text-white/40 font-mono text-xs uppercase tracking-wider">{k}</span>
              <span className="text-white font-medium text-right max-w-[55%]">{v}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-4">
          {/* Coverage map sketch */}
          <GlassCard className="flex-1 relative overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-10" />
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-3">Antarctic Peninsula — Flight Coverage</div>
              <div className="flex-1 flex items-center justify-center">
                <svg viewBox="0 0 240 200" className="w-full max-h-48 opacity-80">
                  {/* Simplified Antarctic Peninsula outline */}
                  <path d="M120 20 L140 30 L155 50 L160 75 L150 95 L130 110 L110 125 L90 140 L80 160 L90 175 L110 180 L100 165 L95 145 L105 125 L120 110 L140 95 L155 75 L150 50 L135 35 Z"
                    fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
                  {/* Flight lines */}
                  {[
                    'M90 45 L155 55', 'M85 60 L158 68', 'M82 75 L157 82',
                    'M83 90 L152 96', 'M87 105 L145 110', 'M92 120 L136 124',
                  ].map((d, i) => (
                    <path key={i} d={d} stroke="rgba(6,182,212,0.5)" strokeWidth="1.5" strokeDasharray="4 2" />
                  ))}
                  {/* Meltwater points */}
                  {[[105, 72], [118, 85], [130, 92], [112, 98], [125, 108], [102, 115], [135, 80], [108, 63]].map(([x, y], i) => (
                    <circle key={i} cx={x} cy={y} r={3} fill="#ef4444" opacity={0.8} />
                  ))}
                  <circle cx={118} cy={85} r={5} fill="none" stroke="#ef4444" strokeWidth="1" opacity={0.4} />
                </svg>
              </div>
              <div className="flex gap-4 mt-2">
                <div className="flex items-center gap-2 text-xs text-white/40"><div className="w-6 h-px bg-cyan-400/50 border-dashed" />Flight tracks</div>
                <div className="flex items-center gap-2 text-xs text-white/40"><div className="w-2 h-2 rounded-full bg-red-500" />Melt traces</div>
              </div>
            </div>
          </GlassCard>
          <GlassCard>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div><div className="text-2xl font-bold text-cyan-400">336K</div><div className="text-[10px] text-white/40 uppercase tracking-wider mt-1">Total Traces</div></div>
              <div><div className="text-2xl font-bold text-red-400">16,352</div><div className="text-[10px] text-white/40 uppercase tracking-wider mt-1">Melt Traces</div></div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

// ─── Slide 5: Pipeline Overview ───────────────────────────────────────────
function S05() {
  const steps = [
    { icon: Database, label: 'Raw I/Q Data', sub: 'Complex-valued HDF5', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
    { icon: Zap, label: 'Power Conversion', sub: 'Linear → dB + Gain', color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20' },
    { icon: Search, label: 'Surface Detection', sub: 'Peak + Median Filter', color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20' },
    { icon: Layers, label: 'Feature Extraction', sub: '16 Physics Features', color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/20' },
    { icon: Cpu, label: 'ML Ensemble', sub: '7-Model System', color: 'text-pink-400', bg: 'bg-pink-500/10 border-pink-500/20' },
    { icon: CheckCircle2, label: 'Consensus Label', sub: 'Majority Vote ≥2/3', color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20' },
  ];
  return (
    <div className="h-full flex flex-col">
      <SlideTag n={5} />
      <SH title="End-to-End Pipeline" sub="From Raw Radar Pulse to Meltwater Label" />
      <div className="flex-1 flex flex-col gap-6">
        {/* Flow */}
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-3">
          {steps.map(({ icon: Icon, label, sub, color, bg }, i) => (
            <div key={label} className="relative">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                className={cn('rounded-2xl border p-4 flex flex-col items-center text-center gap-2', bg)}>
                <Icon className={cn('w-6 h-6', color)} />
                <div className="text-xs font-bold leading-tight">{label}</div>
                <div className="text-[10px] text-white/40">{sub}</div>
              </motion.div>
              {i < steps.length - 1 && (
                <div className="hidden lg:flex absolute top-1/2 -right-2 -translate-y-1/2 z-10 items-center">
                  <div className="w-4 h-px bg-white/20" />
                  <div className="w-0 h-0 border-t-[4px] border-b-[4px] border-l-[6px] border-t-transparent border-b-transparent border-l-white/20" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Data flow bar */}
        <GlassCard className="flex-1">
          <div className="text-xs font-mono text-white/40 uppercase tracking-widest mb-4">Data Transformation Flow</div>
          <div className="space-y-4">
            {[
              ['Input', 'Complex I/Q (real + imaginary)', 'bg-blue-500'],
              ['Step 2', 'Power: P = |I|² + |Q|²  →  dB: 10·log₁₀(P)  →  Gain-corrected: P·z^1.5', 'bg-yellow-500'],
              ['Step 3', 'Surface index: argmax(P_dB) with jump-clipping & median smoothing', 'bg-purple-500'],
              ['Step 4', '16 features per trace (shape, amplitude, texture, RSR)', 'bg-orange-500'],
              ['Step 5–6', '7 models → 3 consensus voters → majority vote label', 'bg-cyan-500'],
            ].map(([step, desc, bar]) => (
              <div key={step} className="flex items-center gap-4">
                <div className="text-xs font-mono text-white/30 w-12 shrink-0">{step}</div>
                <div className={cn('w-2 h-2 rounded-full shrink-0', bar)} />
                <div className="text-sm text-white/70 font-mono">{desc}</div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// ─── Slide 6: Signal Processing ───────────────────────────────────────────
function S06() {
  return (
    <div className="h-full flex flex-col">
      <SlideTag n={6} />
      <SH title="Signal Processing" sub="I/Q → Power → Depth-Gain Corrected dB" />
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="flex flex-col gap-4">
          <GlassCard>
            <div className="text-xs font-mono text-white/40 uppercase tracking-widest mb-4">Step 1 — Power Conversion</div>
            <div className="space-y-3 font-mono text-sm">
              {[
                ['I/Q → Linear Power', 'P_lin = I² + Q²'],
                ['Linear → Decibel', 'P_dB  = 10 · log₁₀(P_lin)'],
                ['Depth-Gain Correction', 'P_corr = P_lin · z^1.5'],
                ['Final (dB-scale)', 'P_final = 10 · log₁₀(P_corr)'],
              ].map(([label, eq]) => (
                <div key={label} className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-white/50 text-xs">{label}</span>
                  <span className="text-cyan-400 text-xs bg-black/40 px-2 py-1 rounded">{eq}</span>
                </div>
              ))}
            </div>
          </GlassCard>
          <GlassCard>
            <div className="text-xs font-mono text-white/40 uppercase tracking-widest mb-4">Step 2 — Surface Detection</div>
            <div className="space-y-2 text-sm text-white/70">
              <div className="flex gap-2"><span className="text-cyan-400 font-mono shrink-0">1.</span>Find peak power index along each trace column</div>
              <div className="flex gap-2"><span className="text-cyan-400 font-mono shrink-0">2.</span>Apply median filter (window = 21 traces) to smooth</div>
              <div className="flex gap-2"><span className="text-cyan-400 font-mono shrink-0">3.</span>Jump-clip outliers (Δ &gt; 10 samples = 1 m in ice)</div>
              <div className="flex gap-2"><span className="text-cyan-400 font-mono shrink-0">4.</span>Extract ±50-sample depth window around surface</div>
            </div>
          </GlassCard>
        </div>
        {/* Waveform visualization */}
        <GlassCard className="flex flex-col relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-10" />
          <div className="relative z-10 flex-1 flex flex-col gap-4">
            <div className="text-xs font-mono text-white/40 uppercase tracking-widest">Waveform Profile (single trace)</div>
            <div className="flex-1 flex gap-6">
              {/* Ice trace */}
              <div className="flex-1 flex flex-col items-center gap-2">
                <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Dry Ice</div>
                <div className="flex-1 flex items-end gap-0.5 w-full">
                  {Array.from({ length: 30 }).map((_, i) => {
                    const h = i === 10 ? 65 : i === 9 || i === 11 ? 40 : 10 + Math.sin(i * 0.4) * 8;
                    return <div key={i} style={{ height: `${h}%` }} className={cn('flex-1 rounded-t-sm', i >= 8 && i <= 12 ? 'bg-white/50' : 'bg-white/15')} />;
                  })}
                </div>
                <div className="text-[10px] font-mono text-white/40">FWHM: ~18 bins</div>
                <div className="text-[10px] font-mono text-white/40">Broad, diffuse</div>
              </div>
              <div className="w-px bg-white/10 self-stretch" />
              {/* Melt trace */}
              <div className="flex-1 flex flex-col items-center gap-2">
                <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">Meltwater</div>
                <div className="flex-1 flex items-end gap-0.5 w-full">
                  {Array.from({ length: 30 }).map((_, i) => {
                    const h = i === 14 ? 95 : i === 13 || i === 15 ? 50 : i === 12 || i === 16 ? 25 : 8;
                    return <div key={i} style={{ height: `${h}%` }} className={cn('flex-1 rounded-t-sm', i >= 12 && i <= 16 ? 'bg-cyan-400' : 'bg-white/10')} />;
                  })}
                </div>
                <div className="text-[10px] font-mono text-cyan-400">FWHM: ~4 bins</div>
                <div className="text-[10px] font-mono text-cyan-400">Sharp, specular</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-2">
              <div className="bg-white/5 rounded-xl p-3 text-center">
                <div className="text-xs text-white/40 mb-1">Dry Ice Peak</div>
                <div className="font-mono text-sm">−82 dB</div>
              </div>
              <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-xl p-3 text-center">
                <div className="text-xs text-cyan-400 mb-1">Melt Peak</div>
                <div className="font-mono text-sm text-cyan-400">−67 dB (+15 dB)</div>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// ─── Slide 7: Physics Features ────────────────────────────────────────────
function S07() {
  const groups = [
    {
      cat: 'Amplitude', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20',
      features: ['Peak Power (dB)', 'Mean Power', 'Integrated Power', 'Dynamic Range'],
    },
    {
      cat: 'Shape', color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20',
      features: ['FWHM', 'Abruptness', 'Waveform Skewness', 'Kurtosis'],
    },
    {
      cat: 'Texture', color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/20',
      features: ['Trailing-Edge Decay', 'Side-lobe Ratio', 'Noise Floor', 'SNR (dB)'],
    },
    {
      cat: 'RSR / Coherence', color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20',
      features: ['RSR Specularity', 'Coherent Power', 'Incoherent Power', 'Phase Variance'],
    },
  ];
  return (
    <div className="h-full flex flex-col">
      <SlideTag n={7} />
      <SH title="Physics-Informed Feature Engineering" sub="16 Handcrafted Waveform Descriptors" />
      <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {groups.map(({ cat, color, bg, features }, gi) => (
          <motion.div key={cat} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: gi * 0.1 }}
            className={cn('rounded-2xl border p-5 flex flex-col gap-3', bg)}>
            <div className={cn('text-xs font-mono uppercase tracking-widest font-bold', color)}>{cat}</div>
            <div className="space-y-2">
              {features.map((f, fi) => (
                <div key={f} className="flex items-center gap-2">
                  <div className={cn('text-[10px] font-mono shrink-0', color)}>F{gi * 4 + fi + 1}</div>
                  <div className="text-xs text-white/70">{f}</div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      <GlassCard className="mt-4">
        <div className="flex gap-6 flex-wrap">
          <div className="text-xs text-white/60 leading-relaxed flex-1">
            <span className="text-white font-bold">Key insight:</span> Features capture both amplitude characteristics (strong echo from meltwater) and shape characteristics (specular vs diffuse scattering). RSR features are computed across a 7-trace coherent stack.
          </div>
          <div className="flex gap-4 items-center shrink-0">
            {[['High → Melt', 'cyan'], ['Low → Melt', 'red']].map(([label, c]) => (
              <div key={label} className="flex items-center gap-2 text-xs text-white/50">
                <div className={cn('w-2 h-2 rounded-full', c === 'cyan' ? 'bg-cyan-400' : 'bg-red-400')} />
                {label}
              </div>
            ))}
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

// ─── Slide 8: RSR Specularity ─────────────────────────────────────────────
function S08() {
  return (
    <div className="h-full flex flex-col">
      <SlideTag n={8} />
      <SH title="RSR Specularity — The Key Discriminant" sub="Coherent vs Incoherent Power Ratio" />
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Diffuse */}
        <GlassCard className="flex flex-col gap-4">
          <div className="text-xs font-mono text-white/40 uppercase tracking-widest">Dry Ice / Rough Surface</div>
          <div className="flex-1 flex items-center justify-center relative">
            <svg viewBox="0 0 160 120" className="w-full max-h-32 opacity-70">
              <line x1="80" y1="10" x2="80" y2="50" stroke="white" strokeWidth="2" markerEnd="url(#arr)" />
              <path d="M30 55 Q50 45 60 60 Q70 50 80 55 Q90 45 100 60 Q110 50 130 55" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
              {[[40,70],[55,80],[70,68],[85,75],[100,70],[115,78]].map(([x,y],i) => (
                <line key={i} x1={80} y1={55} x2={x} y2={y} stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
              ))}
              <defs><marker id="arr" markerWidth="6" markerHeight="6" refX="3" refY="6" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="white" /></marker></defs>
              <text x="80" y="110" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="10">Scattered in many directions</text>
            </svg>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white/40">&lt; 2 dB</div>
            <div className="text-xs text-white/30 mt-1">RSR Specularity</div>
          </div>
        </GlassCard>

        {/* Formula */}
        <div className="flex flex-col gap-4">
          <GlassCard className="flex-1">
            <div className="text-xs font-mono text-white/40 uppercase tracking-widest mb-4">RSR Specularity Formula</div>
            <div className="bg-black/40 rounded-xl p-4 font-mono text-sm text-center mb-4">
              <div className="text-cyan-400 text-lg mb-2">F₁₆ = P<sub>c,dB</sub> − P<sub>n,dB</sub></div>
              <div className="text-xs text-white/40 mt-2">10·log₁₀(P<sub>coherent</sub> / P<sub>incoherent</sub>)</div>
            </div>
            <div className="space-y-2 text-xs text-white/60">
              <div className="flex gap-2"><span className="text-cyan-400 font-mono">Pₙ</span>Incoherent (non-coherent) power: energy from all random reflections</div>
              <div className="flex gap-2"><span className="text-cyan-400 font-mono">Pc</span>Coherent (phase-coherent) power: energy from mirror-like surface</div>
              <div className="flex gap-2"><span className="text-yellow-400 font-mono">→</span>Liquid water acts as a perfect mirror → P<sub>c</sub> ≫ P<sub>n</sub></div>
            </div>
          </GlassCard>
          <GlassCard>
            <div className="text-xs font-mono text-white/40 uppercase tracking-widest mb-3">Decision Threshold</div>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-3 bg-white/10 rounded-full overflow-hidden relative">
                <div className="absolute inset-y-0 left-0 w-[30%] bg-white/20 rounded-full" />
                <div className="absolute inset-y-0 left-[30%] w-[70%] bg-gradient-to-r from-yellow-500/60 to-cyan-500/80 rounded-r-full" />
                <div className="absolute inset-y-0 left-[30%] w-px bg-white" />
              </div>
            </div>
            <div className="flex justify-between text-xs font-mono mt-2">
              <span className="text-white/40">0 dB</span>
              <span className="text-yellow-400">→ 2 dB Threshold</span>
              <span className="text-cyan-400">Melt ↑</span>
            </div>
          </GlassCard>
        </div>

        {/* Specular (melt) */}
        <GlassCard className="flex flex-col gap-4">
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Meltwater / Specular Surface</div>
          <div className="flex-1 flex items-center justify-center relative">
            <svg viewBox="0 0 160 120" className="w-full max-h-32 opacity-80">
              <line x1="80" y1="10" x2="80" y2="50" stroke="rgba(6,182,212,0.8)" strokeWidth="2" />
              <line x1="20" y1="55" x2="140" y2="55" stroke="rgba(6,182,212,0.6)" strokeWidth="2" />
              <line x1="80" y1="55" x2="80" y2="100" stroke="rgba(6,182,212,0.9)" strokeWidth="3" />
              <text x="80" y="115" textAnchor="middle" fill="rgba(6,182,212,0.6)" fontSize="10">Mirror-like reflection</text>
            </svg>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-cyan-400">&gt; 2 dB</div>
            <div className="text-xs text-cyan-400/60 mt-1">RSR Specularity → Meltwater</div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// ─── Slide 9: ML Ensemble Architecture ───────────────────────────────────
function S09() {
  const models = [
    { name: 'GMM', full: 'Gaussian Mixture Model', type: 'Probabilistic Clustering', voter: true, pct: '23.6%', color: 'border-cyan-500/40 bg-cyan-500/5' },
    { name: 'RF', full: 'Random Forest', type: 'Supervised (self-labelled)', voter: false, pct: '6.1%', color: 'border-white/10 bg-white/5' },
    { name: 'XGB', full: 'XGBoost', type: 'Gradient Boosting', voter: false, pct: '5.8%', color: 'border-white/10 bg-white/5' },
    { name: 'IsoForest', full: 'Isolation Forest', type: 'Anomaly Detection', voter: true, pct: '5.0%', color: 'border-cyan-500/40 bg-cyan-500/5' },
    { name: 'OCSVM', full: 'One-Class SVM', type: 'Novelty Detection', voter: true, pct: '5.2%', color: 'border-cyan-500/40 bg-cyan-500/5' },
    { name: 'HDBSCAN', full: 'HDBSCAN', type: 'Density Clustering', voter: false, pct: '7.3%', color: 'border-white/10 bg-white/5' },
    { name: 'KDE', full: 'Kernel Density Est.', type: 'Outlier Scoring', voter: false, pct: '6.5%', color: 'border-white/10 bg-white/5' },
  ];
  return (
    <div className="h-full flex flex-col">
      <SlideTag n={9} />
      <SH title="ML Ensemble Architecture" sub="7 Independent Models · Semi-Supervised · No Ground-Truth Labels" />
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 grid grid-cols-2 gap-3">
          {models.map((m, i) => (
            <motion.div key={m.name} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.07 }}
              className={cn('rounded-xl border p-4 flex flex-col gap-1 relative', m.color)}>
              {m.voter && (
                <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-cyan-500/20 text-[9px] font-mono text-cyan-400 rounded uppercase tracking-wider">VOTER</div>
              )}
              <div className="font-bold text-sm">{m.name}</div>
              <div className="text-[10px] text-white/40 font-mono uppercase tracking-wider">{m.type}</div>
              <div className="text-xs text-white/60 mt-1">{m.full}</div>
              <div className="mt-2 text-xs font-mono text-white/30">Flagged: {m.pct}</div>
            </motion.div>
          ))}
        </div>
        <div className="flex flex-col gap-4">
          <GlassCard className="flex-1">
            <div className="text-xs font-mono text-white/40 uppercase tracking-widest mb-4">Why Semi-Supervised?</div>
            <div className="space-y-3 text-sm text-white/70">
              <p>Antarctic radar data has <span className="text-white font-bold">no verified ground-truth labels</span>.</p>
              <p>Manual labelling of 336,252 traces is infeasible.</p>
              <p>Physics initialises GMM cluster means based on electromagnetic theory — no annotations needed.</p>
              <p>Other models use GMM pseudo-labels as training signal, creating a self-consistent ensemble.</p>
            </div>
          </GlassCard>
          <GlassCard>
            <div className="text-xs font-mono text-white/40 uppercase tracking-widest mb-3">Architecture Flow</div>
            <div className="space-y-2">
              {['16 Features per trace', '→ 7 independent classifiers', '→ 3 consensus voters (GMM, IsoForest, OCSVM)', '→ Majority vote (≥2/3) = Final Label'].map((s, i) => (
                <div key={i} className="text-xs text-white/60 font-mono">{s}</div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

// ─── Slide 10: Consensus Voting ───────────────────────────────────────────
function S10() {
  const scenarios = [
    { votes: [true, true, true], label: 'MELTWATER', color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/30', prob: '3/3 agree' },
    { votes: [true, true, false], label: 'MELTWATER', color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/30', prob: '2/3 agree' },
    { votes: [false, false, true], label: 'DRY ICE', color: 'text-white/40', bg: 'bg-white/5 border-white/10', prob: '1/3 agree' },
    { votes: [false, false, false], label: 'DRY ICE', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20', prob: '0/3 agree' },
  ];
  return (
    <div className="h-full flex flex-col">
      <SlideTag n={10} />
      <SH title="Consensus Voting System" sub="Robust Multi-Mechanism Decision Logic" />
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="flex flex-col gap-4">
          <GlassCard>
            <div className="text-xs font-mono text-white/40 uppercase tracking-widest mb-4">The 3 Consensus Voters</div>
            <div className="space-y-3">
              {[
                { name: 'GMM', desc: 'Probabilistic — assigns each trace to the cluster with highest posterior probability', how: 'Meltwater cluster defined by physics-based initialization' },
                { name: 'Isolation Forest', desc: 'Anomaly detector — meltwater traces are rare and physically distinct', how: 'Flags top 5% most isolated points in feature space' },
                { name: 'One-Class SVM', desc: 'Novelty detector — learns a boundary around normal (ice) traces', how: 'Traces outside the hypersphere → meltwater' },
              ].map(({ name, desc, how }) => (
                <div key={name} className="p-3 bg-cyan-500/5 border border-cyan-500/10 rounded-xl">
                  <div className="font-bold text-sm text-cyan-400 mb-1">{name}</div>
                  <div className="text-xs text-white/60">{desc}</div>
                  <div className="text-[10px] text-white/30 mt-1 font-mono">{how}</div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
        <div className="flex flex-col gap-4">
          <GlassCard className="flex-1">
            <div className="text-xs font-mono text-white/40 uppercase tracking-widest mb-4">Decision Scenarios</div>
            <div className="space-y-3">
              {scenarios.map(({ votes, label, color, bg, prob }) => (
                <div key={prob} className={cn('rounded-xl border p-3 flex items-center gap-4', bg)}>
                  <div className="flex gap-2 shrink-0">
                    {['GMM', 'IsoF', 'SVM'].map((m, i) => (
                      <div key={m} className="text-center">
                        <div className="text-[9px] text-white/30 font-mono mb-1">{m}</div>
                        <div className={cn('w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold', votes[i] ? 'bg-red-500/20 text-red-400' : 'bg-white/5 text-white/30')}>
                          {votes[i] ? 'M' : '—'}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="text-white/20 text-lg">→</div>
                  <div>
                    <div className={cn('font-bold text-sm', color)}>{label}</div>
                    <div className="text-[10px] text-white/30 font-mono">{prob}</div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
          <GlassCard>
            <div className="text-center">
              <div className="text-xs text-white/40 font-mono uppercase tracking-widest mb-2">Rule</div>
              <div className="text-2xl font-bold text-cyan-400 mb-1">≥ 2 / 3 Voters</div>
              <div className="text-sm text-white/60">Independent mechanisms must agree to flag meltwater, dramatically reducing false positives</div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

// ─── Slide 11: Results ────────────────────────────────────────────────────
function S11() {
  const models = [
    { name: 'GMM', pct: 23.6, color: 'bg-purple-500' },
    { name: 'RF', pct: 6.1, color: 'bg-blue-500' },
    { name: 'XGBoost', pct: 5.8, color: 'bg-blue-400' },
    { name: 'IsoForest', pct: 5.0, color: 'bg-cyan-500' },
    { name: 'OCSVM', pct: 5.2, color: 'bg-cyan-400' },
    { name: 'HDBSCAN', pct: 7.3, color: 'bg-teal-500' },
    { name: 'KDE', pct: 6.5, color: 'bg-green-500' },
    { name: 'CONSENSUS', pct: 4.2, color: 'bg-red-500', bold: true },
  ];
  return (
    <div className="h-full flex flex-col">
      <SlideTag n={11} />
      <SH title="Results" sub="Detection Statistics & Model Comparison" />
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          ['336,252', 'Total Radar Traces Analyzed', 'text-white'],
          ['16,352', 'Meltwater Traces Detected', 'text-red-400'],
          ['4.2 %', 'Final Consensus Melt Fraction', 'text-cyan-400'],
        ].map(([val, label, color]) => (
          <GlassCard key={label} className="text-center">
            <div className={cn('text-3xl font-bold mb-1', color)}>{val}</div>
            <div className="text-xs text-white/40 uppercase tracking-wider">{label}</div>
          </GlassCard>
        ))}
      </div>
      <GlassCard className="flex-1">
        <div className="text-xs font-mono text-white/40 uppercase tracking-widest mb-4">Flagged Fraction by Model</div>
        <div className="space-y-3">
          {models.map(({ name, pct, color, bold }) => (
            <div key={name} className="flex items-center gap-3">
              <div className={cn('text-xs font-mono w-20 shrink-0', bold ? 'text-white font-bold' : 'text-white/50')}>{name}</div>
              <div className="flex-1 h-5 bg-white/5 rounded-full overflow-hidden relative">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(pct / 25) * 100}%` }}
                  transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                  className={cn('h-full rounded-full', color)}
                />
              </div>
              <div className={cn('text-xs font-mono w-12 text-right shrink-0', bold ? 'text-white font-bold' : 'text-white/40')}>{pct}%</div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-white/5 text-xs text-white/40 leading-relaxed">
          GMM's higher flag rate (23.6%) reflects its broad probabilistic boundary. The consensus system brings the final melt fraction to 4.2% — consistent with published CryoSat-2 surface melt estimates for the Antarctic Peninsula.
        </div>
      </GlassCard>
    </div>
  );
}

// ─── Slide 12: MeltWatch Tool ─────────────────────────────────────────────
function S12() {
  const features = [
    { icon: Globe, title: '3D Antarctic Globe', desc: 'CesiumJS-powered globe with 336K georeferenced points. Toggle between consensus labels and probability heat maps.' },
    { icon: Activity, title: 'Radargram Viewer', desc: 'Load any of the 100 radargrams and inspect individual traces. Surface detection overlay with adjustable window.' },
    { icon: Layers, title: 'Feature Explorer', desc: 'Interactive walkthrough of all 16 features with live Python code, LaTeX equations, and simulation output.' },
    { icon: Cpu, title: 'ML Decision Panel', desc: "Inspect each model's vote for any trace. Toggle the consensus simulator to see majority-vote logic in action." },
    { icon: BarChart3, title: 'Pipeline Walkthrough', desc: 'Step-by-step animated pipeline from raw I/Q to final label, with real data values at each stage.' },
    { icon: ExternalLink, title: 'JSON Export', desc: 'Download labelled traces as structured JSON for downstream analysis or integration with MATLAB / Python.' },
  ];
  return (
    <div className="h-full flex flex-col">
      <SlideTag n={12} />
      <SH title="MeltWatch — Interactive Research Tool" sub="Built for This Project · Publicly Deployed" />
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        {features.map(({ icon: Icon, title, desc }, i) => (
          <motion.div key={title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col gap-3 hover:border-cyan-500/30 transition-colors">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/10 flex items-center justify-center">
              <Icon className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="font-bold text-sm">{title}</div>
            <div className="text-xs text-white/50 leading-relaxed flex-1">{desc}</div>
          </motion.div>
        ))}
      </div>
      <div className="flex gap-4">
        <a href={MELTWATCH_URL} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl transition-all text-sm">
          <ExternalLink className="w-4 h-4" />
          Open MeltWatch App
        </a>
        <div className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-mono text-xs text-white/40 flex items-center">
          {MELTWATCH_URL}
        </div>
      </div>
    </div>
  );
}

// ─── Slide 13: Conclusions ────────────────────────────────────────────────
function S13() {
  const findings = [
    { num: '01', title: 'RSR Specularity is the dominant discriminant', body: 'A single feature — the coherent-to-incoherent power ratio — provides the clearest physical separation between meltwater and dry ice, achieving near-zero overlap between classes.' },
    { num: '02', title: 'Physics-informed features outperform generic descriptors', body: 'Features grounded in electromagnetic scattering theory produce more separable cluster structure than generic statistical moments, reducing the false-positive rate.' },
    { num: '03', title: 'Semi-supervised consensus is robust without labels', body: 'The 7-model ensemble with majority voting achieves 4.2% melt fraction — consistent with independent CryoSat-2 and GRACE estimates for the Antarctic Peninsula.' },
    { num: '04', title: 'Pipeline is production-ready and reproducible', body: 'End-to-end from raw HDF5 to labelled JSON, with full provenance tracking. All outputs can be exported and integrated with GIS or satellite datasets.' },
  ];
  return (
    <div className="h-full flex flex-col">
      <SlideTag n={13} />
      <SH title="Conclusions" sub="Key Findings" />
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {findings.map(({ num, title, body }, i) => (
          <motion.div key={num} initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 flex gap-4">
            <div className="text-4xl font-bold text-white/10 font-mono shrink-0 leading-none">{num}</div>
            <div className="flex flex-col gap-2">
              <div className="font-bold text-sm text-cyan-400">{title}</div>
              <div className="text-xs text-white/60 leading-relaxed">{body}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Slide 14: Future Work & Acknowledgments ──────────────────────────────
function S14() {
  const roadmap = [
    { phase: 'Near-term', color: 'border-cyan-500 bg-cyan-500/10', items: ['Temporal analysis across 2013–2020 seasons', 'Geographic melt extent mapping with confidence intervals'] },
    { phase: 'Mid-term', color: 'border-purple-500 bg-purple-500/10', items: ['Fusion with CryoSat-2 and ICESat-2 altimetry', 'Transfer learning to other polar regions (Greenland, Arctic)'] },
    { phase: 'Long-term', color: 'border-orange-500 bg-orange-500/10', items: ['Deep learning directly on raw complex waveforms', 'Real-time onboard processing for future field campaigns'] },
  ];
  return (
    <div className="h-full flex flex-col">
      <SlideTag n={14} />
      <SH title="Future Work & Acknowledgments" sub="Next Steps & Credits" />
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {roadmap.map(({ phase, color, items }, i) => (
          <motion.div key={phase} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className={cn('rounded-2xl border-l-4 p-5 flex flex-col gap-3', color)}>
            <div className="text-xs font-mono uppercase tracking-widest text-white/50">{phase}</div>
            <ul className="space-y-2">
              {items.map(item => (
                <li key={item} className="text-sm text-white/70 flex gap-2">
                  <span className="text-white/20 shrink-0">→</span>{item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <GlassCard>
          <div className="text-xs font-mono text-white/40 uppercase tracking-widest mb-3">Acknowledgments</div>
          <div className="space-y-2 text-sm text-white/60">
            <div><span className="text-white font-medium">NASA CReSIS</span> — MCoRDS VHF sounder data and processing tools</div>
            <div><span className="text-white font-medium">NSF</span> — Polar Programs support for Antarctic airborne surveys</div>
            <div><span className="text-white font-medium">Supervisor</span> — Guidance and domain expertise throughout the semester</div>
          </div>
        </GlassCard>
        <GlassCard>
          <div className="text-xs font-mono text-white/40 uppercase tracking-widest mb-3">Project Summary</div>
          <div className="grid grid-cols-2 gap-3">
            {[['336,252', 'Traces'], ['16', 'Physics Features'], ['7', 'ML Models'], ['4.2 %', 'Melt Fraction']].map(([v, l]) => (
              <div key={l} className="text-center">
                <div className="text-xl font-bold text-cyan-400">{v}</div>
                <div className="text-[10px] text-white/30 uppercase tracking-wider">{l}</div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// ─── Slide registry ────────────────────────────────────────────────────────
const SLIDES = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14];

const SLIDE_TITLES = [
  'Title', 'Motivation', 'Research Gap', 'Dataset', 'Pipeline Overview',
  'Signal Processing', 'Physics Features', 'RSR Specularity',
  'ML Architecture', 'Consensus Voting', 'Results', 'MeltWatch Tool',
  'Conclusions', 'Future Work',
];

// ─── Main Component ────────────────────────────────────────────────────────
export default function PresentationMode() {
  const [current, setCurrent] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const prev = useCallback(() => setCurrent(p => Math.max(0, p - 1)), []);
  const next = useCallback(() => setCurrent(p => Math.min(TOTAL - 1, p + 1)), []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); next(); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); prev(); }
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [next, prev]);

  const SlideComponent = SLIDES[current];

  return (
    <div className={cn('flex flex-col bg-[#050505]', isFullscreen ? 'fixed inset-0 z-50' : 'h-screen')}>

      {/* Slide area */}
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="absolute inset-0 p-8 lg:p-14 overflow-y-auto"
          >
            <SlideComponent />
          </motion.div>
        </AnimatePresence>

        {/* Background grid */}
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-[0.04]" />
      </div>

      {/* Controls bar */}
      <div className="shrink-0 px-6 py-4 border-t border-white/5 bg-black/60 backdrop-blur-md flex items-center gap-6">

        {/* Slide info */}
        <div className="flex flex-col min-w-0">
          <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest">
            {current + 1} / {TOTAL}
          </div>
          <div className="text-sm font-medium text-white/70 truncate">{SLIDE_TITLES[current]}</div>
        </div>

        {/* Progress dots */}
        <div className="flex gap-1 flex-wrap flex-1 justify-center">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={cn(
                'rounded-full transition-all duration-300',
                i === current ? 'w-6 h-2 bg-cyan-500' : 'w-2 h-2 bg-white/10 hover:bg-white/30'
              )}
            />
          ))}
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-2 shrink-0">
          <button onClick={prev} disabled={current === 0}
            className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl disabled:opacity-20 transition-all">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={next} disabled={current === TOTAL - 1}
            className="p-2.5 bg-cyan-500 text-black hover:bg-cyan-400 rounded-xl disabled:opacity-20 transition-all">
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="w-px h-6 bg-white/10 mx-1" />
          <button onClick={() => setIsFullscreen(f => !f)}
            className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl transition-all" title="Toggle fullscreen (or press F11)">
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-0.5 bg-white/5 shrink-0">
        <motion.div
          animate={{ width: `${((current + 1) / TOTAL) * 100}%` }}
          className="h-full bg-cyan-500"
          transition={{ duration: 0.4 }}
        />
      </div>
    </div>
  );
}
