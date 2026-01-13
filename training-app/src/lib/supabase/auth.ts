import { createClient } from "./client";
import type { User } from "@/types";

export type AuthError = {
  message: string;
  code?: string;
};

export type AuthResult<T> = {
  data: T | null;
  error: AuthError | null;
};

// Sign up with email and password
export async function signUp(
  email: string,
  password: string,
  name: string
): Promise<AuthResult<{ user: User | null }>> {
  const supabase = createClient();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: name,
      },
    },
  });

  if (error) {
    return {
      data: null,
      error: { message: error.message, code: error.code },
    };
  }

  return {
    data: { user: data.user as unknown as User },
    error: null,
  };
}

// Sign in with email and password
export async function signIn(
  email: string,
  password: string
): Promise<AuthResult<{ user: User | null }>> {
  const supabase = createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return {
      data: null,
      error: { message: error.message, code: error.code },
    };
  }

  return {
    data: { user: data.user as unknown as User },
    error: null,
  };
}

// Sign in with OAuth provider
export async function signInWithOAuth(
  provider: "google" | "github"
): Promise<AuthResult<{ url: string | null }>> {
  const supabase = createClient();

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${window.location.origin}/auth/callback`,
    },
  });

  if (error) {
    return {
      data: null,
      error: { message: error.message, code: error.code },
    };
  }

  return {
    data: { url: data.url },
    error: null,
  };
}

// Sign out
export async function signOut(): Promise<AuthResult<null>> {
  const supabase = createClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    return {
      data: null,
      error: { message: error.message, code: error.code },
    };
  }

  return { data: null, error: null };
}

// Send password reset email
export async function resetPassword(email: string): Promise<AuthResult<null>> {
  const supabase = createClient();

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/auth/reset-password`,
  });

  if (error) {
    return {
      data: null,
      error: { message: error.message, code: error.code },
    };
  }

  return { data: null, error: null };
}

// Update password (after reset)
export async function updatePassword(
  newPassword: string
): Promise<AuthResult<null>> {
  const supabase = createClient();

  const { error } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (error) {
    return {
      data: null,
      error: { message: error.message, code: error.code },
    };
  }

  return { data: null, error: null };
}

// Get current session
export async function getSession() {
  const supabase = createClient();
  return supabase.auth.getSession();
}

// Get current user
export async function getUser() {
  const supabase = createClient();
  return supabase.auth.getUser();
}
