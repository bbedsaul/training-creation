import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { expandContent, rewriteContent, summarizeContent } from "@/lib/ai/content-actions";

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
    const { action, content, context } = body as {
      action: "expand" | "rewrite" | "summarize";
      content: string;
      context?: string;
    };

    if (!action || !content) {
      return NextResponse.json(
        { error: "Action and content are required" },
        { status: 400 }
      );
    }

    let result: string;

    switch (action) {
      case "expand":
        result = await expandContent(content, context);
        break;
      case "rewrite":
        result = await rewriteContent(content, context);
        break;
      case "summarize":
        result = await summarizeContent(content);
        break;
      default:
        return NextResponse.json(
          { error: "Invalid action" },
          { status: 400 }
        );
    }

    return NextResponse.json({
      data: { content: result },
    });
  } catch (error) {
    console.error("AI content action error:", error);
    return NextResponse.json(
      { error: "Failed to process content" },
      { status: 500 }
    );
  }
}
