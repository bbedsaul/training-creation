"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createTrainingSchema, CreateTrainingInput } from "@/lib/validations/training";
import { createClient } from "@/lib/supabase/client";
import { Input, Textarea, Button, FormGroup } from "@/components/ui";
import { useToast } from "@/hooks";

type CreateTrainingFormProps = {
  onCancel?: () => void;
};

export function CreateTrainingForm({ onCancel }: CreateTrainingFormProps) {
  const router = useRouter();
  const toast = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateTrainingInput>({
    resolver: zodResolver(createTrainingSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  const onSubmit = async (data: CreateTrainingInput) => {
    try {
      setIsSubmitting(true);
      const supabase = createClient();

      // Get current user
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw new Error("You must be logged in to create a training");
      }

      // Create training
      const { data: training, error } = await supabase
        .from("trainings")
        .insert({
          title: data.title,
          description: data.description || "",
          status: "draft",
          version: 1,
          author_id: user.id,
        })
        .select()
        .single();

      if (error) throw error;

      toast.success({ title: "Training created successfully" });

      // Redirect to editor
      router.push(`/trainings/${training.id}/edit`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to create training";
      toast.error({ title: message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <FormGroup>
        <Input
          label="Title"
          placeholder="e.g., Employee Onboarding Training"
          error={errors.title?.message}
          {...register("title")}
        />
      </FormGroup>

      <FormGroup>
        <Textarea
          label="Description"
          placeholder="Describe the purpose and goals of this training..."
          rows={4}
          error={errors.description?.message}
          {...register("description")}
        />
      </FormGroup>

      <div className="flex gap-3 pt-4">
        {onCancel && (
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        )}
        <Button type="submit" isLoading={isSubmitting} fullWidth={!onCancel}>
          Create Training
        </Button>
      </div>
    </form>
  );
}
