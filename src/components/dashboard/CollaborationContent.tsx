"use client";

import { motion } from "framer-motion";
import { 
  Users, 
  Share2, 
  UserPlus
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CollaborationContent({ collaborators }: { collaborators: any[] }) {
  return (
    <div className="space-y-10">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-bold tracking-tight">Collaboration <span className="text-gradient">Intelligence</span></h2>
          <p className="text-muted-foreground mt-2">Quantifying the human connections driving your work.</p>
        </div>
        <Button className="rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 gap-2">
          <UserPlus className="w-4 h-4" /> Add Collaborator
        </Button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2 glass-card p-10 rounded-[40px] relative overflow-hidden flex flex-col items-center justify-center min-h-[500px]"
        >
          <div className="absolute inset-0 cyber-grid opacity-20" />
          
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent p-1 shadow-[0_0_40px_rgba(255,90,31,0.3)] z-10">
              <div className="w-full h-full rounded-full bg-[#050505] flex items-center justify-center font-bold text-2xl">AC</div>
            </div>
            
            {collaborators.map((c, i) => {
              const angle = (i / collaborators.length) * Math.PI * 2;
              const radius = 180;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;
              
              return (
                <motion.div
                  key={c._id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="absolute"
                  style={{ x, y }}
                >
                  <div className="relative group">
                    <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary/50 transition-all cursor-pointer">
                      <span className="text-xs font-bold text-muted-foreground group-hover:text-primary">{c.name.split(' ').map((n: string) => n[0]).join('')}</span>
                    </div>
                    <div className="absolute top-16 left-1/2 -translate-x-1/2 whitespace-nowrap text-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-primary">{c.name}</p>
                      <p className="text-[8px] text-muted-foreground uppercase">{c.role || "COLLABORATOR"}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold px-2">Top Relations</h3>
          <div className="space-y-4">
            {collaborators.length === 0 && <p className="text-muted-foreground italic">No collaborators found.</p>}
            {collaborators.map((c, i) => (
              <motion.div
                key={c._id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="glass-card p-6 rounded-2xl group cursor-pointer hover:border-primary/40 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold truncate group-hover:text-primary transition-colors">{c.name}</h4>
                    <p className="text-xs text-muted-foreground">{c.role || "Strategic Partner"}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-primary">{c.interactionCount}</p>
                    <p className="text-[8px] uppercase text-muted-foreground">Syncs</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="glass-card p-8 rounded-3xl space-y-4 bg-primary/5"
          >
            <div className="flex items-center gap-2">
              <Share2 className="w-4 h-4 text-primary" />
              <h4 className="text-sm font-bold uppercase tracking-widest">Network Health</h4>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Your interaction velocity is stable. Primary focus: Cross-functional alignment.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
