import { NextResponse } from "next/server";

// ─── FRAME COST TABLE (inches) ────────────────────────────────────────────────
const FRAME_COSTS = {
  square: [
    { l: 5,  b: 5,  cost: 300 },
    { l: 8,  b: 8,  cost: 320 },
    { l: 10, b: 10, cost: 500 },
    { l: 12, b: 12, cost: 550 },
    { l: 14, b: 14, cost: 600 },
    { l: 15, b: 15, cost: 650 },
    { l: 16, b: 16, cost: 825 },
  ],
  rectangle: [
    { l: 12, b: 6,  cost: 375 },
    { l: 12, b: 9,  cost: 450 },
    { l: 12, b: 10, cost: 475 },
    { l: 16, b: 8,  cost: 490 },
    { l: 20, b: 16, cost: 755 },
    { l: 24, b: 18, cost: 1500 },
  ],
  round: [
    { l: 4,  b: 4,  cost: 850 },
    { l: 6,  b: 6,  cost: 1399 },
    { l: 8,  b: 8,  cost: 2199 },
    { l: 10, b: 10, cost: 2899 },
    { l: 12, b: 12, cost: 3699 },
  ],
};

function getFrameCost(shape, length, breadth) {
  const entries = FRAME_COSTS[shape];
  if (!entries) return 0;
  const b = shape === "round" ? length : breadth;
  const inputArea = length * b;
  let closest = entries[0];
  let minDiff = Infinity;
  for (const e of entries) {
    const diff = Math.abs(e.l * e.b - inputArea);
    if (diff < minDiff) { minDiff = diff; closest = e; }
  }
  return closest.cost;
}

export async function POST(request) {
  const { hasFrame, shape, length, breadth } = await request.json();

  if (!hasFrame) return NextResponse.json({ frameCost: 0 });

  if (!shape || !length) {
    return NextResponse.json({ error: "shape and length are required" }, { status: 400 });
  }

  const frameCost = getFrameCost(shape, parseFloat(length), parseFloat(breadth || length));
  return NextResponse.json({ frameCost });
}
