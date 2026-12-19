"use client";

import { motion } from "framer-motion";
import { 
  TrendingUp, 
  Award, 
  ChevronRight,
  Download,
  Share2
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ReportsContent({ stats, insights }: { stats: any, insights: any[] }) {
  return (
    <div className="space-y-10">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-bold tracking-tight text-gradient">Executive Reports</h2>
          <p className="text-muted-foreground mt-2">Professional impact synthesis for stakeholders.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="rounded-xl border-white/10 gap-2">
            <Share2 className="w-4 h-4" /> Share
          </Button>
          <Button className="rounded-xl bg-primary hover:bg-accent gap-2">
            <Download className="w-4 h-4" /> Export PDF
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8 rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5"><TrendingUp className="w-16 h-16" /></div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Total Impact</p>
          <h3 className="text-4xl font-bold mt-2">{stats.impactScore} <span className="text-sm font-normal text-primary">Points</span></h3>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-8 rounded-3xl">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Neural Nodes</p>
          <h3 className="text-4xl font-bold mt-2">{stats.memoryCount}</h3>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-8 rounded-3xl">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Active Streams</p>
          <h3 className="text-4xl font-bold mt-2">{stats.projectCount}</h3>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 glass-card p-10 rounded-3xl space-y-8"
        >
          <div className="flex items-center gap-3">
            <Award className="w-6 h-6 text-primary" />
            <h3 className="text-2xl font-bold">Latest Intelligence</h3>
          </div>
          
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            {insights.length === 0 && <p>No executive insights generated yet. High-impact achievements will appear here.</p>}
            {insights.map((insight, i) => (
              <p key={insight._id}>
                {insight.description}
              </p>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-8 rounded-3xl flex flex-col"
        >
          <h3 className="text-xl font-bold mb-8">Performance Distribution</h3>
          <div className="flex-1 space-y-6">
            {[
              { label: "Technical Complexity", value: 85 },
              { label: "Strategic Value", value: 72 },
              { label: "Collaboration Impact", value: 64 },
              { label: "Delivery Speed", value: 91 },
            ].map(m => (
              <div key={m.label} className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                  <span className="text-muted-foreground">{m.label}</span>
                  <span className="text-primary">{m.value}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${m.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
