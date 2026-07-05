"use client";

import { useState } from "react";
import { BookOpen, Eye } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface InteriorPagesTabProps {
  projectId: string;
}

export default function InteriorPagesTab({ projectId }: InteriorPagesTabProps) {
  const [pageView, setPageView] = useState<"odd" | "even">("odd");
  const [bleed, setBleed] = useState(true);
  const [pageContent, setPageContent] = useState("");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink-900">Interior Pages</h2>
        <p className="text-sm text-ink-400 mt-1">Preview and format your book interior</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <h3 className="text-sm font-semibold text-ink-900 mb-3">Settings</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-ink-500 mb-1 block">Preview Page</label>
                <div className="flex gap-2">
                  <button onClick={() => setPageView("odd")}
                    className={cn("flex-1 h-9 rounded-lg text-sm font-medium transition-all",
                      pageView === "odd" ? "bg-brand-50 text-brand-700 border border-brand-200" : "bg-white text-ink-500 border border-ink-200 hover:border-ink-300"
                    )}>Odd Page</button>
                  <button onClick={() => setPageView("even")}
                    className={cn("flex-1 h-9 rounded-lg text-sm font-medium transition-all",
                      pageView === "even" ? "bg-brand-50 text-brand-700 border border-brand-200" : "bg-white text-ink-500 border border-ink-200 hover:border-ink-300"
                    )}>Even Page</button>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-ink-600">Bleed Marks</span>
                <button onClick={() => setBleed(!bleed)}
                  className={cn("w-10 h-5 rounded-full transition-colors", bleed ? "bg-brand-600" : "bg-ink-200")}>
                  <div className={cn("w-4 h-4 rounded-full bg-white shadow-sm transition-transform", bleed && "translate-x-5")} />
                </button>
              </div>
              <Input label="Page Number" type="number" defaultValue={1} min={1} />
            </div>
          </Card>

          <Card>
            <h3 className="text-sm font-semibold text-ink-900 mb-3">Page Info</h3>
            <div className="space-y-1.5 text-xs text-ink-500">
              <p>Format: <span className="text-ink-700 font-medium">6 x 9 in (Trade)</span></p>
              <p>Margins: <span className="text-ink-700 font-medium">0.75 in (inner), 0.5 in (outer)</span></p>
              <p>Bleed: <span className="text-ink-700 font-medium">{bleed ? "0.125 in" : "None"}</span></p>
            </div>
          </Card>
        </div>

        {/* Page Preview */}
        <div className="lg:col-span-3">
          <Card className="p-0 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-ink-100 bg-ink-50/50">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-ink-400" />
                <span className="text-sm font-medium text-ink-700">
                  Page {pageView === "odd" ? "1 (Odd)" : "2 (Even)"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Eye className="h-3.5 w-3.5 text-ink-400" />
                <span className="text-xs text-ink-400">Preview</span>
              </div>
            </div>
            <div className={cn(
              "aspect-[7/10] mx-auto my-6 bg-white shadow-card rounded-sm relative",
              bleed && "ring-1 ring-red-200/50"
            )} style={{ maxWidth: 480 }}>
              {bleed && (
                <div className="absolute inset-0 border border-dashed border-red-300/30 m-[3%] pointer-events-none" />
              )}
              <div className="p-8 h-full flex flex-col">
                <textarea
                  value={pageContent}
                  onChange={(e) => setPageContent(e.target.value)}
                  placeholder="Add page content here..."
                  className="flex-1 w-full text-sm leading-relaxed text-ink-900 placeholder:text-ink-300 bg-transparent resize-none focus:outline-none font-serif"
                />
                <div className="text-center text-xs text-ink-300 pt-4 border-t border-ink-100 mt-4">
                  — {pageView === "odd" ? "1" : "2"} —
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}