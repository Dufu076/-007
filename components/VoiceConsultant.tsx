
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { createBlob, decode, decodeAudioData } from '../services/audioProcessing.ts';
import { OracleResult, Language } from '../types.ts';
import { TRANSLATIONS } from '../constants.tsx';

interface VoiceConsultantProps {
  currentResult: OracleResult | null;
  lang: Language;
  topic?: string;
}

export const VoiceConsultant: React.FC<VoiceConsultantProps> = ({ currentResult, lang, topic }) => {
  const [isActive, setIsActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const t = TRANSLATIONS[lang];
  const [status, setStatus] = useState<string>(t.voiceReady);
  
  const sessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  // Update status when language changes
  useEffect(() => {
    if (!isActive) setStatus(t.voiceReady);
  }, [lang, t.voiceReady]);

  const stopSession = useCallback(() => {
    if (sessionRef.current) {
      sessionRef.current.close?.();
      sessionRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    sourcesRef.current.forEach(source => source.stop());
    sourcesRef.current.clear();
    setIsActive(false);
    setStatus(t.voiceEnded);
  }, [t.voiceEnded]);

  const startSession = async () => {
    try {
      setError(null);
      setStatus(t.voiceInitializing);
      
      const apiKey = typeof process !== 'undefined' ? process.env.API_KEY : '';
      const ai = new GoogleGenAI({ apiKey: apiKey || '' });
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const inputAudioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputAudioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = outputAudioCtx;

      const outputGain = outputAudioCtx.createGain();
      outputGain.connect(outputAudioCtx.destination);

      const topicContext = topic ? (lang === 'zh' ? `用户咨询的具体事项是：${topic}。` : `The user is specifically asking about: ${topic}.`) : '';

      const systemInstruction = lang === 'zh' 
        ? `你是小六壬古法占卜的先知。当前占卜结果是：${currentResult || "尚未起卦"}。${topicContext}
           你的语气应该是神秘、睿智且乐于助人的。请用中文回答。
           当用户询问生活建议时，请结合小六壬的${currentResult}卦象来指导他们。言简意赅，充满哲理。`
        : `You are the Ancient Oracle of Xiao Liu Ren (小六壬). 
           Current Divination Result: ${currentResult || "None yet"}. ${topicContext}
           Be mystical, wise, and helpful. Use a calm, professional tone. 
           Please respond in English.
           When the user asks for guidance, use the principles of the ${currentResult} state to advise them. 
           Keep responses concise but profound.`;

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks: {
          onopen: () => {
            setStatus(t.voiceListening);
            setIsActive(true);
            
            const source = inputAudioCtx.createMediaStreamSource(stream);
            const scriptProcessor = inputAudioCtx.createScriptProcessor(4096, 1, 1);
            
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = createBlob(inputData);
              sessionPromise.then(session => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };
            
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputAudioCtx.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio) {
              const ctx = audioContextRef.current;
              if (!ctx) return;

              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              const buffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
              
              const source = ctx.createBufferSource();
              source.buffer = buffer;
              source.connect(outputGain);
              source.onended = () => sourcesRef.current.delete(source);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buffer.duration;
              sourcesRef.current.add(source);
            }

            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onerror: (e) => {
            console.error('Live API Error:', e);
            setError(t.voiceError);
            stopSession();
          },
          onclose: () => {
            setIsActive(false);
            setStatus(t.voiceEnded);
          }
        },
        config: {
          responseModalalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } }
          },
          systemInstruction: systemInstruction
        }
      });

      sessionRef.current = await sessionPromise;
    } catch (err: any) {
      console.error(err);
      setError(t.voiceError);
      setIsActive(false);
    }
  };

  return (
    <div className="bg-slate-900/80 border border-slate-700 p-6 rounded-2xl backdrop-blur-sm shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2 text-slate-100">
            <span className="text-yellow-500">✨</span> {t.voiceConsultant}
          </h2>
          <p className="text-sm text-slate-400">{status}</p>
        </div>
        <div className={`w-3 h-3 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-slate-600'}`}></div>
      </div>

      <div className="flex flex-col gap-4">
        <button
          onClick={isActive ? stopSession : startSession}
          className={`w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-3 ${
            isActive 
              ? 'bg-red-500/10 text-red-500 border border-red-500/50 hover:bg-red-500/20' 
              : 'bg-yellow-600 text-white hover:bg-yellow-500 shadow-lg shadow-yellow-600/20'
          }`}
        >
          {isActive ? (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              {t.btnEnd}
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
              {t.btnStart}
            </>
          )}
        </button>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg text-sm text-center">
            {error}
          </div>
        )}

        <div className="text-xs text-slate-500 text-center leading-relaxed">
          {lang === 'zh' 
            ? '通过 Gemini 2.5 Live API 获取实时神谕。请确保麦克风已开启。' 
            : 'Get real-time oracle insights via Gemini 2.5 Live API. Ensure microphone is enabled.'}
        </div>
      </div>
    </div>
  );
};
