"use client";

import { motion } from "framer-motion";
import { 
  TrendingUp, 
  Code,
  Globe,
  Palette,
  Zap
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

export default function SkillsContent({ skills }: { skills: any[] }) {
  const chartData = skills.slice(0, 5).map((s, i) => ({
    name: s.name,
    score: s.proficiency || 50,
    color: i % 2 === 0 ? '#ff5a1f' : '#ff8c00'
  }));

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-4xl font-bold tracking-tight">Skill <span className="text-gradient">Intelligence</span></h2>
        <p className="text-muted-foreground mt-2">Real-time quantification of your evolving expertise.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 glass-card rounded-3xl p-8"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Proficiency Matrix
            </h3>
          </div>
          
          <div className="h-80 w-full">
            {skills.length === 0 ? (
              <div className="h-full flex items-center justify-center text-muted-foreground italic">
                No skill data available yet.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#888', fontSize: 12 }} 
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0b0b0b', 
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px'
                    }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-3xl p-8 space-y-8"
        >
          <h3 className="text-xl font-semibold">Top Expertises</h3>
          
          <div className="space-y-6">
            {skills.length === 0 && <p className="text-muted-foreground italic">Log work to track skills.</p>}
            {skills.slice(0, 5).map((skill, i) => (
              <div key={skill._id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                      <Code className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <span className="text-sm font-medium">{skill.name}</span>
                  </div>
                  <span className="text-xs font-mono text-primary">{skill.frequency} uses</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-primary/40" style={{ width: `${skill.proficiency || 50}%` }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
