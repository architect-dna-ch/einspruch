import { stripe, allow, clientIp } from "@/app/lib/guard";

export async function POST(req: Request) {
  if (!allow(`checkout:${clientIp(req)}`, 10, 3_600_000)) return Response.json({ error: "rate_limited" }, { status: 429 });
  const session = await stripe().checkout.sessions.create({
    // no fixed list: Checkout shows what is switched on in the Stripe dashboard (card, TWINT, Apple/Google Pay)
    mode: "payment",
    currency: "chf",
    line_items: [
      {
        price_data: {
          currency: "chf",
          product_data: { name: "Einspruch Premium — 10 Briefe" },
          unit_amount: 490,
        },
        quantity: 1,
      },
    ],
    metadata: { product: "einspruch_premium" },
    success_url: `${process.env.NEXT_PUBLIC_URL}?payment=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_URL}?payment=cancelled`,
  });

  return Response.json({ url: session.url });
}
