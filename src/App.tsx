import React, { useState } from "react";
import { Message, CDSSState } from "./types";
import DisclaimerModal from "./components/DisclaimerModal";
import ApiKeyModal from "./components/ApiKeyModal";
import ChatPanel from "./components/ChatPanel";
import CDSSDashboard from "./components/CDSSDashboard";
import LanguageSelector from "./components/LanguageSelector";
import { RefreshCw, Clock, Key, ShieldAlert } from "lucide-react";
import { getTranslation, SUPPORTED_LANGUAGES } from "./i18n";

export default function App() {
  const [currentLang, setCurrentLang] = useState<string>(() => {
    return localStorage.getItem("cdss_app_lang") || "en";
  });
  const [currentLangName, setCurrentLangName] = useState<string>(() => {
    const savedLang = localStorage.getItem("cdss_app_lang") || "en";
    const found = SUPPORTED_LANGUAGES.find((l) => l.code === savedLang);
    return found ? found.name : "English";
  });

  const [customApiKey, setCustomApiKey] = useState<string>(() => {
    return localStorage.getItem("user_gemini_api_key") || "";
  });
  const [showApiKeyModal, setShowApiKeyModal] = useState<boolean>(false);

  const [disclaimerAccepted, setDisclaimerAccepted] = useState<boolean>(() => {
    const saved = localStorage.getItem("cdss_disclaimer_accepted_v2");
    return saved === "true";
  });
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [cdss, setCdss] = useState<CDSSState | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState<boolean>(false);
  
  // Mobile tab state: "chat" or "cdss"
  const [mobileTab, setMobileTab] = useState<"chat" | "cdss">("chat");

  const t = getTranslation(currentLang);

  const handleSelectLanguage = (code: string, name: string) => {
    setCurrentLang(code);
    setCurrentLangName(name);
    localStorage.setItem("cdss_app_lang", code);
  };

  const handleSaveApiKey = (key: string) => {
    setCustomApiKey(key);
    if (key) {
      localStorage.setItem("user_gemini_api_key", key);
    } else {
      localStorage.removeItem("user_gemini_api_key");
    }
  };

  const handleAcceptDisclaimer = () => {
    localStorage.setItem("cdss_disclaimer_accepted_v2", "true");
    setDisclaimerAccepted(true);
  };

  const handleResetSession = () => {
    setShowResetConfirm(true);
  };

  const confirmResetSession = () => {
    setMessages([]);
    setCdss(null);
    setErrorBanner(null);
    setMobileTab("chat");
    setShowResetConfirm(false);
  };

  const handleSendMessage = async (text: string) => {
    setErrorBanner(null);
    
    // 1. Append user message
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      text,
      timestamp: new Date(),
    };
    
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      // 2. Map message history for backend API
      const historyPayload = updatedMessages.map((m) => ({
        role: m.role,
        text: m.text,
      }));

      // 3. Post to Gemini backend `/api/chat` with language parameters and custom API key
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          history: historyPayload,
          language: currentLang,
          languageName: currentLangName,
          apiKey: customApiKey.trim() || undefined
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.details || "Server error analyzing clinical case");
      }

      const data = await response.json();

      // 4. Update state with AI response and new CDSS metrics
      if (data.chatResponse) {
        const assistantMsg: Message = {
          id: crypto.randomUUID(),
          role: "assistant",
          text: data.chatResponse,
          timestamp: new Date(),
          cdssSnapshot: data.cdss,
        };
        setMessages((prev) => [...prev, assistantMsg]);
      }
      
      if (data.cdss) {
        setCdss(data.cdss);
        
        // If an emergent/urgent triage is returned, switch to CDSS to draw immediate focus on mobile
        if (data.cdss.triageLevel === "EMERGENT" || data.cdss.triageLevel === "URGENT") {
          setMobileTab("cdss");
        }
      }

    } catch (err: any) {
      console.error("API error:", err);
      setErrorBanner(err.message || "Failed to reach AI clinical system. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-blue-500/10 selection:text-blue-900">
      
      {/* Disclaimer Overlay Modal */}
      {!disclaimerAccepted && (
        <DisclaimerModal langCode={currentLang} onAccept={handleAcceptDisclaimer} />
      )}

      {/* API Key Settings Modal */}
      {showApiKeyModal && (
        <ApiKeyModal
          apiKey={customApiKey}
          onSaveApiKey={handleSaveApiKey}
          onClose={() => setShowApiKeyModal(false)}
          langCode={currentLang}
        />
      )}

      {/* Reset Session Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-amber-50 border border-amber-200/60 flex items-center justify-center shrink-0 text-amber-600 font-bold">
                <RefreshCw className="w-5 h-5 text-amber-600" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-slate-900 text-base">
                  {t.resetSession}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t.resetConfirm}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
              <button
                type="button"
                id="btn-cancel-reset"
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 transition border border-slate-200 cursor-pointer"
              >
                {t.cancelBtn || "Cancel"}
              </button>
              <button
                type="button"
                id="btn-confirm-reset"
                onClick={confirmResetSession}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 shadow-sm transition flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                {t.confirmResetBtn || "Reset Session"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Primary Application Header (No-Print) */}
      <header className="bg-white border-b border-slate-200 text-slate-900 shrink-0 px-4 py-3.5 sm:px-8 no-print">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold shadow-sm shrink-0">
              🩺
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-sm sm:text-base font-bold tracking-tight text-slate-800 flex items-center gap-1.5">
                  {t.appTitle} 
                  <span className="text-[10px] font-normal text-slate-400 uppercase tracking-widest border border-slate-200 px-1.5 py-0.5 rounded hidden lg:inline">
                    {t.appVersion}
                  </span>
                </h1>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-500 font-medium italic hidden sm:block">
                {t.appSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden lg:block text-right border-r border-slate-200 pr-3">
              <p className="text-[10px] font-bold text-slate-700">{t.patientId}</p>
              <p className="text-[9px] text-slate-400 font-mono">{t.sessionId}</p>
            </div>

            <div className="px-2.5 py-1 bg-red-50 border border-red-200 text-red-600 rounded-full text-[10px] font-bold animate-pulse hidden xl:block">
              {t.emergencyReady}
            </div>

            {/* API Key Settings Button */}
            <button
              id="btn-api-key"
              onClick={() => setShowApiKeyModal(true)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition border cursor-pointer ${
                customApiKey.trim()
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100"
                  : "bg-white hover:bg-slate-50 border-slate-200 text-slate-700 shadow-sm"
              }`}
              title={customApiKey.trim() ? "Using custom Gemini API Key" : "Set Gemini API Key"}
            >
              <Key className="w-3.5 h-3.5 text-blue-600" />
              <span className="hidden sm:inline">
                {customApiKey.trim() 
                  ? (currentLang === "th" ? "Key ส่วนตัว" : "Custom Key") 
                  : (currentLang === "th" ? "ตั้งค่า Key" : "API Key")}
              </span>
              {customApiKey.trim() && (
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              )}
            </button>

            {/* Language Selector Dropdown */}
            <LanguageSelector currentLang={currentLang} onSelectLanguage={handleSelectLanguage} />

            {/* UTC Clock for operational precision */}
            <div className="hidden md:flex items-center gap-1.5 text-slate-500 text-xs font-mono bg-slate-100 px-2.5 py-1.5 rounded-lg border border-slate-200/60">
              <Clock className="w-3.5 h-3.5 text-blue-600" />
              <span>UTC {new Date().toISOString().substring(11, 16)}</span>
            </div>

            <button
              id="btn-reset-session"
              onClick={handleResetSession}
              className="bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition border border-slate-200 shadow-sm cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-blue-600" />
              <span className="hidden sm:inline">{t.resetSession}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Error Notification Banner */}
      {errorBanner && (
        <div className="bg-red-50 border-b border-red-200 text-red-700 px-4 py-2.5 text-center text-xs font-semibold flex items-center justify-center gap-2 animate-in fade-in slide-in-from-top-1 duration-200 shrink-0 no-print">
          <ShieldAlert className="w-4 h-4 shrink-0 text-red-500" />
          <span>{errorBanner}</span>
          <button 
            onClick={() => setErrorBanner(null)} 
            className="underline ml-4 text-[10px] text-red-600 hover:text-red-800 cursor-pointer"
          >
            {t.closeNotification}
          </button>
        </div>
      )}

      {/* Main Workspace Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-5 flex flex-col md:flex-row gap-4 overflow-hidden">
        
        {/* Mobile-only toggle headers (No-Print) */}
        <div className="flex md:hidden bg-slate-100 border border-slate-200 p-1 rounded-xl shrink-0 no-print">
          <button
            onClick={() => setMobileTab("chat")}
            className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all ${
              mobileTab === "chat" ? "bg-white text-blue-600 shadow-sm border border-slate-200/50" : "text-slate-500"
            }`}
          >
            {t.mobileTabChat}
          </button>
          <button
            onClick={() => setMobileTab("cdss")}
            className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              mobileTab === "cdss" ? "bg-white text-blue-600 shadow-sm border border-slate-200/50" : "text-slate-500"
            }`}
          >
            {t.mobileTabCdss}
            {cdss && cdss.triageLevel !== "UNKNOWN" && (
              <span className={`w-2 h-2 rounded-full ${
                cdss.triageLevel === "EMERGENT" 
                  ? "bg-red-500 animate-ping" 
                  : cdss.triageLevel === "URGENT" 
                    ? "bg-orange-500" 
                    : "bg-blue-500"
              }`} />
            )}
          </button>
        </div>

        {/* Column 1: Chat Window (Interactive History Taking) */}
        <div className={`flex-1 md:flex flex-col h-[calc(100vh-14rem)] md:h-[calc(100vh-9.5rem)] min-h-[400px] ${
          mobileTab === "chat" ? "flex" : "hidden"
        } no-print`}>
          <ChatPanel 
            messages={messages} 
            onSendMessage={handleSendMessage} 
            isLoading={isLoading} 
            langCode={currentLang}
          />
        </div>

        {/* Column 2: Live CDSS Insights Dashboard & Doctors printable report */}
        <div className={`w-full md:w-[42%] md:flex flex-col h-[calc(100vh-14rem)] md:h-[calc(100vh-9.5rem)] min-h-[400px] ${
          mobileTab === "cdss" ? "flex" : "hidden"
        }`}>
          <CDSSDashboard cdss={cdss} langCode={currentLang} />
        </div>

      </main>

      {/* Safety Footer (No-print) */}
      <footer className="bg-slate-900 text-white px-4 sm:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0 no-print">
        <div className="flex items-center gap-2 text-xs">
          <span className="text-red-500 animate-pulse">●</span>
          <span className="font-bold uppercase tracking-widest text-[10px] text-slate-200">{t.safetyNetLabel}</span>
          <span className="text-slate-400 italic text-[11px]">{t.safetyNetText}</span>
        </div>
        <div className="flex gap-4 text-[10px] text-slate-400 font-mono">
          <span>Ref: Harrison's 21st Ed.</span>
          <span>UpToDate 2024.1</span>
          <span className="text-blue-400">{t.clinicalConfidence}</span>
        </div>
      </footer>
    </div>
  );
}
