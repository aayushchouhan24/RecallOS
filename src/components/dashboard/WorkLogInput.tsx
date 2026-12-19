"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { processWorkLog } from "@/lib/actions/task";

export function WorkLogInput() {
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleProcess = async () => {
    if (!input.trim()) return;
    
    setIsProcessing(true);
    try {
      const result = await processWorkLog(input);
      if (result.success) {
        setInput("");
        console.log("Memory processed successfully");
      } else {
        console.error(result.error);
      }
    } catch (error) {
      console.error("Failed to process:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6 }}
      className="lg:col-span-2 glass-card rounded-3xl p-8 relative overflow-hidden"
    >
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-5 h-5 text-primary" />
        <h3 className="text-xl font-semibold">Instant Context Log</h3>
      </div>
      <textarea 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        disabled={isProcessing}
        placeholder="What have you achieved today? e.g., Finished the Bedrock integration for RecallOS, setup MongoDB schemas..."
        className="w-full h-40 bg-white/5 border border-white/10 rounded-2xl p-6 text-lg focus:outline-none focus:border-primary/50 transition-colors resize-none placeholder:text-white/20 disabled:opacity-50"
      />
      <div className="flex items-center justify-between mt-6">
        <div className="flex gap-2">
          {["Development", "Analytics", "Design"].map(tag => (
            <div key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-wider text-muted-foreground cursor-pointer hover:bg-white/10 transition-colors">
              #{tag}
            </div>
          ))}
        </div>
        <Button 
          onClick={handleProcess}
          disabled={isProcessing || !input.trim()}
          className="rounded-xl px-8 bg-gradient-to-r from-primary to-accent font-bold"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Processing...
            </>
          ) : "Process Intelligence"}
        </Button>
      </div>
      
      {isProcessing && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-[#050505]/60 backdrop-blur-sm flex items-center justify-center z-10"
        >
          <div className="text-center space-y-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-sm font-mono uppercase tracking-widest text-primary animate-pulse">Neural Extraction in Progress</p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
