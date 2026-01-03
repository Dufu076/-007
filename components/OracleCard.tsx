
import React, { useState } from 'react';
import { OracleDefinition, Language } from '../types.ts';
import { TRANSLATIONS } from '../constants.tsx';

interface OracleCardProps {
  definition: OracleDefinition;
  lang: Language;
  active?: boolean;
  onClick?: () => void;
}

export const OracleCard: React.FC<OracleCardProps> = ({ definition, lang, active, onClick }) => {
  const t = TRANSLATIONS[lang];
  const lostItem = definition.lostItem[lang];
  
  // Internal state for toggling sub-sections to save space
  const [showLostItem, setShowLostItem] = useState(true);
  const [showAdvice, setShowAdvice] = useState(false);
  const [showLuckyNumbers, setShowLuckyNumbers] = useState(false);

  return (
    <div 
      onClick={onClick}
      className={`relative p-6 rounded-2xl cursor-pointer transition-all duration-300 border-2 flex flex-col ${
        active 
          ? `${definition.color} border-yellow-400 scale-105 shadow-2xl shadow-yellow-500/20 z-10 pulse-gold text-white` 
          : 'bg-slate-800/50 border-slate-700 hover:border-slate-500 text-slate-300'
      }`}
    >
      <div className="text-4xl mb-2">{definition.icon}</div>
      <h3 className="text-2xl font-bold mb-1 chinese-title">
        {lang === 'zh' ? definition.name : definition.meaning.en}
      </h3>
      <p className="text-xs font-medium opacity-80 uppercase tracking-wider mb-2">
        {lang === 'zh' ? definition.meaning.zh : definition.name}
      </p>
      
      {active && (
        <div className="mt-4 space-y-3 animate-in fade-in slide-in-from-bottom-2">
          {/* Verse Section - Always visible when active */}
          <div className="p-3 bg-white/10 rounded-xl border border-white/5">
            <p className="text-sm leading-relaxed italic font-medium">
              “{definition.description[lang]}”
            </p>
          </div>

          {/* Lucky Numbers - Collapsible */}
          <div className="bg-yellow-500/20 rounded-lg border border-yellow-400/30 overflow-hidden">
            <button 
              onClick={(e) => { e.stopPropagation(); setShowLuckyNumbers(!showLuckyNumbers); }}
              className="w-full p-2 px-3 flex items-center justify-between text-[10px] font-bold uppercase text-yellow-200 hover:bg-white/5 transition-colors"
            >
              <span className="flex items-center gap-1">🎰 {t.luckyNumbersTitle}</span>
              <div className="flex items-center gap-2">
                {!showLuckyNumbers && (
                  <div className="flex gap-1">
                    {definition.luckyNumbers.slice(0, 3).map((num, idx) => (
                      <div key={idx} className="w-4 h-4 rounded-full bg-white text-slate-900 flex items-center justify-center font-bold text-[8px]">
                        {num}
                      </div>
                    ))}
                    <span className="text-[8px] opacity-60">...</span>
                  </div>
                )}
                <span>{showLuckyNumbers ? '−' : '+'}</span>
              </div>
            </button>
            {showLuckyNumbers && (
              <div className="p-3 pt-0 flex flex-wrap gap-2 animate-in fade-in duration-300">
                {definition.luckyNumbers.map((num, idx) => (
                  <div key={idx} className="w-8 h-8 rounded-full bg-white text-slate-900 flex items-center justify-center font-bold text-xs shadow-md">
                    {num}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Lost Item Section - Collapsible */}
          <div className="bg-amber-400/20 rounded-lg border border-amber-400/30 overflow-hidden">
            <button 
              onClick={(e) => { e.stopPropagation(); setShowLostItem(!showLostItem); }}
              className="w-full p-2 px-3 flex items-center justify-between text-[10px] font-bold uppercase text-amber-200 hover:bg-white/5 transition-colors"
            >
              <span className="flex items-center gap-1">📍 {t.lostItemTitle}</span>
              <span>{showLostItem ? '−' : '+'}</span>
            </button>
            {showLostItem && (
              <div className="p-3 pt-0 space-y-2 animate-in fade-in duration-300">
                <div>
                  <p className="text-[9px] font-bold text-amber-300 uppercase mb-0.5">{t.lostItemIndoor}</p>
                  <p className="text-xs font-medium text-amber-50">{lostItem.indoor}</p>
                </div>
                <div>
                  <p className="text-[9px] font-bold text-amber-300 uppercase mb-0.5">{t.lostItemOutdoor}</p>
                  <p className="text-xs font-medium text-amber-50">{lostItem.outdoor}</p>
                </div>
              </div>
            )}
          </div>

          {/* Advice Section - Collapsible (Default closed) */}
          <div className="bg-black/20 rounded-lg border border-white/10 overflow-hidden">
            <button 
              onClick={(e) => { e.stopPropagation(); setShowAdvice(!showAdvice); }}
              className="w-full p-2 px-3 flex items-center justify-between text-[10px] font-bold uppercase opacity-80 hover:bg-white/5 transition-colors"
            >
              <span className="flex items-center gap-1">✨ {t.adviceTitle}</span>
              <span>{showAdvice ? '−' : '+'}</span>
            </button>
            {showAdvice && (
              <div className="p-3 pt-0 animate-in fade-in duration-300">
                <p className="text-xs leading-relaxed text-slate-100">
                  {definition.advice[lang]}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
      
      {!active && (
        <p className="text-xs opacity-60 mt-auto line-clamp-2 italic">
          {definition.description[lang]}
        </p>
      )}
    </div>
  );
};
