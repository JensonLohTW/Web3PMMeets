import { SlideContentData } from "../types";

/**
 * 第四層：數據與算法系統
 * 涵蓋北極星指標、身份圖譜、推薦算法、風控體系
 */
export const algorithmSystemSlides: Record<string, SlideContentData> = {
  // 概覽頁
  "algorithm-system": {
    title: "數據與算法系統",
    subtitle: "重風控、重驗證、重資產的技術引擎",
    bullets: [
      "不是信息黃頁，而是集成身份解析、歸因模型與智能結算的基礎設施",
      "數據策略：先「可結算可驗收」閉環，再追求「全量歸因」",
      "風控優先：在增長之前，先保護需求方的預算安全",
    ],
    stats: [
      { label: "北極星", value: "GMV", description: "Verified Settled" },
      { label: "數據策略", value: "閉環優先", description: "再追求歸因" },
      { label: "風控優先", value: "預算安全", description: "反詐>反刷量" },
    ],
    highlights: [
      "核心原則：數據上強依賴鏈上鏈下身份關聯，算法上早期用可解釋模型、召回端用深度學習",
    ],
  },

  // 北極星指標與戰略
  "nsm-strategy": {
    title: "北極星指標與核心戰略",
    subtitle: "Verified Settled GMV",
    bullets: [
      "北極星指標：驗收後已結算有效成交額（非瀏覽量、非粉絲數）",
      "「Verified」= 經過反作弊驗證的真實交易",
      "「Settled」= 完成資金結算，非僅下單或履約",
      "「GMV」= 交易總額，平台核心商業價值",
    ],
    stats: [
      { label: "指標定義", value: "GMV", description: "交易總額" },
      { label: "驗證層", value: "Verified", description: "反作弊通過" },
      { label: "結算層", value: "Settled", description: "資金已到賬" },
    ],
    highlights: [
      "關鍵決策：項目準入（反詐）與供給反作弊（反刷量）優先級最高",
    ],
  },

  // 身份圖譜與歸因
  "identity-graph": {
    title: "身份圖譜與歸因系統",
    subtitle: "Identity Graph — 風控與推薦的地基",
    bullets: [
      "核心挑戰：鏈下身份（Twitter/YouTube）與鏈上行為（錢包）的割裂",
      "實體關係邊表：KOL ↔ 社媒帳號 ↔ 錢包 ↔ 設備 ↔ IP",
      "主動驗證：KOL 錢包簽名 + OAuth 授權",
      "被動歸因：時間窗口 + 行為指紋，關聯社媒點擊與鏈上交互",
    ],
    stats: [
      { label: "鏈下數據", value: "X/YT", description: "Twitter/YouTube API" },
      { label: "鏈上數據", value: "RPC", description: "Dune/The Graph" },
      { label: "身份驗證", value: "Passport", description: "Galxe/Gitcoin" },
    ],
    highlights: [
      "歸因邏輯：將社媒點擊與鏈上合約交互（Mint/Swap）進行時序關聯",
    ],
  },

  // 召回層
  "recall-layer": {
    title: "召回層：深度學習的最佳落地點",
    subtitle: "Two-Tower Model & Semantic Retrieval",
    bullets: [
      "推薦使用 Two-Tower（雙塔）模型進行向量召回",
      "Query Tower：編碼 Project 需求（類目、預算、目標受眾）",
      "Item Tower：編碼 KOL 特徵（簡介、風格、歷史內容 Embedding）",
      "語義向量檢索：解決長尾匹配問題，非結構化文本理解",
    ],
    stats: [
      { label: "模型架構", value: "雙塔", description: "Two-Tower" },
      { label: "向量維度", value: "128-256", description: "Embedding" },
      { label: "檢索方式", value: "ANN", description: "近似最近鄰" },
    ],
    highlights: [
      "召回層是深度學習最適合的落地點 — 語義理解 + 長尾覆蓋",
    ],
  },

  // 排序層
  "ranking-layer": {
    title: "排序層：從規則到多任務學習",
    subtitle: "GBDT → LTR → MMoE/PLE",
    bullets: [
      "MVP/V1：GBDT（LightGBM/CatBoost）— 早期數據稀疏，樹模型穩健可解釋",
      "V1+：Learning-to-Rank（LTR）— 學習排序，優化列表級目標",
      "V2：多任務深度學習（MMoE/PLE）— 同時預測多目標",
      "預測目標：邀約率、下單率、驗收通過率、風險概率",
    ],
    stats: [
      { label: "MVP模型", value: "GBDT", description: "可解釋+穩健" },
      { label: "V1模型", value: "LTR", description: "學習排序" },
      { label: "V2模型", value: "MMoE", description: "多任務學習" },
    ],
    highlights: [
      "核心原則：早期用可解釋模型建立信任，數據豐富後再引入深度學習",
    ],
  },

  // 重排層
  "reranking-layer": {
    title: "重排層：硬約束與治理邏輯",
    subtitle: "Re-ranking — 業務規則的最後防線",
    bullets: [
      "風控過濾：黑名單 KOL/Project 強制移除",
      "冷啟動扶持：新 KOL 流量傾斜，Exploration vs Exploitation",
      "多樣性控制：避免同質化推薦，類目打散",
      "合規約束：強制廣告披露、監管敏感詞過濾",
    ],
    stats: [
      { label: "風控過濾", value: "黑名單", description: "強制移除" },
      { label: "冷啟動", value: "Bandit", description: "新人扶持" },
      { label: "多樣性", value: "MMR", description: "類目打散" },
    ],
    highlights: [
      "重排層必須包含「硬約束」— 風控、冷啟動、多樣性、合規",
    ],
  },

  // 供給側風控
  "supply-risk-control": {
    title: "供給側風控：KOL 反作弊",
    subtitle: "Sybil Detection & Fraud Prevention",
    bullets: [
      "女巫檢測：圖聚類分析轉賬關係，識別星狀資金分發（刷量集團）",
      "刷量檢測：互動時間序列異常，短時激增識別",
      "行為同步性：多帳號同時操作模式識別",
      "資產沉澱度：錢包持倉時長與多樣性分析",
    ],
    stats: [
      { label: "Sybil檢測", value: "圖聚類", description: "星狀結構識別" },
      { label: "刷量檢測", value: "時序", description: "異常激增" },
      { label: "受眾質量", value: "資產", description: "持倉分析" },
    ],
    highlights: [
      "核心邏輯：真實 KOL 的粉絲錢包有多樣化資產沉澱，刷量帳號則呈現「空投獵人」特徵",
    ],
  },

  // 需求側風控
  "demand-risk-control": {
    title: "需求側風控：Project 准入",
    subtitle: "Anti-Scam & Contract Audit",
    bullets: [
      "合約審計：掃描代碼檢測 Honeypot/貔貅盤（賣出失敗陷阱）",
      "流動性驗證：LP 鎖定時長、持幣集中度分析",
      "黑名單比對：已知詐騙項目/團隊地址匹配",
      "團隊 KYC（可選）：高風險項目強制身份驗證",
    ],
    stats: [
      { label: "合約審計", value: "Honeypot", description: "貔貅盤檢測" },
      { label: "流動性", value: "LP鎖定", description: "防止 Rug Pull" },
      { label: "黑名單", value: "地址比對", description: "已知詐騙過濾" },
    ],
    highlights: [
      "項目準入是風控最高優先級 — 一個詐騙項目會毀掉平台信譽",
    ],
  },

  // 內容合規
  "content-compliance": {
    title: "內容合規與監管適配",
    subtitle: "FTC/FCA Compliance",
    bullets: [
      "廣告披露檢測：自動識別 #ad、#sponsored 標籤",
      "敏感詞過濾：「保本」「高收益」「穩賺」等監管紅線",
      "人工審核：高風險內容二次確認",
      "合規報告：為品牌方提供可追溯的合規記錄",
    ],
    stats: [
      { label: "披露檢測", value: "#ad", description: "自動識別" },
      { label: "敏感詞", value: "過濾", description: "監管紅線" },
      { label: "審核機制", value: "人工+AI", description: "雙重保障" },
    ],
    highlights: [
      "合規是平台長期生存的基礎 — 監管趨嚴是確定性趨勢",
    ],
  },

  // 技術實施路線
  "tech-roadmap": {
    title: "技術實施路線圖",
    subtitle: "MVP → V1 → V2 漸進式演進",
    bullets: [
      "MVP（The Verifiable Directory）：規則篩選 + 人工/半自動結算 + 基礎身份驗證",
      "V1（The Algorithmic Matchmaker）：Two-Tower召回 + LTR排序 + 自動Sybil檢測",
      "V2（The Programmatic Network）：MMoE多目標 + 因果歸因 + 實時競價",
    ],
    stats: [
      { label: "MVP", value: "閉環", description: "交易可跑通" },
      { label: "V1", value: "自動化", description: "算法匹配上線" },
      { label: "V2", value: "程序化", description: "實時競價" },
    ],
    highlights: [
      "核心原則：先跑通閉環建立信任，再引入算法提升效率，最後程序化擴大規模",
    ],
  },
};
