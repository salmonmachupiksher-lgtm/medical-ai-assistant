import React, { useState } from "react";
import { 
  Activity, 
  ShieldAlert, 
  Brain, 
  CheckCircle2, 
  AlertOctagon, 
  UserCheck, 
  Pill, 
  MapPin, 
  Printer, 
  Clipboard, 
  Check, 
  ChevronDown, 
  ChevronUp 
} from "lucide-react";
import { CDSSState } from "../types";
import { getTranslation } from "../i18n";

interface CDSSDashboardProps {
  cdss: CDSSState | null;
  langCode: string;
}

function getTriageStyle(level: string, t: ReturnType<typeof getTranslation>) {
  switch (level) {
    case "EMERGENT":
      return {
        bg: "bg-rose-50/60 border-rose-200",
        text: "text-rose-700",
        badge: "bg-rose-600 text-white",
        border: "border-rose-300",
        ring: "ring-rose-100",
        desc: t.emergentDesc
      };
    case "URGENT":
      return {
        bg: "bg-orange-50/60 border-orange-200",
        text: "text-orange-700",
        badge: "bg-orange-600 text-white",
        border: "border-orange-300",
        ring: "ring-orange-100",
        desc: t.urgentDesc
      };
    case "SEMI-URGENT":
      return {
        bg: "bg-amber-50/60 border-amber-200",
        text: "text-amber-700",
        badge: "bg-amber-500 text-slate-900",
        border: "border-amber-300",
        ring: "ring-amber-100",
        desc: t.semiUrgentDesc
      };
    case "NON-URGENT":
      return {
        bg: "bg-blue-50/40 border-blue-200",
        text: "text-blue-700",
        badge: "bg-blue-600 text-white",
        border: "border-blue-300",
        ring: "ring-blue-100",
        desc: t.nonUrgentDesc
      };
    default:
      return {
        bg: "bg-slate-50 border-slate-200",
        text: "text-slate-600",
        badge: "bg-slate-600 text-white",
        border: "border-slate-300",
        ring: "ring-slate-100",
        desc: t.unknownDesc
      };
  }
}

