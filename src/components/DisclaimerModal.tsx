import React from "react";
import { ShieldAlert, AlertTriangle, Phone, Check } from "lucide-react";
import { getTranslation } from "../i18n";

interface DisclaimerModalProps {
  langCode: string;
  onAccept: () => void;
}

export default function DisclaimerModal({ langCode, onAccept }: DisclaimerModalProps) {
  const t = getTranslation(langCode);

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-xl border border-slate-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in duration-200">
        <div className="bg-rose-50/60 border-b border-rose-100 p-6 text-rose-950 flex items-center gap-3">
          <ShieldAlert className="w-6 h-6 shrink-0 text-rose-600" />
          <div>
            <h1 className="text-sm font-bold tracking-tight text-rose-900">{t.discTitle}</h1>
            <p className="text-rose-600 text-[10px] font-mono tracking-wider font-semibold uppercase">{t.discSubtitle}</p>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-rose-50/30 border border-rose-100 rounded-lg p-4 flex gap-3 text-rose-850 text-sm">
            <AlertTriangle className="w-5 h-5 shrink-0 text-rose-500 mt-0.5" />
            <div>
              <strong className="font-bold text-rose-900">{t.discWarningHeader}</strong>
              <ul className="list-disc pl-4 mt-2 space-y-1.5 text-xs text-rose-700 font-medium">
                <li>{t.discWarning1}</li>
                <li>{t.discWarning2}</li>
                <li>{t.discWarning3}</li>
              </ul>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Phone className="w-4 h-4 text-red-500" />
              {t.discRedFlagsTitle}
            </h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              {t.discRedFlagsDesc}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 leading-relaxed">
                {t.discRf1}
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 leading-relaxed">
                {t.discRf2}
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 leading-relaxed">
                {t.discRf3}
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 leading-relaxed">
                {t.discRf4}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-5 text-center">
            <button
              id="btn-accept-disclaimer"
              onClick={onAccept}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-150 shadow-sm hover:shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              {t.discAcceptBtn}
            </button>
            <p className="text-[10px] text-slate-400 mt-2.5">
              {t.discAcceptNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
