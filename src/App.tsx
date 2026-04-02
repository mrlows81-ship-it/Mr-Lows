/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Shield, 
  Activity, 
  Trash2, 
  Plus, 
  StopCircle, 
  Play, 
  Settings, 
  LogOut,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  DollarSign
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Robot {
  id: string;
  name: string;
  version: string;
  status: 'trading' | 'stopped';
  risk: number;
  trades: number;
  profit: number;
}

// --- Components ---

const Login = ({ onLogin }: { onLogin: () => void }) => {
  const [login, setLogin] = useState('101708030');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#1a1a1a] p-8 rounded-2xl shadow-2xl w-full max-w-md border border-emerald-500/20"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(16,185,129,0.4)]">
            <TrendingUp className="text-white w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-white">BabyFX Pro</h2>
          <p className="text-emerald-500 text-sm font-medium">Mentor Edition V6</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-400 text-sm mb-2">Account Login</label>
            <input 
              type="text" 
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              className="w-full bg-[#2a2a2a] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
              placeholder="Enter account ID"
              required
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#2a2a2a] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
              placeholder="••••••••"
              required
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center text-gray-400 cursor-pointer">
              <input type="checkbox" className="mr-2 accent-emerald-500" defaultChecked />
              Save password
            </label>
            <a href="#" className="text-emerald-500 hover:underline">Forgot password?</a>
          </div>
          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center"
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              'SIGN IN'
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

const Dashboard = ({ onLogout }: { onLogout: () => void }) => {
  const [robots, setRobots] = useState<Robot[]>([
    { id: '1', name: 'Blue Print Scalper', version: '2.0', status: 'trading', risk: 1.0, trades: 12, profit: 145.20 }
  ]);
  const [statusMsg, setStatusMsg] = useState('All systems operational');
  const [showSymbols, setShowSymbols] = useState(false);

  const toggleRobotStatus = (id: string) => {
    setRobots(prev => prev.map(r => {
      if (r.id === id) {
        const newStatus = r.status === 'trading' ? 'stopped' : 'trading';
        setStatusMsg(newStatus === 'stopped' ? `${r.name} stopped.` : `${r.name} is trading for you.`);
        return { ...r, status: newStatus };
      }
      return r;
    }));
  };

  const deleteRobot = (id: string) => {
    setRobots(prev => prev.filter(r => r.id !== id));
    setStatusMsg('Robot deleted.');
  };

  const addRobot = () => {
    const newRobot: Robot = {
      id: Math.random().toString(36).substr(2, 9),
      name: 'BabyFX Pro',
      version: 'V6 Elite',
      status: 'trading',
      risk: 1.0,
      trades: 0,
      profit: 0
    };
    setRobots(prev => [...prev, newRobot]);
    setStatusMsg('New robot added and ready!');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Header */}
      <header className="bg-[#1a1a1a] border-b border-emerald-500/10 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
            <TrendingUp className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">BabyFX Manager</h1>
            <p className="text-emerald-500 text-xs font-medium uppercase tracking-wider">Elite Dashboard</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowSymbols(!showSymbols)}
            className="p-2 hover:bg-white/5 rounded-full transition-colors relative"
          >
            <Activity className="w-5 h-5 text-emerald-500" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          </button>
          <button 
            onClick={onLogout}
            className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 px-4 py-2 rounded-lg transition-all text-sm font-medium"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6 space-y-8">
        {/* Market Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'EURUSD', value: '1.0842', change: '+0.12%' },
            { label: 'GBPUSD', value: '1.2654', change: '-0.05%' },
            { label: 'USDJPY', value: '151.24', change: '+0.34%' },
            { label: 'XAUUSD', value: '2154.20', change: '+1.12%' }
          ].map((pair) => (
            <div key={pair.label} className="bg-[#1a1a1a] p-4 rounded-xl border border-white/5">
              <p className="text-gray-400 text-xs mb-1">{pair.label}</p>
              <div className="flex items-end justify-between">
                <span className="font-mono font-bold">{pair.value}</span>
                <span className={`text-[10px] ${pair.change.startsWith('+') ? 'text-emerald-500' : 'text-red-500'}`}>
                  {pair.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Status Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl flex items-center gap-3"
        >
          <CheckCircle2 className="text-emerald-500 w-5 h-5" />
          <p className="text-emerald-500 font-medium text-sm">{statusMsg}</p>
        </motion.div>

        {/* Robots Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Shield className="text-emerald-500 w-5 h-5" />
              Active Robots
            </h2>
            <button 
              onClick={addRobot}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg transition-all text-sm font-bold flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Robot
            </button>
          </div>

          <div className="grid gap-4">
            <AnimatePresence mode="popLayout">
              {robots.length > 0 ? (
                robots.map((robot) => (
                  <motion.div 
                    key={robot.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-[#1a1a1a] rounded-2xl border border-white/5 overflow-hidden shadow-xl"
                  >
                    <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${robot.status === 'trading' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-red-500/20 text-red-500'}`}>
                          <Activity className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">{robot.name} <span className="text-emerald-500 text-xs ml-2">{robot.version}</span></h3>
                          <div className="flex items-center gap-3 mt-1">
                            <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${robot.status === 'trading' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-red-500/20 text-red-500'}`}>
                              {robot.status}
                            </span>
                            <span className="text-gray-500 text-xs flex items-center gap-1">
                              <Shield className="w-3 h-3" /> Risk: {robot.risk}%
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-8 px-6 border-x border-white/5">
                        <div className="text-center">
                          <p className="text-gray-500 text-[10px] uppercase font-bold mb-1">Trades</p>
                          <p className="font-mono font-bold text-lg">{robot.trades}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-gray-500 text-[10px] uppercase font-bold mb-1">Profit</p>
                          <p className={`font-mono font-bold text-lg ${robot.profit >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                            ${robot.profit.toFixed(2)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => toggleRobotStatus(robot.id)}
                          className={`flex-1 md:flex-none px-4 py-2 rounded-lg font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                            robot.status === 'trading' 
                            ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20' 
                            : 'bg-emerald-500 text-white hover:bg-emerald-600'
                          }`}
                        >
                          {robot.status === 'trading' ? <><StopCircle className="w-4 h-4" /> STOP</> : <><Play className="w-4 h-4" /> START</>}
                        </button>
                        <button 
                          onClick={() => deleteRobot(robot.id)}
                          className="p-2 bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-500 rounded-lg transition-all"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="bg-[#1a1a1a] rounded-2xl border border-dashed border-white/10 p-12 text-center">
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertCircle className="text-gray-600 w-8 h-8" />
                  </div>
                  <h3 className="text-gray-400 font-medium">No active robots found</h3>
                  <p className="text-gray-600 text-sm mt-1">Add a new robot to start trading</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Symbols Modal Overlay */}
        <AnimatePresence>
          {showSymbols && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setShowSymbols(false)}
            >
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-[#1a1a1a] p-8 rounded-3xl border border-emerald-500/20 max-w-sm w-full shadow-2xl"
                onClick={e => e.stopPropagation()}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center">
                    <Activity className="text-emerald-500 w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold">Trading Symbols</h3>
                </div>
                <div className="space-y-3">
                  {['EURUSD', 'GBPUSD', 'USDJPY', 'AUDUSD', 'USDCAD', 'XAUUSD'].map(s => (
                    <div key={s} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                      <span className="font-bold">{s}</span>
                      <span className="text-emerald-500 text-xs font-bold uppercase">Active</span>
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => setShowSymbols(false)}
                  className="w-full mt-8 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl transition-all"
                >
                  Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="font-sans selection:bg-emerald-500/30">
      {isLoggedIn ? (
        <Dashboard onLogout={() => setIsLoggedIn(false)} />
      ) : (
        <Login onLogin={() => setIsLoggedIn(true)} />
      )}
    </div>
  );
}
