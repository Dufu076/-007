
import { OracleResult, OracleDefinition, Language } from './types.ts';

export const ORACLE_DATA: Record<OracleResult, OracleDefinition> = {
  [OracleResult.DA_AN]: {
    name: OracleResult.DA_AN,
    meaning: { zh: "身心安泰", en: "Peace and Stability" },
    description: { 
      zh: "大安事事昌，求财在南方。失物去不远，宅舍保安康。行人身未动，病者主无妨。", 
      en: "Da An signifies total stability. Wealth lies in the South. Lost items are nearby. Family remains safe." 
    },
    advice: { 
      zh: "当前时机稳如泰山，宜守不宜攻。若问事业，则根基厚实；若问感情，则长久稳定。", 
      en: "Now is the time for stability. Maintain your current position. Roots are deep and future is secure." 
    },
    lostItem: {
      zh: {
        indoor: "多在原处，如办公桌抽屉、床头柜、枕边或保险柜旁。",
        outdoor: "多在安静的固定场所，如庭院、老树下或坚固的石质建筑旁。"
      },
      en: {
        indoor: "Usually at its original place, e.g., desk drawers, bedside, or near a safe.",
        outdoor: "At a quiet fixed spot, like a courtyard, under an old tree, or near stone structures."
      }
    },
    luckyNumbers: [1, 7, 13, 19, 25, 31],
    color: "bg-emerald-600",
    icon: "🏮"
  },
  [OracleResult.LIU_LIAN]: {
    name: OracleResult.LIU_LIAN,
    meaning: { zh: "迟缓拖延", en: "Lingering and Delay" },
    description: { 
      zh: "留连事难成，求谋日未明。官事只宜缓，去者未回程。失物南方见，急寻必有情。", 
      en: "Liu Lian indicates stagnation. Matters are unclear and delayed. Legal issues should be stalled." 
    },
    advice: { 
      zh: "事情会陷入僵局或反复，不宜急于求成。建议放下执念，等待时机转动，或者寻求长辈相助。", 
      en: "Matters are stuck in a loop. Do not force progress. Patience is required as variables settle." 
    },
    lostItem: {
      zh: {
        indoor: "被遮掩或卷入夹缝，如沙发缝隙、衣柜夹层或储物间深处。",
        outdoor: "隐秘阴暗处，如泥泞小路、死胡同或背阴潮湿的角落。"
      },
      en: {
        indoor: "Hidden or wedged, like sofa gaps, closet layers, or deep in storage.",
        outdoor: "Hidden dark places, like muddy paths, dead ends, or shady corners."
      }
    },
    luckyNumbers: [2, 8, 14, 20, 26, 32],
    color: "bg-amber-600",
    icon: "⏳"
  },
  [OracleResult.SU_XI]: {
    name: OracleResult.SU_XI,
    meaning: { zh: "喜讯将至", en: "Swift Joy" },
    description: { 
      zh: "速喜喜来临，求财向南行。失物午未申，逢人路上寻。官事有贵人，病者要放心。", 
      en: "Su Xi brings rapid joy. Wealth found in the South. Lost items appear between Noon and Evening." 
    },
    advice: { 
      zh: "好消息即将来临，且速度极快。此刻宜果断采取行动，不论是表白还是签约，成功率极高。", 
      en: "Good news is racing toward you. Act decisively now. High success rate for immediate actions." 
    },
    lostItem: {
      zh: {
        indoor: "显眼易见处，如玄关、客厅茶几或厨房流理台。",
        outdoor: "热闹光明处，如繁华大街、亮堂的广场或十字路口。"
      },
      en: {
        indoor: "Visible spots, like the entryway, coffee table, or kitchen counter.",
        outdoor: "Bright busy areas, like main streets, plazas, or intersections."
      }
    },
    luckyNumbers: [3, 9, 15, 21, 27, 33],
    color: "bg-red-600",
    icon: "🔥"
  },
  [OracleResult.CHI_KOU]: {
    name: OracleResult.CHI_KOU,
    meaning: { zh: "是非争执", en: "Red Mouth (Disputes)" },
    description: { 
      zh: "赤口主口舌，官非切宜防。失物急去寻，行人有惊慌。鸡犬多作怪，病者进西方。", 
      en: "Chi Kou warns of gossip and legal disputes. Lost items must be searched for immediately." 
    },
    advice: { 
      zh: "小心口舌是非，容易与人发生争执。建议闭口深藏，少说话多做事，防范小人背后中伤。", 
      en: "Watch out for verbal conflicts and gossip. Stay low profile and avoid heated arguments." 
    },
    lostItem: {
      zh: {
        indoor: "杂乱或带尖锐物处，如工具房、配电箱旁或厨房刀架附近。",
        outdoor: "危险杂乱处，如施工场地、交通要道或金属建筑结构旁。"
      },
      en: {
        indoor: "Near sharp or messy items, like tool rooms, electrical boxes, or near knife racks.",
        outdoor: "Dangerous or cluttered zones, like construction sites, busy roads, or metal structures."
      }
    },
    luckyNumbers: [4, 10, 16, 22, 28, 0],
    color: "bg-rose-700",
    icon: "⚔️"
  },
  [OracleResult.XIAO_JI]: {
    name: OracleResult.XIAO_JI,
    meaning: { zh: "小有斩获", en: "Small Luck" },
    description: { 
      zh: "小吉最吉昌，路上好商量。阴人来报喜，失物在南方。求谋有厚利，病者得安康。", 
      en: "Xiao Ji is very auspicious for travel and negotiation. Profits are expected. Health is good." 
    },
    advice: { 
      zh: "目前有小利可图，虽非大富大贵，但平稳上升。适合和谈、社交或开启小型计划。", 
      en: "Steady gains ahead. Not a windfall, but a positive upward trend. Perfect for negotiations." 
    },
    lostItem: {
      zh: {
        indoor: "舒适温润处，如饮水机旁、窗台绿植处、加湿器附近。",
        outdoor: "宜人风景处，如公园草坪、溪流边或视野开阔的小山丘。"
      },
      en: {
        indoor: "Comfortable or moist spots, like near water coolers, plants, or humidifiers.",
        outdoor: "Pleasant scenic spots, like park lawns, riverside, or open hills."
      }
    },
    luckyNumbers: [5, 11, 17, 23, 29, 6],
    color: "bg-sky-600",
    icon: "🌿"
  },
  [OracleResult.KONG_WANG]: {
    name: OracleResult.KONG_WANG,
    meaning: { zh: "忧虑空亡", en: "Emptiness and Void" },
    description: { 
      zh: "空亡事不祥，阴人多乖张。求财无利益，行人有灾殃。失物寻不见，病者感上苍。", 
      en: "Kong Wang suggests void. Expectations may fail. Wealth yields no profit. Search is futile." 
    },
    advice: { 
      zh: "万事成空，不建议进行 any 实质性投资或决策。此时宜静心修行，反思自身，等待此运过去。", 
      en: "Current plans may vanish into nothingness. Avoid major moves. Use this time for reflection." 
    },
    lostItem: {
      zh: {
        indoor: "阴暗角落或废物堆，如垃圾桶、废纸箱堆或通风口。",
        outdoor: "荒僻难寻处，如深坑、荒野或已随风水流逝而去。"
      },
      en: {
        indoor: "Dark corners or waste areas, like trash bins, scrap piles, or vents.",
        outdoor: "Remote abandoned places, like deep pits, wild lands, or washed away by water."
      }
    },
    luckyNumbers: [6, 12, 18, 24, 30, 0],
    color: "bg-slate-700",
    icon: "☁️"
  }
};

