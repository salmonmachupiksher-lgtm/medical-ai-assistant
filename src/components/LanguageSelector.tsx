import React, { useState, useRef, useEffect } from "react";
import { Globe, ChevronDown, Check, Search, Sparkles } from "lucide-react";
import { Language, SUPPORTED_LANGUAGES } from "../i18n";

interface LanguageSelectorProps {
  currentLang: string;
  onSelectLanguage: (langCode: string, langName: string) => void;
}

export default function LanguageSelector({ currentLang, onSelectLanguage }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [customLanguage, setCustomLanguage] = useState("");
  const popoverRef = useRef<HTMLDivElement>(null);

  const currentLangObj = SUPPORTED_LANGUAGES.find((l) => l.code === currentLang) || {
    code: currentLang,
    name: currentLang,
    nativeName: currentLang.toUpperCase(),
    flag: "🌐",
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredLanguages = SUPPORTED_LANGUAGES.filter(
    (l) =>
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.nativeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (lang: Language) => {
    onSelectLanguage(lang.code, lang.name);
    setIsOpen(false);
    setSearchQuery("");
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customLanguage.trim()) return;
    const name = customLanguage.trim();
    const code = name.toLowerCase().slice(0, 5);
    onSelectLanguage(code, name);
    setIsOpen(false);
    setSearchQuery("");
    setCustomLanguage("");
  };

  return (
    <div className="relative inline-block text-left" ref={popoverRef}>
      <button
        type="button"
        id="btn-language-selector"
        onClick={() => setIsOpen(!isOpen)}
        className="bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200/80 px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition shadow-sm cursor-pointer"
        title="Change language / เลือกภาษา"
      >
        <span className="text-sm leading-none">{currentLangObj.flag}</span>
        <span className="font-bold hidden sm:inline">{currentLangObj.nativeName}</span>
        <span className="font-bold sm:hidden">{currentLangObj.code.toUpperCase()}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white rounded-xl shadow-xl border border-slate-200 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
          <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
            <Globe className="w-4 h-4 text-blue-600 shrink-0" />
            <span className="text-xs font-bold text-slate-800">Select Language / เลือกภาษา</span>
          </div>

          {/* Search box */}
          <div className="p-2 border-b border-slate-150 bg-white">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search language / ค้นหาภาษา..."
                className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>

          {/* Language list */}
          <div className="max-h-60 overflow-y-auto p-1.5 space-y-0.5">
            {filteredLanguages.length > 0 ? (
              filteredLanguages.map((lang) => {
                const isSelected = lang.code === currentLang;
                return (
                  <button
                    key={lang.code}
                    onClick={() => handleSelect(lang)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition cursor-pointer ${
                      isSelected
                        ? "bg-blue-50 text-blue-700 font-bold"
                        : "hover:bg-slate-100 text-slate-700"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-base leading-none">{lang.flag}</span>
                      <span>{lang.nativeName}</span>
                      <span className="text-[10px] text-slate-400 font-mono">({lang.name})</span>
                    </div>
                    {isSelected && <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />}
                  </button>
                );
              })
            ) : (
              <div className="p-3 text-center text-xs text-slate-500">
                ไม่พบภาษาที่ค้นหาในรายการหลัก
              </div>
            )}
          </div>

          {/* Custom language input fallback for any global language */}
          <div className="p-2.5 bg-slate-50 border-t border-slate-200">
            <form onSubmit={handleCustomSubmit} className="flex gap-1.5">
              <input
                type="text"
                value={customLanguage}
                onChange={(e) => setCustomLanguage(e.target.value)}
                placeholder="Other language (e.g., Swahili, Esperanto)..."
                className="flex-1 bg-white border border-slate-200 rounded-md px-2.5 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="submit"
                disabled={!customLanguage.trim()}
                className="bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-[10px] font-bold px-2.5 py-1 rounded-md transition flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-amber-400" />
                Apply
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
