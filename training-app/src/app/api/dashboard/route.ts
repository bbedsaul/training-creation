import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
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

    // Fetch all trainings
    const { data: trainings, error: trainingsError } = await supabase
      .from("trainings")
      .select("*")
      .order("updated_at", { ascending: false });

    if (trainingsError) {
      return NextResponse.json(
        { error: trainingsError.message },
        { status: 500 }
      );
    }

    const allTrainings = trainings || [];

    // Calculate stats
    const stats = {
      totalTrainings: allTrainings.length,
      publishedCount: allTrainings.filter((t) => t.status === "published").length,
      inReviewCount: allTrainings.filter((t) => t.status === "in_review").length,
      draftCount: allTrainings.filter((t) => t.status === "draft").length,
      approvedCount: allTrainings.filter((t) => t.status === "approved").length,
      archivedCount: allTrainings.filter((t) => t.status === "archived").length,
    };

    // Get recent trainings (limit 5)
    const recentTrainings = allTrainings.slice(0, 5);

    // Get pending reviews
    const pendingReviews = allTrainings
      .filter((t) => t.status === "in_review")
      .slice(0, 5);

    return NextResponse.json({
      stats,
      recentTrainings,
      pendingReviews,
    });
  } catch (error) {
    console.error("Dashboard API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
