import { NextResponse } from "next/server";
import { geoAiEnabled } from "@/lib/careerServices";

function unavailable() {
  return NextResponse.json(
    { success: false, error: "Global policy news is temporarily unavailable. Please try again later." },
    { status: 503 },
  );
}

export async function POST(req) {
  if (!geoAiEnabled) {
    return NextResponse.json({ success: false, error: "Policy news is paused." }, { status: 503 });
  }

  const base = (process.env.GEO_DATA_API_URL || process.env.NEXT_PUBLIC_GEO_DATA_API_URL)
    ?.trim().replace(/\/+$/, "");
  if (!base) return unavailable();

  try {
    const payload = await req.json().catch(() => ({}));
    const upstream = await fetch(`${base}/gdelt/news`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(30000),
    });

    if (!upstream.ok && upstream.status !== 400) return unavailable();
    return NextResponse.json(await upstream.json(), { status: upstream.status });
  } catch {
    return unavailable();
  }
}
