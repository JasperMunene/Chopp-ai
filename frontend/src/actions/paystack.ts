"use server";

import { redirect } from "next/navigation";
import { env } from "~/env";
import { auth } from "~/server/auth";
import { db } from "~/server/db";

// eslint-disable-next-line @typescript-eslint/no-require-imports, @typescript-eslint/no-unsafe-call
const paystack = require('paystack')(env.PAYSTACK_SECRET_KEY);

export type PriceId = "small" | "medium" | "large";

// Paystack amounts in USD cents (for currency: "USD")
const PRICE_AMOUNTS_USD: Record<PriceId, number> = {
  small: 999, // $9.99
  medium: 2499, // $24.99
  large: 6999, // $69.99
};

const CREDIT_AMOUNTS: Record<PriceId, number> = {
  small: 50,
  medium: 150,
  large: 500,
};

export async function createCheckoutSession(priceId: PriceId) {
  const serverSession = await auth();

  if (!serverSession?.user?.id) {
    throw new Error("User not authenticated");
  }

  const user = await db.user.findUniqueOrThrow({
    where: {
      id: serverSession.user.id,
    },
    select: { 
      paystackCustomerId: true,
      email: true,
    },
  });

  if (!user.paystackCustomerId) {
    throw new Error("User has no paystackCustomerId");
  }

  // Initialize in USD only. If USD isn't enabled on the Paystack account,
  // we surface a clear error rather than silently falling back.
  try {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    const transaction = await paystack.transaction.initialize({
      amount: PRICE_AMOUNTS_USD[priceId],
      email: user.email,
      customer: user.paystackCustomerId,
      currency: "USD",
      callback_url: `${env.BASE_URL}/dashboard?success=true`,
      metadata: {
        userId: serverSession.user.id,
        priceId: priceId,
        credits: CREDIT_AMOUNTS[priceId],
        currency: "USD",
      },
    });

    if (!transaction?.data?.authorization_url) {
      const msg = transaction?.message || "No authorization URL returned";
      // Provide an explicit hint if USD is not enabled for the merchant
      if (
        typeof msg === "string" && /unsupported_currency|Currency not supported/i.test(msg)
      ) {
        throw new Error(
          "USD is not enabled on your Paystack account. Enable USD in Dashboard → Settings → Preferences (Supported currencies) or contact Paystack support to activate USD for your business."
        );
      }
      throw new Error(`Paystack API error: ${msg}`);
    }

    // The redirect will throw NEXT_REDIRECT which is expected behavior
    redirect(transaction.data.authorization_url);
  } catch (error) {
    // Allow Next.js redirect exception to bubble
    if (error instanceof Error && error.message.includes("NEXT_REDIRECT")) {
      throw error;
    }
    // Surface clear message upstream
    if (error instanceof Error) {
      throw new Error(`Checkout failed: ${error.message}`);
    }
    throw new Error("Failed to create checkout session");
  }
}

export async function verifyPayment(reference: string) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    const verification = await paystack.transaction.verify(reference);
    
    if (verification.data.status === 'success') {
      const metadata = verification.data.metadata;
      
      // Add credits to user account
      await db.user.update({
        where: { id: metadata.userId },
        data: {
          credits: {
            increment: metadata.credits,
          },
        },
      });

      return { success: true, credits: metadata.credits };
    }
    
    return { success: false, error: "Payment verification failed" };
  } catch (error) {
    console.error("Payment verification error:", error);
    return { success: false, error: "Failed to verify payment" };
  }
}
