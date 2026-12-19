"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  Database, 
  BrainCircuit, 
  Users, 
  FolderKanban, 
  History, 
  FileOutput, 
  LogOut,
  PlusCircle,
  Search
} from "lucide-react";
import { cn } from "@/lib/utils";
import { logoutAction } from "@/lib/actions/auth";
import { useSession, signOut } from "next-auth/react";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: BrainCircuit, label: "Memory Layer", href: "/memory" },
  { icon: FolderKanban, label: "Projects Hub", href: "/projects" },
  { icon: Database, label: "Skill Intel", href: "/skills" },
  { icon: Users, label: "Collab Graph", href: "/collaboration" },
  { icon: Search, label: "Semantic Search", href: "/search" },
  { icon: History, label: "Timeline", href: "/timeline" },
  { icon: FileOutput, label: "AI Export", href: "/export" },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();

  const handleLogout = async () => {
    await signOut({ redirect: false });
    await logoutAction();
    router.push("/login");
  };

  const userName = session?.user?.name || "Operator";
  const userInitials = userName.slice(0, 2).toUpperCase();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 glass-card border-r border-white/5 flex flex-col z-50">
      <div className="p-8">
        <h1 className="text-2xl font-bold tracking-tighter text-gradient">RecallOS</h1>
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">Intelligence Layer</p>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative",
                isActive 
                  ? "bg-primary/10 text-primary border border-primary/20" 
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "group-hover:text-primary transition-colors")} />
              <span className="font-medium">{item.label}</span>
              {isActive && (
                <div className="absolute left-0 w-1 h-6 bg-primary rounded-r-full shadow-[0_0_10px_#ff5a1f]" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent p-[2px]">
            <div className="w-full h-full rounded-full bg-[#050505] flex items-center justify-center font-bold text-xs">
              {userInitials}
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate text-muted-foreground">{userName}</p>
            <p className="text-[10px] uppercase font-bold text-primary">System Online</p>
          </div>
          <LogOut 
            className="w-4 h-4 text-muted-foreground hover:text-red-500 cursor-pointer transition-colors" 
            onClick={handleLogout}
          />
        </div>
      </div>
    </aside>
  );
}
