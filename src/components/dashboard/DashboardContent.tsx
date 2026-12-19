"use client";

import { motion } from "framer-motion";
import { 
  Activity, 
  Target, 
  Zap, 
  Star,
  BrainCircuit,
  ArrowUpRight,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WorkLogInput } from "@/components/dashboard/WorkLogInput";

export default function DashboardContent({ stats, recentSignals }: { stats: any, recentSignals: any[] }) {
  const statItems = [
    { label: "Neural Memory", value: stats.memoryCount, icon: Activity, trend: "+12%" },
    { label: "Active Projects", value: stats.projectCount, icon: Target, trend: "Stable" },
    { label: "Impact Score", value: stats.impactScore, icon: Zap, trend: "+0.5" },
    { label: "New Skills", value: stats.skillCount, icon: Star, trend: "+3 this week" },
  ];

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <header className="flex items-end justify-between">
        <div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold tracking-tight"
          >
            System <span className="text-gradient">Overview</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground mt-2"
          >
            Your work intelligence is processing {recentSignals.length} recent signals.
          </motion.p>
        </div>
        <Button className="rounded-full px-6 bg-primary hover:bg-accent h-12 shadow-[0_0_20px_rgba(255,90,31,0.3)] transition-all duration-300">
          <Plus className="w-5 h-5 mr-2" />
          Log New Context
        </Button>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statItems.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="glass-card glass-card-hover p-6 rounded-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <stat.icon className="w-12 h-12" />
            </div>
            <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
            <h3 className="text-3xl font-bold mt-2">{stat.value}</h3>
            <div className="mt-4 flex items-center gap-2">
              <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                {stat.trend}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <WorkLogInput />

        {/* Intelligence Feed */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7 }}
          className="glass-card rounded-3xl p-8 flex flex-col"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-semibold">Active Signals</h3>
            <button className="text-xs text-primary font-medium hover:underline">View Feed</button>
          </div>
          <div className="flex-1 space-y-6">
            {recentSignals.length === 0 && (
              <p className="text-muted-foreground text-sm italic">No recent signals detected.</p>
            )}
            {recentSignals.map((signal, i) => (
              <div key={signal._id} className="flex gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-primary/50 transition-colors">
                  <BrainCircuit className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium truncate">{signal.aiSummary || signal.rawInput}</h4>
                  <p className="text-xs text-muted-foreground mt-1">Impact: {signal.impactScore} • {new Date(signal.createdAt).toLocaleDateString()}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-primary transition-colors" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
