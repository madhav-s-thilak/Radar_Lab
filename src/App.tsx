import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home as HomeIcon, 
  Activity, 
  Layers, 
  Globe, 
  Cpu, 
  Presentation, 
  Menu, 
  X,
  ChevronRight
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from './lib/utils';

// Pages (to be created)
import Home from './pages/Home';
import Pipeline from './pages/Pipeline';
import FeatureExplorer from './pages/FeatureExplorer';
import RadargramViewer from './pages/RadargramViewer';
import MLModels from './pages/MLModels';
import GlobeView from './pages/GlobeView';
import PresentationMode from './pages/PresentationMode';

const navItems = [
  { path: '/', label: 'Home', icon: HomeIcon },
  { path: '/pipeline', label: 'Interactive Pipeline', icon: Activity },
  { path: '/features', label: 'Feature Explorer', icon: Layers },
  { path: '/radargram', label: 'Radargram Viewer', icon: Activity },
  { path: '/ml', label: 'ML & Decisions', icon: Cpu },
  { path: '/globe', label: '3D Globe', icon: Globe },
  { path: '/presentation', label: 'Presentation', icon: Presentation },
];

function Sidebar({ isOpen, toggle }: { isOpen: boolean; toggle: () => void }) {
  const location = useLocation();

  return (
    <>
      <div 
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-black/80 backdrop-blur-xl border-r border-white/10 transform transition-transform duration-300 ease-in-out lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center">
              <Activity className="text-black w-5 h-5" />
            </div>
            <span className="font-bold text-lg tracking-tight">RadarLab</span>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => toggle()}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                  location.pathname === item.path 
                    ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" 
                    : "text-white/60 hover:text-white hover:bg-white/5"
                )}
              >
                <item.icon className={cn(
                  "w-5 h-5",
                  location.pathname === item.path ? "text-cyan-400" : "group-hover:text-cyan-400"
                )} />
                <span className="font-medium">{item.label}</span>
                {location.pathname === item.path && (
                  <motion.div 
                    layoutId="active-nav"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400"
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-white/10">
            <div className="flex items-center gap-3 px-4 py-2 opacity-60">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-mono">SYSTEM READY</span>
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={toggle}
        />
      )}
    </>
  );
}

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-[#050505] text-white selection:bg-cyan-500/30">
        <Sidebar isOpen={isSidebarOpen} toggle={() => setIsSidebarOpen(!isSidebarOpen)} />
        
        <main className="lg:pl-64 min-h-screen">
          <header className="h-16 border-b border-white/5 flex items-center px-6 lg:hidden sticky top-0 bg-black/50 backdrop-blur-md z-30">
            <button onClick={() => setIsSidebarOpen(true)} className="p-2 -ml-2">
              <Menu className="w-6 h-6" />
            </button>
            <span className="ml-4 font-bold tracking-tight">RadarLab</span>
          </header>

          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/pipeline" element={<Pipeline />} />
              <Route path="/features" element={<FeatureExplorer />} />
              <Route path="/radargram" element={<RadargramViewer />} />
              <Route path="/ml" element={<MLModels />} />
              <Route path="/globe" element={<GlobeView />} />
              <Route path="/presentation" element={<PresentationMode />} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </Router>
  );
}
