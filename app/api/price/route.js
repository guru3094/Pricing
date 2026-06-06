import { NextResponse } from "next/server";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

const VALID_SHAPES = ["round", "rectangle", "square"];

function validate({ hasFrame, shape, length, breadth, thickness }) {
  const errors = [];
  if (typeof hasFrame !== "boolean")          errors.push("hasFrame must be true or false");
  if (!VALID_SHAPES.includes(shape))          errors.push("shape must be round, rectangle or square");
  if (!length || isNaN(length) || +length <= 0) errors.push("length must be a positive number");
  if (shape !== "round" && (!breadth || isNaN(breadth) || +breadth <= 0))
                                              errors.push("breadth is required for rectangle and square");
  if (!thickness || isNaN(thickness) || +thickness <= 0) errors.push("thickness must be a positive number");
  return errors;
}

export async function POST(request) {
  const body = await request.json();
  const { hasFrame, shape, length, breadth, thickness } = body;

  // Validate
  const errors = validate(body);
  if (errors.length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  try {
    const res = await fetch(`${BASE_URL}/api/pricing`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ hasFrame, shape, length, breadth, thickness }),
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });

  } catch (err) {
    console.error("api-gateway error:", err.message);
    return NextResponse.json({ error: "Service unavailable" }, { status: 502 });
  }
}
