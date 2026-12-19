"use server";

import { getMemoryNodes, getProjects, getSkills } from "@/lib/services/data";
import { getSession } from "@/lib/auth";

export async function generateContextExport() {
  const session = await getSession();
  const userId = session?.user?.id || "64b24e351234567890abcdef";

  const [tasks, projects, skills] = await Promise.all([
    getMemoryNodes(userId),
    getProjects(userId),
    getSkills(userId)
  ]);

  let markdown = `# RECALLOS INTELLIGENCE EXPORT\n\n`;
  
  markdown += `## SKILL MATRIX\n`;
  skills.forEach(s => {
    markdown += `- ${s.name}: Proficiency ${s.proficiency}%, Used ${s.frequency} times\n`;
  });

  markdown += `\n## ACTIVE PROJECTS\n`;
  projects.forEach(p => {
    markdown += `- ${p.name}: ${p.aiSummary}\n`;
  });

  markdown += `\n## RECENT WORK LOGS\n`;
  tasks.forEach(t => {
    markdown += `### ${new Date(t.createdAt).toLocaleDateString()} - Impact: ${t.impactScore}\n`;
    markdown += `${t.aiSummary}\n\n`;
  });

  return { success: true, content: markdown };
}
