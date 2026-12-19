import { getSession } from "@/lib/auth";
import { getSkills } from "@/lib/services/data";
import SkillsContent from "@/components/dashboard/SkillsContent";

export default async function SkillsPage() {
  const session = await getSession();
  const userId = session?.user?.id || "64b24e351234567890abcdef";
  
  const skills = await getSkills(userId);

  return <SkillsContent skills={skills} />;
}
