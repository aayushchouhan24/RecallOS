"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { signIn, getProviders } from "next-auth/react";

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
);

export default function LoginPage() {
  const [loading, setLoading] = useState<"google" | "guest" | null>(null);
  const [hasGoogle, setHasGoogle] = useState(false);
  useEffect(() => { getProviders().then((p) => setHasGoogle(!!p?.google)); }, []);

  const login = async (provider: "google" | "guest") => {
    // Google's sign-in page refuses to load in a frame: inside an embed it opens in a new tab.
    if (provider === "google" && window.top !== window.self) { window.open("/login", "_blank"); return; }
    setLoading(provider);
    await signIn(provider, { callbackUrl: "/onboarding" });
  };

  return (
    <div className="min-h-screen bg-background cyber-grid flex items-center justify-center p-8">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full glass-card p-12 rounded-[40px] space-y-10 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent" />
        
        <div className="text-center space-y-4">
          <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight">Recall<span className="text-gradient">OS</span></h1>
          <p className="text-muted-foreground text-sm tracking-widest uppercase font-bold">Intelligence Access Point</p>
        </div>

        <div className="space-y-6">
          <p className="text-center text-xs text-muted-foreground max-w-[240px] mx-auto leading-relaxed">
            Please authenticate using your neural identity provider to initiate system sequence.
          </p>
          
          {hasGoogle && (
            <Button 
              onClick={() => login("google")}
              disabled={!!loading}
              className="w-full h-16 rounded-2xl bg-primary hover:bg-accent text-lg font-bold gap-4 shadow-[0_0_30px_rgba(255,90,31,0.2)] transition-all duration-500"
            >
              {loading === "google" ? <Loader2 className="w-6 h-6 animate-spin" /> : <GoogleIcon />}
              <span>Continue with Google</span>
            </Button>
          )}
          <Button 
            onClick={() => login("guest")}
            disabled={!!loading}
            variant={hasGoogle ? "outline" : "default"}
            className={hasGoogle ? "w-full h-12 rounded-2xl font-bold gap-3" : "w-full h-16 rounded-2xl bg-primary hover:bg-accent text-lg font-bold gap-4 shadow-[0_0_30px_rgba(255,90,31,0.2)] transition-all duration-500"}
          >
            {loading === "guest" && <Loader2 className="w-5 h-5 animate-spin" />}
            <span>Continue as guest</span>
          </Button>
        </div>

        <div className="text-center pt-4">
          <div className="flex items-center justify-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Neural Engine v16.2.6 Status: Operational</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
