"use client";

import { motion } from "framer-motion";
import { 
  Calendar, 
  Tag, 
  ExternalLink,
  ChevronRight
} from "lucide-react";

export default function MemoryContent({ nodes }: { nodes: any[] }) {
  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-4xl font-bold tracking-tight">Memory <span className="text-gradient">Layer</span></h2>
        <p className="text-muted-foreground mt-2">Deep semantic records of your professional evolution.</p>
      </header>

      <div className="space-y-6">
        {nodes.length === 0 && (
          <div className="glass-card p-20 text-center rounded-3xl">
            <p className="text-muted-foreground">No memory nodes found. Start logging your work on the dashboard.</p>
          </div>
        )}
        {nodes.map((node, i) => (
          <motion.div
            key={node._id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-8 rounded-3xl group cursor-pointer hover:border-primary/40 transition-all duration-300 relative overflow-hidden"
          >
            <div className="flex flex-col md:flex-row gap-8">
              <div className="md:w-48 shrink-0">
                <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-widest">
                  <Calendar className="w-3 h-3" />
                  {new Date(node.createdAt).toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
                <div className="mt-4 flex flex-col gap-2">
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Category</div>
                  <div className="text-sm font-semibold uppercase">{node.category || "General"}</div>
                </div>
                <div className="mt-4">
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest mb-2">Impact</div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(node.impactScore || 0) * 10}%` }}
                      className="h-full bg-primary shadow-[0_0_8px_#ff5a1f]"
                    />
                  </div>
                </div>
              </div>

              <div className="flex-1">
                <h3 className="text-2xl font-bold group-hover:text-primary transition-colors flex items-center gap-2">
                  {node.aiSummary || "Work Log Entry"}
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-muted-foreground mt-4 leading-relaxed line-clamp-3">
                  {node.rawInput}
                </p>
                
                <div className="mt-8 flex flex-wrap gap-2">
                  {(node.tags || []).map((tag: string) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-widest font-bold flex items-center gap-1.5">
                      <Tag className="w-2.5 h-2.5 text-primary" />
                      {tag}
                    </span>
                  ))}
                  <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] uppercase tracking-widest font-bold text-primary flex items-center gap-1.5 ml-auto">
                    View Context
                    <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
            
            {/* Visual Flare */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
