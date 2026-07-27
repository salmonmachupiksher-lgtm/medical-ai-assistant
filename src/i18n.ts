export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

export const SUPPORTED_LANGUAGES: Language[] = [
  { code: "th", name: "Thai", nativeName: "ไทย", flag: "🇹🇭" },
  { code: "en", name: "English", nativeName: "English", flag: "🇺🇸" },
  { code: "zh", name: "Chinese", nativeName: "中文", flag: "🇨🇳" },
  { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸" },
  { code: "ja", name: "Japanese", nativeName: "日本語", flag: "🇯🇵" },
  { code: "de", name: "German", nativeName: "Deutsch", flag: "🇩🇪" },
  { code: "fr", name: "French", nativeName: "Français", flag: "🇫🇷" },
  { code: "ar", name: "Arabic", nativeName: "العربية", flag: "🇸🇦" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", flag: "🇮🇳" },
  { code: "pt", name: "Portuguese", nativeName: "Português", flag: "🇧🇷" },
  { code: "ru", name: "Russian", nativeName: "Русский", flag: "🇷🇺" },
  { code: "ko", name: "Korean", nativeName: "한국어", flag: "🇰🇷" },
  { code: "it", name: "Italian", nativeName: "Italiano", flag: "🇮🇹" },
  { code: "nl", name: "Dutch", nativeName: "Nederlands", flag: "🇳🇱" },
  { code: "vi", name: "Vietnamese", nativeName: "Tiếng Việt", flag: "🇻🇳" },
  { code: "id", name: "Indonesian", nativeName: "Bahasa Indonesia", flag: "🇮🇩" },
  { code: "tr", name: "Turkish", nativeName: "Türkçe", flag: "🇹🇷" },
  { code: "ms", name: "Malay", nativeName: "Bahasa Melayu", flag: "🇲🇾" },
  { code: "pl", name: "Polish", nativeName: "Polski", flag: "🇵🇱" },
  { code: "uk", name: "Ukrainian", nativeName: "Українська", flag: "🇺🇦" },
  { code: "sv", name: "Swedish", nativeName: "Svenska", flag: "🇸🇪" },
  { code: "el", name: "Greek", nativeName: "Ελληνικά", flag: "🇬🇷" },
  { code: "he", name: "Hebrew", nativeName: "עברית", flag: "🇮🇱" },
  { code: "fa", name: "Persian", nativeName: "فارسی", flag: "🇮🇷" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", flag: "🇧🇩" },
  { code: "ur", name: "Urdu", nativeName: "اردو", flag: "🇵🇰" },
  { code: "sw", name: "Swahili", nativeName: "Kiswahili", flag: "🇰🇪" },
  { code: "tl", name: "Tagalog", nativeName: "Tagalog", flag: "🇵🇭" },
];

export interface QuickScenario {
  label: string;
  text: string;
  severity: "emergent" | "urgent" | "semi-urgent" | "non-urgent";
}

export interface Translations {
  appTitle: string;
  appVersion: string;
  appSubtitle: string;
  patientId: string;
  sessionId: string;
  emergencyReady: string;
  resetSession: string;
  resetConfirm: string;
  cancelBtn: string;
  confirmResetBtn: string;
  closeNotification: string;
  mobileTabChat: string;
  mobileTabCdss: string;
  
  // Disclaimer
  discTitle: string;
  discSubtitle: string;
  discWarningHeader: string;
  discWarning1: string;
  discWarning2: string;
  discWarning3: string;
  discRedFlagsTitle: string;
  discRedFlagsDesc: string;
  discRf1: string;
  discRf2: string;
  discRf3: string;
  discRf4: string;
  discAcceptBtn: string;
  discAcceptNote: string;

  // Chat
  chatHeader: string;
  activeSession: string;
  emptyChatTitle: string;
  emptyChatDesc: string;
  quickScenariosHeader: string;
  chatPlaceholderLoading: string;
  chatPlaceholderNormal: string;
  evaluatingCdss: string;
  quickScenarios: QuickScenario[];

  // CDSS
  dashboardTab: string;
  reportTab: string;
  cdssEmptyTitle: string;
  cdssEmptyDesc: string;
  triageTitle: string;
  redFlagsTitle: string;
  noRedFlags: string;
  redFlagsDetected: string;
  ddxTitle: string;
  supportLR: string;
  refuteLR: string;
  showDetails: string;
  hideDetails: string;
  noData: string;
  noRefuteData: string;
  socratesTitle: string;
  demographics: string;
  site: string;
  onset: string;
  character: string;
  radiation: string;
  associations: string;
  timing: string;
  exacerbatingRelieving: string;
  severityScale: string;
  pmh: string;
  medications: string;
  allergies: string;
  pmhDefault: string;
  medsDefault: string;
  allergiesDefault: string;

  // Doctor Report
  reportHeader: string;
  generatedDate: string;
  secPatientHistory: string;
  secBackgroundMeds: string;
  secDDx: string;
  secActionPlan: string;
  selfCareLabel: string;
  otcMedsLabel: string;
  suggestedWorkupLabel: string;
  healthcareContextLabel: string;
  returnPrecautionsLabel: string;
  disclaimerReportFooter: string;
  printReportBtn: string;
  copyReportBtn: string;
  copiedSuccessBtn: string;

  // Footer
  safetyNetLabel: string;
  safetyNetText: string;
  clinicalConfidence: string;

  // Triage Descs
  emergentDesc: string;
  urgentDesc: string;
  semiUrgentDesc: string;
  nonUrgentDesc: string;
  unknownDesc: string;
}

const th: Translations = {
  appTitle: "AI MEDICAL ASSISTANT",
  appVersion: "v2.0 Clinical Support",
  appSubtitle: "Clinical Decision Support System (CDSS) • Evidence-Based Only",
  patientId: "PATIENT #982-CL",
  sessionId: "Session ID: 48A-02K",
  emergencyReady: "1669 / ER EMERGENCY READY",
  resetSession: "รีเซ็ตเซสชัน",
  resetConfirm: "คุณต้องการเริ่มเซสชันการซักประวัติและคัดกรองโรคใหม่ทั้งหมดใช่หรือไม่? ประวัติปัจจุบันจะถูกล้างออก",
  cancelBtn: "ยกเลิก",
  confirmResetBtn: "เริ่มเซสชันใหม่",
  closeNotification: "ปิดแจ้งเตือน",
  mobileTabChat: "💬 สนทนากับหมอเอไอ",
  mobileTabCdss: "📊 CDSS Dashboard",

  discTitle: "ข้อตกลงและข้อจำกัดการใช้งานสำคัญ",
  discSubtitle: "Clinical Decision Support System (CDSS) v2.0",
  discWarningHeader: "โปรดอ่านอย่างละเอียดก่อนเริ่มต้นสนทนา:",
  discWarning1: "ระบบนี้เป็นเพียง \"ผู้ช่วยวิเคราะห์อาการเบื้องต้นทางคลินิก (CDSS)\" เท่านั้น ไม่ใช่การวินิจฉัยโรคโดยแพทย์",
  discWarning2: "ปัญญาประดิษฐ์ไม่สามารถตรวจร่างกาย คลำท้อง ฟังเสียงปอด/หัวใจ หรือสัมผัสผู้ป่วยได้จริง",
  discWarning3: "ข้อมูลคำแนะนำรวมถึงการคาดการณ์โรคเป็นเพียงการประมวลผลเชิงวิเคราะห์จากประวัติอาการ ห้ามใช้ทดแทนการพบแพทย์จริง หรือใช้อ้างอิงเพื่อปรับเปลี่ยนยาด้วยตนเอง",
  discRedFlagsTitle: "🚨 สัญญาณวิกฤตอันตรายถึงชีวิต (หยุดคุยและไป ER ทันที!)",
  discRedFlagsDesc: "หากคุณหรือผู้ป่วยมีอาการเหล่านี้เกิดขึ้น กรุณาหยุดสนทนากับระบบนี้ทันที แล้วรีบโทรเรียกหน่วยกู้ชีพฉุกเฉิน 1669 หรือเดินทางไปห้องฉุกเฉินที่ใกล้ที่สุดโดยด่วนที่สุด:",
  discRf1: "⚠️ หัวใจ & หลอดเลือด: เจ็บหน้าอกรุนแรง เหมือนมีอะไรทับ หรือร้าวไปที่แขนซ้าย กราม มีเหงื่อออกท่วมตัว",
  discRf2: "⚠️ ระบบหายใจ: หายใจไม่ออก หอบเหนื่อยรุนแรงเฉียบพลัน ปากหรือเล็บเขียวคล้ำ",
  discRf3: "⚠️ ระบบประสาท (Stroke): อ่อนแรงแขนขาซีกใดซีกหนึ่ง พูดไม่ชัด ปากเบี้ยวเฉียบพลัน (FAST)",
  discRf4: "⚠️ ภาวะฉุกเฉินอื่นๆ: หมดสติ ชัก ซึมลงอย่างรวดเร็ว ปวดท้องรุนแรงทันที อาเจียนหรือถ่ายเป็นเลือดสด",
  discAcceptBtn: "ฉันรับทราบข้อจำกัด ยอมรับความเสี่ยง และต้องการเริ่มต้นใช้งาน CDSS",
  discAcceptNote: "การคลิกปุ่มยอมรับ ถือว่าท่านตกลงใช้งานระบบในฐานะเครื่องมือช่วยซักประวัติและประเมินเบื้องต้นเท่านั้น",

  chatHeader: "สนทนากับเอไอซักประวัติ",
  activeSession: "ACTIVE SESSION",
  emptyChatTitle: "เริ่มต้นปรึกษาอาการกับแพทย์เอไอ",
  emptyChatDesc: "พิมพ์อาการป่วยเบื้องต้นของคุณ หรือกลุ่มความเสี่ยงของคุณ ระบบผู้ช่วยเชิงคลินิกจะเริ่มทำการประเมินความเร่งด่วน (Triage) และซักประวัติของคุณอย่างมีระบบ",
  quickScenariosHeader: "คลิกเพื่อทดสอบเคสตัวอย่าง (Quick Scenarios):",
  chatPlaceholderLoading: "แพทย์เอไอกำลังพิมพ์วิเคราะห์...",
  chatPlaceholderNormal: "พิมพ์บอกอาการปวด ท้องเสีย ไข้ หรือปรึกษาเพิ่มเติมที่นี่...",
  evaluatingCdss: "กำลังประเมินประวัติทางคลินิก (CDSS)...",
  quickScenarios: [
    {
      label: "🚨 เจ็บอกรุนแรง เหงื่อแตก",
      text: "ผมรู้สึกเจ็บหน้าอกรุนแรงเหมือนมีคนเอาหินมาทับ เจ็บร้าวไปถึงกรามและแขนซ้าย มีเหงื่อแตกพลั่กทั่วตัว และเริ่มหายใจไม่สะดวกครับ",
      severity: "emergent",
    },
    {
      label: "🟠 ไข้สูง + จุดจ้ำเลือดแดง",
      text: "ลูกสาวอายุ 10 ปีมีไข้สูงเฉียบพลันมา 2 วันแล้วค่ะ บ่นปวดเมื่อยตัวมาก และวันนี้เริ่มสังเกตเห็นจุดเลือดสีแดงๆ คล้ายจ้ำเลือดตามแขนขา กดแล้วไม่จางลงด้วยค่ะ ควรทำอย่างไรดี",
      severity: "urgent",
    },
    {
      label: "🟡 ปวดหัวบีบๆ คลื่นไส้",
      text: "สวัสดีค่ะ ฉันมีอาการปวดศีรษะตุบๆ ข้างซ้ายข้างเดียวมาสองวันแล้วค่ะ ตอนปวดจะรู้สึกแพ้แสง แสงจ้าๆ แล้วปวดเพิ่มขึ้น และมีอาการพะอืดพะอมอยากอาเจียนด้วยค่ะ",
      severity: "semi-urgent",
    },
    {
      label: "🟢 ท้องเสีย ถ่ายเหลว",
      text: "สวัสดีครับ เมื่อเช้าทานอาหารส้มตำปูปลาร้าไป แล้วช่วงบ่ายเริ่มถ่ายเหลวเป็นน้ำไป 3 รอบแล้วครับ แต่ไม่มีไข้ และไม่ได้อาเจียน มีเพลียๆ นิดหน่อยครับ",
      severity: "non-urgent",
    },
  ],

  dashboardTab: "Dashboard",
  reportTab: "Doctor Report",
  cdssEmptyTitle: "ระบบ CDSS พร้อมวิเคราะห์",
  cdssEmptyDesc: "กรุณาป้อนข้อมูลหรือคลิกเลือกเคสตัวอย่างในแถบด้านซ้าย เพื่อเปิดใช้งานการสแกนความรุนแรงและวิเคราะห์โรคแบบเรียลไทม์",
  triageTitle: "ระดับความเร่งด่วนทางคลินิก (Triage Level)",
  redFlagsTitle: "Red Flags Matrix (การสแกนสัญญาณอันตราย)",
  noRedFlags: "ไม่พบสัญญาณอันตรายวิกฤต (Red Flags Negative) จากประวัติการคุยเบื้องต้นในขณะนี้",
  redFlagsDetected: "ตรวจพบสัญญาณเตือนสีแดง (อันตรายรุนแรง):",
  ddxTitle: "การประเมินแยกโรคทางคลินิก (Differential Diagnosis)",
  supportLR: "✅ ข้อสนับสนุน (+LR)",
  refuteLR: "❌ ข้อค้าน (-LR)",
  showDetails: "ดูข้อมูลสนับสนุน/ค้าน",
  hideDetails: "ซ่อนข้อมูลสนับสนุน/ค้าน",
  noData: "ไม่มีข้อมูล",
  noRefuteData: "ไม่มีข้อมูลการตรวจค้าน",
  socratesTitle: "ประวัติอาการสำคัญที่ซักได้ (Structured Patient Profile)",
  demographics: "อายุ/เพศ (Demographics)",
  site: "ตำแหน่งปวด (Site)",
  onset: "การเริ่มต้น (Onset)",
  character: "ลักษณะปวด (Character)",
  radiation: "การร้าวไปจุดอื่น (Radiation)",
  associations: "อาการร่วมอื่นๆ (Associations)",
  timing: "ความต่อเนื่อง/เวลา (Timing)",
  exacerbatingRelieving: "กระตุ้น/ทุเลา (Exacerbate/Relieve)",
  severityScale: "ความรุนแรงปวด (Severity Scale 1-10)",
  pmh: "โรคประจำตัว (PMH)",
  medications: "ยาปัจจุบัน (Medications)",
  allergies: "ประวัติแพ้ยา (Allergies)",
  pmhDefault: "ปฏิเสธโรคประจำตัว",
  medsDefault: "ไม่ได้ทานยาประจำ",
  allergiesDefault: "ปฏิเสธประวัติการแพ้ยา",

  reportHeader: "AI CLINICAL ASSISTANT CASE SUMMARY",
  generatedDate: "Generated",
  secPatientHistory: "1. Patient History (Chief Complaint & HPI)",
  secBackgroundMeds: "2. Background & Medications",
  secDDx: "3. AI Clinical Differential Diagnoses (DDx)",
  secActionPlan: "4. Recommended Action Plan & Safety-net",
  selfCareLabel: "การดูแลเบื้องต้น (Self-Care):",
  otcMedsLabel: "กลุ่มยาประคองอาการบรรเทา (OTC):",
  suggestedWorkupLabel: "แนะนำส่งตรวจเพิ่มเติม (Suggested Workups):",
  healthcareContextLabel: "สิทธิการรักษาและการเดินทาง (Healthcare Context):",
  returnPrecautionsLabel: "🚨 สัญญาณวิกฤตที่ต้องส่งพบแพทย์ทันที (Return Precautions):",
  disclaimerReportFooter: "คำเตือน: บันทึกเคสฉบับย่อนี้สร้างขึ้นโดยปัญญาประดิษฐ์ (AI Clinical CDSS) เพื่อเป็นทางเลือกในการประกอบการคัดกรองเบื้องต้นทางคลินิก ไม่ใช่การยืนยันวินิจฉัยอย่างเป็นทางการ โปรดยื่นให้บุคลากรการแพทย์ตรวจประเมินร่างกายอย่างเป็นระบบ",
  printReportBtn: "พิมพ์รายงาน PDF / ออกเครื่องพิมพ์",
  copyReportBtn: "คัดลอกบันทึกข้อความ",
  copiedSuccessBtn: "คัดลอกบันทึกสำเร็จ!",

  safetyNetLabel: "Safety Net:",
  safetyNetText: "หากอาการเจ็บอกร้าวไปแขน, หายใจไม่ออก, หรือหน้ามืด ให้หยุดใช้ AI และพบแพทย์ทันที",
  clinicalConfidence: "Clinical Confidence: High",

  emergentDesc: "ฉุกเฉินระดับวิกฤต (Emergent - Red): ผู้ป่วยมีโอกาสเสียชีวิตหรืออวัยวะล้มเหลวเฉียบพลัน ต้องเข้ารับการตรวจและช่วยกู้ชีวิตทันทีที่ห้องฉุกเฉินโรงพยาบาล",
  urgentDesc: "เร่งด่วน (Urgent - Orange): อาการรุนแรง มีความเสี่ยงต่อการทรุดตัวลงรวดเร็ว ต้องส่งตัวเข้าระบบคัดกรองเพื่อพบแพทย์โดยเร็วที่สุดในแผนกฉุกเฉิน",
  semiUrgentDesc: "กึ่งเร่งด่วน (Semi-Urgent - Yellow): อาการปานกลาง ยังไม่เสี่ยงรุนแรงเฉียบพลัน แนะนำพบแพทย์ที่แผนกผู้ป่วยนอกภายในวันเดียวกันเพื่อประเมินรักษาเพิ่มเติม",
  nonUrgentDesc: "ไม่เร่งด่วน (Non-Urgent - Green): อาการเบื้องต้น ปลอดภัยดี สามารถดูแลประคับประคองตามคำแนะนำ พักผ่อน หรือไปสถานพยาบาลใกล้บ้านได้ตามความสะดวก",
  unknownDesc: "อยู่ระหว่างการวิเคราะห์คัดกรองอาการโดยผู้เชี่ยวชาญร่วมกับ AI ซักประวัติ",
};

const en: Translations = {
  appTitle: "AI MEDICAL ASSISTANT",
  appVersion: "v2.0 Clinical Support",
  appSubtitle: "Clinical Decision Support System (CDSS) • Evidence-Based Only",
  patientId: "PATIENT #982-CL",
  sessionId: "Session ID: 48A-02K",
  emergencyReady: "911 / ER EMERGENCY READY",
  resetSession: "Reset Session",
  resetConfirm: "Are you sure you want to reset the medical history session? All active chat and CDSS data will be cleared.",
  cancelBtn: "Cancel",
  confirmResetBtn: "Reset Session",
  closeNotification: "Close Notice",
  mobileTabChat: "💬 AI Medical Chat",
  mobileTabCdss: "📊 CDSS Dashboard",

  discTitle: "Important Notice & Medical Disclaimer",
  discSubtitle: "Clinical Decision Support System (CDSS) v2.0",
  discWarningHeader: "Please read carefully before starting consultation:",
  discWarning1: "This system functions strictly as an \"AI Clinical Assistant (CDSS)\" and is NOT a medical doctor or official diagnosis.",
  discWarning2: "Artificial Intelligence cannot perform physical examinations, abdominal palpation, auscultation, or vital sign checks.",
  discWarning3: "All medical recommendations and differential diagnoses are preliminary analysis from history. NEVER replace real medical consultation or alter prescription drugs independently.",
  discRedFlagsTitle: "🚨 Life-Threatening Emergency Red Flags (Stop chat & go to ER immediately!)",
  discRedFlagsDesc: "If you or the patient experience any of the following critical symptoms, stop chatting immediately and call emergency services (e.g. 911 / 1669) or proceed to the nearest Emergency Department:",
  discRf1: "⚠️ Cardiovascular: Severe crushing chest pain, radiation to jaw/left arm, diaphoresis, cold sweat",
  discRf2: "⚠️ Respiratory: Severe acute shortness of breath, suffocating, cyanosis of lips or nails",
  discRf3: "⚠️ Neurological (Stroke): Sudden unilateral arm/leg weakness, slurred speech, facial drooping (FAST)",
  discRf4: "⚠️ Other Emergencies: Loss of consciousness, seizures, sudden severe acute abdomen, hematemesis or melena",
  discAcceptBtn: "I Understand Limitations, Accept Risks, & Agree to Start CDSS",
  discAcceptNote: "By clicking accept, you acknowledge this application is designed for preliminary history taking and clinical triage support only.",

  chatHeader: "Consult with Clinical AI Assistant",
  activeSession: "ACTIVE SESSION",
  emptyChatTitle: "Start AI Medical Consultation",
  emptyChatDesc: "Type your initial symptoms or medical concerns. The clinical assistant will begin emergency triage assessment and structured history taking.",
  quickScenariosHeader: "Click to test sample clinical cases (Quick Scenarios):",
  chatPlaceholderLoading: "AI Assistant is formulating clinical analysis...",
  chatPlaceholderNormal: "Type your symptoms (e.g. chest pain, fever, abdominal pain) here...",
  evaluatingCdss: "Evaluating clinical history (CDSS)...",
  quickScenarios: [
    {
      label: "🚨 Severe Chest Pain & Sweating",
      text: "I am experiencing severe crushing chest pain like a heavy stone on my chest. It radiates to my jaw and left arm. I am breaking out in a cold sweat and having trouble breathing.",
      severity: "emergent",
    },
    {
      label: "🟠 High Fever + Petechial Rash",
      text: "My 10-year-old daughter has had a sudden high fever for 2 days with severe body aches. Today I noticed small red petechial spots on her arms and legs that do not blanch when pressed. What should I do?",
      severity: "urgent",
    },
    {
      label: "🟡 Throbbing Headache + Nausea",
      text: "I have had a severe throbbing headache on the left side of my head for 2 days. It gets worse with bright light, and I feel nauseous and want to vomit.",
      severity: "semi-urgent",
    },
    {
      label: "🟢 Watery Diarrhea + Mild Fatigue",
      text: "I had spicy food this morning and have had watery diarrhea 3 times this afternoon. No fever, no vomiting, just mild fatigue. What should I take?",
      severity: "non-urgent",
    },
  ],

  dashboardTab: "Dashboard",
  reportTab: "Doctor Report",
  cdssEmptyTitle: "CDSS Diagnostic Engine Ready",
  cdssEmptyDesc: "Please enter patient symptoms or select a sample scenario on the left to activate real-time clinical triage and diagnostic scanning.",
  triageTitle: "Clinical Severity Level (Triage Level)",
  redFlagsTitle: "Red Flags Scanning Matrix",
  noRedFlags: "No critical red flag warning signs detected from current clinical history.",
  redFlagsDetected: "Critical Warning Red Flags Detected:",
  ddxTitle: "Clinical Differential Diagnoses (DDx)",
  supportLR: "✅ Supporting Evidence (+LR)",
  refuteLR: "❌ Refuting Evidence (-LR)",
  showDetails: "View Supporting/Refuting Details",
  hideDetails: "Hide Supporting/Refuting Details",
  noData: "No specific data",
  noRefuteData: "No refuting evidence recorded",
  socratesTitle: "Structured Symptom Profile (S.O.C.R.A.T.E.S.)",
  demographics: "Demographics (Age/Sex)",
  site: "Symptom Location (Site)",
  onset: "Symptom Onset",
  character: "Character / Quality",
  radiation: "Pain Radiation",
  associations: "Accompanying Symptoms",
  timing: "Timing / Pattern",
  exacerbatingRelieving: "Exacerbating / Relieving",
  severityScale: "Pain Severity Scale (1-10)",
  pmh: "Past Medical History (PMH)",
  medications: "Current Medications",
  allergies: "Known Drug Allergies",
  pmhDefault: "Denies chronic medical conditions",
  medsDefault: "No regular medications reported",
  allergiesDefault: "Denies known drug allergies",

  reportHeader: "AI CLINICAL ASSISTANT CASE SUMMARY",
  generatedDate: "Generated",
  secPatientHistory: "1. Patient History (Chief Complaint & HPI)",
  secBackgroundMeds: "2. Background & Medications",
  secDDx: "3. AI Clinical Differential Diagnoses (DDx)",
  secActionPlan: "4. Recommended Action Plan & Safety-net",
  selfCareLabel: "Initial Self-Care Instructions:",
  otcMedsLabel: "Symptomatic OTC Medications:",
  suggestedWorkupLabel: "Suggested Diagnostic Workups:",
  healthcareContextLabel: "Healthcare System Context & Navigation:",
  returnPrecautionsLabel: "🚨 Emergency Return Precautions (Go to ER if):",
  disclaimerReportFooter: "Disclaimer: This summary report was generated by AI Clinical CDSS for preliminary screening support. It is not an official diagnosis or legally signed document. Please present this summary to a licensed physician.",
  printReportBtn: "Print PDF / Export to Printer",
  copyReportBtn: "Copy Clinical Note Text",
  copiedSuccessBtn: "Copied to Clipboard!",

  safetyNetLabel: "Safety Net:",
  safetyNetText: "If experiencing chest pain radiating to arm, acute dyspnea, or fainting, stop using AI and seek emergency medical care immediately.",
  clinicalConfidence: "Clinical Confidence: High",

  emergentDesc: "Emergent (Red): High risk of mortality or immediate organ failure. Requires immediate resuscitation and emergency care at a hospital ER.",
  urgentDesc: "Urgent (Orange): Severe condition with risk of rapid deterioration. Expedited emergency physician evaluation required.",
  semiUrgentDesc: "Semi-Urgent (Yellow): Moderate symptoms. Non-immediate threat. Outpatient physician evaluation recommended within the same day.",
  nonUrgentDesc: "Non-Urgent (Green): Mild symptoms. Safe for supportive care, rest, OTC medication, or routine primary care clinic visit.",
  unknownDesc: "Awaiting clinical history details for AI triage evaluation.",
};

const zh: Translations = {
  ...en,
  appTitle: "AI 临床智能医疗助手",
  appSubtitle: "临床决策支持系统 (CDSS) • 循证医学标准",
  emergencyReady: "急救中心 120 / ER 随时待命",
  resetSession: "重置会话",
  resetConfirm: "您确定要重置问诊会话吗？当前记录将被清空。",
  mobileTabChat: "💬 AI 医生问诊",
  mobileTabCdss: "📊 CDSS 诊断面板",
  discTitle: "重要使用协议与医疗免责声明",
  discSubtitle: "临床决策支持系统 (CDSS) v2.0",
  discWarningHeader: "开始咨询前请仔细阅读：",
  discWarning1: "本系统仅作为“AI 临床辅助决策系统 (CDSS)”，绝非执业医师诊断。",
  discWarning2: "人工智能无法进行体格检查、腹部触诊、听诊或生命体征实测。",
  discWarning3: "所有推断与建议仅基于病史分析，切勿替代真实就医或自行调整处方药。",
  discRedFlagsTitle: "🚨 危及生命的红旗警告信号（请立即停止对话并就医！）",
  discRedFlagsDesc: "若出现以下危重症状，请立即停止使用本系统，并拨打急救电话 (120) 或前往最近的急诊科：",
  discRf1: "⚠️ 心血管：剧烈压榨性胸痛、向左臂/下颌放射、大汗淋漓",
  discRf2: "⚠️ 呼吸系统：突发严重呼吸困难、窒息感、口唇或指甲发绀",
  discRf3: "⚠️ 神经系统 (中风)：突发单侧肢体无力、口齿不清、口角歪斜 (FAST)",
  discRf4: "⚠️ 其他急症：意识丧失、抽搐、突发剧烈腹痛、吐血或黑便",
  discAcceptBtn: "我已阅读并知晓限制，同意启动 CDSS",
  chatHeader: "AI 临床问诊",
  emptyChatTitle: "开始 AI 医疗咨询",
  emptyChatDesc: "请输入您的初始症状或健康疑问，临床 AI 将开始分诊评估与系统化病史采集。",
  quickScenariosHeader: "点击测试常见临床病例（快捷预设）：",
  chatPlaceholderLoading: "AI 医生正在分析病史...",
  chatPlaceholderNormal: "在此输入您的症状（如胸痛、发热、腹泻等）...",
  evaluatingCdss: "正在进行临床分诊评估 (CDSS)...",
  dashboardTab: "诊断面板",
  reportTab: "医生评估报告",
  cdssEmptyTitle: "CDSS 诊断引擎已就绪",
  cdssEmptyDesc: "请在左侧输入อาการ或选择示例，以启动实时分诊与鉴别诊断分析。",
  triageTitle: "临床急症分诊等级 (Triage Level)",
  redFlagsTitle: "红旗危险信号扫描矩阵",
  noRedFlags: "根据当前病史，未检测到危重红旗信号 (Red Flags Negative)。",
  redFlagsDetected: "检测到危重红旗信号 (Red Flags Detected)：",
  ddxTitle: "临床鉴别诊断评估 (Differential Diagnoses)",
  supportLR: "✅ 支持因素 (+LR)",
  refuteLR: "❌ 排除因素 (-LR)",
  showDetails: "查看支持/排除依据",
  hideDetails: "隐藏依据",
  socratesTitle: "结构化病史采集 (S.O.C.R.A.T.E.S.)",
  reportHeader: "AI 临床辅助诊断病历摘要",
  printReportBtn: "打印 PDF / 导出报告",
  copyReportBtn: "复制病历文本",
  copiedSuccessBtn: "复制成功！",
  safetyNetLabel: "安全保障：",
  safetyNetText: "若出现胸痛放射至手臂、呼吸急促或晕厥，请立即停止使用 AI 并寻求急救就医。",
};

const es: Translations = {
  ...en,
  appTitle: "ASISTENTE MÉDICO IA",
  appSubtitle: "Sistema de Soporte para Decisiones Clínicas (CDSS)",
  emergencyReady: "EMERGENCIAS 112 / 911 LISTO",
  resetSession: "Reiniciar Sesión",
  resetConfirm: "¿Está seguro de reiniciar la sesión clínica? Se borrará el historial actual.",
  mobileTabChat: "💬 Consulta IA",
  mobileTabCdss: "📊 Panel CDSS",
  discTitle: "Aviso Importante y Exención de Responsabilidad Médica",
  discWarningHeader: "Lea atentamente antes de comenzar la consulta:",
  discWarning1: "Este sistema es un \"Asistente Clínico IA (CDSS)\" y NO constituye un diagnóstico médico oficial.",
  discWarning2: "La IA no puede realizar exámenes físicos, palpaciones o auscultaciones.",
  discWarning3: "Toda información es análisis preliminar. NUNCA reemplace la consulta médica ni ajuste medicamentos por su cuenta.",
  discRedFlagsTitle: "🚨 Banderas Rojas de Emergencia (¡Acuda a URGENCIAS de inmediato!)",
  discAcceptBtn: "Entiendo las limitaciones, acepto los riesgos e iniciar CDSS",
  chatHeader: "Consulta Clínica con IA",
  emptyChatTitle: "Iniciar Consulta Médica",
  emptyChatDesc: "Escriba sus síntomas iniciales para comenzar el triaje de emergencia e historial clínico.",
  chatPlaceholderNormal: "Escriba sus síntomas (dolor de pecho, fiebre, diarrea, etc.)...",
  dashboardTab: "Panel CDSS",
  reportTab: "Informe Médico",
  printReportBtn: "Imprimir Informe PDF",
  copyReportBtn: "Copiar Texto Clínico",
};

const ja: Translations = {
  ...en,
  appTitle: "AI 臨床診療支援アシスタント",
  appSubtitle: "Clinical Decision Support System (CDSS) • エビデンスデベース",
  emergencyReady: "119番 / 救急外来連携準備完了",
  resetSession: "セッションリセット",
  resetConfirm: "問診およびトリ central セッションをリセットしますか？現在の会話履歴は消去されます。",
  mobileTabChat: "💬 AI 医師問診",
  mobileTabCdss: "📊 CDSS ダッシュボード",
  discTitle: "重要なお知らせ・医療免責事項",
  discWarningHeader: "ご利用前に必ずお読みください：",
  discWarning1: "本システムは「AI 臨床意思決定支援システム (CDSS)」であり、医師による公式な診断ではありません。",
  discWarning2: "AIは触診、聴診、打診などの身体診察を行うことはできません。",
  discWarning3: "表示される予測および推奨は問診に基づく初期分析です。決して自己判断で処方薬を変更したり、医師の診察に代えたりしないでください。",
  discRedFlagsTitle: "🚨 命に関わる緊急レッドフラグ（直ちに会話を中止し救急受診してください！）",
  discAcceptBtn: "制限事項を理解しリスクに同意して CDSS を開始",
  chatHeader: "AI 臨床問診",
  emptyChatTitle: "AI 医療相談を開始",
  emptyChatDesc: "気になる症状を入力してください。AI アシスタントが緊急度評価（トリアージ）と問診を開始します。",
  chatPlaceholderNormal: "症状（胸痛、発熱、腹痛など）を入力してください...",
  dashboardTab: "ダッシュボード",
  reportTab: "医師用レポート",
  printReportBtn: "PDF 印刷 / レポート出力",
  copyReportBtn: "カルテテキストをコピー",
};

export const TRANSLATIONS_MAP: Record<string, Translations> = {
  th,
  en,
  zh,
  es,
  ja,
};

export function getTranslation(langCode: string): Translations {
  if (TRANSLATIONS_MAP[langCode]) {
    return TRANSLATIONS_MAP[langCode];
  }
  // Fallback to English for other global languages, while dynamically getting language metadata
  return {
    ...en,
    appSubtitle: `Clinical Decision Support System (CDSS) • Global Support (${langCode.toUpperCase()})`,
  };
}
