import { NextResponse } from "next/server";

const RESIN_COST_PER_GRAM   = 0.56;
const RESIN_COST_MULTIPLIER = 2.5;
const MAKING_COST_PERCENT   = 0.10;

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

export async function POST(request) {
  const { hasFrame, shape, length, breadth, thickness } = await request.json();

  try {
    // Call frame-cost and resin-calculate in parallel
    const [frameRes, resinRes] = await Promise.all([
      fetch(`${BASE_URL}/api/frame-cost`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hasFrame, shape, length, breadth }),
      }),
      fetch(`${BASE_URL}/api/resin-calculate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shape, length, breadth, thickness }),
      }),
    ]);

    const { frameCost }  = await frameRes.json();
    const { resinGrams } = await resinRes.json();

    const resinCost  = resinGrams * RESIN_COST_PER_GRAM * RESIN_COST_MULTIPLIER;
    const subtotal   = frameCost + resinCost;
    const makingCost = subtotal * MAKING_COST_PERCENT;
    const totalCost  = parseFloat((subtotal + makingCost).toFixed(2));

    return NextResponse.json({ totalCost });

  } catch (err) {
    console.error("pricing route error:", err.message);
    return NextResponse.json({ error: "Failed to calculate price" }, { status: 500 });
  }
}
