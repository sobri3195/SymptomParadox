import { GoogleGenerativeAI } from '@google/generative-ai';
import type { Handler, HandlerEvent } from '@netlify/functions';

interface PatientInput {
  subjectiveText: string;
  symptoms: Array<{ name: string; severity: number }>;
  timeline: Array<{ date: string; event: string; type: string }>;
  objectiveSummary: string;
  structuredFindings: {
    vitals?: Record<string, string>;
    labs?: Array<{ name: string; value: string; unit: string; reference: string }>;
    imaging?: string;
  };
}

interface AnalysisResult {
  contradictionScore: number;
  confidence: number;
  contradictionTypes: Array<{
    type: string;
    severity: 'low' | 'medium' | 'high';
    description: string;
    evidence: {
      subjective: string[];
      objective: string[];
    };
  }>;
  biasFlags: Array<{
    biasType: string;
    description: string;
    suggestion: string;
  }>;
  nextQuestions: string[];
  psychosomaticSignals: string[];
  explanations: string[];
  limitations: string[];
}

const handler: Handler = async (event: HandlerEvent) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      console.error('GEMINI_API_KEY not found');
      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'API key not configured' }),
      };
    }

    const patientInput: PatientInput = JSON.parse(event.body || '{}');

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = buildAnalysisPrompt(patientInput);

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const analysisResult = parseGeminiResponse(text);

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(analysisResult),
    };
  } catch (error) {
    console.error('Analysis error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: 'Analysis failed',
        message: error instanceof Error ? error.message : 'Unknown error',
      }),
    };
  }
};

function buildAnalysisPrompt(input: PatientInput): string {
  const symptomsText = input.symptoms
    .map(s => `- ${s.name}: ${s.severity}/10`)
    .join('\n');

  const timelineText = input.timeline
    .map(t => `- ${t.date}: ${t.event} (${t.type})`)
    .join('\n');

  const vitalsText = input.structuredFindings.vitals
    ? Object.entries(input.structuredFindings.vitals)
        .filter(([_, v]) => v)
        .map(([k, v]) => `${k}: ${v}`)
        .join(', ')
    : 'None recorded';

  const labsText = input.structuredFindings.labs?.length
    ? input.structuredFindings.labs
        .map(l => `${l.name}: ${l.value} ${l.unit} (ref: ${l.reference})`)
        .join('\n')
    : 'None recorded';

  return `You are a clinical decision support AI analyzing potential contradictions between subjective patient reports and objective clinical findings.

IMPORTANT INSTRUCTIONS:
- You must NOT diagnose, prescribe, or provide medical treatment recommendations
- Focus on identifying contradictions, inconsistencies, and patterns
- Suggest areas for further investigation only
- Use non-judgmental language, especially for psychosomatic considerations
- Provide confidence levels and acknowledge limitations

PATIENT DATA:

Subjective Narrative:
${input.subjectiveText}

Symptom Severity Ratings:
${symptomsText || 'None recorded'}

Timeline:
${timelineText || 'No timeline provided'}

Objective Exam Summary:
${input.objectiveSummary}

Vital Signs:
${vitalsText}

Laboratory Results:
${labsText}

Imaging:
${input.structuredFindings.imaging || 'None recorded'}

ANALYSIS TASK:

1. Calculate a Contradiction Score (0-100) representing the degree of mismatch between subjective complaints and objective findings.

2. Identify specific contradiction types (e.g., "Severity-Finding Mismatch", "Timeline Inconsistency", "Functional Impact vs Exam Discordance")

3. Flag potential cognitive biases (anchoring, confirmation bias, premature closure, etc.)

4. Suggest non-diagnostic next questions for the clinician to explore

5. If appropriate, note potential psychosomatic pattern signals (stress mentions, multiple vague symptoms, normal extensive workup) in a respectful, non-judgmental way

6. Provide explanations for your findings

7. State limitations of the analysis

RESPONSE FORMAT (JSON):
{
  "contradictionScore": <number 0-100>,
  "confidence": <number 0-100>,
  "contradictionTypes": [
    {
      "type": "<contradiction type name>",
      "severity": "low|medium|high",
      "description": "<explanation>",
      "evidence": {
        "subjective": ["<quote 1>", "<quote 2>"],
        "objective": ["<finding 1>", "<finding 2>"]
      }
    }
  ],
  "biasFlags": [
    {
      "biasType": "<bias name>",
      "description": "<why this bias might be present>",
      "suggestion": "<how to mitigate>"
    }
  ],
  "nextQuestions": ["<question 1>", "<question 2>"],
  "psychosomaticSignals": ["<signal 1>", "<signal 2>"],
  "explanations": ["<insight 1>", "<insight 2>"],
  "limitations": ["<limitation 1>", "<limitation 2>"]
}

Respond ONLY with valid JSON. No markdown, no explanation outside JSON.`;
}

function parseGeminiResponse(text: string): AnalysisResult {
  try {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON found in response');
    }

    const parsed = JSON.parse(jsonMatch[0]);
    
    return {
      contradictionScore: Math.min(100, Math.max(0, parsed.contradictionScore || 0)),
      confidence: Math.min(100, Math.max(0, parsed.confidence || 75)),
      contradictionTypes: Array.isArray(parsed.contradictionTypes) ? parsed.contradictionTypes : [],
      biasFlags: Array.isArray(parsed.biasFlags) ? parsed.biasFlags : [],
      nextQuestions: Array.isArray(parsed.nextQuestions) ? parsed.nextQuestions : [],
      psychosomaticSignals: Array.isArray(parsed.psychosomaticSignals) ? parsed.psychosomaticSignals : [],
      explanations: Array.isArray(parsed.explanations) ? parsed.explanations : [],
      limitations: Array.isArray(parsed.limitations) ? parsed.limitations : [],
    };
  } catch (error) {
    console.error('Failed to parse Gemini response:', error);
    console.error('Raw response:', text);
    
    return {
      contradictionScore: 50,
      confidence: 50,
      contradictionTypes: [
        {
          type: 'Analysis Error',
          severity: 'medium',
          description: 'Unable to complete full analysis due to parsing error',
          evidence: {
            subjective: [],
            objective: [],
          },
        },
      ],
      biasFlags: [],
      nextQuestions: ['Consider manual review of the case'],
      psychosomaticSignals: [],
      explanations: ['Analysis system encountered an error'],
      limitations: ['Full AI analysis could not be completed', 'Manual clinical review recommended'],
    };
  }
}

export { handler };
