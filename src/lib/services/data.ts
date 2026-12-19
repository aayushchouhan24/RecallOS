import mongoose from "mongoose";
import dbConnect from "@/lib/dbConnect";
import Task from "@/lib/models/Task";
import Project from "@/lib/models/Project";
import Skill from "@/lib/models/Skill";
import Collaborator from "@/lib/models/Collaborator";
import Insight from "@/lib/models/Insight";

/**
 * Utility to serialize Mongoose documents for Client Components
 */
function serialize<T>(data: T): T {
  return JSON.parse(JSON.stringify(data));
}

export async function getDashboardStats(userId: string) {
  await dbConnect();
  
  const [tasks, projects, skills, insights] = await Promise.all([
    Task.countDocuments({ createdBy: userId }),
    Project.countDocuments({ createdBy: userId }),
    Skill.countDocuments({ createdBy: userId }),
    Task.aggregate([
      { $match: { createdBy: new mongoose.Types.ObjectId(userId) } }, // aggregate does not cast strings
      { $group: { _id: null, avgImpact: { $avg: "$impactScore" } } }
    ])
  ]);

  return {
    memoryCount: tasks,
    projectCount: projects,
    impactScore: insights[0]?.avgImpact?.toFixed(1) || "0.0",
    skillCount: skills
  };
}

export async function getMemoryNodes(userId: string) {
  await dbConnect();
  const nodes = await Task.find({ createdBy: userId })
    .populate("projectIds")
    .populate("skillIds")
    .sort({ createdAt: -1 })
    .limit(20)
    .lean();
  
  return serialize(nodes);
}

export async function getProjects(userId: string) {
  await dbConnect();
  const projects = await Project.find({ createdBy: userId })
    .sort({ updatedAt: -1 })
    .lean();
  
  return serialize(projects);
}

export async function getSkills(userId: string) {
  await dbConnect();
  const skills = await Skill.find({ createdBy: userId })
    .sort({ proficiency: -1, frequency: -1 })
    .lean();
  
  return serialize(skills);
}

export async function getCollaborators(userId: string) {
  await dbConnect();
  const collaborators = await Collaborator.find({ createdBy: userId })
    .sort({ interactionCount: -1 })
    .lean();
  
  return serialize(collaborators);
}

export async function getInsights(userId: string) {
  await dbConnect();
  const insights = await Insight.find({ createdBy: userId })
    .sort({ createdAt: -1 })
    .limit(5)
    .lean();
  
  return serialize(insights);
}
