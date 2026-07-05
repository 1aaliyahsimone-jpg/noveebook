// NoveeBook Type Definitions

export type PlanTier = "free" | "pro";

export interface User {
  id: string;
  email: string;
  name: string | null;
  emailVerified: Date | null;
  image: string | null;
  planTier: PlanTier;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  subscriptionStatus: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Project {
  id: string;
  userId: string;
  title: string;
  description: string | null;
  coverImage: string | null;
  status: "draft" | "in_progress" | "completed" | "exported";
  createdAt: Date;
  updatedAt: Date;
}

export interface Book {
  id: string;
  projectId: string;
  title: string;
  author: string | null;
  description: string | null;
  genre: string | null;
  language: string;
  ageRange: string | null;
  pageCount: number;
  format: "kdp" | "hardcover" | "paperback";
  manuscript: string | null;
  coverDesign: string | null;
  illustrations: string | null;
  isbn: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Character {
  id: string;
  projectId: string;
  name: string;
  role: string | null;
  description: string | null;
  traits: string[];
  imageUrl: string | null;
  createdAt: Date;
}

export interface Generation {
  id: string;
  projectId: string;
  type: "story" | "illustration" | "character" | "cover";
  prompt: string;
  result: string | null;
  status: "pending" | "completed" | "failed";
  model: string;
  createdAt: Date;
}

export interface Export {
  id: string;
  projectId: string;
  format: string;
  status: "processing" | "completed" | "failed";
  fileUrl: string | null;
  fileSize: number | null;
  createdAt: Date;
}

export interface KDPCalculation {
  pageCount: number;
  inkType: "black_ink" | "color";
  trimSize: string;
  paperType: "cream" | "white" | "color";
  unitCost: number;
  printingCost: number;
  amazonFee: number;
  minimumPrice: number;
  suggestedPrice: number;
  royalty: number;
  royaltyRate: number;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}