import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateSuggestions } from "@/lib/ai/suggestions";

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
    const { fieldType, context, currentValue, parentContext } = body as {
      fieldType: "title" | "description" | "content";
      context: string;
      currentValue?: string;
      parentContext?: {
        trainingTitle?: string;
        moduleTitle?: string;
        stickyTitle?: string;
      };
    };

    if (!fieldType || !context) {
      return NextResponse.json(
        { error: "Field type and context are required" },
        { status: 400 }
      );
    }

    const suggestions = await generateSuggestions({
      fieldType,
      context,
      currentValue,
      parentContext,
    });

    return NextResponse.json({
      data: suggestions,
    });
  } catch (error) {
    console.error("AI suggestions error:", error);
    return NextResponse.json(
      { error: "Failed to generate suggestions" },
      { status: 500 }
    );
  }
}
