import { NextRequest, NextResponse } from "next/server";
import { stripe, handleSubscriptionWebhook } from "@/lib/stripe";
import { teamDb } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get("stripe-signature") || "";

    if (!signature) {
      return NextResponse.json({ error: "Missing stripe signature" }, { status: 400 });
    }

    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET || ""
    );

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as { customer: string; subscription: string };
        const customerId = session.customer as string;
        // Find user by customer ID and update subscription info
        break;
      }
      case "customer.subscription.updated":
      case "customer.subscription.deleted": {
        const { customerId, subscriptionId, status, planTier } =
          await handleSubscriptionWebhook(event);
        // Find user by stripe_customer_id and update
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}