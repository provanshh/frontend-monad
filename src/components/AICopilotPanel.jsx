import React, { useState } from 'react';
import { Bot, Sparkles, AlertTriangle, ShieldCheck, HelpCircle, Send, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';

export default function AICopilotPanel({ challenge, currentCode, onApplyPatchSuggestion }) {
  const [analysis, setAnalysis] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState([]);

  const handleScanCode = async (customQuery = '') => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          challengeId: challenge.id,
          code: currentCode || challenge.contractCode,
          question: customQuery || query,
        }),
      });
      const data = await res.json();
      setAnalysis(data);

      if (customQuery || query) {
        setHistory((prev) => [
          ...prev,
          { q: customQuery || query, a: data.summary, timestamp: new Date().toLocaleTimeString() }
        ]);
        setQuery('');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200/80 rounded-3xl p-5 flex flex-col h-full shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#2811F4]">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-black text-slate-900 flex items-center gap-1.5">
              AI Security Copilot
              <span className="px-2 py-0.2 rounded-full text-[9px] font-mono font-bold bg-emerald-50 text-emerald-600 border border-emerald-200">
                ACTIVE
              </span>
            </h4>
            <p className="text-[10px] text-slate-400 font-mono">Parallel EVM Vulnerability Scanner</p>
          </div>
        </div>

        <button
          onClick={() => handleScanCode()}
          disabled={isLoading}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 hover:bg-blue-100 border border-blue-200 text-[#2811F4] text-xs font-bold transition-all disabled:opacity-50"
        >
          {isLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
          <span>{analysis ? 'Re-Scan Code' : 'Scan Vulnerability'}</span>
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto py-3.5 space-y-3 font-sans text-xs">
        {!analysis && !isLoading && (
          <div className="text-center py-10 text-slate-500 px-4">
            <Bot className="w-12 h-12 mx-auto text-blue-200 mb-2" />
            <p className="font-bold text-slate-800 mb-1">AI Copilot Ready</p>
            <p className="text-[11px] text-slate-400 max-w-xs mx-auto mb-4">
              Click "Scan Vulnerability" to analyze the contract's execution order and detect exploit vectors.
            </p>
            <button
              onClick={() => handleScanCode()}
              className="px-5 py-2.5 rounded-2xl bg-[#2811F4] hover:bg-[#1f0cd4] text-white font-extrabold text-xs shadow-md shadow-blue-500/20"
            >
              Analyze Contract
            </button>
          </div>
        )}

        {isLoading && (
          <div className="text-center py-12 space-y-2">
            <Loader2 className="w-8 h-8 text-[#2811F4] animate-spin mx-auto" />
            <div className="text-xs text-slate-700 font-mono font-bold">Decompiling AST & checking execution paths...</div>
            <div className="text-[10px] text-slate-400 font-mono">Checking SWC-107, Access Control, Oracle manipulation</div>
          </div>
        )}

        {analysis && !isLoading && (
          <div className="space-y-3">
            {/* Confidence & Verdict Banner */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] uppercase font-mono text-slate-500 font-bold">Analysis Verdict</span>
                <span className="text-[10px] font-mono text-[#2811F4] font-bold">
                  AI Confidence: {analysis.confidence}
                </span>
              </div>
              <p className="text-xs text-slate-800 font-semibold leading-relaxed">
                {analysis.summary}
              </p>
            </div>

            {/* Findings List */}
            {analysis.findings?.length > 0 && (
              <div className="space-y-2">
                <div className="text-[10px] uppercase font-mono text-slate-400 font-bold">Identified Vectors</div>
                {analysis.findings.map((f, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-2.5"
                  >
                    {f.severity === 'CRITICAL' || f.severity === 'HIGH' ? (
                      <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    ) : (
                      <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-slate-900 text-[11px]">{f.type}</span>
                        <span className={`text-[9px] font-bold px-2 py-0.2 rounded-full ${
                          f.severity === 'CRITICAL' ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'
                        }`}>
                          {f.severity}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-snug">{f.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Suggested Steps */}
            {analysis.suggestedSteps?.length > 0 && (
              <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200">
                <div className="text-[10px] uppercase font-mono text-[#2811F4] font-bold mb-1.5 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Suggested Remediation Plan
                </div>
                <ul className="space-y-1">
                  {analysis.suggestedSteps.map((step, idx) => (
                    <li key={idx} className="text-[11px] text-slate-700 leading-snug font-medium">
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Q&A Chat History */}
            {history.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="text-[10px] uppercase font-mono text-slate-400 font-bold">Query Log</div>
                {history.map((item, idx) => (
                  <div key={idx} className="bg-slate-50 p-2.5 rounded-2xl text-[11px] border border-slate-200">
                    <div className="font-bold text-[#2811F4] mb-0.5">Q: {item.q}</div>
                    <div className="text-slate-700">{item.a}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Chat / Query Input */}
      <div className="pt-3 border-t border-slate-100">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (query.trim()) handleScanCode(query);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask AI Copilot about this vulnerability..."
            className="flex-1 px-3.5 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:border-[#2811F4] focus:outline-none"
          />
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="p-2.5 rounded-2xl bg-[#2811F4] hover:bg-[#1f0cd4] text-white disabled:opacity-40 transition-colors shadow-sm"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
