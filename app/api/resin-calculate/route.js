import { NextResponse } from "next/server";

const RESIN_SHAPE_FACTOR   = { round: 0.92, rectangle: 1.00, square: 1.00 };
const RESIN_DENSITY_G_PER_ML = 1.1; // epoxy resin ~1.1 g/ml

const inToCm = (v) => parseFloat(v) * 2.54; // inches → cm
const mmToCm = (v) => parseFloat(v) / 10;   // mm → cm

function calculateResin(shape, length, breadth, thickness) {
  const t = mmToCm(thickness);
  let volumeCm3 = 0;

  if (shape === "round") {
    const r = inToCm(length) / 2;
    volumeCm3 = Math.PI * r * r * t;
  } else {
    volumeCm3 = inToCm(length) * inToCm(breadth) * t;
  }

  const factor   = RESIN_SHAPE_FACTOR[shape] || 1.0;
  const resinMl  = Math.ceil(volumeCm3 * factor);
  const resinGrams = resinMl * RESIN_DENSITY_G_PER_ML;
  return { resinMl, resinGrams };
}

export async function POST(request) {
  const { shape, length, breadth, thickness } = await request.json();

  if (!shape || !length || !thickness) {
    return NextResponse.json({ error: "shape, length and thickness are required" }, { status: 400 });
  }
  if (shape !== "round" && !breadth) {
    return NextResponse.json({ error: "breadth is required for rectangle and square" }, { status: 400 });
  }

  const result = calculateResin(shape, length, breadth, thickness);
  return NextResponse.json(result);
}
