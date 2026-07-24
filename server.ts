import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  app.post("/api/generate", async (req, res) => {
    try {
      const {
        customerName,
        customerIssue,
        productName,
        orderNumber,
        issueType,
        tone,
        replyLength,
        language,
        customPrompt
      } = req.body;

      const apiKey = process.env.GEMINI_API_KEY;

      if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "") {
        const ai = new GoogleGenAI({
          apiKey: apiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            },
          },
        });

        const systemInstruction = `You are an expert customer support engineer at a leading global tech company. 
Write a highly professional, empathetic, and effective customer support response in ${language === 'Urdu' ? 'Urdu' : 'English'}.
Tone: ${tone || 'Professional'}.
Length guidance: ${replyLength === 'Short' ? 'Concise and direct under 100 words.' : replyLength === 'Detailed' ? 'Thorough with step-by-step resolution, key details, and comprehensive guidance.' : 'Standard medium response around 150 words.'}

Structure the response naturally with:
- Warm Greeting with customer's name
- Empathetic acknowledgment of the issue
- Clear action plan or direct solution addressing their specific issue
- Clear next steps
- Professional sign-off`;

        const promptText = customPrompt || `
Customer Name: ${customerName || 'Valued Customer'}
Customer Issue: ${customerIssue || 'General query'}
Product Name: ${productName || 'Product'}
Order Number: ${orderNumber || 'N/A'}
Issue Type: ${issueType || 'General Inquiry'}
Tone: ${tone || 'Professional'}
Language: ${language || 'English'}

Write a complete customer support response addressing the customer issue directly.
`;

        const response = await ai.models.generateContent({
          model: "gemini-3.6-flash",
          contents: promptText,
          config: {
            systemInstruction: systemInstruction,
            temperature: 0.7,
          }
        });

        const generatedText = response.text || "Thank you for contacting customer support.";
        return res.json({ success: true, response: generatedText });
      } else {
        // Fallback generator when key is not set or default placeholder
        const fallback = generateFallbackResponse({
          customerName,
          customerIssue,
          productName,
          orderNumber,
          issueType,
          tone,
          replyLength,
          language
        });
        return res.json({ success: true, response: fallback, source: 'smart_fallback' });
      }
    } catch (error: any) {
      console.error("Error generating support response:", error);
      const fallback = generateFallbackResponse(req.body);
      return res.json({ success: true, response: fallback, isFallback: true, error: error?.message || 'Generation error' });
    }
  });

  // Vite middleware in dev mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

function generateFallbackResponse(data: any): string {
  const name = data?.customerName || 'Valued Customer';
  const issue = data?.customerIssue || 'your recent query';
  const product = data?.productName ? ` regarding ${data.productName}` : '';
  const order = data?.orderNumber ? ` (Order #${data.orderNumber})` : '';
  const tone = data?.tone || 'Professional';
  const lang = data?.language || 'English';

  if (lang === 'Urdu') {
    return `محترم/محترمہ ${name}،\n\nہم سے رابطہ کرنے کا آپ کا بہت شکریہ۔ ہمیں آپ کے مسئلہ (${issue}${product}) پر دلی افسوس ہے۔\n\nہم نے آپ کے ارڈر ${order || ''} کا باقاعدہ جائزہ شروع کر دیا ہے اور ہماری ایکسپرٹ ٹیم ترجیحی بنیادوں پر اس کا مکمل اور مناسب حل تیار کر رہی ہے۔\n\nاگر آپ کا کوئی اور سوال یا ہنگامی تبصرہ ہو تو بلا جھجھک اس پیغام کا براہِ راست جواب دیں۔\n\nآپ کا خیر خواہ،\nکسٹمر سپورٹ کئیر ٹیم`;
  }

  const greetings: Record<string, string> = {
    Friendly: `Hi ${name}! 😊`,
    Formal: `Dear ${name},`,
    Empathetic: `Dear ${name},`,
    Professional: `Hello ${name},`
  };

  const acknowledgments: Record<string, string> = {
    Friendly: `Thanks for reaching out to us about ${issue}${product}! We're on it and happy to help you out.`,
    Formal: `Thank you for contacting Customer Support regarding ${issue}${product}${order}. We appreciate you bringing this matter to our immediate attention.`,
    Empathetic: `I sincerely apologize for the frustration caused by ${issue}${product}${order}. I completely understand how critical this is for you, and I am personally taking action to ensure this is resolved right away.`,
    Professional: `Thank you for reaching out regarding ${issue}${product}${order}. We are actively examining your ticket details.`
  };

  const solutions: Record<string, string> = {
    'Refund': `I have processed your refund request for ${order || 'your transaction'}. You should see the credit reflected in your original payment account within 3 to 5 business days.`,
    'Delivery Delay': `I investigated carrier tracking for ${order || 'your package'}. Your shipment is currently prioritized in transit and is scheduled for final door delivery within 24–48 hours.`,
    'Product Defect': `We deeply value your satisfaction. I have generated a prepaid return label for the item and immediately dispatched a brand-new, quality-checked replacement unit express to your address.`,
    'Billing Issue': `I personally reviewed your billing breakdown and corrected the overcharge discrepancy. An updated account statement and balance adjustment confirmation have been sent to your registered email.`,
    'Technical Support': `Our technical team has analyzed the glitch. To restore normal operation: 1) Please clear your browser cache/cookies, 2) Refresh your portal session, and 3) Retry the action.`,
    'General Inquiry': `Thank you for your question regarding ${issue}${product}. We have attached all relevant guides and account details to assist you smoothly.`
  };

  const nextSteps: Record<string, string> = {
    Short: `Please feel free to reply if you need any additional help!`,
    Medium: `You will receive a follow-up email confirmation with your updated tracking details. Reply directly to this thread if you have any questions.`,
    Detailed: `Next Steps:\n1. Confirmation & reference ID email sent to your inbox.\n2. Continuous supervisor tracking applied to your case.\n3. Automatic check-in within 24 hours to ensure everything is operating smoothly.`
  };

  const closings: Record<string, string> = {
    Friendly: `Warm regards,\nCustomer Support Team`,
    Formal: `Sincerely,\nCustomer Success Department`,
    Empathetic: `With care,\nCustomer Care Specialist`,
    Professional: `Best regards,\nCustomer Support Team`
  };

  const g = greetings[tone] || greetings.Professional;
  const a = acknowledgments[tone] || acknowledgments.Professional;
  const s = solutions[data?.issueType] || solutions['General Inquiry'];
  const n = nextSteps[data?.replyLength] || nextSteps.Medium;
  const c = closings[tone] || closings.Professional;

  return `${g}\n\n${a}\n\n${s}\n\n${n}\n\n${c}`;
}

startServer().catch(console.error);
