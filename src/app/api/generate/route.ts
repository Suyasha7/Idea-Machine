import { NextResponse } from "next/server";
import { buildGeminiPrompt } from "@/lib/prompts";
import { IdeaPackage, StudioMode } from "@/types/idea";

const VALID_MODES: StudioMode[] = ["film", "music", "bts"];
const GEMINI_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-3.5-flash",
  "gemini-flash-lite-latest",
  "gemini-flash-latest",
];

interface GeminiPayload {
  titles: { text: string; angle: string }[];
  description: string;
  hashtags: string[];
}

async function callGeminiWithFallback(apiKey: string, prompt: string) {
  let lastError = "Gemini API is temporarily busy. Please try again.";

  for (const model of GEMINI_MODELS) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          temperature: 0.8,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              titles: {
                type: "ARRAY",
                items: {
                  type: "OBJECT",
                  properties: {
                    text: { type: "STRING" },
                    angle: { type: "STRING" },
                  },
                  required: ["text", "angle"],
                },
              },
              description: { type: "STRING" },
              hashtags: {
                type: "ARRAY",
                items: { type: "STRING" },
              },
            },
            required: ["titles", "description", "hashtags"],
          },
        },
      }),
    });

    if (response.ok) {
      const data = await response.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (rawText) {
        return { rawText };
      }
      lastError = "Gemini returned an empty response.";
      continue;
    }

    const errorData = await response.json().catch(() => null);
    lastError =
      errorData?.error?.message ||
      `Gemini API returned status ${response.status}`;

    // Retry on next fallback model for transient capacity/rate-limit/model errors
    if ([404, 429, 500, 503].includes(response.status)) {
      continue;
    }

    // For auth or bad-request errors, stop immediately
    return { error: lastError, status: response.status };
  }

  return { error: lastError, status: 503 };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const topic = typeof body?.topic === "string" ? body.topic.trim() : "";
    const mode: StudioMode = VALID_MODES.includes(body?.mode)
      ? body.mode
      : "film";

    if (!topic) {
      return NextResponse.json(
        { error: "Please enter a video topic first." },
        { status: 400 }
      );
    }

    if (topic.length > 500) {
      return NextResponse.json(
        { error: "Topic is too long. Please keep it under 500 characters." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured on the server." },
        { status: 500 }
      );
    }

    const result = await callGeminiWithFallback(
      apiKey,
      buildGeminiPrompt(mode, topic)
    );

    if ("error" in result) {
      return NextResponse.json(
        { error: result.error },
        { status: result.status === 400 || result.status === 401 || result.status === 403 ? result.status : 502 }
      );
    }

    const parsed: GeminiPayload = JSON.parse(result.rawText);

    const lowerTopic = topic.toLowerCase();
    const blockedTags = new Set(["#themoondevs", "#moondevs", "#aivisualizer"]);

    const hashtags = (parsed.hashtags ?? [])
      .map((tag) => (tag.startsWith("#") ? tag : `#${tag}`))
      .filter((tag) => {
        const normalized = tag.toLowerCase();
        if (!blockedTags.has(normalized)) return true;
        if (normalized === "#aivisualizer" && lowerTopic.includes("visualizer")) {
          return true;
        }
        if (
          (normalized === "#themoondevs" || normalized === "#moondevs") &&
          lowerTopic.includes("moon devs")
        ) {
          return true;
        }
        return false;
      });

    const ideaPackage: IdeaPackage = {
      id: `idea-${Date.now()}`,
      mode,
      topic,
      titles: parsed.titles?.slice(0, 5) ?? [],
      description: parsed.description ?? "",
      hashtags,
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json(ideaPackage);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
