"use server";

import dbConnect from "@/lib/dbConnect";
import Task from "@/lib/models/Task";
import { getSession } from "@/lib/auth";

export async function performSemanticSearch(query: string) {
  await dbConnect();
  const session = await getSession();
  const userId = session?.user?.id || "64b24e351234567890abcdef";

  // Real DB search (Keyword based for now, could be vector search with Atlas Vector Search)
  const results = await Task.find({
    createdBy: userId,
    $or: [
      { rawInput: { $regex: query, $options: "i" } },
      { aiSummary: { $regex: query, $options: "i" } },
      { tags: { $in: [new RegExp(query, "i")] } }
    ]
  }).sort({ createdAt: -1 }).limit(10).lean();

  return { success: true, results };
}
