"use client";

import { useState, useEffect } from "react";
import { ProfileHeader, ProfileStats, ProfileMenu } from "@/components/profile";
import { Spinner } from "@/components/ui";
import { createClient } from "@/lib/supabase/client";

type UserProfile = {
  id: string;
  name: string;
  email: string;
  avatar_url?: string;
  role: "admin" | "author" | "reviewer" | "viewer";
};

type ProfileStatsData = {
  trainingsCreated: number;
  trainingsPublished: number;
  reviewsPending: number;
  collaborations: number;
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [stats, setStats] = useState<ProfileStatsData>({
    trainingsCreated: 0,
    trainingsPublished: 0,
    reviewsPending: 0,
    collaborations: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const supabase = createClient();

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Fetch user profile
      const { data: userData } = await supabase
        .from("users")
        .select("*")
        .eq("id", user.id)
        .single();

      if (userData) {
        setProfile({
          id: userData.id,
          name: userData.name || user.email?.split("@")[0] || "User",
          email: user.email || "",
          avatar_url: userData.avatar_url,
          role: userData.role || "author",
        });
      }

      // Fetch stats
      const { count: trainingsCreated } = await supabase
        .from("trainings")
        .select("*", { count: "exact", head: true })
        .eq("author_id", user.id);

      const { count: trainingsPublished } = await supabase
        .from("trainings")
        .select("*", { count: "exact", head: true })
        .eq("author_id", user.id)
        .eq("status", "published");

      const { count: reviewsPending } = await supabase
        .from("trainings")
        .select("*", { count: "exact", head: true })
        .eq("status", "in_review");

      const { count: collaborations } = await supabase
        .from("training_collaborators")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id);

      setStats({
        trainingsCreated: trainingsCreated || 0,
        trainingsPublished: trainingsPublished || 0,
        reviewsPending: reviewsPending || 0,
        collaborations: collaborations || 0,
      });
    } catch (error) {
      console.error("Failed to fetch profile:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAvatarChange = async (file: File) => {
    if (!profile) return;

    const supabase = createClient();
    const fileExt = file.name.split(".").pop();
    const fileName = `${profile.id}-${Date.now()}.${fileExt}`;

    // Upload to storage
    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(fileName, file);

    if (uploadError) {
      console.error("Upload error:", uploadError);
      return;
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from("avatars")
      .getPublicUrl(fileName);

    // Update profile
    await supabase
      .from("users")
      .update({ avatar_url: publicUrl })
      .eq("id", profile.id);

    setProfile({ ...profile, avatar_url: publicUrl });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <p className="text-center text-neutral-500">Failed to load profile</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <ProfileHeader
        name={profile.name}
        email={profile.email}
        avatarUrl={profile.avatar_url}
        role={profile.role}
        onAvatarChange={handleAvatarChange}
        className="mb-8"
      />

      <ProfileStats
        trainingsCreated={stats.trainingsCreated}
        trainingsPublished={stats.trainingsPublished}
        reviewsPending={stats.reviewsPending}
        collaborations={stats.collaborations}
        className="mb-8"
      />

      <ProfileMenu />
    </div>
  );
}