export const CHINESE_HOURS = [
  { name: { zh: '子时', en: 'Zi (Rat)' }, value: 1, range: '23:00 - 01:00' },
  { name: { zh: '丑时', en: 'Chou (Ox)' }, value: 2, range: '01:00 - 03:00' },
  { name: { zh: '寅时', en: 'Yin (Tiger)' }, value: 3, range: '03:00 - 05:00' },
  { name: { zh: '卯时', en: 'Mao (Rabbit)' }, value: 4, range: '05:00 - 07:00' },
  { name: { zh: '辰时', en: 'Chen (Dragon)' }, value: 5, range: '07:00 - 09:00' },
  { name: { zh: '巳时', en: 'Si (Snake)' }, value: 6, range: '09:00 - 11:00' },
  { name: { zh: '午时', en: 'Wu (Horse)' }, value: 7, range: '11:00 - 13:00' },
  { name: { zh: '未时', en: 'Wei (Goat)' }, value: 8, range: '13:00 - 15:00' },
  { name: { zh: '申时', en: 'Shen (Monkey)' }, value: 9, range: '15:00 - 17:00' },
  { name: { zh: '酉时', en: 'You (Rooster)' }, value: 10, range: '17:00 - 19:00' },
  { name: { zh: '戌时', en: 'Xu (Dog)' }, value: 11, range: '19:00 - 21:00' },
  { name: { zh: '亥时', en: 'Hai (Pig)' }, value: 12, range: '21:00 - 23:00' }
];

