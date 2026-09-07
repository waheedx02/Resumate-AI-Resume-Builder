import { GoogleGenAI } from '@google/genai';
import type { Experience, Education } from '@/types/resume';

// Requires GEMINI_API_KEY in .env.local (server-side only — never expose
// this to the client). Get one from Google AI Studio.
const apiKey = process.env.GEMINI_API_KEY;

// Lazily created so a missing key doesn't crash the whole app at import
// time — it only throws when a summary is actually requested.
let client: GoogleGenAI | null = null;
function getClient(): GoogleGenAI {
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not set. Add it to .env.local (see Google AI Studio for a key).'
    );
  }
  if (!client) {
    client = new GoogleGenAI({ apiKey });
  }
  return client;
}

export interface SummaryPromptInput {
  title?: string;
  experienceLevel?: string;
  experience?: Experience[];
  education?: Education[];
  skills?: string[];
  tools?: string[];
  languages?: string[];
  wordLimit?: number;
}

function buildPrompt(input: SummaryPromptInput): string {
  const {
    title,
    experienceLevel,
    experience = [],
    education = [],
    skills = [],
    tools = [],
    languages = [],
    wordLimit = 45,
  } = input;

  const experienceLines = experience
    .map((exp) => `- ${exp.role} at ${exp.company} (${exp.startDate}–${exp.endDate}): ${exp.description}`)
    .join('\n');

  const educationLines = education
    .map((edu) => `- ${edu.degree}, ${edu.institution} (${edu.startDate}–${edu.endDate})`)
    .join('\n');

  const isFresher = experienceLevel === 'Fresher' || experience.length === 0;

  return `You are writing a professional resume summary (the "About Me" section at the top of a resume).

Candidate details:
- Target role / title: ${title || 'Not specified'}
- Total experience: ${experienceLevel || 'Not specified'}
- Skills: ${skills.join(', ') || 'None listed'}
- Tools/technologies: ${tools.join(', ') || 'None listed'}
- Languages: ${languages.join(', ') || 'None listed'}

Work experience:
${experienceLines || 'None — this candidate is a fresher/entry-level candidate.'}

Education:
${educationLines || 'None listed'}

Instructions:
- Write exactly ONE paragraph, no line breaks, no bullet points, no markdown.
- Strict hard limit: no more than ${wordLimit} words. Fewer is fine; going over is not acceptable.
- Third-person implied but no pronouns needed (resume-style, e.g. "Product designer with...", not "I am a product designer").
- ${isFresher
      ? 'This candidate has little or no professional experience. Do NOT invent or imply experience they do not have. Instead, highlight their education, skills, and potential.'
      : 'Reflect their actual seniority — do not exaggerate beyond what is listed.'}
- Make it ATS-friendly: use plain, keyword-relevant language (skills/tools mentioned above) rather than vague adjectives.
- Return ONLY the summary text. No preamble, no quotation marks, no explanation.`;
}

export async function generateProfessionalSummary(input: SummaryPromptInput): Promise<string> {
  const ai = getClient();
  const prompt = buildPrompt(input);

  // "gemini-flash-latest" tracks the current fast-tier model rather than
  // pinning a version that may be retired later — swap for a pinned model
  // id (e.g. "gemini-2.5-flash") if you need reproducible output.
  const response = await ai.models.generateContent({
    model: 'gemini-flash-latest',
    contents: prompt,
  });

  const text = response.text ?? '';
  return text.trim();
}