import React, { useRef, useEffect, useState } from "react";
import { Send, Activity, User, HeartHandshake, HelpCircle } from "lucide-react";
import { Message } from "../types";
import { getTranslation } from "../i18n";

// Simple, robust custom Markdown-lite formatter to guarantee compatibility in all environments
export function FormatResponseText({ text }: { text: string }) {
  if (!text) return null;

  const lines = text.split("\n");
  return (
    <div className="space-y-1.5 text-sm leading-relaxed text-slate-700">
      {lines.map((line, i) => {
        let trimmed = line.trim();

        // Check for headers
        if (trimmed.startsWith("###")) {
          return (
            <h4 key={i} className="font-display font-bold text-slate-800 text-sm mt-3 mb-1 flex items-center">
              {trimmed.replace("###", "").trim()}
            </h4>
          );
        }
        if (trimmed.startsWith("##")) {
          return (
            <h3 key={i} className="font-display font-bold text-slate-800 text-base mt-4 mb-1.5 border-b border-slate-100 pb-1">
              {trimmed.replace("##", "").trim()}
            </h3>
          );
        }

        // Check for bold styling **text**
        let formattedText: React.ReactNode[] = [];
        const parts = line.split(/(\*\*.*?\*\*)/g);
        parts.forEach((part, idx) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            formattedText.push(
              <strong key={idx} className="font-bold text-slate-900">
                {part.slice(2, -2)}
              </strong>
            );
          } else {
            formattedText.push(part);
          }
        });

        // Check for bullet lists
        if (trimmed.startsWith("-") || trimmed.startsWith("*")) {
          return (
            <div key={i} className="flex gap-2 pl-3 items-start my-0.5">
              <span className="text-blue-500 shrink-0 mt-1.5 text-[6px]">●</span>
              <span className="flex-1">{formattedText.slice(1)}</span>
            </div>
          );
        }

        // Check for numbered lists
        const numMatch = trimmed.match(/^(\d+)\.\s(.*)/);
        if (numMatch) {
          return (
            <div key={i} className="flex gap-2 pl-3 items-start my-0.5">
              <span className="font-mono text-xs font-semibold text-blue-600 mt-0.5">{numMatch[1]}.</span>
              <span className="flex-1">{formattedText}</span>
            </div>
          );
        }

        return <p key={i} className="min-h-[1rem]">{formattedText}</p>;
      })}
    </div>
  );
}

interface ChatPanelProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  langCode: string;
}

export default function ChatPanel({ messages, onSendMessage, isLoading, langCode }: ChatPanelProps) {
  const [inputText, setInputText] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);
  const t = getTranslation(langCode);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText);
    setInputText("");
  };

  const handleQuickSelect = (text: string) => {
    if (isLoading) return;
    onSendMessage(text);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 border border-slate-200 rounded-xl overflow-hidden shadow-sm">
      {/* Header */}
      <div className="bg-white px-5 py-4 border-b border-slate-250 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-50 border border-blue-100 rounded-lg flex items-center justify-center text-blue-600">
            <HeartHandshake className="w-4.5 h-4.5" />
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-tight text-slate-800">{t.chatHeader}</h2>
            <p className="text-[10px] text-slate-400 flex items-center gap-1 font-medium tracking-wide uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" /> {t.activeSession}
            </p>
          </div>
        </div>
        <div className="text-[9px] font-bold font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded tracking-wider uppercase border border-slate-150">
          v2.0 GP-CDSS
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
            <div className="w-14 h-14 bg-white border border-slate-100 shadow-sm rounded-full flex items-center justify-center text-slate-400">
              <HelpCircle className="w-7 h-7 text-slate-400" />
            </div>
            <div className="max-w-md space-y-1">
              <h3 className="font-bold text-slate-800 text-sm">{t.emptyChatTitle}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {t.emptyChatDesc}
              </p>
            </div>

            <div className="w-full max-w-md pt-4">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2.5 text-left pl-1">
                {t.quickScenariosHeader}
              </div>
              <div className="grid grid-cols-1 gap-2">
                {t.quickScenarios.map((qs, idx) => (
                  <button
                    key={idx}
                    id={`quick-symptom-${idx}`}
                    onClick={() => handleQuickSelect(qs.text)}
                    className="p-3 bg-white hover:bg-slate-100 border border-slate-200 hover:border-slate-300 text-slate-700 text-xs text-left rounded-xl transition cursor-pointer shadow-sm flex items-center justify-between"
                  >
                    <span className="font-medium">{qs.label}</span>
                    <span className="text-[9px] px-2 py-0.5 rounded-full uppercase font-bold font-mono bg-slate-50 border border-slate-150 text-slate-500">
                      {qs.severity}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => {
              const isAI = msg.role === "assistant";
              return (
                <div
                  key={msg.id}
                  id={`message-${msg.id}`}
                  className={`flex gap-3 max-w-[85%] ${isAI ? "mr-auto" : "ml-auto flex-row-reverse"}`}
                >
                  {/* Avatar */}
                  <div className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center border text-xs font-bold ${
                    isAI 
                      ? "bg-slate-100 border-slate-200 text-slate-700" 
                      : "bg-slate-900 border-slate-800 text-slate-100"
                  }`}>
                    {isAI ? <Activity className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>

                  {/* Message Bubble */}
                  <div className={`p-4 rounded-xl shadow-sm space-y-1.5 ${
                    isAI 
                      ? "bg-white border border-slate-200 rounded-tl-none" 
                      : "bg-blue-600 text-white border border-blue-700 rounded-tr-none"
                  }`}>
                    {isAI ? (
                      <FormatResponseText text={msg.text} />
                    ) : (
                      <p className="text-sm whitespace-pre-line leading-relaxed">{msg.text}</p>
                    )}
                    <span className={`block text-[9px] text-right mt-1.5 ${isAI ? "text-slate-400" : "text-blue-100"}`}>
                      {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex gap-3 max-w-[85%] mr-auto">
                <div className="w-8 h-8 shrink-0 rounded-lg flex items-center justify-center border bg-blue-50 border-blue-100 text-blue-600 animate-spin">
                  <Activity className="w-4 h-4" />
                </div>
                <div className="bg-white border border-slate-200 p-4 rounded-xl rounded-tl-none shadow-sm flex items-center gap-3">
                  <div className="flex space-x-1.5">
                    <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce"></div>
                  </div>
                  <span className="text-xs text-slate-500 font-medium">{t.evaluatingCdss}</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
        )}
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-slate-200 shrink-0 flex gap-2">
        <input
          id="chat-input"
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={isLoading ? t.chatPlaceholderLoading : t.chatPlaceholderNormal}
          disabled={isLoading}
          className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition disabled:opacity-60"
        />
        <button
          id="btn-send-message"
          type="submit"
          disabled={isLoading || !inputText.trim()}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-100 text-white disabled:text-slate-400 p-3.5 rounded-lg transition shadow-sm hover:shadow-md disabled:shadow-none shrink-0 flex items-center justify-center cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
