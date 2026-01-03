
export type Language = 'zh' | 'en';

export enum OracleResult {
  DA_AN = '大安',
  LIU_LIAN = '留连',
  SU_XI = '速喜',
  CHI_KOU = '赤口',
  XIAO_JI = '小吉',
  KONG_WANG = '空亡'
}

export type DivinationCategory = 'general' | 'career' | 'wealth' | 'love' | 'health' | 'lost';

export type FeedbackStatus = 'fulfilled' | 'pending' | 'divergent';

export interface LostItemAdvice {
  indoor: string;
  outdoor: string;
}

export interface OracleDefinition {
  name: OracleResult;
  meaning: Record<Language, string>;
  description: Record<Language, string>;
  advice: Record<Language, string>;
  lostItem: Record<Language, LostItemAdvice>;
  luckyNumbers: number[]; 
  color: string;
  icon: string;
}

export interface DivinationRecord {
  id: string;
  timestamp: number;
  month: number;
  day: number;
  hour: string;
  category: DivinationCategory;
  bodyResult: OracleResult; // The "Body" palace (Month + Day)
  result: OracleResult;     // The "Function" palace (Month + Day + Hour)
  notes?: string;
  feedback?: FeedbackStatus; 
}