export default function CDSSDashboard({ cdss, langCode }: CDSSDashboardProps) {
  const [activeTab, setActiveTab] = useState<"dashboard" | "report">("dashboard");
  const [expandedDDx, setExpandedDDx] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const t = getTranslation(langCode);
  const triage = getTriageStyle(cdss?.triageLevel || "UNKNOWN", t);

  const handleCopyText = () => {
    if (!cdss) return;
    const { socrates, differentialDiagnosis, actionPlan } = cdss;
    const ddxStr = differentialDiagnosis
      .map((d, i) => `${i + 1}. ${d.conditionName} (~${d.percentage}%) [Ref: ${d.reference}]\n   - Support: ${d.support.join(", ")}\n   - Refute: ${d.refute.join(", ")}`)
      .join("\n");

    const planStr = [
      `${t.selfCareLabel} ${actionPlan.selfCare.join(", ")}`,
      `${t.otcMedsLabel} ${actionPlan.medicationsInfo.join(", ")}`,
      `${t.suggestedWorkupLabel} ${actionPlan.suggestedWorkup.join(", ")}`,
      `${t.healthcareContextLabel} ${actionPlan.thaiHealthcareContext}`,
      `${t.returnPrecautionsLabel} ${actionPlan.safetyNetting.join(", ")}`
    ].join("\n");

    const textToCopy = `
[${t.reportHeader}]
--------------------------------------------------
Triage: ${cdss.triageLevel}
Explanation: ${cdss.triageExplanation}

${t.socratesTitle}:
- ${t.demographics}: ${socrates.age || t.noData} / ${socrates.sex || t.noData}
- ${t.site}: ${socrates.site || t.noData}
- ${t.character}: ${socrates.character || t.noData}
- ${t.radiation}: ${socrates.radiation || t.noData}
- ${t.associations}: ${socrates.associations || t.noData}
- ${t.severityScale}: ${socrates.severity || "0"}/10
- ${t.pmh}: ${socrates.pmh || t.pmhDefault}
- ${t.medications}: ${socrates.medications || t.medsDefault}
- ${t.allergies}: ${socrates.allergies || t.allergiesDefault}

${t.ddxTitle}:
${ddxStr}

${t.secActionPlan}:
${planStr}
--------------------------------------------------
*${t.disclaimerReportFooter}*
    `.trim();

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col h-full">
      {/* CDSS Dashboard Header */}
      <div className="bg-white border-b border-slate-200 px-5 py-4 shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Brain className="w-5 h-5 text-blue-600" />
            <div>
              <h2 className="text-sm font-bold tracking-tight text-slate-850">Clinical Decision Support (CDSS)</h2>
              <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest font-semibold">Real-time Diagnostic Insights</p>
            </div>
          </div>
          <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 no-print">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`px-3 py-1 text-xs rounded-md transition font-semibold cursor-pointer ${
                activeTab === "dashboard" ? "bg-white text-slate-900 shadow-sm border border-slate-200/50" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {t.dashboardTab}
            </button>
            <button
              onClick={() => {
                if (cdss) setActiveTab("report");
              }}
              disabled={!cdss}
              className={`px-3 py-1 text-xs rounded-md transition font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                activeTab === "report" ? "bg-white text-slate-900 shadow-sm border border-slate-200/50" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {t.reportTab}
            </button>
          </div>
        </div>
      </div>

      {!cdss ? (
        /* Empty State / Initial Instructions */
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-slate-50/50 space-y-4">
          <div className="w-14 h-14 bg-white border border-slate-150 shadow-sm rounded-xl flex items-center justify-center text-slate-400">
            <Activity className="w-6 h-6 text-slate-400" />
          </div>
          <div className="max-w-xs space-y-1">
            <h4 className="font-bold text-slate-700 text-sm">{t.cdssEmptyTitle}</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t.cdssEmptyDesc}
            </p>
          </div>
        </div>
      ) : (
        /* CDSS Tabs Container */
        <div className="flex-1 overflow-y-auto bg-slate-50/30">
          {activeTab === "dashboard" ? (
            <div className="p-5 space-y-6">
              
              {/* 1. TRIAGE STATUS PANEL */}
              <div className={`border rounded-xl p-4.5 ${triage.bg} transition-colors duration-300 shadow-sm`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full uppercase ${triage.badge}`}>
                        Triage: {cdss.triageLevel}
                      </span>
                      {cdss.triageLevel === "EMERGENT" && (
                        <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-ping shrink-0" />
                      )}
                    </div>
                    <h3 className="font-bold text-slate-800 text-sm mt-1">
                      {cdss.triageExplanation || "Evaluating..."}
                    </h3>
                  </div>
                  <AlertOctagon className={`w-10 h-10 shrink-0 ${cdss.triageLevel === "EMERGENT" || cdss.triageLevel === "URGENT" ? "text-red-500 animate-bounce" : "text-slate-400"}`} />
                </div>
                <p className="text-xs text-slate-500 leading-relaxed mt-2.5 pt-2.5 border-t border-slate-200/50">
                  {triage.desc}
                </p>
              </div>

              {/* 2. ACTIVE RED FLAGS MATRIX */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3.5 shadow-sm">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-rose-500" />
                  {t.redFlagsTitle}
                </h3>
                
                {cdss.detectedRedFlags.length > 0 ? (
                  <div className="bg-rose-50 border border-rose-150 rounded-lg p-3.5 space-y-2">
                    <div className="text-xs text-rose-800 font-bold flex items-center gap-1.5 uppercase tracking-wide">
                      <AlertOctagon className="w-4 h-4 shrink-0 text-rose-600 animate-pulse-red rounded-full" />
                      {t.redFlagsDetected}
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-rose-700 font-medium">
                      {cdss.detectedRedFlags.map((flag, i) => (
                        <li key={i}>{flag}</li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="bg-blue-50/40 border border-blue-100 rounded-lg p-3.5 text-xs text-blue-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>{t.noRedFlags}</span>
                  </div>
                )}
              </div>

              {/* 3. DIFFERENTIAL DIAGNOSIS ESTIMATE & METRICS */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-sm">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-500" />
                  {t.ddxTitle}
                </h3>

                <div className="space-y-3.5">
                  {cdss.differentialDiagnosis.map((ddx, idx) => {
                    const isExpanded = expandedDDx === idx;
                    return (
                      <div key={idx} className="border border-slate-100 bg-white rounded-lg p-3.5 space-y-2 hover:border-slate-200 transition">
                        <div className="flex items-center justify-between gap-2">
                          <div className="space-y-0.5">
                            <span className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                              {idx + 1}. {ddx.conditionName}
                            </span>
                            <span className="text-[10px] text-slate-400 italic">Ref: {ddx.reference}</span>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="font-mono font-bold text-xs text-slate-800 bg-slate-100 px-2 py-0.5 rounded border border-slate-200/50">
                              ~{ddx.percentage}%
                            </span>
                          </div>
                        </div>

                        {/* Custom SVG/CSS Progress Bar for percentages */}
                        <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                          <div 
                            className="bg-blue-600 h-1.5 rounded-full transition-all duration-500"
                            style={{ width: `${ddx.percentage}%` }}
                          />
                        </div>

                        {/* Collapsible supporting/refuting details */}
                        <div className="pt-1.5">
                          <button
                            onClick={() => setExpandedDDx(isExpanded ? null : idx)}
                            className="text-[10px] text-blue-600 font-semibold flex items-center gap-0.5 hover:text-blue-700 cursor-pointer"
                          >
                            {isExpanded ? (
                              <>{t.hideDetails} <ChevronUp className="w-3 h-3" /></>
                            ) : (
                              <>{t.showDetails} <ChevronDown className="w-3 h-3" /></>
                            )}
                          </button>

                          {isExpanded && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3 pt-3 border-t border-slate-100 text-[11px] animate-in slide-in-from-top-1 duration-200">
                              <div className="space-y-1">
                                <span className="font-bold text-slate-800 text-[10px] flex items-center gap-1 text-blue-700">
                                  {t.supportLR}
                                </span>
                                {ddx.support.length > 0 ? (
                                  <ul className="list-disc pl-3.5 space-y-0.5 text-slate-600">
                                    {ddx.support.map((s, i) => <li key={i}>{s}</li>)}
                                  </ul>
                                ) : (
                                  <span className="text-slate-400 italic">{t.noData}</span>
                                )}
                              </div>
                              <div className="space-y-1">
                                <span className="font-bold text-slate-800 text-[10px] flex items-center gap-1 text-rose-600">
                                  {t.refuteLR}
                                </span>
                                {ddx.refute.length > 0 ? (
                                  <ul className="list-disc pl-3.5 space-y-0.5 text-slate-600">
                                    {ddx.refute.map((r, i) => <li key={i}>{r}</li>)}
                                  </ul>
                                ) : (
                                  <span className="text-slate-400 italic">{t.noRefuteData}</span>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 4. STRUCTURED SOCRATES PROFILE */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3.5 shadow-sm">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-blue-500" />
                  {t.socratesTitle}
                </h3>

                <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
                  <div className="space-y-0.5 border-b border-slate-100 pb-1.5">
                    <span className="text-slate-400">{t.demographics}</span>
                    <p className="font-medium text-slate-850">
                      {cdss.socrates.age || cdss.socrates.sex ? `${cdss.socrates.age || t.noData} / ${cdss.socrates.sex || t.noData}` : t.noData}
                    </p>
                  </div>
                  <div className="space-y-0.5 border-b border-slate-100 pb-1.5">
                    <span className="text-slate-400">{t.site}</span>
                    <p className="font-medium text-slate-850">{cdss.socrates.site || t.noData}</p>
                  </div>
                  <div className="space-y-0.5 border-b border-slate-100 pb-1.5">
                    <span className="text-slate-400">{t.onset}</span>
                    <p className="font-medium text-slate-850">{cdss.socrates.onset || t.noData}</p>
                  </div>
                  <div className="space-y-0.5 border-b border-slate-100 pb-1.5">
                    <span className="text-slate-400">{t.character}</span>
                    <p className="font-medium text-slate-850">{cdss.socrates.character || t.noData}</p>
                  </div>
                  <div className="space-y-0.5 border-b border-slate-100 pb-1.5">
                    <span className="text-slate-400">{t.radiation}</span>
                    <p className="font-medium text-slate-850">{cdss.socrates.radiation || t.noData}</p>
                  </div>
                  <div className="space-y-0.5 border-b border-slate-100 pb-1.5">
                    <span className="text-slate-400">{t.associations}</span>
                    <p className="font-medium text-slate-850">{cdss.socrates.associations || t.noData}</p>
                  </div>
                  <div className="space-y-0.5 border-b border-slate-100 pb-1.5">
                    <span className="text-slate-400">{t.timing}</span>
                    <p className="font-medium text-slate-850">{cdss.socrates.timing || t.noData}</p>
                  </div>
                  <div className="space-y-0.5 border-b border-slate-100 pb-1.5">
                    <span className="text-slate-400">{t.exacerbatingRelieving}</span>
                    <p className="font-medium text-slate-850">{cdss.socrates.exacerbatingRelieving || t.noData}</p>
                  </div>
                  <div className="space-y-0.5 border-b border-slate-100 pb-1.5 col-span-2">
                    <span className="text-slate-400">{t.severityScale}</span>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden flex">
                        {Array.from({ length: 10 }).map((_, i) => {
                          const val = parseInt(cdss.socrates.severity) || 0;
                          return (
                            <div 
                              key={i} 
                              className={`flex-1 border-r border-white/40 last:border-0 ${
                                i < val 
                                  ? val > 7 
                                    ? "bg-red-500" 
                                    : val > 4 
                                      ? "bg-orange-500" 
                                      : "bg-blue-600"
                                  : "bg-slate-200"
                              }`} 
                            />
                          );
                        })}
                      </div>
                      <span className="font-mono font-bold text-slate-850">{cdss.socrates.severity || "0"}/10</span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-150 rounded-xl p-3.5 text-[11px] space-y-2">
                  <div className="flex justify-between">
                    <span className="font-bold text-slate-400 uppercase tracking-wide">{t.pmh}:</span>
                    <span className="font-medium text-slate-800 text-right">{cdss.socrates.pmh || t.pmhDefault}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-bold text-slate-400 uppercase tracking-wide">{t.medications}:</span>
                    <span className="font-medium text-slate-800 text-right">{cdss.socrates.medications || t.medsDefault}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-bold text-slate-400 uppercase tracking-wide">{t.allergies}:</span>
                    <span className="font-semibold text-rose-700 text-right">{cdss.socrates.allergies || t.allergiesDefault}</span>
                  </div>
                </div>
              </div>

            </div>
          ) : (
            /* PRINTABLE CLINICAL REPORT TAB */
            <div className="p-5 space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6 shadow-sm relative overflow-hidden" id="doctor-report-view">
                
                {/* Print layout watermark background */}
                <div className="absolute right-6 top-6 opacity-[0.02] pointer-events-none no-print">
                  <Brain className="w-64 h-64 text-blue-600" />
                </div>

                {/* Header */}
                <div className="border-b-2 border-slate-900 pb-4 flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Clinical Note</span>
                    <h2 className="font-bold text-slate-950 text-sm tracking-tight leading-tight uppercase">{t.reportHeader}</h2>
                    <p className="text-[9px] text-slate-400 font-mono">{t.generatedDate}: {new Date().toLocaleDateString()} • ID: a1e2974e-cdss</p>
                  </div>
                  <span className={`text-[9px] font-mono font-bold px-3 py-1 rounded-full uppercase shrink-0 ${triage.badge}`}>
                    TRIAGE: {cdss.triageLevel}
                  </span>
                </div>

                {/* Patient Summary Section */}
                <div className="space-y-3">
                  <h4 className="font-bold text-slate-950 text-xs border-b border-slate-200 pb-1 uppercase tracking-wider">
                    {t.secPatientHistory}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-[11px] leading-relaxed text-slate-700">
                    <p><strong>{t.demographics}:</strong> {cdss.socrates.age || t.noData} / {cdss.socrates.sex || t.noData}</p>
                    <p><strong>{t.site}:</strong> {cdss.socrates.site || t.noData}</p>
                    <p><strong>{t.onset}:</strong> {cdss.socrates.onset || t.noData}</p>
                    <p><strong>{t.character}:</strong> {cdss.socrates.character || t.noData}</p>
                    <p><strong>{t.severityScale}:</strong> {cdss.socrates.severity ? `${cdss.socrates.severity}/10` : t.noData}</p>
                    <p><strong>{t.associations}:</strong> {cdss.socrates.associations || t.noData}</p>
                    <p><strong>{t.radiation}:</strong> {cdss.socrates.radiation || t.noData}</p>
                    <p><strong>{t.timing}:</strong> {cdss.socrates.timing || t.noData}</p>
                  </div>
                </div>

                {/* Clinical Comorbidities */}
                <div className="space-y-3">
                  <h4 className="font-bold text-slate-950 text-xs border-b border-slate-200 pb-1 uppercase tracking-wider">
                    {t.secBackgroundMeds}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[11px]">
                    <div className="p-2.5 bg-slate-50 border border-slate-200/40 rounded-lg">
                      <span className="font-bold block text-slate-400 text-[10px] uppercase tracking-wide">{t.pmh}</span>
                      <p className="text-slate-800 font-medium mt-0.5">{cdss.socrates.pmh || t.pmhDefault}</p>
                    </div>
                    <div className="p-2.5 bg-slate-50 border border-slate-200/40 rounded-lg">
                      <span className="font-bold block text-slate-400 text-[10px] uppercase tracking-wide">{t.medications}</span>
                      <p className="text-slate-800 font-medium mt-0.5">{cdss.socrates.medications || t.medsDefault}</p>
                    </div>
                    <div className="p-2.5 bg-slate-50 border border-slate-200/40 rounded-lg">
                      <span className="font-bold block text-slate-400 text-[10px] uppercase tracking-wide">{t.allergies}</span>
                      <p className="text-rose-700 font-bold mt-0.5">{cdss.socrates.allergies || t.allergiesDefault}</p>
                    </div>
                  </div>
                </div>

                {/* Differential Diagnoses */}
                <div className="space-y-3">
                  <h4 className="font-bold text-slate-950 text-xs border-b border-slate-200 pb-1 uppercase tracking-wider">
                    {t.secDDx}
                  </h4>
                  <div className="space-y-2">
                    {cdss.differentialDiagnosis.map((ddx, i) => (
                      <div key={i} className="text-[11px] bg-slate-50 border border-slate-100 p-2.5 rounded-lg">
                        <div className="flex justify-between items-center font-bold">
                          <span className="text-slate-850">{i + 1}. {ddx.conditionName}</span>
                          <span className="font-mono text-slate-500 font-medium">~{ddx.percentage}% (Ref: {ddx.reference})</span>
                        </div>
                        {ddx.support.length > 0 && (
                          <p className="text-slate-500 mt-1 leading-relaxed text-[10px]">
                            <strong>{t.supportLR}:</strong> {ddx.support.join(", ")}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Suggested Action Plan */}
                <div className="space-y-3.5">
                  <h4 className="font-bold text-slate-950 text-xs border-b border-slate-200 pb-1 uppercase tracking-wider">
                    {t.secActionPlan}
                  </h4>
                  <div className="space-y-3 text-[11px] leading-relaxed text-slate-700">
                    <div>
                      <strong className="text-slate-900 flex items-center gap-1">
                        <Check className="w-3.5 h-3.5 text-blue-600" /> {t.selfCareLabel}
                      </strong>
                      <p className="pl-4.5 text-slate-600">{cdss.actionPlan.selfCare.join(", ")}</p>
                    </div>
                    <div>
                      <strong className="text-slate-900 flex items-center gap-1">
                        <Pill className="w-3.5 h-3.5 text-blue-600" /> {t.otcMedsLabel}
                      </strong>
                      <p className="pl-4.5 text-slate-600">{cdss.actionPlan.medicationsInfo.join(", ")}</p>
                    </div>
                    <div>
                      <strong className="text-slate-900 flex items-center gap-1">
                        <Activity className="w-3.5 h-3.5 text-blue-600" /> {t.suggestedWorkupLabel}
                      </strong>
                      <p className="pl-4.5 text-slate-600">{cdss.actionPlan.suggestedWorkup.join(", ")}</p>
                    </div>
                    <div>
                      <strong className="text-slate-900 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-blue-600" /> {t.healthcareContextLabel}
                      </strong>
                      <p className="pl-4.5 text-slate-600">{cdss.actionPlan.thaiHealthcareContext}</p>
                    </div>
                    <div className="bg-rose-50 border border-rose-150 rounded-lg p-3">
                      <strong className="text-rose-900 flex items-center gap-1 text-[11px] font-bold">
                        {t.returnPrecautionsLabel}
                      </strong>
                      <p className="pl-4.5 text-rose-700 text-[10px] font-medium mt-1">
                        {cdss.actionPlan.safetyNetting.join(", ")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer disclaimer for printed format */}
                <div className="border-t border-slate-200 pt-3 text-[9px] text-slate-400 leading-relaxed text-center">
                  {t.disclaimerReportFooter}
                </div>

              </div>

              {/* Action Buttons for Report */}
              <div className="flex gap-3 no-print">
                <button
                  id="btn-print-report"
                  onClick={handlePrint}
                  className="flex-1 bg-slate-950 hover:bg-slate-800 text-white text-xs font-semibold py-3 px-4 rounded-xl shadow transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  {t.printReportBtn}
                </button>
                <button
                  id="btn-copy-report"
                  onClick={handleCopyText}
                  className="flex-1 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold py-3 px-4 rounded-xl shadow transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-blue-600" />
                      {t.copiedSuccessBtn}
                    </>
                  ) : (
                    <>
                      <Clipboard className="w-4 h-4" />
                      {t.copyReportBtn}
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
