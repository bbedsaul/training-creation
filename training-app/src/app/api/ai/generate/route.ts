import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateTrainingContent } from "@/lib/ai/training-generator";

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
    const { prompt, knowledgeSourceIds } = body as {
      prompt: string;
      knowledgeSourceIds?: string[];
    };

    if (!prompt || prompt.trim().length === 0) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    // Fetch knowledge source content if provided
    let knowledgeContext = "";
    if (knowledgeSourceIds && knowledgeSourceIds.length > 0) {
      const { data: sources } = await supabase
        .from("knowledge_sources")
        .select("content")
        .in("id", knowledgeSourceIds)
        .eq("status", "ready");

      if (sources) {
        knowledgeContext = sources
          .map((s) => s.content)
          .filter(Boolean)
          .join("\n\n");
      }
    }

    // Generate training content using AI
    const generatedContent = await generateTrainingContent(prompt, knowledgeContext);

    // Create training in database
    const { data: training, error: trainingError } = await supabase
      .from("trainings")
      .insert({
        title: generatedContent.title,
        description: generatedContent.description,
        status: "draft",
        author_id: user.id,
        created_by: user.id,
        version: 1,
        ai_generated: true,
      })
      .select()
      .single();

    if (trainingError) {
      console.error("Failed to create training:", trainingError);
      return NextResponse.json(
        { error: "Failed to create training" },
        { status: 500 }
      );
    }

    // Create modules and their content
    for (const moduleData of generatedContent.modules) {
      const { data: module, error: moduleError } = await supabase
        .from("modules")
        .insert({
          training_id: training.id,
          title: moduleData.title,
          description: moduleData.description,
          order: moduleData.order,
        })
        .select()
        .single();

      if (moduleError) {
        console.error("Failed to create module:", moduleError);
        continue;
      }

      // Create stickies for this module
      for (const stickyData of moduleData.stickies) {
        const { data: sticky, error: stickyError } = await supabase
          .from("stickies")
          .insert({
            module_id: module.id,
            title: stickyData.title,
            order: stickyData.order,
          })
          .select()
          .single();

        if (stickyError) {
          console.error("Failed to create sticky:", stickyError);
          continue;
        }

        // Create tasks for this sticky
        for (const taskData of stickyData.tasks) {
          await supabase.from("tasks").insert({
            sticky_id: sticky.id,
            title: taskData.title,
            type: taskData.type,
            order: taskData.order,
            content: taskData.content || "",
            status: "incomplete",
          });
        }
      }
    }

    return NextResponse.json({
      data: {
        id: training.id,
        title: training.title,
        description: training.description,
        modules: generatedContent.modules,
      },
      message: "Training generated successfully",
    });
  } catch (error) {
    console.error("AI generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate training" },
      { status: 500 }
    );
  }
}
