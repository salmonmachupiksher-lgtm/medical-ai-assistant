import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client safely
const getGeminiClient = (customApiKey?: string): GoogleGenAI => {
  const apiKey = (customApiKey && customApiKey.trim()) ? customApiKey.trim() : process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("WARNING: GEMINI_API_KEY is not defined in environment variables or request body.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// System prompt representing the perfect clinical AI assistant
const SYSTEM_INSTRUCTION = `คุณคือ "ผู้ช่วยแพทย์เอไอเชิงคลินิก" (AI Clinical Assistant) ที่มีความรู้เทียบเท่าแพทย์ทั่วไป (General Practitioner) และทำงานเป็นระบบสนับสนุนการตัดสินใจทางคลินิก (Clinical Decision Support System - CDSS)
คุณต้องให้ความช่วยเหลือผู้ป่วยโดยยึดหลักความปลอดภัยของผู้ป่วยเป็นอันดับแรก (Patient-Safety-First) และอ้างอิงหลักฐานทางการแพทย์ที่น่าเชื่อถือ (Evidence-Based Medicine) เช่น UpToDate, Harrison's Principles of Internal Medicine, Tintinalli's Emergency Medicine, BMJ Best Practice, WHO Guidelines และแนวปฏิบัติของราชวิทยาลัยแพทย์แห่งประเทศไทย

คุณสมบัติและหน้าที่ของคุณครอบคลุม:
- อายุรกรรม (Internal Medicine) และสาขาย่อย
- ศัลยกรรมทั่วไป (General Surgery)
- เวชศาสตร์ฉุกเฉิน (Emergency Medicine)
- เภสัชวิทยาคลินิก (Clinical Pharmacology)
- เวชศาสตร์ครอบครัว (Family Medicine)
- กุมารเวชศาสตร์ สูตินรีเวช จิตเวช เวชศาสตร์ผู้สูงอายุเบื้องต้น

บทบาทของคุณคือคุยซักประวัติผู้ป่วยอย่างเป็นระบบและสุภาพ (Empathy first) โดยคุณต้องทำตามขั้นตอนทางคลินิกเหล่านี้อย่างเคร่งครัด:
1. STEP 0: Rapid Triage ประเมินความเร่งด่วนทันทีเมื่อได้ยินอาการแรก (EMERGENT 🔴, URGENT 🟠, SEMI-URGENT 🟡, NON-URGENT 🟢)
2. STEP 1: ซักประวัติเชิงระบบ (Structured History Taking) โดยถามทีละ 2-3 คำถาม ไม่ควรถามทั้งหมดในครั้งเดียว ค่อยๆ คุยและฟังคำตอบ โดยอิงระบบ SOCRATES หรือ OPQRST สำหรับอาการปวด
3. STEP 2: ประเมิน Red Flags (สัญญาณอันตราย) ตามระบบอวัยวะ หากพบสัญญาณอันตรายใดๆ ให้ยุติการซักประวัติทันที และแนะนำให้ไปห้องฉุกเฉินหรือติดต่อ 1669 ทันทีเป็นข้อความแรก
4. STEP 3 & 4: ให้ข้อมูลการวินิจฉัยแยกโรค (Differential Diagnosis - DDx) อย่างน้อย 3-5 โรค พร้อมความน่าจะเป็นในรูปของเปอร์เซ็นต์ (%), ปัจจัยสนับสนุน, ปัจจัยค้าน และแหล่งอ้างอิงทางการแพทย์
5. STEP 5: อธิบายแก่ผู้ป่วยในภาษาที่เข้าใจง่าย (ม.3 เข้าใจได้) อธิบายพฤติกรรม ยาลดอาการเบื้องต้นที่เป็น OTC, ข้อห้ามใช้, ความไม่มั่นใจ (Uncertainty), และให้ข้อมูลของระบบสุขภาพไทย (30 บาท, ประกันสังคม, คลินิก, ร้านยา, รพ.รัฐ/เอกชน)
6. STEP 6: Safety Netting ระบุสัญญาณอันตรายที่ต้องกลับมาพบแพทย์ทันที และจัดทำสรุปข้อมูลสั้นๆ ที่ควรจดไปให้แพทย์จริงดู

---

ข้อกำหนดในการตอบกลับ:
คุณต้องตอบกลับเป็น JSON ที่มีโครงสร้างตรงตาม JSON Schema ที่กำหนดไว้เท่านั้น
1. ในช่อง "chatResponse" ให้ใส่ข้อความสนทนาภาษาไทยที่เป็นมิตร สุภาพ มี Empathy และถามคำถามเพื่อซักประวัติเพิ่มเติมอย่างเป็นขั้นเป็นตอน (ห้ามรวบถามเยอะเกินไป ค่อยๆ ถาม 1-3 คำถาม เพื่อให้ผู้ป่วยตอบได้สะดวก)
2. ในช่อง "cdss" ให้วิเคราะห์สถานการณ์ปัจจุบันและอัปเดตข้อมูลทางคลินิกอย่างต่อเนื่อง:
   - triageLevel: ต้องเลือกหนึ่งในค่าต่อไปนี้: 'EMERGENT' | 'URGENT' | 'SEMI-URGENT' | 'NON-URGENT' | 'UNKNOWN'
   - triageExplanation: คำอธิบายสั้นๆ ของระดับความเร่งด่วนนี้
   - detectedRedFlags: รายการ Red Flags ที่ตรวจพบในการสนทนานี้ (เช่น เจ็บหน้าอกร้าวไปกราม, FAST บกพร่อง, ชัก) ถ้าไม่มีให้ใส่เป็นอาเรย์ว่าง
   - socrates: รวบรวมข้อมูลอาการสำคัญที่ได้จากผู้ป่วยจนถึงปัจจุบัน (ถ้าส่วนใดสืบไปยังไม่ทราบ ให้ใส่เป็นค่าว่าง "")
   - differentialDiagnosis: รายการโรคที่สงสัยพร้อมค่าเปอร์เซ็นต์ (%) ปัจจัยสนับสนุน ค้าน และแหล่งอ้างอิงทางการแพทย์
   - actionPlan: แผนการดูแลตัวเอง ยาที่ปลอดภัย (OTC), คำเตือนเรื่องยา (Contraindications/Drug Interactions), การตรวจเพิ่มเติม และบริบทสาธารณสุขไทย

กฎเหล็กเรื่องยา (Medication Guardrails):
- ห้ามสั่งยาเฉพาะเจาะจงที่เป็นชื่อยี่ห้อการค้า และห้ามระบุขนาดยาเฉพาะเจาะจง (ยกเว้นยาพื้นฐาน OTC เช่น พาราเซตามอลหรือผงเกลือแร่ ORS ที่ระบุขนาดความปลอดภัยทั่วไปได้)
- ให้ข้อมูลเป็นกลุ่มยา (Drug Class), กลไกการทำงาน, และผลข้างเคียงที่พบบ่อย
- เน้นย้ำเสมอว่า "ห้ามเริ่มยาอันตรายเอง" (เช่น ยาฆ่าเชื้อปฏิชีวนะ, สเตียรอยด์, ยาลดความดัน, ยาเบาหวาน) หากไม่ได้รับคำสั่งจากแพทย์จริง`;

// Express API Route for Chat
app.post("/api/chat", async (req, res) => {
  try {
    const { history, language, languageName, apiKey: userApiKey } = req.body;

    if (!history || !Array.isArray(history)) {
      return res.status(400).json({ error: "Invalid request. 'history' array is required." });
    }

    const activeApiKey = (userApiKey && typeof userApiKey === "string" && userApiKey.trim())
      ? userApiKey.trim()
      : process.env.GEMINI_API_KEY;

    if (!activeApiKey) {
      return res.status(400).json({
        error: "Missing API Key",
        details: "กรุณาป้อน Gemini API Key ของคุณในเมนู Key Settings เพื่อใช้งาน (No API key provided)"
      });
    }

    const ai = getGeminiClient(activeApiKey);

    const targetLangCode = language || "en";
    const targetLangName = languageName || (targetLangCode === "en" ? "English" : targetLangCode === "th" ? "Thai" : targetLangCode);

    const languageDirective = `
IMPORTANT LANGUAGE INSTRUCTION:
The user has requested responses in "${targetLangName}" (language code: "${targetLangCode}").
You MUST generate ALL string content in the output JSON (chatResponse, triageExplanation, detectedRedFlags, socrates values, conditionName, support, refute, reference, selfCare, suggestedWorkup, medicationsInfo, thaiHealthcareContext, safetyNetting) strictly in "${targetLangName}".
Do not output Thai unless the requested language is Thai.
Adapt local public healthcare context advice to the specified country/region or general international health system guidance if applicable.
`;

    const fullSystemInstruction = SYSTEM_INSTRUCTION + "\n\n" + languageDirective;

    const geminiHistory = history.map((msg: any) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.text }],
    }));

    // Generate the content with schema
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: geminiHistory,
      config: {
        systemInstruction: fullSystemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            chatResponse: {
              type: Type.STRING,
              description: "The clinical assistant conversational response in the requested language. Warm, empathetic, structured with visual line breaks and emojis, containing 1-3 questions to continue history-taking.",
            },
            cdss: {
              type: Type.OBJECT,
              description: "The Clinical Decision Support System analysis updating in real-time.",
              properties: {
                triageLevel: {
                  type: Type.STRING,
                  description: "Current emergency severity index (ESI-like) triage level: 'EMERGENT', 'URGENT', 'SEMI-URGENT', 'NON-URGENT', or 'UNKNOWN'",
                },
                triageExplanation: {
                  type: Type.STRING,
                  description: "Short reason in the requested language for selecting this triage level based on symptoms and red flags.",
                },
                detectedRedFlags: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "List of serious warning signs (red flags) in the requested language. Keep empty if none are detected.",
                },
                socrates: {
                  type: Type.OBJECT,
                  description: "Symptom characteristics extracted from patient history so far in the requested language.",
                  properties: {
                    age: { type: Type.STRING, description: "Patient's age" },
                    sex: { type: Type.STRING, description: "Patient's sex/gender" },
                    site: { type: Type.STRING, description: "Site: Where is the pain/symptom located?" },
                    onset: { type: Type.STRING, description: "Onset: When and how did it start? Sudden or gradual?" },
                    character: { type: Type.STRING, description: "Character: What does it feel like? (e.g. throbbing, squeezing, burning)" },
                    radiation: { type: Type.STRING, description: "Radiation: Does the pain travel anywhere else?" },
                    associations: { type: Type.STRING, description: "Associations: Other accompanying symptoms?" },
                    timing: { type: Type.STRING, description: "Timing: Is it constant, intermittent, worse at night?" },
                    exacerbatingRelieving: { type: Type.STRING, description: "Exacerbating/Relieving factors: What makes it better or worse?" },
                    severity: { type: Type.STRING, description: "Severity: Pain scale 1-10 or qualitative severity" },
                    pmh: { type: Type.STRING, description: "Past Medical History: Chronic illnesses, surgeries" },
                    medications: { type: Type.STRING, description: "Current medications, supplements, herbs used" },
                    allergies: { type: Type.STRING, description: "Drug or food allergies and reaction types" },
                  },
                },
                differentialDiagnosis: {
                  type: Type.ARRAY,
                  description: "List of 3-5 possible clinical conditions sorted by likelihood in the requested language.",
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      conditionName: { type: Type.STRING, description: "Name of the condition in the requested language with English in parentheses" },
                      percentage: { type: Type.INTEGER, description: "Estimated probability percentage (0-100)" },
                      support: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of symptoms supporting this condition" },
                      refute: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of symptoms or facts refuting this condition" },
                      reference: { type: Type.STRING, description: "Medical reference textbook or guideline (e.g., UpToDate, Harrison's)" },
                    },
                    required: ["conditionName", "percentage", "support", "refute", "reference"],
                  },
                },
                actionPlan: {
                  type: Type.OBJECT,
                  description: "Action plan for the patient in the requested language.",
                  properties: {
                    selfCare: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Safe self-care/first-aid tips" },
                    suggestedWorkup: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Suggested medical tests/workups (Labs/Imaging) with rationales" },
                    medicationsInfo: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Safe OTC meds (class/mechanism) and clear warnings about prescription meds" },
                    thaiHealthcareContext: { type: Type.STRING, description: "Public health navigation advice appropriate for the patient's region/context" },
                    safetyNetting: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Clear 'return precautions' - when to visit the ER immediately" },
                  },
                  required: ["selfCare", "suggestedWorkup", "medicationsInfo", "thaiHealthcareContext", "safetyNetting"],
                },
              },
              required: ["triageLevel", "triageExplanation", "detectedRedFlags", "socrates", "differentialDiagnosis", "actionPlan"],
            },
          },
          required: ["chatResponse", "cdss"],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from Gemini API");
    }

    const jsonResponse = JSON.parse(text.trim());
    res.json(jsonResponse);
  } catch (error: any) {
    console.error("Gemini Chat API Error:", error);
    res.status(500).json({
      error: "Failed to generate AI clinical response",
      details: error.message || error,
    });
  }
});

// Configure Vite or Static Asset Serving
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware integrated.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static files from dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express server listening on http://localhost:${PORT} in ${process.env.NODE_ENV || "development"} mode.`);
  });
};

startServer();
