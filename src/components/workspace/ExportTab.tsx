"use client";

import { useState } from "react";
import { Download, FileText, Image as ImageIcon, FileDown, Check } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface ExportTabProps {
  projectId: string;
}

export default function ExportTab({ projectId }: ExportTabProps) {
  const [exporting, setExporting] = useState<string | null>(null);
  const [exported, setExported] = useState<string[]>([]);

  const handleExport = (type: string) => {
    setExporting(type);
    setTimeout(() => {
      setExporting(null);
      setExported([...exported, type]);
    }, 1500);
  };

  const exportOptions = [
    {
      id: "cover-with-guides",
      title: "Cover PDF (With Guides)",
      description: "Full cover wrap with trim, bleed, and spine guides for print verification",
      icon: ImageIcon,
      color: "text-brand-600 bg-brand-50",
    },
    {
      id: "cover-clean",
      title: "Cover PDF (Clean)",
      description: "Full cover wrap without guides — ready for KDP upload",
      icon: ImageIcon,
      color: "text-emerald-600 bg-emerald-50",
    },
    {
      id: "interior",
      title: "Interior PDF",
      description: "Complete book interior with proper margins, bleeds, and page numbering",
      icon: FileText,
      color: "text-violet-600 bg-violet-50",
    },
    {
      id: "spec-sheet",
      title: "Spec Sheet",
      description: "Download a spec sheet with all measurements, pricing, and metadata",
      icon: FileDown,
      color: "text-amber-600 bg-amber-50",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink-900">Export</h2>
        <p className="text-sm text-ink-400 mt-1">Generate KDP-ready files for print and upload</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {exportOptions.map((opt) => {
          const Icon = opt.icon;
          const isExporting = exporting === opt.id;
          const isExported = exported.includes(opt.id);

          return (
            <Card key={opt.id} hoverable className="p-5">
              <div className="flex items-start gap-4">
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", opt.color)}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-ink-900">{opt.title}</h3>
                    {isExported && <Badge variant="success" size="sm"><Check className="h-3 w-3 mr-0.5" />Ready</Badge>}
                  </div>
                  <p className="text-xs text-ink-400 mt-1">{opt.description}</p>
                </div>
              </div>
              <div className="mt-4">
                <Button
                  variant={isExported ? "secondary" : "primary"}
                  size="sm"
                  fullWidth
                  loading={isExporting}
                  onClick={() => handleExport(opt.id)}
                >
                  <Download className="h-4 w-4 mr-1.5" />
                  {isExporting ? "Generating..." : isExported ? "Download Again" : "Export"}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Export tips */}
      <Card className="bg-ink-50/50">
        <h3 className="text-sm font-semibold text-ink-900 mb-2">KDP Export Guidelines</h3>
        <ul className="space-y-1.5 text-xs text-ink-500">
          <li>• Upload the <strong>Clean Cover PDF</strong> to KDP Cover section</li>
          <li>• Upload the <strong>Interior PDF</strong> to KDP Manuscript section</li>
          <li>• Ensure your page count matches between cover calculator and interior</li>
          <li>• Review the spec sheet for exact dimensions before submitting</li>
        </ul>
      </Card>
    </div>
  );
}