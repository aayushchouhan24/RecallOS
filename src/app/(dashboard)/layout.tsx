import { Sidebar } from "@/components/layout/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background cyber-grid">
      <Sidebar />
      <main className="flex-1 ml-64 min-h-screen relative">
        <div className="absolute top-0 right-0 p-8 flex items-center gap-4 z-10">
          <div className="glass-card px-4 py-2 rounded-full flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]" />
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Neural Engine Active</span>
          </div>
        </div>
        <div className="p-8 pt-20 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
