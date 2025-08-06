import { Request, Response } from "express";
import Stripe from "stripe";
import { PlanService } from "../services/plan-service";

// Initialize Stripe - make sure to set STRIPE_SECRET_KEY in your .env
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-10-16",
});

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

/**
 * Create Stripe checkout session for upgrading to unlimited plan
 */
export async function createCheckoutSession(req: Request, res: Response) {
  try {
    const { userEmail, successUrl, cancelUrl } = req.body;

    if (!userEmail) {
      return res.status(400).json({ error: "User email is required" });
    }

    // Create or retrieve Stripe customer
    let customer;
    const existingCustomers = await stripe.customers.list({
      email: userEmail,
      limit: 1,
    });

    if (existingCustomers.data.length > 0) {
      customer = existingCustomers.data[0];
    } else {
      customer = await stripe.customers.create({
        email: userEmail,
        metadata: {
          saintgpt_user: "true",
        },
      });
    }

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      customer: customer.id,
      payment_method_types: ["card"],
      line_items: [
        {
          price: "price_1RsabJFZsXxBWnjQ88YSpfqg", // SaintGPT Unlimited $17/mo
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url:
        successUrl ||
        `${process.env.FRONTEND_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: cancelUrl || `${process.env.FRONTEND_URL}/pricing`,
      metadata: {
        user_email: userEmail,
        plan: "unlimited",
      },
      subscription_data: {
        metadata: {
          user_email: userEmail,
          plan: "unlimited",
        },
      },
    });

    res.json({ url: session.url, sessionId: session.id });
  } catch (error) {
    console.error("Error creating checkout session:", error);
    res.status(500).json({ error: "Failed to create checkout session" });
  }
}

/**
 * Handle Stripe webhooks
 */
export async function handleWebhook(req: Request, res: Response) {
  const sig = req.headers["stripe-signature"] as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return res.status(400).send(`Webhook Error: ${err}`);
  }

  // Initialize plan service (you'll need to pass your Supabase client here)
  const planService = new PlanService(req.supabase); // Assuming you have Supabase middleware

  try {
    switch (event.type) {
      case "checkout.session.completed":
        const checkoutSession = event.data.object as Stripe.Checkout.Session;

        if (checkoutSession.mode === "subscription") {
          const userEmail = checkoutSession.metadata?.user_email;
          const customerId = checkoutSession.customer as string;

          if (userEmail) {
            await planService.upgradeUser(userEmail, customerId);
            console.log(`User ${userEmail} upgraded to unlimited plan`);
          }
        }
        break;

      case "customer.subscription.updated":
        const updatedSubscription = event.data.object as Stripe.Subscription;
        const updateCustomer = await stripe.customers.retrieve(
          updatedSubscription.customer as string,
        );

        if (typeof updateCustomer !== "string" && updateCustomer.email) {
          if (updatedSubscription.status === "active") {
            await planService.upgradeUser(
              updateCustomer.email,
              updateCustomer.id,
            );
          } else if (
            ["canceled", "unpaid", "past_due"].includes(
              updatedSubscription.status,
            )
          ) {
            await planService.downgradeUser(updateCustomer.email);
          }
        }
        break;

      case "customer.subscription.deleted":
        const deletedSubscription = event.data.object as Stripe.Subscription;
        const deletedCustomer = await stripe.customers.retrieve(
          deletedSubscription.customer as string,
        );

        if (typeof deletedCustomer !== "string" && deletedCustomer.email) {
          await planService.downgradeUser(deletedCustomer.email);
          console.log(`User ${deletedCustomer.email} downgraded to free plan`);
        }
        break;

      case "invoice.payment_failed":
        const failedInvoice = event.data.object as Stripe.Invoice;
        const failedCustomer = await stripe.customers.retrieve(
          failedInvoice.customer as string,
        );

        if (typeof failedCustomer !== "string" && failedCustomer.email) {
          // Optionally downgrade immediately or send warning
          console.log(`Payment failed for user ${failedCustomer.email}`);
          // You might want to send an email notification here
        }
        break;

      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    res.json({ received: true });
  } catch (error) {
    console.error("Error handling webhook:", error);
    res.status(500).json({ error: "Webhook handler failed" });
  }
}

/**
 * Create customer portal session for managing subscriptions
 */
export async function createPortalSession(req: Request, res: Response) {
  try {
    const { userEmail, returnUrl } = req.body;

    if (!userEmail) {
      return res.status(400).json({ error: "User email is required" });
    }

    // Find the customer
    const customers = await stripe.customers.list({
      email: userEmail,
      limit: 1,
    });

    if (customers.data.length === 0) {
      return res.status(404).json({ error: "Customer not found" });
    }

    const customer = customers.data[0];

    // Create portal session
    const portalSession = await stripe.billingPortal.sessions.create({
      customer: customer.id,
      return_url: returnUrl || `${process.env.FRONTEND_URL}/settings`,
    });

    res.json({ url: portalSession.url });
  } catch (error) {
    console.error("Error creating portal session:", error);
    res.status(500).json({ error: "Failed to create portal session" });
  }
}

/**
 * Get subscription status for a user
 */
export async function getSubscriptionStatus(req: Request, res: Response) {
  try {
    const { userEmail } = req.params;

    const customers = await stripe.customers.list({
      email: userEmail,
      limit: 1,
    });

    if (customers.data.length === 0) {
      return res.json({ status: "no_customer", plan: "free" });
    }

    const customer = customers.data[0];
    const subscriptions = await stripe.subscriptions.list({
      customer: customer.id,
      status: "active",
      limit: 1,
    });

    if (subscriptions.data.length === 0) {
      return res.json({ status: "no_subscription", plan: "free" });
    }

    const subscription = subscriptions.data[0];
    return res.json({
      status: subscription.status,
      plan: "unlimited",
      current_period_end: subscription.current_period_end,
      cancel_at_period_end: subscription.cancel_at_period_end,
    });
  } catch (error) {
    console.error("Error getting subscription status:", error);
    res.status(500).json({ error: "Failed to get subscription status" });
  }
}
