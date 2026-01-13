import { AIHeader } from "@/components/ai/AIHeader";
import { AIForm } from "@/components/ai/AIForm";

export default function AIGeneratorPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <AIHeader />
      <AIForm />
    </div>
  );
}
