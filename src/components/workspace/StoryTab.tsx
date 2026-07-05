"use client";

import { useState } from "react";
import { PenTool, Plus, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/Card";

interface StoryTabProps {
  projectId: string;
  onSave?: () => void;
}

export default function StoryTab({ projectId, onSave }: StoryTabProps) {
  const [chapters, setChapters] = useState<string[]>([""]);
  const [currentChapter, setCurrentChapter] = useState(0);
  const [content, setContent] = useState("");

  const addChapter = () => {
    setChapters([...chapters, `Chapter ${chapters.length + 1}`]);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink-900">Story Editor</h2>
        <p className="text-sm text-ink-400 mt-1">Write and organize your book content</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Chapter list */}
        <div className="lg:col-span-1 space-y-2">
          <Card className="p-3">
            <h3 className="text-xs font-semibold text-ink-500 uppercase tracking-wider mb-2">Chapters</h3>
            <div className="space-y-1">
              {chapters.map((ch, i) => (
                <button key={i} onClick={() => setCurrentChapter(i)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    i === currentChapter ? "bg-brand-50 text-brand-700 font-medium" : "text-ink-600 hover:bg-ink-50"
                  }`}>
                  <span className="truncate block">{ch || `Chapter ${i + 1}`}</span>
                </button>
              ))}
            </div>
            <button onClick={addChapter}
              className="flex items-center gap-1.5 w-full mt-2 px-3 py-2 rounded-lg text-sm text-ink-500 hover:text-ink-700 hover:bg-ink-50 transition-colors">
              <Plus className="h-3.5 w-3.5" /> Add Chapter
            </button>
          </Card>
        </div>

        {/* Editor */}
        <div className="lg:col-span-3">
          <Card className="p-0 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-ink-100 bg-ink-50/50">
              <div className="flex items-center gap-2">
                <PenTool className="h-4 w-4 text-ink-400" />
                <span className="text-sm font-medium text-ink-700">{chapters[currentChapter] || `Chapter ${currentChapter + 1}`}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-ink-400">{content.length > 0 ? `${content.split(/\s+/).length} words` : "Empty"}</span>
              </div>
            </div>
            <textarea
              value={content}
              onChange={(e) => { setContent(e.target.value); onSave?.(); }}
              placeholder="Start writing your story here..."
              className="w-full min-h-[400px] p-6 text-base leading-relaxed text-ink-900 placeholder:text-ink-300 bg-white resize-none focus:outline-none font-serif"
            />
          </Card>
        </div>
      </div>
    </div>
  );
}