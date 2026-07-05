"use client";

import { useState, useCallback } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  PenTool, Users, Image as ImageIcon, BookOpen, FileText, BarChart3,
  Download, Palette, ChevronLeft, BookMarked, Save,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import CoverBuilder from "@/components/cover/CoverBuilder";
import StoryTab from "@/components/workspace/StoryTab";
import CharactersTab from "@/components/workspace/CharactersTab";
import IllustrationsTab from "@/components/workspace/IllustrationsTab";
import InteriorPagesTab from "@/components/workspace/InteriorPagesTab";
import MetadataTab from "@/components/workspace/MetadataTab";
import ExportTab from "@/components/workspace/ExportTab";

type TabId = "story" | "characters" | "illustrations" | "cover" | "interior" | "metadata" | "keywords" | "export";

interface TabDefinition {
  id: TabId;
  label: string;
  icon: React.ElementType;
}

const tabs: TabDefinition[] = [
  { id: "story", label: "Story", icon: PenTool },
  { id: "characters", label: "Characters", icon: Users },
  { id: "illustrations", label: "Illustrations", icon: ImageIcon },
  { id: "cover", label: "Cover", icon: Palette },
  { id: "interior", label: "Interior Pages", icon: BookOpen },
  { id: "metadata", label: "Metadata", icon: FileText },
  { id: "keywords", label: "Keywords", icon: BarChart3 },
  { id: "export", label: "Export", icon: Download },
];

export default function WorkspacePage() {
  const params = useParams<{ projectId: string }>();
  const projectId = params.projectId;
  const [activeTab, setActiveTab] = useState<TabId>("cover");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [saveStatus, setSaveStatus] = useState<"saved" | "saving" | "idle">("idle");

  const handleSave = useCallback(() => {
    setSaveStatus("saving");
    setTimeout(() => setSaveStatus("saved"), 800);
    setTimeout(() => setSaveStatus("idle"), 3000);
  }, []);

  const renderTab = () => {
    switch (activeTab) {
      case "story": return <StoryTab projectId={projectId} onSave={handleSave} />;
      case "characters": return <CharactersTab projectId={projectId} />;
      case "illustrations": return <IllustrationsTab projectId={projectId} />;
      case "cover": return <CoverBuilder projectId={projectId} onSave={handleSave} />;
      case "interior": return <InteriorPagesTab projectId={projectId} />;
      case "metadata": return <MetadataTab projectId={projectId} />;
      case "keywords": return <MetadataTab projectId={projectId} keywordsOnly />;
      case "export": return <ExportTab projectId={projectId} />;
      default: return <CoverBuilder projectId={projectId} onSave={handleSave} />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Top bar */}
      <header className="flex items-center justify-between h-12 px-4 border-b border-ink-100 bg-white/80 backdrop-blur-xl shrink-0">
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="p-1 rounded-md text-ink-400 hover:text-ink-600 hover:bg-ink-50">
            <ChevronLeft className="h-4 w-4" />
          </Link>
          <Link href="/" className="flex items-center gap-1.5">
            <div className="w-6 h-6 rounded-[6px] bg-brand-600 flex items-center justify-center">
              <BookMarked className="h-3.5 w-3.5 text-white" strokeWidth={1.8} />
            </div>
            <span className="text-sm font-semibold text-ink-900">NoveeBook</span>
          </Link>
          <div className="h-4 w-px bg-ink-200" />
          <span className="text-sm font-medium text-ink-700">Project Workspace</span>
        </div>
        <div className="flex items-center gap-3">
          {/* Autosave indicator */}
          <AnimatePresence mode="wait">
            {saveStatus === "saving" && (
              <motion.span key="saving" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="text-xs text-ink-400 flex items-center gap-1.5">
                <svg className="animate-spin h-3 w-3" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                Saving...
              </motion.span>
            )}
            {saveStatus === "saved" && (
              <motion.span key="saved" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="text-xs text-emerald-600 flex items-center gap-1.5">
                <Save className="h-3 w-3" /> Saved
              </motion.span>
            )}
          </AnimatePresence>
          <div className="w-6 h-6 rounded-full bg-brand-100 flex items-center justify-center text-[10px] font-semibold text-brand-700">
            JD
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className={cn(
          "flex flex-col border-r border-ink-100 bg-white transition-all duration-200 shrink-0 overflow-y-auto",
          sidebarOpen ? "w-48" : "w-12"
        )}>
          <button onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex items-center gap-2 px-3 py-2.5 text-xs font-medium text-ink-400 hover:text-ink-600 border-b border-ink-50">
            <div className="w-4 h-3 flex flex-col justify-between shrink-0">
              <div className="h-[2px] bg-current rounded-full w-full" />
              <div className="h-[2px] bg-current rounded-full w-3/4" />
              <div className="h-[2px] bg-current rounded-full w-1/2" />
            </div>
            {sidebarOpen && <span>Menu</span>}
          </button>
          <nav className="flex-1 p-2 space-y-0.5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-sm font-medium transition-all",
                    activeTab === tab.id
                      ? "bg-brand-50 text-brand-700"
                      : "text-ink-500 hover:text-ink-700 hover:bg-ink-50"
                  )}>
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                  {sidebarOpen && <span className="truncate">{tab.label}</span>}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto bg-ink-50/30">
          <div className="max-w-5xl mx-auto p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                {renderTab()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}