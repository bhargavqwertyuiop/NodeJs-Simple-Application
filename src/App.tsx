/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Server, Globe, Cpu } from "lucide-react";

export default function App() {
  const [message, setMessage] = useState<string>("Loading...");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/hello")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => {
        console.error(err);
        setError("Failed to connect to backend");
      });
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center p-4 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full bg-[#141414] border border-[#222] rounded-2xl p-8 shadow-2xl"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-500/10 rounded-xl">
            <Server className="w-6 h-6 text-blue-400" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Node.js Full-Stack Sample</h1>
        </div>

        <div className="space-y-6">
          <section className="p-6 bg-[#1a1a1a] rounded-xl border border-[#222]">
            <div className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-400 uppercase tracking-wider">
              <Globe className="w-4 h-4" />
              Backend Response
            </div>
            {error ? (
              <p className="text-red-400 font-mono">{error}</p>
            ) : (
              <p className="text-xl font-mono text-blue-400">{message}</p>
            )}
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-[#1a1a1a] rounded-xl border border-[#222]">
              <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-widest">
                <Cpu className="w-3 h-3" />
                Frontend
              </div>
              <p className="text-sm text-gray-300">React 19 + Vite + Tailwind CSS</p>
            </div>
            <div className="p-4 bg-[#1a1a1a] rounded-xl border border-[#222]">
              <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-widest">
                <Server className="w-3 h-3" />
                Backend
              </div>
              <p className="text-sm text-gray-300">Express.js + tsx</p>
            </div>
          </section>
        </div>

        <div className="mt-8 pt-6 border-t border-[#222] text-center">
          <p className="text-xs text-gray-500 font-mono">
            Running on port 3000
          </p>
        </div>
      </motion.div>
    </div>
  );
}