export const TRANSLATIONS: Record<Language, any> = {
  zh: {
    title: "小六壬",
    subtitle: "传统占卜 · 现代演绎",
    navDivine: "起卦",
    navAI: "灵虚",
    navHistory: "回响",
    navMore: "关于",
    divineMoment: "起卦测算",
    doublePalaceTitle: "双宫格局",
    bodyPalace: "体宫",
    funcPalace: "用宫",
    relationship: "格局演变",
    bodyDesc: "（现状/本体）",
    funcDesc: "（趋势/结果）",
    divineCategory: "占卜项",
    cat_general: "综合",
    cat_career: "事业",
    cat_wealth: "财运",
    cat_love: "感情",
    cat_health: "健康",
    cat_lost: "失物",
    topic: "咨询事项",
    topicPlaceholder: "输入您想请教的问题...",
    month: "月份",
    day: "日期",
    hour: "时辰",
    cast: "卜卦起运",
    voiceConsultant: "灵虚语音咨询",
    voiceReady: "准备就绪",
    voiceListening: "先知正在聆听...",
    voiceInitializing: "正在通灵...",
    voiceEnded: "咨询结束",
    voiceError: "连接中断，请重试。",
    btnEnd: "结束咨询",
    btnStart: "开启语音咨询",
    adviceTitle: "神谕建议：",
    lostItemTitle: "寻物指南：",
    lostItemIndoor: "室内建议：",
    lostItemOutdoor: "室外建议：",
    luckyNumbersTitle: "财运数字：",
    aiAnalysis: "灵虚智算模块",
    aiDeepThink: "深度解析 (Pro)",
    aiSearchGrounding: "联网实时运势 (Flash)",
    aiThinking: "正在进行全行业体用格局推演...",
    aiSearching: "正在检索实时时运规律...",
    aiSources: "参考来源：",
    btnReadAloud: "朗读解析",
    btnStopRead: "停止朗读",
    aiHelpful: "此推演是否有启发？",
    aiHelpfulYes: "受益匪浅",
    aiHelpfulNo: "暂无感觉",
    feedbackTitle: "卦象反馈",
    feedbackFulfilled: "应验",
    feedbackPending: "待定",
    feedbackDivergent: "不准",
    aboutTitle: "关于小六壬",
    aboutDesc: "本应用支持“双宫断事”与“行业细分”，通过体用格局深度推演事业、感情、健康、失物等多种行业事项。",
    sequenceTitle: "卦象排序：",
    theRestTitle: "凶吉平衡：",
    historyTitle: "历法回响",
    noHistory: "尚无回响记录。",
    clearHistory: "清空回响",
    exportHistory: "导出回响",
    exportJSON: "导出 JSON",
    exportTXT: "导出文本",
    footer: "灵虚阁 · 由 Gemini 3 Pro 驱动"
  },
  en: {
    title: "Xiao Liu Ren",
    subtitle: "ANCIENT ORACLE · MODERN INTERPRETATION",
    navDivine: "Divine",
    navAI: "AI",
    navHistory: "Echoes",
    navMore: "About",
    divineMoment: "Divine the Moment",
    doublePalaceTitle: "Double Palace Formation",
    bodyPalace: "Body",
    funcPalace: "Function",
    relationship: "Evolution",
    bodyDesc: "(Situation)",
    funcDesc: "(Outcome)",
    divineCategory: "Category",
    cat_general: "General",
    cat_career: "Career",
    cat_wealth: "Wealth",
    cat_love: "Love",
    cat_health: "Health",
    cat_lost: "Lost Item",
    topic: "Consultation Topic",
    topicPlaceholder: "Enter your question...",
    month: "Month",
    day: "Day",
    hour: "Hour",
    cast: "Cast the Hexagram",
    voiceConsultant: "Voice Consultant",
    voiceReady: "Ready to talk",
    voiceListening: "Oracle is listening...",
    voiceInitializing: "Initializing...",
    voiceEnded: "Session ended",
    voiceError: "Oracle connection lost.",
    btnEnd: "End Consultation",
    btnStart: "Consult with Voice",
    adviceTitle: "Divine Advice:",
    lostItemTitle: "Lost Item Guide:",
    lostItemIndoor: "Indoor Advice:",
    lostItemOutdoor: "Outdoor Advice:",
    luckyNumbersTitle: "Lucky Numbers:",
    aiAnalysis: "AI Intelligence Module",
    aiDeepThink: "Deep Analysis (Pro)",
    aiSearchGrounding: "Live Market Oracle (Flash)",
    aiThinking: "Analyzing multi-industry patterns...",
    aiSearching: "Retrieving real-time market trends...",
    aiSources: "Sources:",
    btnReadAloud: "Read Aloud",
    btnStopRead: "Stop Reading",
    aiHelpful: "Was this helpful?",
    aiHelpfulYes: "Insightful",
    aiHelpfulNo: "Not really",
    feedbackTitle: "Oracle Accuracy",
    feedbackFulfilled: "Fulfilled",
    feedbackPending: "Pending",
    feedbackDivergent: "Divergent",
    aboutTitle: "About Xiao Liu Ren",
    aboutDesc: "Supports Double Palace and Industry-specific analysis across career, wealth, health, and more.",
    sequenceTitle: "The Sequence:",
    theRestTitle: "Balance:",
    historyTitle: "Divination History",
    noHistory: "No echoes of the past yet.",
    clearHistory: "Clear History",
    exportHistory: "Export Echoes",
    exportJSON: "Export JSON",
    exportTXT: "Export Text",
    footer: "Ancient Wisdom Digital · Powered by Gemini 3 Pro"
  }
};
