import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2025-03-31.basil" as Stripe.LatestApiVersion,
  typescript: true,
});

export const PRICE_IDS = {
  pro: process.env.STRIPE_PRO_PRICE_ID || "",
};

export async function createStripeCustomer(email: string, name?: string | null) {
  return stripe.customers.create({
    email,
    name: name || undefined,
    metadata: {},
  });
}

export async function createCheckoutSession(
  customerId: string,
  priceId: string,
  successUrl: string,
  cancelUrl: string
) {
  return stripe.checkout.sessions.create({
    customer: customerId,
    mode: "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: successUrl,
    cancel_url: cancelUrl,
  });
}

export async function createPortalSession(customerId: string, returnUrl: string) {
  return stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });
}

export async function getSubscription(subscriptionId: string) {
  return stripe.subscriptions.retrieve(subscriptionId);
}

export async function cancelSubscription(subscriptionId: string) {
  return stripe.subscriptions.cancel(subscriptionId);
}

export async function handleSubscriptionWebhook(event: Stripe.Event) {
  const subscription = event.data.object as Stripe.Subscription;
  const customerId = subscription.customer as string;

  return {
    customerId,
    subscriptionId: subscription.id,
    status: subscription.status,
    planTier: subscription.items.data[0]?.price.id === PRICE_IDS.pro ? "pro" : "free",
  };
}