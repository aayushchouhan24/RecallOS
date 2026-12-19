import { BedrockRuntimeClient, InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime";
import { extractLocally } from "./local";

const client = new BedrockRuntimeClient({
  region: process.env.APP_AWS_REGION || "us-east-1",
  credentials: {
    accessKeyId: process.env.APP_AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.APP_AWS_SECRET_ACCESS_KEY!,
  },
});

export async function extractWorkIntelligence(rawInput: string) {
  // No AWS credentials: use the rule-based extractor so the app still works.
  if (!process.env.APP_AWS_ACCESS_KEY_ID || !process.env.APP_AWS_SECRET_ACCESS_KEY) return extractLocally(rawInput);
  const modelId = process.env.BEDROCK_MODEL_ID || "us.amazon.nova-pro-v1:0";
  
  const prompt = `
    You are RecallOS AI, a work intelligence system.
    Extract structured data from the following raw work log:
    "${rawInput}"

    Return ONLY a raw JSON object. Do NOT include markdown code blocks, backticks, or any explanatory text.
    Structure:
    {
      "summary": "Brief professional summary of the work done",
      "category": "e.g., Engineering, Design, Management, etc.",
      "skills": ["skill1", "skill2"],
      "technologies": ["tech1", "tech2"],
      "projects": ["projectName1"],
      "collaborators": ["personName1"],
      "difficulty": "Easy/Medium/Hard",
      "effortHours": number,
      "impactScore": number (1-10),
      "tags": ["tag1", "tag2"]
    }
  `;

  // Determine the payload structure based on the model
  const isNova = modelId.includes("nova");
  
  const body = isNova 
    ? {
        inferenceConfig: {
          max_new_tokens: 1000,
          temperature: 0,
        },
        messages: [
          {
            role: "user",
            content: [{ text: prompt }]
          }
        ]
      }
    : {
        anthropic_version: "bedrock-2023-05-31",
        max_tokens: 1000,
        messages: [
          {
            role: "user",
            content: [{ type: "text", text: prompt }]
          }
        ]
      };

  const input = {
    modelId: modelId,
    contentType: "application/json",
    accept: "application/json",
    body: JSON.stringify(body),
  };

  try {
    const command = new InvokeModelCommand(input);
    const response = await client.send(command);
    const result = JSON.parse(new TextDecoder().decode(response.body));
    
    // Extract content based on model response format
    let content = isNova 
      ? result.output.message.content[0].text 
      : result.content[0].text;
      
    // Clean markdown if present
    content = content.replace(/```json\n?/, "").replace(/\n?```/, "").trim();
      
    return JSON.parse(content);
  } catch (error) {
    console.error("Bedrock extraction failed:", error);
    throw new Error("Failed to extract work intelligence");
  }
}
