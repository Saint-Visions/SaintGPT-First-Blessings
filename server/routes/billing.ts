import express from "express";
import {
  createCheckoutSession,
  handleWebhook,
  createPortalSession,
  getSubscriptionStatus,
} from "./stripe";

const router = express.Router();

// Middleware to parse raw body for webhooks
router.use("/webhook", express.raw({ type: "application/json" }));

// Stripe routes
router.post("/create-checkout-session", createCheckoutSession);
router.post("/webhook", handleWebhook);
router.post("/create-portal-session", createPortalSession);
router.get("/subscription-status/:userEmail", getSubscriptionStatus);

export default router;
