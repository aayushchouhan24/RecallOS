"use server";

import dbConnect from "@/lib/dbConnect";
import Task from "@/lib/models/Task";
import Project from "@/lib/models/Project";
import Skill from "@/lib/models/Skill";
import Collaborator from "@/lib/models/Collaborator";
import Insight from "@/lib/models/Insight";
import { extractWorkIntelligence } from "@/lib/ai/bedrock";
import { getSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function processWorkLog(rawInput: string) {
  await dbConnect();
  const session = await getSession();
  
  if (!session?.user?.id) {
    return { success: false, error: "Unauthorized access detected." };
  }

  const userId = session.user.id;

  try {
    const intel = await extractWorkIntelligence(rawInput);

    // 1. Handle Projects
    const projectIds = await Promise.all(
      intel.projects.map(async (name: string) => {
        let project = await Project.findOne({ name, createdBy: userId });
        if (!project) {
          project = await Project.create({ 
            name, 
            createdBy: userId,
            aiSummary: `Auto-generated project from log: ${name}`
          });
        }
        return project._id;
      })
    );

    // 2. Handle Skills
    const skillIds = await Promise.all(
      intel.skills.concat(intel.technologies).map(async (name: string) => {
        let skill = await Skill.findOne({ name, createdBy: userId });
        if (!skill) {
          skill = await Skill.create({ name, createdBy: userId });
        } else {
          skill.frequency += 1;
          await skill.save();
        }
        return skill._id;
      })
    );

    // 3. Handle Collaborators
    const collaboratorIds = await Promise.all(
      intel.collaborators.map(async (name: string) => {
        let collab = await Collaborator.findOne({ name, createdBy: userId });
        if (!collab) {
          collab = await Collaborator.create({ name, createdBy: userId });
        } else {
          collab.interactionCount += 1;
          await collab.save();
        }
        return collab._id;
      })
    );

    // 4. Create Task
    const task = await Task.create({
      rawInput,
      aiSummary: intel.summary,
      category: intel.category,
      impactScore: intel.impactScore,
      effortScore: intel.effortHours,
      projectIds,
      skillIds,
      collaboratorIds,
      tags: intel.tags,
      createdBy: userId,
    });

    // 5. Generate Insight (Optional logic)
    if (intel.impactScore > 8) {
      await Insight.create({
        title: "High Impact Achievement",
        description: intel.summary,
        type: "productivity",
        confidence: 0.95,
        createdBy: userId,
      });
    }

    revalidatePath("/", "layout");
    return { 
      success: true, 
      task: JSON.parse(JSON.stringify(task)) 
    };
  } catch (error) {
    console.error("Processing failed:", error);
    return { success: false, error: "Failed to process work log" };
  }
}
