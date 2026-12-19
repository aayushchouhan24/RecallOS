import { getSession } from "@/lib/auth";
import { getDashboardStats, getMemoryNodes } from "@/lib/services/data";
import DashboardContent from "@/components/dashboard/DashboardContent";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getSession();
  
  // Strict Auth Check
  if (!session?.user?.id) {
    redirect("/login");
  }

  // Ensure valid ObjectId format or handle error
  const userId = session.user.id;
  
  // Basic validation to prevent CastErrors
  if (!/^[0-9a-fA-F]{24}$/.test(userId)) {
    console.error("Invalid User ID format in session:", userId);
    // If it's the stale "1" ID or something else, force login
    redirect("/login");
  }
  
  try {
    const stats = await getDashboardStats(userId);
    const recentSignals = await getMemoryNodes(userId);
    return <DashboardContent stats={stats} recentSignals={recentSignals} />;
  } catch (error) {
    console.error("Dashboard data fetch error:", error);
    // Return empty dashboard if data fetch fails
    return <DashboardContent 
      stats={{ memoryCount: 0, projectCount: 0, impactScore: "0.0", skillCount: 0 }} 
      recentSignals={[]} 
    />;
  }
}
