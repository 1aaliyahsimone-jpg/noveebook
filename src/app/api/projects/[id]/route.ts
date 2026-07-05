import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { teamDb } from "@/lib/db";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const project = await teamDb.getProjectById(id);
  if (!project) {
    return NextResponse.json({ success: false, error: "Project not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true, data: project });
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const updated = await teamDb.updateProject(id, body);

  if (!updated) {
    return NextResponse.json({ success: false, error: "Failed to update project" }, { status: 500 });
  }

  return NextResponse.json({ success: true, message: "Project updated" });
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const deleted = await teamDb.deleteProject(id);

  if (!deleted) {
    return NextResponse.json({ success: false, error: "Failed to delete project" }, { status: 500 });
  }

  return NextResponse.json({ success: true, message: "Project deleted" });
}