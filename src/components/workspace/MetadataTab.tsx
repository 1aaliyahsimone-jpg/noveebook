"use client";

import { useState } from "react";
import { FileText, BarChart3, Plus, X, Lightbulb } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

interface MetadataTabProps {
  projectId: string;
  keywordsOnly?: boolean;
}

export default function MetadataTab({ projectId, keywordsOnly = false }: MetadataTabProps) {
  const [keywords, setKeywords] = useState<string[]>([""]);
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  const addKeyword = () => setKeywords([...keywords, ""]);

  const updateKeyword = (index: number, value: string) => {
    const updated = [...keywords];
    updated[index] = value;
    setKeywords(updated);
  };

  const removeKeyword = (index: number) => {
    setKeywords(keywords.filter((_, i) => i !== index));
  };

  if (keywordsOnly) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-ink-900">Keywords</h2>
          <p className="text-sm text-ink-400 mt-1">Optimize your book discoverability on Amazon KDP</p>
        </div>
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="h-4 w-4 text-brand-600" />
            <h3 className="text-sm font-semibold text-ink-900">Search Keywords</h3>
          </div>
          <div className="space-y-2">
            {keywords.map((kw, i) => (
              <div key={i} className="flex items-center gap-2">
                <input value={kw} onChange={(e) => updateKeyword(i, e.target.value)}
                  placeholder={`Keyword ${i + 1}`}
                  className="flex-1 h-9 rounded-lg border border-ink-200 px-3 text-sm focus:outline-none focus:border-brand-300 focus:ring-2 focus:ring-brand-500/20" />
                <button onClick={() => removeKeyword(i)}
                  className="p-1.5 rounded-md text-ink-300 hover:text-red-400 hover:bg-red-50">
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
            <Button variant="ghost" size="sm" onClick={addKeyword}>
              <Plus className="h-3.5 w-3.5 mr-1" /> Add Keyword
            </Button>
          </div>
          <div className="mt-4 p-3 rounded-xl bg-amber-50 border border-amber-100 flex items-start gap-2">
            <Lightbulb className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
            <p className="text-xs text-amber-700">Use specific phrases (2-3 words) that readers would search for. Amazon allows 7 keyword fields.</p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink-900">Metadata</h2>
        <p className="text-sm text-ink-400 mt-1">Book description, categories, and Amazon listing details</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <FileText className="h-4 w-4 text-brand-600" />
            <h3 className="text-sm font-semibold text-ink-900">Book Description</h3>
          </div>
          <div className="space-y-3">
            <Input label="Book Title" placeholder="Your book title" defaultValue="" />
            <Input label="Subtitle (optional)" placeholder="A captivating subtitle" defaultValue="" />
            <Input label="Author Name" placeholder="Your name or pen name" defaultValue="" />
            <div>
              <label className="text-xs font-medium text-ink-500 mb-1 block">Description</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)}
                placeholder="Write your book description — this appears on the Amazon listing..."
                className="w-full min-h-[150px] p-3 rounded-xl border border-ink-200 text-sm resize-none focus:outline-none focus:border-brand-300 focus:ring-2 focus:ring-brand-500/20" />
              <p className="text-xs text-ink-400 mt-1">{description.length} / 4000 characters</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="h-4 w-4 text-brand-600" />
            <h3 className="text-sm font-semibold text-ink-900">Categories & Keywords</h3>
          </div>
          <div className="space-y-3">
            <Input label="Primary Category" value={category} onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g. Children's Fantasy" />
            <Input label="Secondary Category" placeholder="e.g. Action & Adventure" />
            <div>
              <label className="text-xs font-medium text-ink-500 mb-1 block">Age Range</label>
              <select className="w-full h-9 rounded-lg border border-ink-200 bg-white px-3 text-sm text-ink-900">
                <option value="">Select age range...</option>
                <option value="0-3">0-3 years</option>
                <option value="3-5">3-5 years</option>
                <option value="6-8">6-8 years</option>
                <option value="9-12">9-12 years</option>
                <option value="13-17">13-17 years</option>
                <option value="18+">18+</option>
              </select>
            </div>
          </div>
        </Card>
      </div>

      {/* Keywords section */}
      <Card>
        <h3 className="text-sm font-semibold text-ink-900 mb-3">Amazon Search Keywords</h3>
        <div className="space-y-2">
          {keywords.map((kw, i) => (
            <div key={i} className="flex items-center gap-2">
              <input value={kw} onChange={(e) => updateKeyword(i, e.target.value)}
                placeholder={`Keyword ${i + 1} (2-3 word phrases)`}
                className="flex-1 h-9 rounded-lg border border-ink-200 px-3 text-sm focus:outline-none focus:border-brand-300 focus:ring-2 focus:ring-brand-500/20" />
              <button onClick={() => removeKeyword(i)} className="p-1.5 rounded-md text-ink-300 hover:text-red-400 hover:bg-red-50">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
          <Button variant="ghost" size="sm" onClick={addKeyword}>
            <Plus className="h-3.5 w-3.5 mr-1" /> Add Keyword
          </Button>
        </div>
      </Card>
    </div>
  );
}