import { v4 as uuidv4 } from "uuid";

export type QuestionType =
  | "multiple_choice"
  | "multi_select"
  | "true_false"
  | "fill_in_blank"
  | "matching"
  | "ordering";

export type GeneratedQuestion = {
  id: string;
  type: QuestionType;
  question: string;
  options?: Array<{
    id: string;
    text: string;
    isCorrect: boolean;
  }>;
  correctAnswer?: string | boolean;
  explanation?: string;
  points: number;
};

type GenerateQuestionsParams = {
  topic: string;
  content?: string;
  count: number;
  types: string[];
  difficulty: "easy" | "medium" | "hard";
};

export async function generateQuestions(
  params: GenerateQuestionsParams
): Promise<GeneratedQuestion[]> {
  const llamaApiKey = process.env.LLAMA_API_KEY;

  if (llamaApiKey) {
    try {
      return await generateWithLlamaAPI(params);
    } catch (error) {
      console.error("Llama API error, falling back to mock:", error);
    }
  }

  return generateMockQuestions(params);
}

async function generateWithLlamaAPI(
  params: GenerateQuestionsParams
): Promise<GeneratedQuestion[]> {
  const apiKey = process.env.LLAMA_API_KEY;
  const apiUrl = process.env.LLAMA_API_URL || "https://api.llama-api.com/chat/completions";

  const prompt = `Generate ${params.count} assessment questions about "${params.topic}".
${params.content ? `Based on this content: ${params.content}` : ""}

Question types to include: ${params.types.join(", ")}
Difficulty level: ${params.difficulty}

Return as JSON array with this structure:
[{
  "type": "multiple_choice|true_false|fill_in_blank",
  "question": "Question text",
  "options": [{"text": "Option A", "isCorrect": true}, {"text": "Option B", "isCorrect": false}],
  "explanation": "Why this answer is correct",
  "points": 10
}]`;

  const response = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "llama3.1-70b",
      messages: [
        {
          role: "system",
          content: "You are an expert assessment creator. Generate high-quality educational questions.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    }),
  });

  if (!response.ok) {
    throw new Error(`Llama API error: ${response.status}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("No content in response");
  }

  // Parse JSON array from response
  const jsonMatch = content.match(/\[[\s\S]*\]/);
  if (!jsonMatch) {
    throw new Error("Could not parse questions");
  }

  const parsed = JSON.parse(jsonMatch[0]) as Array<{
    type: QuestionType;
    question: string;
    options?: Array<{ text: string; isCorrect: boolean }>;
    correctAnswer?: string | boolean;
    explanation?: string;
    points?: number;
  }>;

  return parsed.map((q) => ({
    id: uuidv4(),
    type: q.type,
    question: q.question,
    options: q.options?.map((o) => ({ id: uuidv4(), text: o.text, isCorrect: o.isCorrect })),
    correctAnswer: q.correctAnswer,
    explanation: q.explanation,
    points: q.points || 10,
  }));
}

function generateMockQuestions(params: GenerateQuestionsParams): GeneratedQuestion[] {
  const { topic, count, types, difficulty } = params;
  const questions: GeneratedQuestion[] = [];

  const pointsByDifficulty = {
    easy: 5,
    medium: 10,
    hard: 15,
  };

  for (let i = 0; i < count; i++) {
    const typeIndex = i % types.length;
    const type = types[typeIndex] as QuestionType;

    if (type === "multiple_choice") {
      questions.push({
        id: uuidv4(),
        type: "multiple_choice",
        question: `What is a key aspect of ${topic}? (Question ${i + 1})`,
        options: [
          { id: uuidv4(), text: `Understanding the fundamentals of ${topic}`, isCorrect: true },
          { id: uuidv4(), text: "Ignoring best practices", isCorrect: false },
          { id: uuidv4(), text: "Skipping documentation", isCorrect: false },
          { id: uuidv4(), text: "Avoiding testing", isCorrect: false },
        ],
        explanation: `Understanding the fundamentals is crucial because it provides the foundation for all advanced concepts in ${topic}.`,
        points: pointsByDifficulty[difficulty],
      });
    } else if (type === "true_false") {
      questions.push({
        id: uuidv4(),
        type: "true_false",
        question: `${topic} requires consistent practice to master.`,
        correctAnswer: true,
        explanation: "Consistent practice is essential for developing proficiency in any skill.",
        points: pointsByDifficulty[difficulty],
      });
    } else if (type === "fill_in_blank") {
      questions.push({
        id: uuidv4(),
        type: "fill_in_blank",
        question: `The primary goal of ${topic} is to improve _____.`,
        correctAnswer: "efficiency",
        explanation: "Improving efficiency is often a central objective in this field.",
        points: pointsByDifficulty[difficulty],
      });
    } else {
      // Default to multiple choice
      questions.push({
        id: uuidv4(),
        type: "multiple_choice",
        question: `Which statement about ${topic} is correct? (Question ${i + 1})`,
        options: [
          { id: uuidv4(), text: "It requires careful planning", isCorrect: true },
          { id: uuidv4(), text: "It can be done without any preparation", isCorrect: false },
          { id: uuidv4(), text: "Results are always immediate", isCorrect: false },
          { id: uuidv4(), text: "No skills are needed", isCorrect: false },
        ],
        explanation: "Careful planning is essential for success in any structured learning endeavor.",
        points: pointsByDifficulty[difficulty],
      });
    }
  }

  return questions;
}
