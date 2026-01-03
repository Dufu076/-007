
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import { OracleResult, Language, DivinationCategory } from '../types.ts';
import { TRANSLATIONS, ORACLE_DATA } from '../constants.tsx';

interface AIAnalystProps {
  currentResult: OracleResult | null;
  bodyResult: OracleResult | null;
  category: DivinationCategory;
  lang: Language;
  topic: string;
}

export const AIAnalyst: React.FC<AIAnalystProps> = ({ currentResult, bodyResult, category, lang, topic }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [sources, setSources] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState<'thinking' | 'search' | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [feedbackGiven, setFeedbackGiven] = useState(false);
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const toggleReadAloud = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    if (!analysis) return;
    const utterance = new SpeechSynthesisUtterance(analysis);
    utterance.lang = lang === 'zh' ? 'zh-CN' : 'en-US';
    const voices = window.speechSynthesis.getVoices();
    const targetVoice = voices.find(v => v.lang.startsWith(utterance.lang));
    if (targetVoice) utterance.voice = targetVoice;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    speechRef.current = utterance;
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleDeepAnalysis = async () => {
    if (!currentResult || !bodyResult) return;
    setIsLoading(true);
    setMode('thinking');
    setAnalysis(null);
    setSources([]);
    setFeedbackGiven(false);
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const bodyInfo = ORACLE_DATA[bodyResult];
      const funcInfo = ORACLE_DATA[currentResult];
      const catName = t[`cat_${category}`];
      
      const prompt = lang === 'zh' 
        ? `针对“${catName}”类问题：“${topic || "综合分析"}”。
           本次采用“双宫断事”法：
           体宫（现状）：${bodyResult}（${bodyInfo.meaning.zh}）。
           用宫（结果）：${currentResult}（${funcInfo.meaning.zh}）。
           
           请以该行业专家的视角，结合小六壬数理格局进行解析：
           1. 现状剖析：描述该行业或事项目前的体象特征。
           2. 格局演变：详细推演从“体”到“用”的因果转化过程。
           3. 多维分析：分别从“利、害、隐、显”四个维度对该事项进行深入定性。
           4. 行业建议：给出针对性的行动方案。`
        : `Category: ${catName}. Topic: "${topic || "General Analysis"}". 
           Method: Double Palace (Body-Function).
           Body (Situation): ${bodyResult}.
           Function (Outcome): ${currentResult}.
           
           As an expert in the ${catName} sector, interpret this I-Ching logic:
           1. Situation: Describe the current state characteristics of this matter.
           2. Evolution: How the Body transforms into the Function outcome.
           3. Multi-dimensional Analysis: Opportunities, Risks, Hidden factors, and Visible signs.
           4. Professional Advice: Provide specific actionable guidance.`;
           
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
        config: { thinkingConfig: { thinkingBudget: 32768 } },
      });
      setAnalysis(response.text);
    } catch (error) {
      console.error("AI Analysis Error:", error);
      setAnalysis(lang === 'zh' ? "格局复杂，灵机受阻，请稍后再试。" : "The formation is too complex to read now. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearchGrounding = async () => {
    if (!currentResult) return;
    setIsLoading(true);
    setMode('search');
    setAnalysis(null);
    setSources([]);
    setFeedbackGiven(false);
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = lang === 'zh'
        ? `针对“${t[`cat_${category}`]}”事项，卦象为“${bodyResult}➔${currentResult}”。用户咨询：“${topic || "实时时运"}”。请结合该领域的最新实时动态，给出现实映射建议。`
        : `Formation: "${bodyResult} to ${currentResult}" for ${category}. Topic: "${topic || "Live trends"}". Use real-time data in this specific sector to provide mapping advice.`;
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: { tools: [{ googleSearch: {} }] },
      });
      setAnalysis(response.text);
      if (response.candidates?.[0]?.groundingMetadata?.groundingChunks) {
        setSources(response.candidates[0].groundingMetadata.groundingChunks);
      }
    } catch (error) {
      console.error("Search Grounding Error:", error);
      setAnalysis(lang === 'zh' ? "虚实难辨，无法同步时空数据。" : "Cannot sync live data at this moment.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-slate-900/60 border border-slate-700/50 p-6 rounded-3xl backdrop-blur-md shadow-2xl mt-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-yellow-500 flex items-center gap-2">
          <span className="animate-pulse">🔮</span> {t.aiAnalysis}
        </h3>
        <div className="flex gap-2">
          <button onClick={handleDeepAnalysis} disabled={isLoading || !currentResult} className="text-[10px] px-3 py-1 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 rounded-full transition-all text-white font-bold shadow-sm">
            {t.aiDeepThink}
          </button>
          <button onClick={handleSearchGrounding} disabled={isLoading || !currentResult} className="text-[10px] px-3 py-1 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-30 rounded-full transition-all text-white font-bold shadow-sm">
            {t.aiSearchGrounding}
          </button>
        </div>
      </div>

      {!analysis && !isLoading ? (
        <div className="text-center py-8 text-slate-500 text-sm italic">
          {lang === 'zh' ? `请开启“${t[`cat_${category}`]}”类格局深度解析...` : `Start deep analysis for ${category} category...`}
        </div>
      ) : (
        <div className="relative min-h-[100px]">
          {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/40 rounded-xl z-20 backdrop-blur-sm">
              <div className="w-10 h-10 border-4 border-yellow-500/30 border-t-yellow-500 rounded-full animate-spin mb-3"></div>
              <p className="text-xs text-yellow-400 font-medium animate-pulse">{mode === 'thinking' ? t.aiThinking : t.aiSearching}</p>
            </div>
          )}
          
          <div className="flex justify-end mb-2">
            {analysis && !isLoading && (
              <button onClick={toggleReadAloud} className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold transition-all ${isSpeaking ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/30'}`}>
                <span>{isSpeaking ? '⏹️' : '🔊'}</span>
                {isSpeaking ? t.btnStopRead : t.btnReadAloud}
              </button>
            )}
          </div>
          
          <div className="text-slate-200 text-sm leading-relaxed space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar whitespace-pre-wrap">
            {analysis}
          </div>

          {analysis && !isLoading && (
            <div className="mt-6 pt-4 border-t border-slate-700/50 flex items-center justify-between">
              <span className="text-[10px] text-slate-500 italic">{t.aiHelpful}</span>
              <div className="flex gap-3">
                {feedbackGiven ? (
                  <span className="text-[10px] text-yellow-500 animate-in fade-in zoom-in duration-300">✨ Thank you!</span>
                ) : (
                  <>
                    <button onClick={() => setFeedbackGiven(true)} className="text-xs hover:scale-125 transition-transform opacity-60 hover:opacity-100" title={t.aiHelpfulYes}>👍</button>
                    <button onClick={() => setFeedbackGiven(true)} className="text-xs hover:scale-125 transition-transform opacity-60 hover:opacity-100" title={t.aiHelpfulNo}>👎</button>
                  </>
                )}
              </div>
            </div>
          )}

          {sources.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-700/50">
              <p className="text-[10px] font-bold text-slate-500 mb-2 uppercase">{t.aiSources}</p>
              <div className="flex flex-wrap gap-2">
                {sources.map((chunk, i) => chunk.web && (
                  <a key={i} href={chunk.web.uri} target="_blank" rel="noopener noreferrer" className="text-[10px] text-emerald-400 hover:underline bg-emerald-400/10 px-2 py-1 rounded transition-colors">
                    {chunk.web.title || "Reference"}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
