import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { TrainingStatus } from "@/types";

type WorkflowAction = "submit" | "approve" | "reject" | "publish" | "archive";

const validTransitions: Record<TrainingStatus, WorkflowAction[]> = {
  draft: ["submit"],
  in_review: ["approve", "reject"],
  approved: ["publish"],
  published: ["archive"],
  archived: [],
};

const actionToStatus: Record<WorkflowAction, TrainingStatus> = {
  submit: "in_review",
  approve: "approved",
  reject: "draft",
  publish: "published",
  archive: "archived",
};

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = await createClient();
    const { id } = params;

    // Get authenticated user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { action } = body as { action: WorkflowAction; message?: string };

    if (!action) {
      return NextResponse.json(
        { error: "Action is required" },
        { status: 400 }
      );
    }

    // Get current training
    const { data: training, error: fetchError } = await supabase
      .from("trainings")
      .select("*")
      .eq("id", id)
      .single();

    if (fetchError || !training) {
      return NextResponse.json(
        { error: "Training not found" },
        { status: 404 }
      );
    }

    // Validate transition
    const currentStatus = training.status as TrainingStatus;
    const allowedActions = validTransitions[currentStatus];

    if (!allowedActions.includes(action)) {
      return NextResponse.json(
        {
          error: `Cannot ${action} a training that is currently ${currentStatus}`,
        },
        { status: 400 }
      );
    }

    const newStatus = actionToStatus[action];

    // Create version snapshot on publish
    if (action === "publish") {
      const { error: versionError } = await supabase
        .from("training_versions")
        .insert({
          training_id: id,
          version: training.version + 1,
          snapshot: training,
          created_by: user.id,
        });

      if (versionError) {
        console.error("Failed to create version snapshot:", versionError);
      }
    }

    // Update training status
    const { data: updatedTraining, error: updateError } = await supabase
      .from("trainings")
      .update({
        status: newStatus,
        version: action === "publish" ? training.version + 1 : training.version,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select()
      .single();

    if (updateError) {
      return NextResponse.json(
        { error: updateError.message },
        { status: 500 }
      );
    }

    // TODO: Create workflow activity log entry with message

    return NextResponse.json({
      data: updatedTraining,
      message: `Training ${action === "submit" ? "submitted for review" : action === "approve" ? "approved" : action === "reject" ? "returned for changes" : action === "publish" ? "published" : "archived"} successfully`,
    });
  } catch (error) {
    console.error("Workflow API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
