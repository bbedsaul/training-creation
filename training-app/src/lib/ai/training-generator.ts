import { v4 as uuidv4 } from "uuid";

export type GeneratedTraining = {
  title: string;
  description: string;
  modules: GeneratedModule[];
};

export type GeneratedModule = {
  id: string;
  title: string;
  description: string;
  order: number;
  stickies: GeneratedSticky[];
};

export type GeneratedSticky = {
  id: string;
  title: string;
  order: number;
  tasks: GeneratedTask[];
};

export type GeneratedTask = {
  id: string;
  title: string;
  type: "video" | "document" | "audio" | "embed" | "assessment";
  order: number;
  content?: string;
};

// Prompt templates for training generation
const TRAINING_PROMPT_TEMPLATE = `
You are an expert instructional designer. Create a comprehensive training outline based on the following topic:

Topic: {prompt}

{knowledgeContext}

Generate a structured training with:
1. A clear, professional title
2. A brief description (2-3 sentences)
3. 3-5 logical modules that progress from basics to advanced concepts
4. Each module should have 2-4 sections (stickies) with related tasks
5. Tasks can be: video, document, or assessment

Return the response as a JSON object with this structure:
{
  "title": "Training title",
  "description": "Training description",
  "modules": [
    {
      "title": "Module title",
      "description": "Module description",
      "order": 1,
      "stickies": [
        {
          "title": "Section title",
          "order": 1,
          "tasks": [
            { "title": "Task title", "type": "video|document|assessment", "order": 1 }
          ]
        }
      ]
    }
  ]
}
`;

export async function generateTrainingContent(
  prompt: string,
  knowledgeContext?: string
): Promise<GeneratedTraining> {
  // Check if Llama API key is configured
  const llamaApiKey = process.env.LLAMA_API_KEY;

  if (llamaApiKey) {
    try {
      return await generateWithLlamaAPI(prompt, knowledgeContext);
    } catch (error) {
      console.error("Llama API error, falling back to mock:", error);
    }
  }

  // Return mock data for development/demo
  return generateMockTraining(prompt);
}

async function generateWithLlamaAPI(
  prompt: string,
  knowledgeContext?: string
): Promise<GeneratedTraining> {
  const apiKey = process.env.LLAMA_API_KEY;
  const apiUrl = process.env.LLAMA_API_URL || "https://api.llama-api.com/chat/completions";

  const systemPrompt = TRAINING_PROMPT_TEMPLATE
    .replace("{prompt}", prompt)
    .replace(
      "{knowledgeContext}",
      knowledgeContext
        ? `Use the following knowledge base content for context:\n${knowledgeContext}`
        : ""
    );

  const response = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "llama3.1-70b",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: "Generate the training structure now." },
      ],
      temperature: 0.7,
      max_tokens: 4000,
    }),
  });

  if (!response.ok) {
    throw new Error(`Llama API error: ${response.status}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("No content in Llama API response");
  }

  // Parse JSON from response
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Could not parse JSON from response");
  }

  const parsed = JSON.parse(jsonMatch[0]) as {
    title: string;
    description: string;
    modules: Array<{
      title: string;
      description: string;
      order: number;
      stickies: Array<{
        title: string;
        order: number;
        tasks: Array<{
          title: string;
          type: string;
          order: number;
        }>;
      }>;
    }>;
  };

  // Add unique IDs
  return {
    title: parsed.title,
    description: parsed.description,
    modules: parsed.modules.map((m, mi) => ({
      id: uuidv4(),
      title: m.title,
      description: m.description,
      order: m.order || mi + 1,
      stickies: m.stickies.map((s, si) => ({
        id: uuidv4(),
        title: s.title,
        order: s.order || si + 1,
        tasks: s.tasks.map((t, ti) => ({
          id: uuidv4(),
          title: t.title,
          type: t.type as GeneratedTask["type"],
          order: t.order || ti + 1,
        })),
      })),
    })),
  };
}

function generateMockTraining(prompt: string): GeneratedTraining {
  // Extract key topic from prompt
  const topic = prompt.substring(0, 50).trim();

  return {
    title: `Training: ${topic}`,
    description: `A comprehensive training program covering ${topic}. This training will help learners understand key concepts and apply them in practical scenarios.`,
    modules: [
      {
        id: uuidv4(),
        title: "Introduction & Fundamentals",
        description: "Learn the basic concepts and foundational knowledge.",
        order: 1,
        stickies: [
          {
            id: uuidv4(),
            title: "Getting Started",
            order: 1,
            tasks: [
              { id: uuidv4(), title: "Welcome Video", type: "video", order: 1 },
              { id: uuidv4(), title: "Course Overview", type: "document", order: 2 },
            ],
          },
          {
            id: uuidv4(),
            title: "Core Concepts",
            order: 2,
            tasks: [
              { id: uuidv4(), title: "Key Terminology", type: "document", order: 1 },
              { id: uuidv4(), title: "Concept Check", type: "assessment", order: 2 },
            ],
          },
        ],
      },
      {
        id: uuidv4(),
        title: "In-Depth Learning",
        description: "Dive deeper into the subject matter with detailed content.",
        order: 2,
        stickies: [
          {
            id: uuidv4(),
            title: "Advanced Topics",
            order: 1,
            tasks: [
              { id: uuidv4(), title: "Deep Dive Video", type: "video", order: 1 },
              { id: uuidv4(), title: "Case Studies", type: "document", order: 2 },
              { id: uuidv4(), title: "Practice Exercise", type: "document", order: 3 },
            ],
          },
        ],
      },
      {
        id: uuidv4(),
        title: "Practical Application",
        description: "Apply what you've learned through hands-on activities.",
        order: 3,
        stickies: [
          {
            id: uuidv4(),
            title: "Real-World Scenarios",
            order: 1,
            tasks: [
              { id: uuidv4(), title: "Scenario Walkthrough", type: "video", order: 1 },
              { id: uuidv4(), title: "Hands-on Guide", type: "document", order: 2 },
            ],
          },
          {
            id: uuidv4(),
            title: "Assessment",
            order: 2,
            tasks: [
              { id: uuidv4(), title: "Final Assessment", type: "assessment", order: 1 },
            ],
          },
        ],
      },
    ],
  };
}
