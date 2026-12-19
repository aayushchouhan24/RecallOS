"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  Command, 
  Sparkles,
  ArrowRight,
  Loader2,
  Calendar
} from "lucide-react";
import { performSemanticSearch } from "@/lib/actions/search";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<any[]>([]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setIsSearching(true);
    try {
      const res = await performSemanticSearch(query);
      if (res.success) {
        setResults(res.results);
      }
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <header className="text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6"
        >
          <Search className="w-8 h-8 text-primary" />
        </motion.div>
        <h2 className="text-5xl font-bold tracking-tight">Semantic <span className="text-gradient">Search</span></h2>
        <p className="text-muted-foreground text-lg">Query your work memory using natural language.</p>
      </header>

      <form onSubmit={handleSearch} className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
        <div className="relative glass-card rounded-3xl p-2 flex items-center gap-4">
          <div className="pl-6">
            <Command className="w-6 h-6 text-muted-foreground" />
          </div>
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., When did I last optimize Redis?"
            className="flex-1 bg-transparent border-none focus:outline-none text-xl py-6 placeholder:text-white/20"
          />
          <button 
            type="submit"
            disabled={isSearching}
            className="mr-2 w-14 h-14 rounded-2xl bg-primary flex items-center justify-center hover:bg-accent transition-colors disabled:opacity-50"
          >
            {isSearching ? <Loader2 className="w-6 h-6 animate-spin" /> : <ArrowRight className="w-6 h-6" />}
          </button>
        </div>
      </form>

      <div className="space-y-6">
        <AnimatePresence>
          {results.length > 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-4">Search Results</h3>
              {results.map((res, i) => (
                <motion.div
                  key={res._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-card p-6 rounded-2xl flex flex-col gap-4 group hover:bg-white/5 transition-colors border-white/5 hover:border-primary/20"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-primary font-mono text-[10px]">
                      <Calendar className="w-3 h-3" />
                      {new Date(res.createdAt).toLocaleDateString()}
                    </div>
                    <div className="text-[10px] uppercase font-bold text-muted-foreground">Impact: {res.impactScore}</div>
                  </div>
                  <h4 className="text-lg font-bold group-hover:text-primary transition-colors">{res.aiSummary || "Work Entry"}</h4>
                  <p className="text-sm text-muted-foreground line-clamp-2">{res.rawInput}</p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
