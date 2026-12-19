import { getSession } from "@/lib/auth";
import { getMemoryNodes } from "@/lib/services/data";
import MemoryContent from "@/components/dashboard/MemoryContent";

export default async function MemoryPage() {
  const session = await getSession();
  const userId = session?.user?.id || "64b24e351234567890abcdef";
  
  const nodes = await getMemoryNodes(userId);

  return <MemoryContent nodes={nodes} />;
}
