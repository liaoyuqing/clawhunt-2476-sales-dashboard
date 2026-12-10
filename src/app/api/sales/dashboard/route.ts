import { NextResponse } from "next/server";
import { getDashboardPayload } from "@/lib/dashboard-service";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const scopeParam = new URL(request.url).searchParams.get("scope") ?? "self";
  if (scopeParam !== "self" && scopeParam !== "team") {
    return NextResponse.json(
      { error: "unsupported_scope", message: "scope accepts self or team" },
      { status: 400 },
    );
  }

  const payload = await getDashboardPayload(scopeParam);
  return NextResponse.json(payload, {
    headers: { "cache-control": "no-store" },
  });
}

