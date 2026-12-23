import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI } from '@google/genai';

function heuristicAnalyze(text: string) {
  const lower = text.toLowerCase();
  const redFlags: string[] = [];
  let riskScore = 15;
  let scamType = 'Legitimate / Informational Message';
  let isScam = false;

  if (lower.includes('won') || lower.includes('lottery') || lower.includes('kbc') || lower.includes('prize')) {
    riskScore += 65;
    redFlags.push('Claims you won a lottery or prize money without entering any contest.');
    scamType = 'Lottery & Prize Scam';
    isScam = true;
  }
  if (lower.includes('apk') || lower.includes('.apk') || lower.includes('download')) {
    riskScore += 70;
    redFlags.push('Prompts you to download an unknown application file (.apk) directly.');
    scamType = 'Malicious APK / Phishing Link';
    isScam = true;
  }
  if (lower.includes('disconnect') || lower.includes('block') || lower.includes('suspended') || lower.includes('expire')) {
    riskScore += 50;
    redFlags.push('Creates false urgency threatening account blocking or service disconnection.');
    scamType = 'Urgency Impersonation Scam';
    isScam = true;
  }
  if (lower.includes('upi pin') || lower.includes('otp') || lower.includes('cvv')) {
    riskScore += 75;
    redFlags.push('Asks for sensitive security credentials like UPI PIN, OTP, or CVV.');
    scamType = 'OTP & PIN Theft / UPI Scam';
    isScam = true;
  }
  if (lower.includes('arrest') || lower.includes('cbi') || lower.includes('police') || lower.includes('customs')) {
    riskScore += 80;
    redFlags.push('Threatens legal action or digital arrest via video call.');
    scamType = 'Digital Arrest & Authority Impersonation';
    isScam = true;
  }

  if (riskScore > 50) isScam = true;

  const summary = isScam 
    ? `Security analysis indicates this message contains high-risk fraud indicators typically associated with ${scamType}.`
    : `Security analysis found no prominent scam red flags in this text. However, always remain vigilant.`;

  const recommendedAction = isScam
    ? 'Do not click any links, do not download APK files, and never share OTP or PIN. Report to National Cyber Crime Helpline 1930 if money was lost.'
    : 'This message appears normal. If unsure of the sender, verify directly through official banking apps or customer care.';

  return { isScam, riskScore: Math.min(riskScore, 95), scamType, redFlags, summary, recommendedAction };
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { text } = req.body;
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.status(400).json({ error: 'Please provide text, message, or link to analyze.' });
    }

    if (!process.env.GEMINI_API_KEY) {
      const fallback = heuristicAnalyze(text);
      return res.json({
        ...fallback,
        apiKeyWarning: 'Gemini API key is not configured. Results generated using local security heuristics.'
      });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const systemInstruction = `You are an expert Indian cybersecurity and digital fraud prevention analyst. 
Analyze the provided user text, message, SMS, email, or URL for signs of online scam, fraud, phishing, UPI traps, fake customer care, or digital arrest tactics.
Provide a rigorous assessment in valid JSON format matching the requested schema.`;

    const prompt = `Analyze this message/link for fraud:\n"${text}"`;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: prompt,
      system_instruction: systemInstruction,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            isScam: { type: 'boolean', description: 'True if it is likely a scam or malicious, false if safe/legitimate' },
            riskScore: { type: 'number', description: 'Risk score from 0 (completely safe) to 100 (extreme danger / definite scam)' },
            scamType: { type: 'string', description: 'Category of scam or safety status' },
            redFlags: { type: 'array', items: { type: 'string' } },
            summary: { type: 'string', description: 'Clear explanation' },
            recommendedAction: { type: 'string', description: 'Exact safe steps' }
          },
          required: ['isScam', 'riskScore', 'scamType', 'redFlags', 'summary', 'recommendedAction']
        }
      }
    });

    const rawJson = interaction.output_text?.trim() || '{}';
    const result = JSON.parse(rawJson);
    return res.json(result);
  } catch (err: any) {
    const errMsg = err?.message || String(err);
    if (!errMsg.includes('leaked') && !errMsg.includes('403')) {
      console.error('Error in /api/check-scam serverless function:', err);
    }
    const fallback = heuristicAnalyze(req.body?.text || '');
    return res.json({
      ...fallback,
      apiKeyWarning: 'Note: Gemini API key encountered an issue. Results generated using local security heuristics.'
    });
  }
}
