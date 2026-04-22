import React, { useState, useEffect } from 'react';
import { Navigation, MapPin, Eye, Volume2, AlertTriangle, ShieldCheck, Footprints } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [active, setActive] = useState(false);
  const [obstacle, setObstacle] = useState(null);

  useEffect(() => {
    let interval;
    if (active) {
      interval = setInterval(() => {
        const obs = ["Stairs", "Person", "Vehicle", "Low Branch"][Math.floor(Math.random() * 4)];
        const dist = (Math.random() * 3 + 1).toFixed(1);
        const dir = ["Left", "Right", "Straight"][Math.floor(Math.random() * 3)];
        setObstacle({ name: obs, dist, dir });
      }, 3000);
    } else {
      setObstacle(null);
    }
    return () => clearInterval(interval);
  }, [active]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8 font-sans selection:bg-yellow-400/30">
      <header className="flex justify-between items-center mb-16 max-w-5xl mx-auto">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center shadow-lg shadow-yellow-400/20">
            <Navigation className="text-black" size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tight">SAFE<span className="text-yellow-400">ROUTE</span></h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">AI Spatial Awareness</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-5 py-2.5 bg-white/5 rounded-full border border-white/10">
            <Volume2 size={18} className="text-yellow-400" />
            <span className="text-sm font-bold uppercase">Audio: High</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto flex flex-col items-center gap-12">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-card p-10 flex flex-col items-center justify-center gap-8 border-yellow-400/10 min-h-[400px]">
            <div className={`w-48 h-48 rounded-full border-8 ${active ? 'border-yellow-400 animate-pulse' : 'border-white/5'} flex items-center justify-center transition-colors duration-500`}>
              <Eye size={64} className={active ? 'text-yellow-400' : 'text-slate-700'} />
            </div>
            <button 
              onClick={() => setActive(!active)}
              className={`w-full py-6 rounded-3xl font-black text-xl transition-all ${
                active ? 'bg-red-500 text-white' : 'bg-yellow-400 text-black'
              }`}
            >
              {active ? "DISABLE RADAR" : "ACTIVATE RADAR"}
            </button>
          </div>

          <div className="glass-card p-10 flex flex-col gap-8 bg-white/2 border-white/5">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <MapPin size={18} /> Live Environment
            </h3>
            
            <AnimatePresence mode='wait'>
              {obstacle ? (
                <motion.div 
                  key={obstacle.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex-1 flex flex-col items-center justify-center p-8 bg-yellow-400/5 border border-yellow-400/20 rounded-[40px]"
                >
                  <AlertTriangle className="text-yellow-400 mb-6" size={48} />
                  <div className="text-center">
                    <span className="text-4xl font-black text-white">{obstacle.name}</span>
                    <p className="text-slate-400 font-bold uppercase tracking-widest mt-2">{obstacle.dist} Meters • {obstacle.dir}</p>
                  </div>
                </motion.div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white/2 rounded-[40px] border border-white/5 text-center">
                  <ShieldCheck className="text-slate-700 mb-4" size={48} />
                  <p className="text-slate-600 font-bold uppercase tracking-widest text-xs">Environment Clear</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="w-full glass-card p-8 grid grid-cols-1 md:grid-cols-3 gap-8 border-white/5 bg-white/1">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Waypoints</span>
            <div className="flex items-center gap-2 text-xl font-bold">
              <Footprints size={20} className="text-yellow-400" /> 1,240 Steps
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Battery Status</span>
            <div className="flex items-center gap-2 text-xl font-bold">
              <div className="w-8 h-4 border-2 border-green-500 rounded p-0.5 flex">
                <div className="w-full bg-green-500 rounded-sm"></div>
              </div> 88%
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Signal Strength</span>
            <div className="flex items-center gap-1">
              <div className="w-1 h-3 bg-yellow-400 rounded-full"></div>
              <div className="w-1 h-4 bg-yellow-400 rounded-full"></div>
              <div className="w-1 h-5 bg-yellow-400 rounded-full"></div>
              <div className="w-1 h-6 bg-yellow-400 rounded-full"></div>
              <span className="ml-2 text-xl font-bold">Strong</span>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-12 text-center text-[10px] font-bold text-slate-700 uppercase tracking-[0.4em]">
        SafeRoute AI • Empowering Independence • 2026
      </footer>
    </div>
  );
}

export default App;
