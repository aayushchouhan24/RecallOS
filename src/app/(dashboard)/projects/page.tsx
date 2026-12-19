import { getSession } from "@/lib/auth";
import { getProjects } from "@/lib/services/data";
import ProjectsContent from "@/components/dashboard/ProjectsContent";

export default async function ProjectsPage() {
  const session = await getSession();
  const userId = session?.user?.id || "64b24e351234567890abcdef";
  
  const projects = await getProjects(userId);

  return <ProjectsContent projects={projects} />;
}
