
import React, { useState, useEffect, useCallback } from 'react';
import { OracleResult, Language, DivinationRecord, FeedbackStatus, DivinationCategory } from './types.ts';
import { ORACLE_DATA, CHINESE_HOURS, TRANSLATIONS } from './constants.tsx';
import { calculateDoubleXiaoLiuRen, getCurrentChineseHourIndex } from './utils/divination.ts';
import { OracleCard } from './components/OracleCard.tsx';
import { VoiceConsultant } from './components/VoiceConsultant.tsx';
import { AIAnalyst } from './components/AIAnalyst.tsx';

const STORAGE_KEY = 'xiaoliuren_history_v1';

const generateId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
};

type Tab = 'divine' | 'ai' | 'history' | 'about';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('zh');
  const [activeTab, setActiveTab] = useState<Tab>('divine');
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [day, setDay] = useState(new Date().getDate());
  const [hourValue, setHourValue] = useState(getCurrentChineseHourIndex());
  const [category, setCategory] = useState<DivinationCategory>('general');
  const [consultationTopic, setConsultationTopic] = useState('');
  const [divinationResult, setDivinationResult] = useState<OracleResult | null>(null);
  const [bodyResult, setBodyResult] = useState<OracleResult | null>(null);
  const [isCasting, setIsCasting] = useState(false);
  const [history, setHistory] = useState<DivinationRecord[]>([]);
  const [expandedRecordId, setExpandedRecordId] = useState<string | null>(null);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setHistory(parsed);
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    }
  }, [history]);

  const handleDivination = useCallback(() => {
    try {
      setIsCasting(true);
      const m = Number(month);
      const d = Number(day);
      const h = Number(hourValue);
      const { body, func } = calculateDoubleXiaoLiuRen(m, d, h);
      
      setDivinationResult(func);
      setBodyResult(body);
      
      const selectedHour = CHINESE_HOURS.find(ch => ch.value === h);
      const newRecord: DivinationRecord = {
        id: generateId(),
        timestamp: Date.now(),
        month: m,
        day: d,
        hour: selectedHour?.name[lang] || String(h),
        category,
        bodyResult: body,
        result: func,
        notes: consultationTopic.trim() || undefined
      };
      setHistory(prev => [newRecord, ...prev].slice(0, 50));
      setExpandedRecordId(newRecord.id); 
    } catch (error) {
      console.error("Divination calculation error:", error);
    } finally {
      setTimeout(() => setIsCasting(false), 600);
    }
  }, [month, day, hourValue, consultationTopic, category, lang]);

  useEffect(() => {
    handleDivination();
  }, []);

  const toggleRecord = (id: string) => {
    setExpandedRecordId(expandedRecordId === id ? null : id);
  };

  const updateRecordFeedback = (id: string, feedback: FeedbackStatus) => {
    setHistory(prev => prev.map(rec => rec.id === id ? { ...rec, feedback } : rec));
  };

  const resultsList = Object.values(ORACLE_DATA);

  const CATEGORIES: {id: DivinationCategory, icon: string}[] = [
    {id: 'general', icon: '🔮'},
    {id: 'career', icon: '💼'},
    {id: 'wealth', icon: '💰'},
    {id: 'love', icon: '💖'},
    {id: 'health', icon: '🏥'},
    {id: 'lost', icon: '🔍'},
  ];

  const renderContent = () => {
    switch(activeTab) {
      case 'divine':
        return (
          <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className={`bg-slate-900/60 border border-slate-800 p-6 md:p-8 rounded-3xl backdrop-blur-sm shadow-xl transition-all duration-500 ${isCasting ? 'animate-flash ring-2 ring-yellow-500/30' : ''}`}>
              <h2 className="text-2xl font-bold mb-6 text-slate-200 flex items-center gap-3"><span className="text-yellow-500">🕰️</span> {t.divineMoment}</h2>
              <div className="space-y-6">
                
                {/* Category Selection */}
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">{t.divineCategory}</label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setCategory(cat.id)}
                        className={`py-2 px-1 rounded-xl border flex flex-col items-center gap-1 transition-all ${category === cat.id ? 'bg-yellow-500/20 border-yellow-500 text-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.2)]' : 'bg-slate-800/50 border-slate-700 text-slate-500 hover:border-slate-500'}`}
                      >
                        <span className="text-lg">{cat.icon}</span>
                        <span className="text-[10px] font-bold truncate">{t[`cat_${cat.id}`]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">{t.topic}</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">💬</span>
                    <input type="text" placeholder={t.topicPlaceholder} value={consultationTopic} onChange={(e) => setConsultationTopic(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-11 pr-4 py-3 focus:ring-2 focus:ring-yellow-500/50 outline-none text-white transition-all placeholder:text-slate-600" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">{t.month}</label>
                    <input type="number" min="1" max="12" value={month} onChange={(e) => setMonth(parseInt(e.target.value) || 1)} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-yellow-500/50 outline-none text-white transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">{t.day}</label>
                    <input type="number" min="1" max="31" value={day} onChange={(e) => setDay(parseInt(e.target.value) || 1)} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-yellow-500/50 outline-none text-white transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">{t.hour}</label>
                  <select value={hourValue} onChange={(e) => setHourValue(parseInt(e.target.value))} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-yellow-500/50 outline-none text-white transition-all">
                    {CHINESE_HOURS.map((h) => (
                      <option key={h.value} value={h.value}>{h.name[lang]} ({h.range})</option>
                    ))}
                  </select>
                </div>
                <button onClick={handleDivination} disabled={isCasting} className={`w-full bg-gradient-to-r from-yellow-600 to-amber-700 hover:from-yellow-500 hover:to-amber-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all transform flex items-center justify-center gap-2 ${isCasting ? 'scale-95 opacity-80' : 'active:scale-95'}`}>
                  <span>{isCasting ? '⌛' : '🔮'}</span> {t.cast}
                </button>
              </div>
            </div>

            {/* Double Palace Visualization */}
            {bodyResult && divinationResult && (
              <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-3xl backdrop-blur-sm animate-in zoom-in duration-500">
                <h3 className="text-center text-slate-500 text-xs font-bold uppercase tracking-widest mb-6">{t.doublePalaceTitle}</h3>
                <div className="flex items-center justify-around gap-4">
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full uppercase">{t.bodyPalace}</span>
                    <div className={`w-16 h-16 rounded-2xl ${ORACLE_DATA[bodyResult].color} flex items-center justify-center text-3xl shadow-xl ring-2 ring-white/10`}>
                      {ORACLE_DATA[bodyResult].icon}
                    </div>
                    <p className="font-bold text-slate-200">{lang === 'zh' ? bodyResult : ORACLE_DATA[bodyResult].meaning.en}</p>
                    <p className="text-[9px] text-slate-500">{t.bodyDesc}</p>
                  </div>

                  <div className="flex flex-col items-center gap-1">
                    <div className="h-[2px] w-8 md:w-16 bg-gradient-to-r from-transparent via-slate-600 to-transparent"></div>
                    <span className="text-[9px] font-bold text-yellow-500/70">{t.relationship}</span>
                    <div className="h-[2px] w-8 md:w-16 bg-gradient-to-r from-transparent via-slate-600 to-transparent"></div>
                  </div>

                  <div className="flex flex-col items-center gap-2">
                    <span className="text-[10px] font-bold text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded-full uppercase">{t.funcPalace}</span>
                    <div className={`w-16 h-16 rounded-2xl ${ORACLE_DATA[divinationResult].color} flex items-center justify-center text-3xl shadow-xl ring-4 ring-yellow-500/40 animate-pulse`}>
                      {ORACLE_DATA[divinationResult].icon}
                    </div>
                    <p className="font-bold text-yellow-500">{lang === 'zh' ? divinationResult : ORACLE_DATA[divinationResult].meaning.en}</p>
                    <p className="text-[9px] text-slate-500">{t.funcDesc}</p>
                  </div>
                </div>
                
                <div className="mt-8 text-center bg-black/20 p-4 rounded-2xl border border-white/5">
                   <p className="text-sm font-medium text-slate-300 italic">
                      {lang === 'zh' 
                        ? `格局：${bodyResult}见${divinationResult}。${t[`cat_${category}`]}事项由${ORACLE_DATA[bodyResult].meaning.zh}而向${ORACLE_DATA[divinationResult].meaning.zh}发展。` 
                        : `Formation: ${bodyResult} to ${divinationResult}. ${category} matter moving from ${ORACLE_DATA[bodyResult].meaning.en} towards ${ORACLE_DATA[divinationResult].meaning.en}.`}
                   </p>
                </div>
              </div>
            )}

            {/* Oracle Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {resultsList.map((item) => (
                <OracleCard key={item.name} definition={item} lang={lang} active={divinationResult === item.name} onClick={() => setDivinationResult(item.name)} />
              ))}
            </div>
          </div>
        );
      case 'ai':
        return (
          <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <AIAnalyst currentResult={divinationResult} bodyResult={bodyResult} category={category} lang={lang} topic={consultationTopic} />
            <VoiceConsultant currentResult={divinationResult} lang={lang} topic={consultationTopic} />
          </div>
        );
      case 'history':
        return (
          <div className="bg-slate-900/40 p-6 md:p-8 rounded-3xl border border-slate-800/50 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-xl font-bold text-slate-300 flex items-center gap-2 mb-6"><span className="text-yellow-500/70">📜</span> {t.historyTitle}</h3>
            {history.length === 0 ? (
              <div className="text-center py-20 text-slate-500 italic text-sm border-2 border-dashed border-slate-800 rounded-2xl">{t.noHistory}</div>
            ) : (
              <div className="space-y-3">
                {history.map((record) => {
                  const data = ORACLE_DATA[record.result];
                  const bodyData = ORACLE_DATA[record.bodyResult];
                  const isExpanded = expandedRecordId === record.id;
                  const dateStr = new Date(record.timestamp).toLocaleString(lang === 'zh' ? 'zh-CN' : 'en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
                  const catInfo = CATEGORIES.find(c => c.id === record.category);
                  
                  return (
                    <div key={record.id} className={`bg-slate-800/30 border border-slate-700/50 rounded-2xl overflow-hidden transition-all duration-300 hover:border-slate-500 shadow-sm ${isExpanded ? 'bg-slate-800/60 ring-1 ring-yellow-500/20' : ''}`}>
                      <button onClick={() => toggleRecord(record.id)} className="w-full flex items-center gap-3 p-4 text-left group">
                        <div className="flex -space-x-2">
                           <div className={`w-7 h-7 rounded-full ${bodyData.color} flex items-center justify-center text-sm shadow-lg z-10`}>{bodyData.icon}</div>
                           <div className={`w-7 h-7 rounded-full ${data.color} flex items-center justify-center text-sm shadow-lg ring-2 ring-slate-900`}>{data.icon}</div>
                        </div>
                        <div className="min-w-0 flex-1 ml-2">
                          <p className="text-slate-200 font-bold flex items-center gap-2 text-sm">
                            <span className="text-xs opacity-60 mr-1">{catInfo?.icon}</span>
                            {lang === 'zh' ? `${record.bodyResult}➔${record.result}` : `${record.bodyResult}➔${record.result}`}
                            <span className="text-[10px] font-normal text-slate-500 uppercase tracking-tighter shrink-0">{record.month}/{record.day} • {record.hour}</span>
                          </p>
                          {!isExpanded && <p className="text-[10px] text-slate-500 line-clamp-1 italic truncate">{record.notes || t[`cat_${record.category}`]}</p>}
                        </div>
                        <div className="flex flex-col items-end gap-1 shrink-0">
                          <span className={`text-[10px] transition-transform duration-300 ${isExpanded ? 'rotate-180 text-yellow-500' : 'text-slate-600'}`}>▼</span>
                        </div>
                      </button>
                      {isExpanded && (
                        <div className="p-4 pt-0 border-t border-slate-700/30 animate-in fade-in slide-in-from-top-2 duration-300">
                          <div className="py-3 space-y-3">
                            <div className="flex items-start gap-2">
                              <span className="text-xs text-slate-500 shrink-0">💬</span>
                              <p className="text-xs text-slate-300 leading-relaxed italic">{record.notes || t[`cat_${record.category}`]}</p>
                            </div>
                            <div className="flex items-center justify-between gap-4 pt-2">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold text-slate-500 uppercase">{t.feedbackTitle}:</span>
                                <div className="flex gap-1.5">
                                  {['fulfilled', 'pending', 'divergent'].map((status) => (
                                    <button key={status} onClick={(e) => { e.stopPropagation(); updateRecordFeedback(record.id, status as FeedbackStatus); }} className={`text-[9px] px-2 py-0.5 rounded transition-all ${record.feedback === status ? (status === 'fulfilled' ? 'bg-emerald-500' : status === 'pending' ? 'bg-amber-500' : 'bg-red-500') + ' text-white shadow-lg' : 'bg-slate-700/50 text-slate-400 hover:bg-slate-700'}`}>
                                      {t[`feedback${status.charAt(0).toUpperCase() + status.slice(1)}`]}
                                    </button>
                                  ))}
                                </div>
                              </div>
                              <p className="text-[9px] text-slate-600 italic">{dateStr}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      case 'about':
        return (
          <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-slate-900/40 p-8 rounded-3xl border border-slate-800/50 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-300">{t.aboutTitle}</h3>
                <button onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')} className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-yellow-500 px-4 py-1 rounded-full text-xs font-bold transition-all flex items-center gap-2">
                  <span>🌐</span> {lang === 'zh' ? 'English' : '中文'}
                </button>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">{t.aboutDesc}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-800/40 p-3 rounded-lg border border-slate-700/50">
                  <p className="font-bold text-slate-200 mb-1">{t.sequenceTitle}</p>
                  <div className="grid grid-cols-3 gap-2 text-slate-400">
                    <p>1. {lang === 'zh' ? '大安' : 'Da An'}</p><p>2. {lang === 'zh' ? '留连' : 'Liu Lian'}</p><p>3. {lang === 'zh' ? '速喜' : 'Su Xi'}</p>
                  </div>
                </div>
                <div className="bg-slate-800/40 p-3 rounded-lg border border-slate-700/50">
                  <p className="font-bold text-slate-200 mb-1">{t.theRestTitle}</p>
                  <div className="grid grid-cols-3 gap-2 text-slate-400">
                    <p>4. {lang === 'zh' ? '赤口' : 'Chi Kou'}</p><p>5. {lang === 'zh' ? '小吉' : 'Xiao Ji'}</p><p>6. {lang === 'zh' ? '空亡' : 'Kong Wang'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col items-center max-w-5xl mx-auto relative pb-24 md:pb-32">
      <header className="text-center mb-8 mt-4 md:mb-12">
        <h1 className="text-5xl md:text-7xl chinese-title text-yellow-500 mb-2 drop-shadow-lg">{t.title}</h1>
        <p className="text-sm md:text-base text-slate-400 tracking-[0.5em] font-light uppercase">{t.subtitle}</p>
      </header>
      <main className="w-full max-w-4xl">{renderContent()}</main>
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-md border-t border-slate-800 px-6 py-3 z-50 flex justify-between items-center max-w-5xl mx-auto rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
        {[
          { id: 'divine', icon: '🔮', label: t.navDivine },
          { id: 'ai', icon: '✨', label: t.navAI },
          { id: 'history', icon: '📜', label: t.navHistory },
          { id: 'about', icon: '⚙️', label: t.navMore },
        ].map((item) => (
          <button key={item.id} onClick={() => setActiveTab(item.id as Tab)} className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === item.id ? 'text-yellow-500 scale-110' : 'text-slate-500 hover:text-slate-300'}`}>
            <span className="text-2xl">{item.icon}</span>
            <span className={`text-[10px] font-bold uppercase tracking-widest ${activeTab === item.id ? 'opacity-100' : 'opacity-60'}`}>{item.label}</span>
            {activeTab === item.id && <div className="w-1 h-1 bg-yellow-500 rounded-full mt-0.5 animate-pulse shadow-[0_0_8px_rgba(234,179,8,1)]"></div>}
          </button>
        ))}
      </nav>
      <footer className="mt-auto py-8 text-center text-slate-600 text-[10px]">© {new Date().getFullYear()} {t.footer}</footer>
    </div>
  );
};

export default App;
