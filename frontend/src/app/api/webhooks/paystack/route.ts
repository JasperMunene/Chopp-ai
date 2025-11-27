import { type NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import crypto from "crypto";
import { env } from "~/env";
import { db } from "~/server/db";

// Paystack webhook event types
interface PaystackWebhookEvent {
  event: string;
  data: {
    id: number;
    domain: string;
    status: string;
    reference: string;
    amount: number;
    message: string | null;
    gateway_response: string;
    paid_at: string;
    created_at: string;
    channel: string;
    currency: string;
    ip_address: string;
    metadata: {
      userId: string;
      priceId: string;
      credits: number;
    };
    customer: {
      id: number;
      first_name: string | null;
      last_name: string | null;
      email: string;
      customer_code: string;
      phone: string | null;
      metadata: Record<string, unknown>;
    };
  };
}

function verifyPaystackSignature(payload: string, signature: string): boolean {
  const hash = crypto
    .createHmac("sha512", env.PAYSTACK_SECRET_KEY)
    .update(payload, "utf8")
    .digest("hex");
  
  return hash === signature;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const headersList = await headers();
    const signature = headersList.get("x-paystack-signature");

    if (!signature) {
      console.error("No Paystack signature found");
      return NextResponse.json({ error: "No signature" }, { status: 400 });
    }

    // Verify the webhook signature
    if (!verifyPaystackSignature(body, signature)) {
      console.error("Invalid Paystack signature");
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const event: PaystackWebhookEvent = JSON.parse(body);
    
    console.log("Paystack webhook received:", event.event);

    // Handle successful payment
    if (event.event === "charge.success") {
      const { data } = event;
      
      if (data.status === "success" && data.metadata) {
        const { userId, credits } = data.metadata;
        
        try {
          // Add credits to user account
          const updatedUser = await db.user.update({
            where: { id: userId },
            data: {
              credits: {
                increment: Number(credits),
              },
            },
            select: {
              id: true,
              credits: true,
              email: true,
            },
          });

          console.log(
            `Added ${credits} credits to user ${updatedUser.email}. New balance: ${updatedUser.credits}`
          );

          // Optionally, you can create a payment record for tracking
          // await db.payment.create({
          //   data: {
          //     userId: userId,
          //     amount: data.amount,
          //     currency: data.currency,
          //     reference: data.reference,
          //     status: "completed",
          //     provider: "paystack",
          //     metadata: data.metadata,
          //   },
          // });

        } catch (dbError) {
          console.error("Database error processing payment:", dbError);
          return NextResponse.json(
            { error: "Database error" },
            { status: 500 }
          );
        }
      }
    }

    // Handle failed payment
    if (event.event === "charge.failed") {
      console.log("Payment failed:", event.data.reference);
      // You can add logic here to handle failed payments
      // e.g., send notification to user, log for analytics, etc.
    }

    // Handle other events as needed
    // charge.dispute.create, charge.dispute.remind, subscription.create, etc.

    return NextResponse.json({ received: true });
    
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 }
    );
  }
}

// Only allow POST requests
export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
