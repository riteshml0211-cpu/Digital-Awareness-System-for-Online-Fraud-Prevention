import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI } from '@google/genai';

function heuristicChatReply(userMessage: string, lang: 'en' | 'kn'): string {
  const lower = userMessage.toLowerCase();
  if (lower.includes('otp') || lower.includes('pin') || lower.includes('cvv')) {
    return lang === 'kn'
      ? 'ಯಾರೇ ಕೇಳಿದರೂ ನಿಮ್ಮ OTP, PIN ಅಥವಾ CVV ಅನ್ನು ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿಗಳು ಅಥವಾ ಪೊಲೀಸರು ಎಂದಿಗೂ ಫೋನ್‌ನಲ್ಲಿ OTP ಕೇಳುವುದಿಲ್ಲ.'
      : 'Never share your OTP, PIN, or CVV with anyone under any circumstance. Bank staff and police will never ask for your confidential codes over the phone.';
  }
  if (lower.includes('cbi') || lower.includes('arrest') || lower.includes('police')) {
    return lang === 'kn'
      ? 'ಪೊಲೀಸರು ಅಥವಾ CBI ಅಧಿಕಾರಿಗಳು ಎಂದಿಗೂ ವೀಡಿಯೊ ಕರೆ ಮೂಲಕ (ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್) ಬಂಧನ ವಿಚಾರಣೆ ನಡೆಸುವುದು ಇಲ್ಲ. ಇದು ನಕಲಿ ವಂಚನೆ. ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ.'
      : 'Indian police and courts never conduct arrests or interrogations over video calls ("digital arrest"). This is 100% a scam. Disconnect immediately and call 1930.';
  }
  if (lower.includes('1930') || lower.includes('helpline') || lower.includes('report')) {
    return lang === 'kn'
      ? 'ಸೈಬರ್ ವಂಚನೆ ನಡೆದರೆ ಮೊದಲ 30 ನಿಮಿಷಗಳಲ್ಲಿ (Golden Hour) ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ.'
      : 'If you fall victim to cyber fraud, dial 1930 immediately within the first 30 minutes (Golden Hour) and report at cybercrime.gov.in.';
  }
  return lang === 'kn'
    ? 'ನಮಸ್ಕಾರ! ಸೈಬರ್ ಶೀಲ್ಡ್ ಅಸಿಸ್ಟೆಂಟ್ ಇಲ್ಲಿದೆ. ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರಿಸಲು ಸಿದ್ಧವಾಗಿದ್ದೇವೆ. ಯಾವುದೇ ಶಂಕಿತ ಸಂದೇಶ ಅಥವಾ ವಂಚನೆಯ ಬಗ್ಗೆ ತಿಳಿಯಲು ಮೇಲಿನ "AI ಸ್ಕಾನ್ ಪರೀಕ್ಷಕ" ಬಳಸಿ ಅಥವಾ ತುರ್ತು ಸಂದರ್ಭದಲ್ಲಿ 1930 ಗೆ ಕರೆ ಮಾಡಿ.'
    : 'Hello! Cyber Shield Assistant is ready to help. To check any suspicious message or link, use our AI Scam Checker above. For immediate reporting, dial National Cyber Crime Helpline 1930.';
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { messages, lang } = req.body;
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Please provide messages array.' });
    }

    const lastUserMsg = messages.filter((m: any) => m.role === 'user').pop()?.content || '';

    if (!process.env.GEMINI_API_KEY) {
      return res.json({ reply: heuristicChatReply(lastUserMsg, lang || 'en') });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const systemInstruction = `You are Cyber Shield Assistant, an expert, reassuring, and helpful Indian cybersecurity and fraud prevention advisor for community residents in Bagalkot and across India. 
Respond in plain, jargon-free language. 
If lang is 'kn', respond in clear, warm Kannada (ಕನ್ನಡ). Otherwise respond in English.
Keep answers concise, direct, and actionable (under 4 sentences when possible). Always emphasize calling 1930 or visiting cybercrime.gov.in if financial fraud occurred.`;

    const formattedInput = messages.map((m: any) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`).join('\n') + '\nAssistant:';

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: formattedInput,
      system_instruction: systemInstruction,
      store: false,
    });

    const reply = interaction.output_text?.trim() || (lang === 'kn' ? 'ಕ್ಷಮಿಸಿ, ಉತ್ತರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. 1930 ಗೆ ಕರೆ ಮಾಡಿ.' : 'Sorry, I could not generate a response. Please call 1930 for help.');
    return res.json({ reply });
  } catch (err: any) {
    const errMsg = err?.message || String(err);
    if (!errMsg.includes('leaked') && !errMsg.includes('403')) {
      console.error('Error in /api/chat serverless function:', err);
    }
    const lastUserMsg = req.body.messages?.filter((m: any) => m.role === 'user').pop()?.content || '';
    const fallbackReply = heuristicChatReply(lastUserMsg, req.body?.lang || 'en');
    return res.json({ reply: fallbackReply });
  }
}
