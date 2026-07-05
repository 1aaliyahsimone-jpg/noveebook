"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Upload, ZoomIn, ZoomOut, Move, Download, Calculator, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { calculateKDP, TRIM_SIZES } from "@/lib/kdp";
import type { KDPCalculation } from "@/types";

interface CoverBuilderProps {
  projectId: string;
  onSave?: () => void;
}

export default function CoverBuilder({ projectId, onSave }: CoverBuilderProps) {
  const [coverImage, setCoverImage] = useState<string | null>(null);
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });
  const [imageScale, setImageScale] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [pageCount, setPageCount] = useState(100);
  const [trimSize, setTrimSize] = useState("6x9");
  const [inkType, setInkType] = useState<"black_ink" | "color">("black_ink");
  const [paperType, setPaperType] = useState<"cream" | "white" | "color">("cream");
  const [kdpCalc, setKdpCalc] = useState<KDPCalculation | null>(null);
  const [showGuides, setShowGuides] = useState(true);
  const [viewMode, setViewMode] = useState<"cover" | "full">("cover");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Spine width calculation factors
  const SPINE_FACTORS: Record<string, Record<string, number>> = {
    "black_ink": { "cream": 0.0025, "white": 0.002252 },
    "color": { "color": 0.002252 },
  };

  const getSpineWidth = useCallback(() => {
    const factor = SPINE_FACTORS[inkType]?.[paperType] || 0.002252;
    return pageCount * factor;
  }, [pageCount, inkType, paperType]);

  const getCoverDimensions = useCallback(() => {
    const [w, h] = trimSize.split("x").map(Number);
    const spine = getSpineWidth();
    const bleed = 0.125;
    const totalWidth = (w * 2) + spine + (bleed * 2); // front + back + spine + bleed
    const totalHeight = h + (bleed * 2);
    return { width: totalWidth, height: totalHeight, spine, bleed };
  }, [trimSize, getSpineWidth]);

  // Handle image upload
  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setCoverImage(ev.target?.result as string);
      setImagePosition({ x: 0, y: 0 });
      setImageScale(1);
    };
    reader.readAsDataURL(file);
  }, []);

  // Handle drag to reposition
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (!coverImage) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - imagePosition.x, y: e.clientY - imagePosition.y });
  }, [coverImage, imagePosition]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging || !coverImage) return;
    setImagePosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  }, [isDragging, coverImage, dragStart]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Render cover canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dims = getCoverDimensions();
    const scale = 4; // pixels per inch for rendering
    canvas.width = dims.width * scale;
    canvas.height = dims.height * scale;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw cover image
    if (coverImage) {
      const img = new window.Image();
      img.onload = () => {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, canvas.width, canvas.height);
        ctx.clip();

        const cx = canvas.width / 2 + imagePosition.x * scale;
        const cy = canvas.height / 2 + imagePosition.y * scale;
        const imgW = img.width * imageScale;
        const imgH = img.height * imageScale;
        ctx.drawImage(img, cx - imgW / 2, cy - imgH / 2, imgW, imgH);
        ctx.restore();

        // Draw guides if enabled
        if (showGuides) {
          const spinePx = dims.spine * scale;
          const bleedPx = dims.bleed * scale;
          const frontX = bleedPx + ((dims.width - dims.spine - bleedPx * 2) / 2) * scale + spinePx;

          ctx.strokeStyle = "rgba(0, 0, 0, 0.15)";
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);

          // Spine guides
          ctx.beginPath();
          ctx.moveTo(canvas.width / 2 - spinePx / 2, 0);
          ctx.lineTo(canvas.width / 2 - spinePx / 2, canvas.height);
          ctx.moveTo(canvas.width / 2 + spinePx / 2, 0);
          ctx.lineTo(canvas.width / 2 + spinePx / 2, canvas.height);
          ctx.stroke();

          // Bleed guides
          ctx.strokeStyle = "rgba(220, 38, 38, 0.2)";
          ctx.strokeRect(bleedPx, bleedPx, canvas.width - bleedPx * 2, canvas.height - bleedPx * 2);
        }

        // Label the panels
        ctx.fillStyle = "rgba(0,0,0,0.3)";
        ctx.font = "12px sans-serif";
        ctx.textAlign = "center";
        const y = canvas.height - 20;
        ctx.fillText("BACK", canvas.width * 0.12, y);
        ctx.fillText("SPINE", canvas.width / 2, y);
        ctx.fillText("FRONT", canvas.width * 0.88, y);
      };
      img.src = coverImage;
    }
  }, [coverImage, imagePosition, imageScale, showGuides, getCoverDimensions]);

  // Calculate KDP pricing
  const handleCalculate = useCallback(() => {
    try {
      const calc = calculateKDP(pageCount, inkType, trimSize, paperType);
      setKdpCalc(calc);
    } catch {
      setKdpCalc(null);
    }
  }, [pageCount, inkType, trimSize, paperType]);

  // Generate PDF export (simulated)
  const handleExportPDF = useCallback(() => {
    // In production, this would use jspdf to generate the actual PDF
    alert("PDF export would generate: Cover PDF with guides at " + trimSize + " for " + pageCount + " pages");
  }, [trimSize, pageCount]);

  const dims = getCoverDimensions();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-ink-900">Cover Designer</h2>
          <p className="text-sm text-ink-400 mt-1">Design your book cover with KDP-compliant dimensions</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="brand" size="sm" dot>KDP Ready</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left — Canvas */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="overflow-hidden">
            <div className="flex items-center justify-between p-3 border-b border-ink-100 bg-ink-50/50">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-ink-500">Cover Preview</span>
                <span className="text-xs text-ink-300">|</span>
                <span className="text-xs text-ink-400">{trimSize} ({(dims.width).toFixed(2)} x {dims.height.toFixed(2)} in)</span>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => setImageScale(Math.max(0.5, imageScale - 0.1))}
                  className="p-1.5 rounded-md text-ink-400 hover:text-ink-600 hover:bg-ink-100"><ZoomOut className="h-3.5 w-3.5" /></button>
                <span className="text-xs text-ink-400 w-8 text-center">{Math.round(imageScale * 100)}%</span>
                <button onClick={() => setImageScale(Math.min(3, imageScale + 0.1))}
                  className="p-1.5 rounded-md text-ink-400 hover:text-ink-600 hover:bg-ink-100"><ZoomIn className="h-3.5 w-3.5" /></button>
                <div className="w-px h-4 bg-ink-200 mx-1" />
                <button onClick={() => setShowGuides(!showGuides)}
                  className={cn("p-1.5 rounded-md text-ink-400 hover:text-ink-600 hover:bg-ink-100", showGuides && "bg-ink-100 text-ink-700")}>
                  <Move className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <div
              className="relative bg-ink-50 flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing"
              style={{ minHeight: 400 }}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              {coverImage ? (
                <canvas ref={canvasRef} className="max-w-full max-h-[500px] shadow-card" />
              ) : (
                <div className="flex flex-col items-center gap-3 py-16">
                  <div className="w-16 h-16 rounded-2xl bg-ink-100 flex items-center justify-center">
                    <ImageIcon className="h-8 w-8 text-ink-300" />
                  </div>
                  <p className="text-sm text-ink-400">Upload an image to get started</p>
                  <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="h-4 w-4 mr-1.5" /> Upload Cover Image
                  </Button>
                </div>
              )}
            </div>
          </Card>

          {/* Controls row */}
          <div className="flex items-center gap-3">
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
              <Upload className="h-4 w-4 mr-1.5" /> Upload Image
            </Button>
            <Button variant="outline" size="sm" onClick={handleExportPDF}>
              <Download className="h-4 w-4 mr-1.5" /> Export PDF
            </Button>
            <Button variant="ghost" size="sm" onClick={() => { setViewMode(viewMode === "cover" ? "full" : "cover"); }}>
              {viewMode === "cover" ? "Full Wrap" : "Cover Only"}
            </Button>
          </div>
        </div>

        {/* Right — Settings & Calculator */}
        <div className="space-y-4">
          {/* Book Settings */}
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <Calculator className="h-4 w-4 text-brand-600" />
              <h3 className="text-sm font-semibold text-ink-900">Book Dimensions</h3>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-ink-500 mb-1 block">Trim Size</label>
                <select value={trimSize} onChange={(e) => setTrimSize(e.target.value)}
                  className="w-full h-9 rounded-lg border border-ink-200 bg-white px-3 text-sm text-ink-900">
                  {TRIM_SIZES.map((ts) => (
                    <option key={ts.value} value={ts.value}>{ts.label}</option>
                  ))}
                </select>
              </div>
              <Input label="Page Count" type="number" value={pageCount}
                onChange={(e) => setPageCount(Number(e.target.value))} min={24} max={828} />
              <div>
                <label className="text-xs font-medium text-ink-500 mb-1 block">Ink Type</label>
                <select value={inkType} onChange={(e) => setInkType(e.target.value as typeof inkType)}
                  className="w-full h-9 rounded-lg border border-ink-200 bg-white px-3 text-sm text-ink-900">
                  <option value="black_ink">Black & White</option>
                  <option value="color">Full Color</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-ink-500 mb-1 block">Paper Type</label>
                <select value={paperType} onChange={(e) => setPaperType(e.target.value as typeof paperType)}
                  className="w-full h-9 rounded-lg border border-ink-200 bg-white px-3 text-sm text-ink-900">
                  <option value="cream">Cream Paper</option>
                  <option value="white">White Paper</option>
                  <option value="color">Full Color (Premium)</option>
                </select>
              </div>
              <Button variant="primary" fullWidth size="sm" onClick={handleCalculate}>
                <Calculator className="h-4 w-4 mr-1.5" /> Calculate Pricing
              </Button>
            </div>
          </Card>

          {/* Calculated Specs */}
          {kdpCalc && (
            <Card>
              <h3 className="text-sm font-semibold text-ink-900 mb-3">Pricing & Royalties</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-ink-500">Printing Cost</span>
                  <span className="font-medium">${kdpCalc.printingCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ink-500">Amazon Fee</span>
                  <span className="font-medium">${kdpCalc.amazonFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ink-500">Unit Cost</span>
                  <span className="font-medium">${kdpCalc.unitCost.toFixed(2)}</span>
                </div>
                <div className="border-t border-ink-100 pt-2 flex justify-between text-sm">
                  <span className="text-ink-500">Suggested Price</span>
                  <span className="font-semibold text-brand-700">${kdpCalc.suggestedPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ink-500">Royalty</span>
                  <span className="font-semibold text-emerald-600">${kdpCalc.royalty.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-ink-400">
                  <span>Spine Width</span>
                  <span>{(getSpineWidth() * 1000).toFixed(1)} mm</span>
                </div>
              </div>
            </Card>
          )}

          {/* Specs summary */}
          <Card>
            <h3 className="text-sm font-semibold text-ink-900 mb-3">Cover Specs</h3>
            <div className="space-y-1.5 text-xs text-ink-500">
              <p>Total width: <span className="text-ink-700 font-medium">{dims.width.toFixed(3)} in</span></p>
              <p>Total height: <span className="text-ink-700 font-medium">{dims.height.toFixed(3)} in</span></p>
              <p>Spine: <span className="text-ink-700 font-medium">{(dims.spine * 1000).toFixed(2)} mm</span></p>
              <p>Bleed: <span className="text-ink-700 font-medium">{dims.bleed} in</span></p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}