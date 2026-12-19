"use client";

import { motion } from "framer-motion";
import { 
  ChevronRight, 
  Zap
} from "lucide-react";

export default function TimelineContent({ events }: { events: any[] }) {
  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <header>
        <h2 className="text-4xl font-bold tracking-tight">Timeline <span className="text-gradient">Memory</span></h2>
        <p className="text-muted-foreground mt-2">Chronological stream of processed work signals.</p>
      </header>

      <div className="relative pl-8 border-l border-white/5 space-y-12 py-4">
        {events.length === 0 && (
          <p className="text-muted-foreground italic">Your timeline is empty. Log your first work entry to begin.</p>
        )}
        {events.map((event, i) => (
          <motion.div
            key={event._id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="relative"
          >
            <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full border-4 border-[#050505] bg-primary shadow-[0_0_10px_#ff5a1f]" />
            
            <div className="flex items-center gap-4 mb-4">
              <span className="text-xs font-mono text-primary font-bold">
                {new Date(event.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                {new Date(event.createdAt).toLocaleDateString()}
              </span>
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[8px] font-bold uppercase tracking-widest">
                {event.category || "GENERAL"}
              </span>
            </div>

            <div className="glass-card p-6 rounded-2xl group hover:border-primary/30 transition-all duration-300">
              <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{event.aiSummary || "Work Log Entry"}</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed line-clamp-2">
                {event.rawInput}
              </p>
              
              <div className="mt-6 flex items-center justify-between">
                <div className="flex gap-4">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    <Zap className="w-3 h-3 text-primary" />
                    {event.impactScore} Impact
                  </div>
                </div>
                <button className="text-[10px] font-bold uppercase tracking-widest text-primary flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  Deep Context
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
