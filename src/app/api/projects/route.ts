import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { auth } from "@/lib/auth";
import { teamDb } from "@/lib/db";

export async function GET(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const projects = await teamDb.getProjectsByUserId(session.user.id);
  return NextResponse.json({ success: true, data: projects });
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { title, description } = await request.json();
    if (!title) {
      return NextResponse.json({ success: false, error: "Title is required" }, { status: 400 });
    }

    const projectId = uuidv4();
    const created = await teamDb.createProject({
      id: projectId,
      userId: session.user.id,
      title,
      description: description || null,
    });

    if (!created) {
      return NextResponse.json({ success: false, error: "Failed to create project" }, { status: 500 });
    }

    return NextResponse.json(
      { success: true, data: { id: projectId, title, description } },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create project error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}