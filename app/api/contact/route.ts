import { NextResponse } from "next/server";

// This server route is deprecated.
// Web3Forms requires client-side browser submissions to bypass Cloudflare.
// Form requests are routed directly client-side from ContactSection.tsx.
export async function GET() {
  return NextResponse.json({
    status: "deprecated",
    message: "Forms are routed directly client-side to api.web3forms.com.",
  });
}
