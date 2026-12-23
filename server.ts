import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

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

async function startServer() {
  const app = express();
  app.use(express.json());

  const PORT = Number(process.env.PORT) || 3000;

  // Initialize GoogleGenAI client server-side
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  // API endpoint for AI Scam Message & Link Inspector
  app.post('/api/check-scam', async (req, res) => {
    try {
      const { text } = req.body;
      if (!text || typeof text !== 'string' || text.trim().length === 0) {
        return res.status(400).json({ error: 'Please provide text, message, or link to analyze.' });
      }

      if (!process.env.GEMINI_API_KEY) {
        // Fallback to local heuristic analysis if no key
        const fallback = heuristicAnalyze(text);
        return res.json({
          ...fallback,
          apiKeyWarning: 'Gemini API key is not configured. Results generated using local security heuristics. Configure your API key in Settings > Secrets for AI-powered analysis.'
        });
      }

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
              scamType: { type: 'string', description: 'Category of scam or safety status (e.g. UPI QR Scam, Phishing Link, Fake Customer Care, Digital Arrest, Legitimate Message)' },
              redFlags: { 
                type: 'array', 
                items: { type: 'string' }, 
                description: 'List of specific suspicious red flags or security cues identified in the text' 
              },
              summary: { type: 'string', description: 'Clear, plain-language explanation of why this is dangerous or safe' },
              recommendedAction: { type: 'string', description: 'Exact safe steps the user should take immediately' }
            },
            required: ['isScam', 'riskScore', 'scamType', 'redFlags', 'summary', 'recommendedAction']
          }
        }
      });

      const rawJson = interaction.output_text?.trim() || '{}';
      const result = JSON.parse(rawJson);
      res.json(result);
    } catch (err: any) {
      const errMsg = err?.message || String(err);
      if (errMsg.includes('leaked') || errMsg.includes('403') || errMsg.includes('permission_denied')) {
        console.log('Notice: Gemini API key reported as leaked/invalid. Using local security heuristic fallback.');
      } else {
        console.error('Error in /api/check-scam (falling back to heuristic analysis):', err);
      }
      // Graceful fallback to heuristic analysis so app never fails on 403 / leaked key / network error
      const fallback = heuristicAnalyze(req.body.text);
      res.json({
        ...fallback,
        apiKeyWarning: 'Note: Gemini API key encountered an issue (such as invalid or leaked status). Results generated using local security heuristics. Please check your API key in Settings > Secrets.'
      });
    }
  });

  // API endpoint for Cyber Shield Assistant Chatbot
  app.post('/api/chat', async (req, res) => {
    try {
      const { messages, lang } = req.body;
      if (!messages || !Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ error: 'Please provide messages array.' });
      }

      if (!process.env.GEMINI_API_KEY) {
        const lastUserMsg = messages.filter((m: any) => m.role === 'user').pop()?.content || '';
        return res.json({ reply: heuristicChatReply(lastUserMsg, lang || 'en') });
      }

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
      res.json({ reply });
    } catch (err: any) {
      const errMsg = err?.message || String(err);
      if (errMsg.includes('leaked') || errMsg.includes('403') || errMsg.includes('permission_denied')) {
        console.log('Notice: Gemini API key reported as leaked/invalid in /api/chat. Using heuristic chatbot fallback.');
      } else {
        console.error('Error in /api/chat (falling back to heuristic reply):', err);
      }
      const lastUserMsg = req.body.messages?.filter((m: any) => m.role === 'user').pop()?.content || '';
      const fallbackReply = heuristicChatReply(lastUserMsg, req.body.lang || 'en');
      res.json({ reply: fallbackReply });
    }
  });

  // Vite middleware setup for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
