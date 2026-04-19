import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { genre, premise, tone, length } = await req.json();

    const lengthMap: Record<string, string> = {
      short: "Generate a concise 1-2 act story arc with an inciting incident, rising action, climax, and resolution. Include main character arc and key plot beats.",
      medium: "Generate a detailed 3-act story structure with Act 1 (setup & inciting incident), Act 2 (rising action, midpoint, complications), and Act 3 (climax, resolution). Include character arcs, subplots, and key dialogue moments.",
      long: "Generate a comprehensive multi-chapter saga with detailed act breakdowns, character arcs spanning the full story, subplot weaving, world lore reveals, thematic motifs, and chapter-by-chapter beat outline with key scenes and dialogue beats.",
    };

    const prompt = `You are an expert video game narrative designer. Create an immersive game story arc for the following parameters:

**Genre:** ${genre}
**Tone:** ${tone}
**Player Premise:** ${premise}
**Story Length:** ${length}

${lengthMap[length] || lengthMap.medium}

Provide the complete narrative structure with:
- Story title
- Central theme and message
- Act-by-act breakdown with specific scenes and beats
- Main character arc (from status quo → transformation → new equilibrium)
- Key supporting characters and their roles
- Antagonist/macguffin motivation
- Suggested world lore reveals and when they should be unlocked
- End-game narrative payoff and player emotional journey

Format output with clear headings and rich, evocative prose descriptions.`;

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "API key not configured" }, { status: 500 });
    }

    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.85,
        max_tokens: 3000,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      return NextResponse.json({ error: `DeepSeek API error: ${err}` }, { status: response.status });
    }

    const data = await response.json();
    const story = data.choices?.[0]?.message?.content || "No content generated.";

    return NextResponse.json({ story });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
