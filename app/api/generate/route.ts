import { NextResponse } from "next/server";
import { generateResearch } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const research = await generateResearch(body);
    return NextResponse.json({ success: true, research });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
