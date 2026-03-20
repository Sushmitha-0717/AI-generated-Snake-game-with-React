import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Activity, Cpu } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
      <div className="static-noise" />
      <div className="scanline" />

      <motion.header 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-12 text-center relative z-10 screen-tear"
      >
        <div className="flex items-center justify-center gap-4 mb-4">
          <Cpu className="text-magenta" size={40} />
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-cyan text-glitch uppercase">
            SYS_ERROR<span className="text-magenta">.EXE</span>
          </h1>
        </div>
        <div className="bg-magenta text-black px-4 py-1 inline-block font-mono text-xs font-bold mb-4">
          STATUS: UNSTABLE // CORE_TEMP: CRITICAL
        </div>
        <p className="text-cyan font-mono tracking-[0.3em] text-[10px] uppercase opacity-70">
          Neural Interface // Protocol 0x7F // Data Corruption Imminent
        </p>
      </motion.header>

      <main className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        {/* Left Column - System Logs */}
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="hidden lg:flex lg:col-span-3 flex-col gap-4"
        >
          <div className="glitch-border p-4 bg-black/80">
            <div className="flex items-center gap-2 mb-3 text-magenta">
              <Terminal size={16} />
              <h2 className="text-xs font-bold uppercase tracking-widest">System_Logs</h2>
            </div>
            <div className="space-y-2 text-[9px] font-mono text-cyan/60">
              <p className="animate-pulse">{`> INITIALIZING_SNAKE_PROTOCOL...`}</p>
              <p>{`> LOADING_SYNTH_WAVEFORM_01...`}</p>
              <p className="text-magenta">{`> WARNING: BUFFER_OVERFLOW`}</p>
              <p>{`> MEMORY_LEAK_DETECTED`}</p>
              <p className="animate-pulse">{`> RE-ROUTING_POWER_TO_GRID...`}</p>
            </div>
          </div>

          <div className="glitch-border p-4 bg-black/80">
            <div className="flex items-center gap-2 mb-3 text-cyan">
              <Activity size={16} />
              <h2 className="text-xs font-bold uppercase tracking-widest">Neural_Sync</h2>
            </div>
            <div className="h-24 flex items-end gap-1">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: [10, 40, 20, 60, 10] }}
                  transition={{ repeat: Infinity, duration: Math.random() + 0.5, delay: i * 0.05 }}
                  className="w-full bg-magenta/40"
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Center - The Grid */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="lg:col-span-6 flex justify-center glitch-border p-2 bg-black/40 backdrop-blur-sm"
        >
          <SnakeGame />
        </motion.div>

        {/* Right Column - Audio Processor */}
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="lg:col-span-3 flex justify-center lg:justify-end"
        >
          <MusicPlayer />
        </motion.div>
      </main>

      <footer className="mt-16 text-magenta font-mono text-[8px] tracking-[0.5em] uppercase opacity-50">
        [!] UNAUTHORIZED ACCESS DETECTED // ENCRYPTION_KEY: NULL // [!]
      </footer>
    </div>
  );
}
