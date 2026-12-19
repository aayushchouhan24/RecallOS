"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BrainCircuit, 
  ShieldCheck,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const router = useRouter();

  const nextStep = () => {
    if (step < 2) setStep(step + 1);
    else router.push("/");
  };

  return (
    <div className="min-h-screen bg-background cyber-grid flex items-center justify-center p-8">
      <div className="max-w-2xl w-full">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card p-12 rounded-[40px] text-center space-y-8"
            >
              <div className="w-20 h-20 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto">
                <BrainCircuit className="w-10 h-10 text-primary" />
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tight text-gradient">Initialize Neural OS</h1>
                <p className="text-muted-foreground text-lg">RecallOS is ready to convert your raw work logs into structured intelligence.</p>
              </div>
              <Button onClick={nextStep} className="w-full h-16 rounded-2xl bg-primary hover:bg-accent text-lg gap-2 shadow-[0_0_30px_rgba(255,90,31,0.2)]">
                Begin Sequence <ChevronRight className="w-5 h-5" />
              </Button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-12 rounded-[40px] text-center space-y-10"
            >
              <div className="relative mx-auto w-32 h-32">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border-4 border-dashed border-primary/20 rounded-full" 
                />
                <div className="absolute inset-4 rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
                  <ShieldCheck className="w-12 h-12 text-primary" />
                </div>
              </div>
              <div className="space-y-4">
                <h2 className="text-3xl font-bold">System Online</h2>
                <p className="text-muted-foreground">Calibration complete. Your personal memory layer is now operational.</p>
              </div>
              <div className="pt-4">
                <Button onClick={nextStep} className="w-full h-16 rounded-2xl bg-gradient-to-r from-primary to-accent shadow-[0_0_40px_rgba(255,90,31,0.3)]">
                  Enter Dashboard
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
