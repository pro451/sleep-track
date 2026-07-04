import React, { useState, useEffect } from 'react';
import { Moon, Sun, Clock, Zap } from 'lucide-react';

interface SleepOption {
  time: string;
  hours: string;
  cycles: number;
  quality: 'Optimal' | 'Good' | 'Minimal';
}

export default function App() {
  const [wakeTime, setWakeTime] = useState("07:00");
  const [results, setResults] = useState<SleepOption[]>([]);

  useEffect(() => {
    const [hours, minutes] = wakeTime.split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);

    const options: SleepOption[] = [];
    // 90 min cycles, 15 min buffer to fall asleep
    for (let i = 6; i >= 1; i--) {
      const sleepDate = new Date(date.getTime() - (i * 90 * 60000) - (15 * 60000));
      options.push({
        time: sleepDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }),
        hours: (i * 1.5).toFixed(1),
        cycles: i,
        quality: i >= 5 ? 'Optimal' : i >= 3 ? 'Good' : 'Minimal'
      });
    }
    setResults(options);
  }, [wakeTime]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col items-center py-12 px-4 selection:bg-indigo-500/30">
      <div className="max-w-md w-full">
        <header className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-indigo-600/20 p-3 rounded-2xl border border-indigo-500/30">
              <Moon className="w-8 h-8 text-indigo-400" />
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Sleep.ly</h1>
          <p className="text-slate-400 text-sm">Optimize your sleep cycles for perfect wakefulness.</p>
        </header>

        <main className="space-y-8">
          <section className="bg-slate-900 border border-slate-800 p-6 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
               <Clock size={80} />
            </div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Target Wake Time</label>
            <input 
              type="time" 
              value={wakeTime} 
              onChange={(e) => setWakeTime(e.target.value)}
              className="w-full bg-slate-950 border-2 border-slate-800 rounded-2xl p-6 text-4xl font-bold focus:border-indigo-500 focus:outline-none transition-all"
            />
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Recommended Bedtimes</h2>
              <Zap size={14} className="text-yellow-500" />
            </div>
            
            <div className="grid gap-3">
              {results.map((option, idx) => (
                <div 
                  key={idx} 
                  className={`flex items-center justify-between p-5 rounded-3xl border transition-all hover:scale-[1.02] cursor-default ${
                    option.quality === 'Optimal' 
                    ? 'bg-indigo-600/10 border-indigo-500/40 shadow-[0_0_20px_rgba(79,70,229,0.1)]' 
                    : 'bg-slate-900 border-slate-800'
                  }`}
                >
                  <div>
                    <div className="text-2xl font-bold">{option.time}</div>
                    <div className="text-sm text-slate-400 font-medium">
                      {option.hours} hrs • {option.cycles} cycles
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${
                    option.quality === 'Optimal' 
                    ? 'bg-indigo-500 text-white' 
                    : option.quality === 'Good' 
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'bg-slate-800 text-slate-400'
                  }`}>
                    {option.quality}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <footer className="text-center py-8 text-slate-600">
            <p className="text-[10px] uppercase tracking-widest leading-loose">
              Note: Human sleep cycles averages 90 minutes.<br/> 
              Most people take ~14 minutes to fall asleep.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
