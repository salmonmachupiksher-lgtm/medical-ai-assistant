import React, { useState } from "react";
import { Key, Eye, EyeOff, Check, Trash2, ExternalLink, ShieldCheck, X } from "lucide-react";
import { getTranslation } from "../i18n";

interface ApiKeyModalProps {
  apiKey: string;
  onSaveApiKey: (key: string) => void;
  onClose: () => void;
  langCode: string;
}

export default function ApiKeyModal({ apiKey, onSaveApiKey, onClose, langCode }: ApiKeyModalProps) {
  const [inputKey, setInputKey] = useState<string>(apiKey);
  const [showKey, setShowKey] = useState<boolean>(false);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const isThai = langCode === "th";

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveApiKey(inputKey.trim());
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 800);
  };

  const handleClear = () => {
    setInputKey("");
    onSaveApiKey("");
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-in zoom-in-95 duration-150 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/60 flex items-center justify-center shrink-0 text-blue-600">
            <Key className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              {isThai ? "ตั้งค่า Gemini API Key ของคุณ" : "Gemini API Key Settings"}
            </h3>
            <p className="text-xs text-slate-500">
              {isThai ? "ใช้โควตา API ของคุณเองสำหรับใช้งานระบบ CDSS" : "Use your own API quota for CDSS analysis"}
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              {isThai ? "Gemini API Key (จาก Google AI Studio)" : "Gemini API Key (Google AI Studio)"}
            </label>
            <div className="relative flex items-center">
              <input
                type={showKey ? "text" : "password"}
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                placeholder={isThai ? "วาง API Key ของคุณที่นี่ (AIzaSy...)" : "Paste your API key here (AIzaSy...)"}
                className="w-full pl-3 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white font-mono transition"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-2.5 text-slate-400 hover:text-slate-600 p-1 rounded-md transition cursor-pointer"
              >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Status Note */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-xs space-y-1.5">
            <div className="flex items-center gap-2 text-slate-700 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                {inputKey.trim()
                  ? isThai ? "กำลังใช้ API Key ส่วนตัว (บันทึกในอุปกรณ์นี้เท่านั้น)" : "Custom API Key active (Stored locally)"
                  : isThai ? "กำลังใช้ System Default Key (ระบบส่วนกลาง)" : "Using System Default Key"}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              {isThai
                ? "API Key ของคุณจะถูกเก็บไว้เฉพาะในเบราว์เซอร์ของคุณ (LocalStorage) และส่งตรงไปยังระบบวิเคราะห์ ปลอดภัยและไม่บันทึกในเซิร์ฟเวอร์"
                : "Your API key is saved only in your browser (LocalStorage) and sent directly to the server for requests."}
            </p>
          </div>

          {/* Link to get key */}
          <div className="text-[11px] text-blue-600 flex items-center gap-1 hover:underline">
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-medium"
            >
              <span>{isThai ? "รับ Gemini API Key ฟรีจาก Google AI Studio" : "Get a free Gemini API Key from Google AI Studio"}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
            {apiKey ? (
              <button
                type="button"
                onClick={handleClear}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 border border-rose-200 transition flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{isThai ? "ลบ Key และใช้ Default" : "Clear Key"}</span>
              </button>
            ) : <div />}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 border border-slate-200 transition cursor-pointer"
              >
                {isThai ? "ยกเลิก" : "Cancel"}
              </button>
              <button
                type="submit"
                className={`px-4 py-2 rounded-xl text-xs font-semibold text-white shadow-sm transition flex items-center gap-1.5 cursor-pointer ${
                  savedSuccess ? "bg-emerald-600" : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {savedSuccess ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>{isThai ? "บันทึกเรียบร้อย!" : "Saved!"}</span>
                  </>
                ) : (
                  <span>{isThai ? "บันทึกการตั้งค่า" : "Save Key"}</span>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
