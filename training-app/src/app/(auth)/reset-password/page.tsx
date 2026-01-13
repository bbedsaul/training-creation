"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { updatePassword } from "@/lib/supabase/auth";
import { cn } from "@/utils/cn";

const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type ResetPasswordForm = z.infer<typeof resetPasswordSchema>;

export default function ResetPasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordForm>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data: ResetPasswordForm) => {
    setIsLoading(true);
    setError(null);

    const result = await updatePassword(data.password);

    if (result.error) {
      setError(result.error.message);
      setIsLoading(false);
      return;
    }

    setSuccess(true);
    setIsLoading(false);
  };

  if (success) {
    return (
      <div className="rounded-lg bg-white p-8 shadow-card">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
            <svg
              className="h-6 w-6 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="mb-2 text-h2 text-navy-900">Password updated</h2>
          <p className="text-body text-neutral-700">
            Your password has been successfully reset. You can now sign in with
            your new password.
          </p>
          <Link
            href="/login"
            className={cn(
              "mt-4 inline-block rounded-sm bg-primary px-4 py-2 text-body font-medium text-white",
              "shadow-primary-button transition-all hover:bg-primary-hover"
            )}
          >
            Sign in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg bg-white p-8 shadow-card">
      <h2 className="mb-2 text-h2 text-navy-900">Reset password</h2>
      <p className="mb-6 text-body text-neutral-700">
        Enter your new password below.
      </p>

      {error && (
        <div className="mb-4 rounded-sm bg-red-50 p-3 text-small text-red-600">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label
            htmlFor="password"
            className="mb-1 block text-small font-medium text-neutral-700"
          >
            New password
          </label>
          <input
            id="password"
            type="password"
            {...register("password")}
            className={cn(
              "w-full rounded-sm border px-3 py-2 text-body transition-colors",
              "focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary",
              errors.password ? "border-red-500" : "border-neutral-200"
            )}
            placeholder="Create a strong password"
            disabled={isLoading}
          />
          {errors.password && (
            <p className="mt-1 text-small text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className="mb-1 block text-small font-medium text-neutral-700"
          >
            Confirm new password
          </label>
          <input
            id="confirmPassword"
            type="password"
            {...register("confirmPassword")}
            className={cn(
              "w-full rounded-sm border px-3 py-2 text-body transition-colors",
              "focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary",
              errors.confirmPassword ? "border-red-500" : "border-neutral-200"
            )}
            placeholder="Confirm your password"
            disabled={isLoading}
          />
          {errors.confirmPassword && (
            <p className="mt-1 text-small text-red-500">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={cn(
            "w-full rounded-sm bg-primary px-4 py-2 text-body font-medium text-white",
            "shadow-primary-button transition-all hover:bg-primary-hover",
            "disabled:cursor-not-allowed disabled:opacity-50"
          )}
        >
          {isLoading ? "Updating..." : "Update password"}
        </button>
      </form>
    </div>
  );
}
