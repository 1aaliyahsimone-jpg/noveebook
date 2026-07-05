"use client";

import { useState } from "react";
import { ImageIcon, Sparkles, Plus } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface IllustrationPrompt {
  id: string;
  scene: string;
  style: string;
  mood: string;
  result: string | null;
}

interface IllustrationsTabProps {
  projectId: string;
}

export default function IllustrationsTab({ projectId }: IllustrationsTabProps) {
  const [prompts, setPrompts] = useState<IllustrationPrompt[]>([]);
  const [selected, setSelected] = useState<number | null>(null);

  const addPrompt = () => {
    const newPrompt: IllustrationPrompt = {
      id: crypto.randomUUID(),
      scene: "",
      style: "",
      mood: "",
      result: null,
    };
    setPrompts([...prompts, newPrompt]);
    setSelected(prompts.length);
  };

  const updatePrompt = (index: number, field: keyof IllustrationPrompt, value: string) => {
    const updated = [...prompts];
    (updated[index] as any)[field] = value;
    setPrompts(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-ink-900">Illustrations</h2>
          <p className="text-sm text-ink-400 mt-1">Generate and manage illustrations for your book</p>
        </div>
        <Button variant="primary" size="sm" onClick={addPrompt}>
          <Plus className="h-4 w-4 mr-1.5" /> New Illustration
        </Button>
      </div>

      {prompts.length === 0 ? (
        <Card className="py-16 text-center">
          <div className="w-12 h-12 rounded-2xl bg-ink-100 flex items-center justify-center mx-auto mb-3">
            <ImageIcon className="h-6 w-6 text-ink-300" />
          </div>
          <p className="text-sm text-ink-400">No illustrations yet. Create your first prompt.</p>
          <Button variant="outline" size="sm" className="mt-4" onClick={addPrompt}>
            <Plus className="h-4 w-4 mr-1.5" /> New Illustration
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-2">
            {prompts.map((p, i) => (
              <button key={p.id} onClick={() => setSelected(i)}
                className={`w-full text-left p-3 rounded-xl border transition-all ${
                  selected === i ? "border-brand-300 bg-brand-50" : "border-ink-200 bg-white hover:border-ink-300"
                }`}>
                <p className="text-sm font-medium text-ink-900 truncate">{p.scene || `Illustration ${i + 1}`}</p>
                <p className="text-xs text-ink-400 truncate">{p.style || "No style set"}</p>
              </button>
            ))}
          </div>
          <div className="lg:col-span-2">
            {selected !== null && (
              <Card>
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="h-4 w-4 text-brand-600" />
                  <h3 className="text-base font-semibold text-ink-900">Illustration Prompt</h3>
                </div>
                <div className="space-y-4">
                  <Input label="Scene Description" value={prompts[selected]?.scene || ""}
                    onChange={(e) => updatePrompt(selected, "scene", e.target.value)}
                    placeholder="Describe what happens in this scene..." />
                  <Input label="Art Style" value={prompts[selected]?.style || ""}
                    onChange={(e) => updatePrompt(selected, "style", e.target.value)}
                    placeholder="e.g. Watercolor, Line art, Digital painting" />
                  <Input label="Mood / Atmosphere" value={prompts[selected]?.mood || ""}
                    onChange={(e) => updatePrompt(selected, "mood", e.target.value)}
                    placeholder="e.g. Whimsical, Dramatic, Peaceful" />
                  <Button variant="primary" size="sm">
                    <Sparkles className="h-4 w-4 mr-1.5" /> Generate Illustration
                  </Button>
                </div>
              </Card>
            )}
          </div>
        </div>
      )}
    </div>
  );
}