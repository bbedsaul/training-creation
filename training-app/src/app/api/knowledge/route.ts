import { NextRequest, NextResponse } from "next/server";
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

    const { data, error } = await supabase
      .from("knowledge_sources")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Calculate stats
    const stats = {
      total: data?.length || 0,
      ready: data?.filter((s) => s.status === "ready").length || 0,
      processing: data?.filter((s) => s.status === "processing").length || 0,
      error: data?.filter((s) => s.status === "error").length || 0,
    };

    return NextResponse.json({ data, stats });
  } catch (error) {
    console.error("Knowledge API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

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
    const { type, name, content, url } = body as {
      type: "document" | "url" | "text";
      name: string;
      content?: string;
      url?: string;
    };

    if (!type || !name) {
      return NextResponse.json(
        { error: "Type and name are required" },
        { status: 400 }
      );
    }

    // Create knowledge source
    const { data, error } = await supabase
      .from("knowledge_sources")
      .insert({
        user_id: user.id,
        type,
        name,
        content: content || null,
        url: url || null,
        status: type === "text" ? "ready" : "processing",
        created_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // For URLs, we would trigger a background job to fetch and process content
    // For documents, we would process the uploaded file
    // For now, we'll simulate this with a timeout
    if (type !== "text") {
      // In production, this would be a background job
      setTimeout(async () => {
        const supabaseAdmin = await createClient();
        await supabaseAdmin
          .from("knowledge_sources")
          .update({
            status: "ready",
            content: type === "url"
              ? `Fetched content from ${url}`
              : `Processed content from ${name}`,
          })
          .eq("id", data.id);
      }, 3000);
    }

    return NextResponse.json({
      data,
      message: "Knowledge source added successfully",
    });
  } catch (error) {
    console.error("Knowledge API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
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

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "ID is required" }, { status: 400 });
    }

    const { error } = await supabase
      .from("knowledge_sources")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ message: "Knowledge source deleted" });
  } catch (error) {
    console.error("Knowledge API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
