"use client";

import { motion } from "framer-motion";
import { 
  FolderKanban, 
  Clock, 
  Circle
} from "lucide-react";

export default function ProjectsContent({ projects }: { projects: any[] }) {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-bold tracking-tight">Projects <span className="text-gradient">Hub</span></h2>
          <p className="text-muted-foreground mt-2">Managing {projects.length} active intelligence tracks.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.length === 0 && (
          <div className="col-span-full glass-card p-20 text-center rounded-3xl">
            <p className="text-muted-foreground">No projects registered yet. Log work to auto-generate projects.</p>
          </div>
        )}
        {projects.map((project, i) => (
          <motion.div
            key={project._id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-8 rounded-3xl group flex flex-col hover:border-primary/50 transition-all duration-500"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <FolderKanban className="w-6 h-6 text-primary" />
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest">
                <Circle className="w-2 h-2 fill-current text-green-500" />
                Active
              </div>
            </div>

            <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{project.name}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed flex-1 line-clamp-3">
              {project.aiSummary || "No summary available."}
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                <span>Intelligence Sync</span>
                <span>{project.health || 100}%</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${project.health || 100}%` }}
                  className="h-full bg-gradient-to-r from-primary to-accent"
                />
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(j => (
                  <div key={j} className="w-6 h-6 rounded-full border border-[#050505] bg-white/10 flex items-center justify-center text-[8px] font-bold">
                    AI
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                <Clock className="w-3 h-3" />
                {new Date(project.updatedAt).toLocaleDateString()}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
