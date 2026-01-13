import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateQuestions } from "@/lib/ai/assessment-generator";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Get authenticated user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { topic, content, questionCount, questionTypes, difficulty } = body as {
      topic: string;
      content?: string;
      questionCount?: number;
      questionTypes?: string[];
      difficulty?: "easy" | "medium" | "hard";
    };

    if (!topic) {
      return NextResponse.json(
        { error: "Topic is required" },
        { status: 400 }
      );
    }

    const questions = await generateQuestions({
      topic,
      content,
      count: questionCount || 5,
      types: questionTypes || ["multiple_choice", "true_false"],
      difficulty: difficulty || "medium",
    });

    return NextResponse.json({
      data: { questions },
    });
  } catch (error) {
    console.error("AI question generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate questions" },
      { status: 500 }
    );
  }
}
