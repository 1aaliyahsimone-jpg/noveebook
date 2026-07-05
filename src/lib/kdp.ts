// KDP (Kindle Direct Publishing) Calculation Logic
// Preserved from prototype — handles pricing, royalties, and print cost estimation

import type { KDPCalculation } from "@/types";

export const TRIM_SIZES = [
  { label: "5.5\" x 8.5\" (Digest)", value: "5.5x8.5" },
  { label: "6\" x 9\" (Trade)", value: "6x9" },
  { label: "6.14\" x 9.21\" (US Letter Half)", value: "6.14x9.21" },
  { label: "7\" x 10\" (Executive)", value: "7x10" },
  { label: "7.44\" x 9.69\" (Crown Quarto)", value: "7.44x9.69" },
  { label: "8\" x 10\" (US Letter)", value: "8x10" },
  { label: "8.5\" x 8.5\" (Square)", value: "8.5x8.5" },
  { label: "8.5\" x 11\" (US Letter)", value: "8.5x11" },
] as const;

export const INK_TYPE_OPTIONS = [
  { label: "Black & White", value: "black_ink" },
  { label: "Full Color", value: "color" },
] as const;

export const PAPER_TYPE_OPTIONS = [
  { label: "Cream Paper", value: "cream" },
  { label: "White Paper", value: "white" },
  { label: "Full Color (Premium)", value: "color" },
] as const;

const KDP_COST_TABLES: Record<string, Record<string, Record<string, [number, number][]>>> = {
  black_ink: {
    cream: {
      "5.5x8.5": [[24, 2.10], [100, 2.66], [200, 3.86], [300, 5.06], [400, 6.26], [500, 7.46], [600, 8.66], [700, 9.86], [800, 11.06], [828, 11.38]],
      "6x9": [[24, 2.16], [100, 2.84], [200, 4.16], [300, 5.48], [400, 6.80], [500, 8.12], [600, 9.44], [700, 10.76], [800, 12.08], [828, 12.43]],
      "6.14x9.21": [[24, 2.24], [100, 3.02], [200, 4.46], [300, 5.90], [400, 7.34], [500, 8.78], [600, 10.22], [700, 11.66], [800, 13.10], [828, 13.47]],
      "7x10": [[24, 2.29], [100, 3.12], [200, 4.62], [300, 6.12], [400, 7.62], [500, 9.12], [600, 10.62], [700, 12.12], [800, 13.62], [828, 14.01]],
      "7.44x9.69": [[24, 2.38], [100, 3.28], [200, 4.88], [300, 6.48], [400, 8.08], [500, 9.68], [600, 11.28], [700, 12.88], [800, 14.48], [828, 14.91]],
      "8x10": [[24, 2.49], [100, 3.46], [200, 5.16], [300, 6.86], [400, 8.56], [500, 10.26], [600, 11.96], [700, 13.66], [800, 15.36], [828, 15.83]],
      "8.5x8.5": [[24, 2.44], [100, 3.38], [200, 5.04], [300, 6.70], [400, 8.36], [500, 10.02], [600, 11.68], [700, 13.34], [800, 15.00], [828, 15.46]],
      "8.5x11": [[24, 2.58], [100, 3.60], [200, 5.38], [300, 7.16], [400, 8.94], [500, 10.72], [600, 12.50], [700, 14.28], [800, 16.06], [828, 16.56]],
    },
    white: {
      "5.5x8.5": [[24, 2.10], [100, 2.56], [200, 3.56], [300, 4.56], [400, 5.56], [500, 6.56], [600, 7.56], [700, 8.56], [800, 9.56], [828, 9.84]],
      "6x9": [[24, 2.16], [100, 2.72], [200, 3.84], [300, 4.96], [400, 6.08], [500, 7.20], [600, 8.32], [700, 9.44], [800, 10.56], [828, 10.87]],
      "6.14x9.21": [[24, 2.24], [100, 2.86], [200, 4.06], [300, 5.26], [400, 6.46], [500, 7.66], [600, 8.86], [700, 10.06], [800, 11.26], [828, 11.60]],
      "7x10": [[24, 2.29], [100, 2.96], [200, 4.22], [300, 5.48], [400, 6.74], [500, 8.00], [600, 9.26], [700, 10.52], [800, 11.78], [828, 12.15]],
      "7.44x9.69": [[24, 2.38], [100, 3.08], [200, 4.40], [300, 5.72], [400, 7.04], [500, 8.36], [600, 9.68], [700, 11.00], [800, 12.32], [828, 12.71]],
      "8x10": [[24, 2.49], [100, 3.24], [200, 4.64], [300, 6.04], [400, 7.44], [500, 8.84], [600, 10.24], [700, 11.64], [800, 13.04], [828, 13.46]],
      "8.5x8.5": [[24, 2.44], [100, 3.18], [200, 4.56], [300, 5.94], [400, 7.32], [500, 8.70], [600, 10.08], [700, 11.46], [800, 12.84], [828, 13.25]],
      "8.5x11": [[24, 2.58], [100, 3.38], [200, 4.86], [300, 6.34], [400, 7.82], [500, 9.30], [600, 10.78], [700, 12.26], [800, 13.74], [828, 14.19]],
    },
  },
  color: {
    color: {
      "5.5x8.5": [[24, 3.85], [100, 5.25], [200, 7.65], [300, 10.05], [400, 12.45], [500, 14.85], [600, 17.25], [700, 19.65], [800, 22.05], [828, 22.73]],
      "6x9": [[24, 4.15], [100, 5.75], [200, 8.45], [300, 11.15], [400, 13.85], [500, 16.55], [600, 19.25], [700, 21.95], [800, 24.65], [828, 25.41]],
      "6.14x9.21": [[24, 4.35], [100, 6.05], [200, 8.95], [300, 11.85], [400, 14.75], [500, 17.65], [600, 20.55], [700, 23.45], [800, 26.35], [828, 27.18]],
      "7x10": [[24, 4.65], [100, 6.50], [200, 9.60], [300, 12.70], [400, 15.80], [500, 18.90], [600, 22.00], [700, 25.10], [800, 28.20], [828, 29.10]],
      "7.44x9.69": [[24, 4.40], [100, 6.20], [200, 9.20], [300, 12.20], [400, 15.20], [500, 18.20], [600, 21.20], [700, 24.20], [800, 27.20], [828, 28.06]],
      "8x10": [[24, 4.95], [100, 6.95], [200, 10.35], [300, 13.75], [400, 17.15], [500, 20.55], [600, 23.95], [700, 27.35], [800, 30.75], [828, 31.74]],
      "8.5x8.5": [[24, 4.95], [100, 6.95], [200, 10.35], [300, 13.75], [400, 17.15], [500, 20.55], [600, 23.95], [700, 27.35], [800, 30.75], [828, 31.74]],
      "8.5x11": [[24, 5.25], [100, 7.45], [200, 11.15], [300, 14.85], [400, 18.55], [500, 22.25], [600, 25.95], [700, 29.65], [800, 33.35], [828, 34.44]],
    },
  },
};

