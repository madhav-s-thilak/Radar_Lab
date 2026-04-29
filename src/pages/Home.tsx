import { motion } from 'motion/react';
import { Activity, ArrowRight, Shield, Database, Globe, Cpu, Layers, ExternalLink, Presentation, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

const MELTWATCH_URL = 'https://radar-fxqr.onrender.com/';

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative pt-16 pb-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            SEMESTER RESEARCH PROJECT · ANTARCTIC SURFACE MELTWATER
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
            Physics-Driven{' '}
            <span className="text-cyan-400">Radar Detection</span>
            <br />of Antarctic Meltwater
          </h1>

          <p className="text-lg text-white/60 mb-10 leading-relaxed max-w-2xl">
            A production-grade semi-supervised pipeline integrating 16 physics-informed features
            and a 7-model ensemble to map surface meltwater across the Antarctic Peninsula —
            using NASA CReSIS MCoRDS airborne VHF radar data.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/presentation"
              className="px-7 py-3.5 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl transition-all flex items-center gap-2 group"
            >
              <Presentation className="w-5 h-5" />
              View Presentation
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href={MELTWATCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-bold transition-all flex items-center gap-2"
            >
              Open MeltWatch
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              to="/pipeline"
              className="px-7 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-bold transition-all flex items-center gap-2"
            >
              Explore Pipeline
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Animated Radar Waveform */}
        <div className="mt-16 glass-panel p-8 radar-sweep">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Activity className="text-cyan-400 w-5 h-5" />
              <span className="font-mono text-sm uppercase tracking-widest">Live Radar Signal Simulation</span>
            </div>
            <div className="text-xs font-mono text-white/30">TRACE_ID: 336252_ANT_2016</div>
          </div>
          <div className="h-40 flex items-end gap-0.5">
            {Array.from({ length: 80 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  height: [
                    `${10 + Math.random() * 20}%`,
                    `${i > 30 && i < 50 ? 55 + Math.random() * 40 : 10 + Math.random() * 20}%`,
                    `${10 + Math.random() * 20}%`,
                  ],
                }}
                transition={{ duration: 1.5 + Math.random(), repeat: Infinity, ease: 'easeInOut' }}
                className={cn(
                  'flex-1 rounded-t-sm',
                  i > 30 && i < 50
                    ? 'bg-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                    : 'bg-white/10'
                )}
              />
            ))}
          </div>
          <div className="mt-4 flex items-center gap-6 text-xs font-mono text-white/30">
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-cyan-400" />Meltwater signature (specular)</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-white/20" />Dry ice / firn return</div>
          </div>
        </div>
      </section>

      {/* ── Key Stats ──────────────────────────────────────────────────────── */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto pb-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Radar Traces', value: '336,252', icon: Database, color: 'text-blue-400' },
            { label: 'Melt Fraction', value: '4.2 %', icon: Activity, color: 'text-red-400' },
            { label: 'Physics Features', value: '16', icon: Shield, color: 'text-purple-400' },
            { label: 'ML Models', value: '7', icon: Cpu, color: 'text-cyan-400' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              viewport={{ once: true }}
              className="glass-panel p-6 group hover:border-white/20 transition-colors"
            >
              <stat.icon className={cn('w-7 h-7 mb-4', stat.color)} />
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-white/40 text-xs uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── MeltWatch CTA ─────────────────────────────────────────────────── */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden border border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-transparent p-10 lg:p-16"
        >
          <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-4">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                DEPLOYED · LIVE
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                MeltWatch — The Research Tool
              </h2>
              <p className="text-white/60 leading-relaxed mb-2">
                An interactive webapp built for this project. Label radar traces, explore the 3D Antarctic
                globe, visualize radargrams, and export labelled datasets as JSON — all in one place.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {['3D Globe (CesiumJS)', 'Radargram Viewer', 'Dataset Labelling', 'JSON Export', 'Feature Explorer'].map(f => (
                  <span key={f} className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-white/50 font-mono">{f}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3 shrink-0">
              <a
                href={MELTWATCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl transition-all flex items-center gap-2 group"
              >
                <Globe className="w-5 h-5" />
                Open MeltWatch
                <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <Link
                to="/globe"
                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-bold transition-all flex items-center gap-2 text-center justify-center"
              >
                View Globe In-App
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── Section Navigation ─────────────────────────────────────────────── */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto pb-24">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">Explore the Lab</h2>
          <p className="text-white/40 text-sm">Navigate each component of the research pipeline</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { to: '/pipeline', icon: Activity, title: 'Interactive Pipeline', desc: 'Walk through all 6 processing steps from raw I/Q to final meltwater label, with live data values at each stage.' },
            { to: '/features', icon: Layers, title: 'Feature Explorer', desc: 'Deep-dive into all 16 physics-informed features with LaTeX equations, Python code, and simulation output.' },
            { to: '/radargram', icon: Database, title: 'Radargram Viewer', desc: 'Load and inspect individual radargrams with surface detection overlay and trace-level annotation.' },
            { to: '/ml', icon: Cpu, title: 'ML & Decision System', desc: 'Inspect each model\'s architecture, parameters, and vote. Simulate the consensus mechanism in real time.' },
            { to: '/globe', icon: Globe, title: '3D Antarctic Globe', desc: 'Interactive CesiumJS globe showing 336K georeferenced radar traces coloured by consensus label and probability.' },
            { to: '/presentation', icon: Presentation, title: 'Research Presentation', desc: '14-slide comprehensive presentation covering motivation, pipeline, results, and future work — ready for April 30.' },
          ].map(({ to, icon: Icon, title, desc }, i) => (
            <motion.div
              key={to}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              viewport={{ once: true }}
            >
              <Link
                to={to}
                className="block glass-panel p-6 group hover:border-white/20 transition-all hover:-translate-y-0.5 duration-200 h-full"
              >
                <Icon className="w-6 h-6 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold mb-2">{title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
                <div className="mt-4 flex items-center gap-1 text-cyan-400 text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                  Open <ChevronRight className="w-3 h-3" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
