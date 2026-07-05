import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { stripe, createPortalSession, createCheckoutSession } from "@/lib/stripe";
import { teamDb } from "@/lib/db";

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { action } = await request.json();
    const user = await teamDb.getUserById(session.user.id);
    if (!user) {
      return NextResponse.json({ success: false, error: "User not found" }, { status: 404 });
    }

    const origin = request.headers.get("origin") || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    if (action === "create-checkout") {
      if (!user.stripe_customer_id) {
        const customer = await stripe.customers.create({
          email: user.email,
          name: user.name || undefined,
        });
        await teamDb.updateStripeInfo(user.id, customer.id, null, null);
        user.stripe_customer_id = customer.id;
      }

      const checkoutSession = await createCheckoutSession(
        user.stripe_customer_id,
        process.env.STRIPE_PRO_PRICE_ID || "",
        `${origin}/settings?success=true`,
        `${origin}/settings?canceled=true`
      );

      return NextResponse.json({ success: true, data: { url: checkoutSession.url } });
    }

    if (action === "create-portal") {
      if (!user.stripe_customer_id) {
        return NextResponse.json({ success: false, error: "No subscription found" }, { status: 400 });
      }

      const portalSession = await createPortalSession(
        user.stripe_customer_id,
        `${origin}/settings`
      );

      return NextResponse.json({ success: true, data: { url: portalSession.url } });
    }

    return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Billing error:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}