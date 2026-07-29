import { NextResponse } from "next/server";

const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "CTO at Vercel",
    avatar: "SC",
    quote: "Acme cut our deployment time by 60%. It's the backbone of our entire workflow.",
  },
  {
    id: 2,
    name: "Marcus Rivera",
    role: "Lead Engineer at Stripe",
    avatar: "MR",
    quote: "The DX is unmatched. Our team onboarded in a day and shipped in a week.",
  },
  {
    id: 3,
    name: "Priya Nair",
    role: "Founder at Linear",
    avatar: "PN",
    quote: "We replaced three tools with Acme. Cleaner stack, happier engineers.",
  },
];

export async function GET() {
  return NextResponse.json(testimonials);
}
