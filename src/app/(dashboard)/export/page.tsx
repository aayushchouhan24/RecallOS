"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Copy, 
  Download, 
  Brain,
  Cpu,
  FileJson,
  FileText,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { generateContextExport } from "@/lib/actions/export";

export default function ExportPage() {
  const [isCompiling, setIsCompiling] = useState(false);
  const [content, setContent] = useState("");

  const handleCompile = async () => {
    setIsCompiling(true);
    try {
      const result = await generateContextExport();
      if (result.success) {
        setContent(result.content);
      }
    } catch (error) {
      console.error("Export failed:", error);
    } finally {
      setIsCompiling(false);
    }
  };

  return (
    <div className="space-y-12 max-w-4xl mx-auto">
      <header>
        <h2 className="text-4xl font-bold tracking-tight">AI Context <span className="text-gradient">Export</span></h2>
        <p className="text-muted-foreground mt-2">Generate high-density context files for your favorite LLMs and AI tools.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card rounded-3xl p-8 space-y-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Brain className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold">Intelligence Layers</h3>
          </div>

          <div className="space-y-4">
            {[
              "Memory Layer (Tasks)",
              "Skill Matrix",
              "Project Intelligence",
              "Collaboration Graph",
            ].map(item => (
              <label key={item} className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/30 transition-all cursor-pointer group">
                <input type="checkbox" defaultChecked className="mt-1 accent-primary" />
                <div>
                  <p className="text-sm font-bold uppercase tracking-widest group-hover:text-primary transition-colors">{item}</p>
                </div>
              </label>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-8"
        >
          <div className="glass-card rounded-3xl p-8 space-y-6">
            <h3 className="text-xl font-semibold">Select Format</h3>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/5 border border-primary/40 text-primary">
                <FileText className="w-8 h-8" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Markdown</span>
              </button>
              <button className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/10 text-muted-foreground hover:text-white hover:border-white/20 transition-all">
                <FileJson className="w-8 h-8" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Structured JSON</span>
              </button>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-8 space-y-6">
            <h3 className="text-xl font-semibold">Generation</h3>
            <Button 
              onClick={handleCompile}
              disabled={isCompiling}
              className="w-full h-14 rounded-xl bg-primary hover:bg-accent"
            >
              {isCompiling ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Compiling...
                </>
              ) : (
                <>
                  <Cpu className="w-5 h-5 mr-2" />
                  Compile Context
                </>
              )}
            </Button>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {content && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-3xl p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold uppercase tracking-widest text-[12px] text-muted-foreground font-mono">system_context.md</h3>
              <div className="flex gap-4">
                <div 
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                  onClick={() => navigator.clipboard.writeText(content)}
                >
                  <Copy className="w-4 h-4 text-primary" />
                </div>
                <div className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                  <Download className="w-4 h-4 text-primary" />
                </div>
              </div>
            </div>
            <div className="bg-[#050505] rounded-2xl p-8 font-mono text-xs text-white/40 leading-relaxed overflow-y-auto h-96 relative border border-white/5">
              <pre className="whitespace-pre-wrap">{content}</pre>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
