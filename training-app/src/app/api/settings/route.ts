import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export type UserSettings = {
  // Notifications
  emailNotifications: boolean;
  reviewNotifications: boolean;
  collaboratorNotifications: boolean;
  marketingEmails: boolean;
  // Editor
  autoSave: boolean;
  autoSaveInterval: number;
  spellCheck: boolean;
  showWordCount: boolean;
  // AI
  aiSuggestions: boolean;
  aiAutoComplete: boolean;
  suggestionDelay: number;
  contentTone: string;
  // Display
  theme: string;
  fontSize: string;
  language: string;
};

const defaultSettings: UserSettings = {
  emailNotifications: true,
  reviewNotifications: true,
  collaboratorNotifications: true,
  marketingEmails: false,
  autoSave: true,
  autoSaveInterval: 60,
  spellCheck: true,
  showWordCount: true,
  aiSuggestions: true,
  aiAutoComplete: false,
  suggestionDelay: 1000,
  contentTone: "professional",
  theme: "system",
  fontSize: "medium",
  language: "en",
};

export async function GET() {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data, error } = await supabase
      .from("user_settings")
      .select("settings")
      .eq("user_id", user.id)
      .single();

    if (error && error.code !== "PGRST116") {
      // PGRST116 is "not found"
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const settings = data?.settings
      ? { ...defaultSettings, ...data.settings }
      : defaultSettings;

    return NextResponse.json({ data: settings });
  } catch (error) {
    console.error("Settings API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const settings = body as Partial<UserSettings>;

    // Upsert settings
    const { error } = await supabase.from("user_settings").upsert(
      {
        user_id: user.id,
        settings: settings,
        updated_at: new Date().toISOString(),
      },
      {
        onConflict: "user_id",
      }
    );

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      data: settings,
      message: "Settings updated successfully",
    });
  } catch (error) {
    console.error("Settings API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
