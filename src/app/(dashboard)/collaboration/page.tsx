import { getSession } from "@/lib/auth";
import { getCollaborators } from "@/lib/services/data";
import CollaborationContent from "@/components/dashboard/CollaborationContent";

export default async function CollaborationPage() {
  const session = await getSession();
  const userId = session?.user?.id || "64b24e351234567890abcdef";
  
  const collaborators = await getCollaborators(userId);

  return <CollaborationContent collaborators={collaborators} />;
}
