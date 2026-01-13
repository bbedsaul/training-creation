type SuggestionParams = {
  fieldType: "title" | "description" | "content";
  context: string;
  currentValue?: string;
  parentContext?: {
    trainingTitle?: string;
    moduleTitle?: string;
    stickyTitle?: string;
  };
};

type Suggestion = {
  text: string;
  confidence: number;
};

// Prompt templates for different field types
const PROMPT_TEMPLATES = {
  title: `Generate 3 concise, professional titles for a training {context}.
Each title should be clear and descriptive.
{parentContext}`,
  description: `Generate 3 brief descriptions (2-3 sentences each) for {context}.
Focus on learning objectives and key takeaways.
{parentContext}`,
  content: `Generate content suggestions for {context}.
{currentValue}
Provide 3 alternative versions or expansions.
{parentContext}`,
};

// Simple caching mechanism
const suggestionCache = new Map<string, { data: Suggestion[]; timestamp: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export async function generateSuggestions(
  params: SuggestionParams
): Promise<Suggestion[]> {
  const cacheKey = JSON.stringify(params);
  const cached = suggestionCache.get(cacheKey);

  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }

  const llamaApiKey = process.env.LLAMA_API_KEY;

  if (llamaApiKey) {
    try {
      const suggestions = await generateWithLlamaAPI(params);
      suggestionCache.set(cacheKey, { data: suggestions, timestamp: Date.now() });
      return suggestions;
    } catch (error) {
      console.error("Llama API error, falling back to mock:", error);
    }
  }

  // Return mock suggestions
  const mockSuggestions = generateMockSuggestions(params);
  suggestionCache.set(cacheKey, { data: mockSuggestions, timestamp: Date.now() });
  return mockSuggestions;
}

async function generateWithLlamaAPI(params: SuggestionParams): Promise<Suggestion[]> {
  const apiKey = process.env.LLAMA_API_KEY;
  const apiUrl = process.env.LLAMA_API_URL || "https://api.llama-api.com/chat/completions";

  const template = PROMPT_TEMPLATES[params.fieldType];
  const prompt = template
    .replace("{context}", params.context)
    .replace(
      "{parentContext}",
      params.parentContext
        ? `Context: Training "${params.parentContext.trainingTitle || ""}", Module "${params.parentContext.moduleTitle || ""}", Section "${params.parentContext.stickyTitle || ""}"`
        : ""
    )
    .replace(
      "{currentValue}",
      params.currentValue ? `Current text: "${params.currentValue}"` : ""
    );

  const response = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "llama3.1-8b",
      messages: [
        {
          role: "system",
          content: "You are a helpful training content assistant. Provide suggestions in JSON array format: [{\"text\": \"suggestion\", \"confidence\": 0.9}]",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.8,
      max_tokens: 1000,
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
    throw new Error("Could not parse suggestions");
  }

  return JSON.parse(jsonMatch[0]) as Suggestion[];
}

function generateMockSuggestions(params: SuggestionParams): Suggestion[] {
  const { fieldType, context } = params;

  if (fieldType === "title") {
    return [
      { text: `Introduction to ${context}`, confidence: 0.9 },
      { text: `${context}: A Complete Guide`, confidence: 0.85 },
      { text: `Mastering ${context}`, confidence: 0.8 },
    ];
  }

  if (fieldType === "description") {
    return [
      {
        text: `This comprehensive guide covers ${context}. Learn key concepts and practical applications.`,
        confidence: 0.9,
      },
      {
        text: `Explore ${context} through hands-on examples and real-world scenarios.`,
        confidence: 0.85,
      },
      {
        text: `A detailed overview of ${context} designed for professionals seeking to enhance their skills.`,
        confidence: 0.8,
      },
    ];
  }

  return [
    { text: `Expand on the key concepts of ${context}...`, confidence: 0.9 },
    { text: `Consider adding examples that illustrate...`, confidence: 0.85 },
    { text: `Include practical exercises for ${context}...`, confidence: 0.8 },
  ];
}
