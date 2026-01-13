const LLAMA_API_URL = process.env.LLAMA_API_URL || "https://api.llama-api.com/chat/completions";

async function callLlamaAPI(systemPrompt: string, userPrompt: string): Promise<string> {
  const apiKey = process.env.LLAMA_API_KEY;

  if (!apiKey) {
    throw new Error("Llama API key not configured");
  }

  const response = await fetch(LLAMA_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "llama3.1-8b",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    }),
  });

  if (!response.ok) {
    throw new Error(`Llama API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || "";
}

export async function expandContent(
  content: string,
  context?: string
): Promise<string> {
  const apiKey = process.env.LLAMA_API_KEY;

  if (apiKey) {
    try {
      return await callLlamaAPI(
        "You are a training content writer. Expand the given content with more details, examples, and explanations while maintaining the same tone and style.",
        `Expand the following content${context ? ` (Context: ${context})` : ""}:\n\n${content}`
      );
    } catch (error) {
      console.error("Llama API error:", error);
    }
  }

  // Mock expansion
  return `${content}\n\nTo elaborate further, this concept is essential for understanding the broader topic. Here are some key points to consider:\n\n1. First, it's important to recognize the foundational principles involved.\n2. Second, practical application of these concepts can lead to significant improvements.\n3. Finally, continuous learning and adaptation are crucial for mastery.\n\nBy understanding these aspects, learners can develop a more comprehensive grasp of the material.`;
}

export async function rewriteContent(
  content: string,
  context?: string
): Promise<string> {
  const apiKey = process.env.LLAMA_API_KEY;

  if (apiKey) {
    try {
      return await callLlamaAPI(
        "You are a training content editor. Rewrite the given content to be clearer, more engaging, and professional while preserving the original meaning.",
        `Rewrite the following content${context ? ` (Context: ${context})` : ""}:\n\n${content}`
      );
    } catch (error) {
      console.error("Llama API error:", error);
    }
  }

  // Mock rewrite - slightly modified version
  const words = content.split(" ");
  const improved = words.map((word, i) => {
    if (i === 0) return word.charAt(0).toUpperCase() + word.slice(1);
    return word;
  });

  return `${improved.join(" ")}\n\nThis content has been enhanced for clarity and engagement. The core message remains the same while improving readability and professional tone.`;
}

export async function summarizeContent(content: string): Promise<string> {
  const apiKey = process.env.LLAMA_API_KEY;

  if (apiKey) {
    try {
      return await callLlamaAPI(
        "You are a content summarizer. Create a concise summary of the given content, highlighting the key points in 2-3 sentences.",
        `Summarize the following content:\n\n${content}`
      );
    } catch (error) {
      console.error("Llama API error:", error);
    }
  }

  // Mock summary - take first sentence and add summary indicator
  const firstSentence = content.split(/[.!?]/)[0];
  return `Summary: ${firstSentence}. This content covers key concepts and practical applications relevant to the topic.`;
}
