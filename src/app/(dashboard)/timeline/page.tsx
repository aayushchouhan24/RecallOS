import { getSession } from "@/lib/auth";
import { getMemoryNodes } from "@/lib/services/data";
import TimelineContent from "@/components/dashboard/TimelineContent";

export default async function TimelinePage() {
  const session = await getSession();
  const userId = session?.user?.id || "64b24e351234567890abcdef";
  
  const events = await getMemoryNodes(userId);

  return <TimelineContent events={events} />;
}