function interpolateCost(pageCount: number, costTable: [number, number][]): number {
  const sorted = [...costTable].sort((a, b) => a[0] - b[0]);
  if (pageCount <= sorted[0][0]) return sorted[0][1];
  if (pageCount >= sorted[sorted.length - 1][0]) return sorted[sorted.length - 1][1];

  for (let i = 0; i < sorted.length - 1; i++) {
    const [lowPage, lowCost] = sorted[i];
    const [highPage, highCost] = sorted[i + 1];
    if (pageCount >= lowPage && pageCount <= highPage) {
      const t = (pageCount - lowPage) / (highPage - lowPage);
      return lowCost + t * (highCost - lowCost);
    }
  }
  return sorted[sorted.length - 1][1];
}

export function calculateKDP(
  pageCount: number,
  inkType: "black_ink" | "color" = "black_ink",
  trimSize: string = "6x9",
  paperType: "cream" | "white" | "color" = "cream"
): KDPCalculation {
  const costTable = KDP_COST_TABLES[inkType]?.[paperType]?.[trimSize];
  if (!costTable) {
    throw new Error(`No cost data for inkType=${inkType}, paperType=${paperType}, trimSize=${trimSize}`);
  }

  const printingCost = interpolateCost(pageCount, costTable);
  const amazonFee = 0.60;
  const unitCost = printingCost + amazonFee;

  // Royalty calculation: 60% royalty for KDP books priced $2.99-$9.99 (black ink) or $2.99-$14.99 (color)
  const royaltyRate = 0.60;
  const minPriceFor60 = inkType === "color" ? 2.99 : 2.99;
  const maxPriceFor60 = inkType === "color" ? 14.99 : 9.99;

  const minimumPrice = Math.max(minPriceFor60, unitCost / (1 - royaltyRate));
  const suggestedPrice = Math.max(
    minimumPrice,
    Math.round((unitCost / (1 - royaltyRate) + 1.99) * 4) / 4
  );
  const finalPrice = Math.min(Math.max(suggestedPrice, minPriceFor60), maxPriceFor60);
  const royalty = finalPrice * royaltyRate - unitCost;

  return {
    pageCount,
    inkType,
    trimSize,
    paperType,
    unitCost: Math.round(unitCost * 100) / 100,
    printingCost: Math.round(printingCost * 100) / 100,
    amazonFee,
    minimumPrice: Math.round(minimumPrice * 100) / 100,
    suggestedPrice: Math.round(finalPrice * 100) / 100,
    royalty: Math.round(royalty * 100) / 100,
    royaltyRate,
  };
}

export function estimatePageCount(wordCount: number, bookType: "children" | "novel" | "illustrated" = "novel"): number {
  const wordsPerPage: Record<string, number> = {
    children: 50,
    novel: 300,
    illustrated: 150,
  };
  return Math.max(24, Math.ceil(wordCount / (wordsPerPage[bookType] || 300)));
}