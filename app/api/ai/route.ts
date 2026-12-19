import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is not configured. Add GEMINI_API_KEY to .env.local and restart the development server." },
        { status: 503 }
      );
    }

    const body = await request.json();
    const question = typeof body.question === "string" ? body.question.trim() : "";
    if (!question || question.length > 1500) {
      return NextResponse.json({ error: "Enter a question of up to 1,500 characters." }, { status: 400 });
    }

    const businessData = JSON.stringify(body.businessData ?? {}).slice(0, 12000);
    const prompt = `You are Pulse AI, a careful business analytics assistant. Answer in clear, simple language. Use only the business data provided for factual claims. If the data does not support a conclusion, say so. Clearly label suggestions as suggestions. Do not claim to have accessed live systems.\n\nBusiness data:\n${businessData}\n\nUser question:\n${question}`;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }] }),
        cache: "no-store"
      }
    );

    const result = await response.json();
    if (!response.ok) {
      const message = result?.error?.message || "The AI provider returned an error.";
      return NextResponse.json({ error: message }, { status: response.status });
    }
    const answer = result?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || "").join("").trim();
    if (!answer) return NextResponse.json({ error: "The AI provider returned an empty response. Please try again." }, { status: 502 });
    return NextResponse.json({ answer });
  } catch {
    return NextResponse.json({ error: "Unable to process the request. Check your connection and try again." }, { status: 500 });
  }
}
