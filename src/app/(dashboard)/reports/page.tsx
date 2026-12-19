import { getSession } from "@/lib/auth";
import { getDashboardStats, getInsights } from "@/lib/services/data";
import ReportsContent from "@/components/dashboard/ReportsContent";

export default async function ReportsPage() {
  const session = await getSession();
  const userId = session?.user?.id || "64b24e351234567890abcdef";
  
  const stats = await getDashboardStats(userId);
  const insights = await getInsights(userId);

  return <ReportsContent stats={stats} insights={insights} />;
}
