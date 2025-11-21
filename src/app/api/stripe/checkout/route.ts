import { stripe } from "@/lib/stripe";
import { auth, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST() {
  try {
    const { userId } = await auth();
    const user = await currentUser();

    if (!userId || !user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    // Create a Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Orkestra Pro Plan",
              description: "Unlimited associations, advanced finance, and AI features.",
            },
            unit_amount: 4900, // $49.00
            recurring: {
              interval: "month",
            },
          },
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${process.env.NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL}/billing?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL}/billing?canceled=true`,
      customer_email: user.emailAddresses[0].emailAddress,
      metadata: {
        userId: userId,
      },
    });

    return NextResponse.redirect(session.url!);
  } catch (error) {
    console.error("[STRIPE_CHECKOUT]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}