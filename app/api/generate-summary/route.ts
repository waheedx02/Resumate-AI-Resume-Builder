import { NextRequest, NextResponse } from 'next/server';
import { generateProfessionalSummary } from '@/lib/gemini';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { title, experienceLevel, experience, education, skills, tools, languages, wordLimit } =
      body ?? {};

    const summary = await generateProfessionalSummary({
      title,
      experienceLevel,
      experience,
      education,
      skills,
      tools,
      languages,
      wordLimit,
    });

    return NextResponse.json({ summary });
  } catch (err) {
    console.error('generate-summary route error:', err);
    const message = err instanceof Error ? err.message : 'Failed to generate summary';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}