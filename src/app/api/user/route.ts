import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { teamDb } from "@/lib/db";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const user = await teamDb.getUserById(session.user.id);
  if (!user) {
    return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
  }

  return NextResponse.json({
    success: true,
    data: {
      id: user.id,
      email: user.email,
      name: user.name,
      planTier: user.plan_tier,
      subscriptionStatus: user.subscription_status,
    },
  });
}