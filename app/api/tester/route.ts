import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** The closed testing period has ended and all tester signup endpoints are retired. */
export async function POST() {
  return NextResponse.json({ error: "closed-test-ended" }, { status: 410 });
}
