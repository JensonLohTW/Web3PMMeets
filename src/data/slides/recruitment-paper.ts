import { SlideContentData } from "../types";

/**
 * 第五層：論文精讀 — E-recruitment Recommendation Systems
 * 將求職市場推薦系統的核心概念應用到 Web3 雙邊撮合平台
 */
export const recruitmentPaperSlides: Record<string, SlideContentData> = {
  // 概覽頁
  "paper-overview": {
    title: "論文精讀：雙邊撮合系統",
    subtitle: "E-recruitment Recommendation Systems 核心洞察",
    bullets: [
      "核心差異：不是單邊推薦（CTR優化），而是雙邊撮合（Match Success）",
      "成功定義：雙方都願意且合作落地的閉環",
      "算法目標：同時預測雙方意願 + 適配度 + 容量約束下的分配",
    ],
    stats: [
      { label: "內容平台", value: "單邊", description: "最大化CTR/時長" },
      { label: "撮合平台", value: "雙邊", description: "Match+市場健康" },
      { label: "核心挑戰", value: "OWOJ", description: "供需擁塞控制" },
    ],
    highlights: [
      "論文核心：雙邊成功、適配度、冷啟動、多方目標、OWOJ/擁塞、Matching/OT",
    ],
  },

  // 1. 問題定義
  "problem-definition": {
    title: "問題定義：雙邊市場撮合",
    subtitle: "One-sentence Problem Statement",
    bullets: [
      "雙邊市場撮合系統：成功不是一方點擊，而是「雙方都願意且合作落地」的閉環",
      "核心任務：同時預測雙方意願、衡量適配度，並在容量約束下做分配與匹配",
      "對比內容平台：我們優化 Match Success + 市場健康（供需平衡/擁塞控制）",
    ],
    stats: [
      { label: "抖音/小紅書", value: "單邊", description: "CTR/Watch time" },
      { label: "蒲公英/花火", value: "雙邊", description: "撮合成功率" },
      { label: "我們的平台", value: "閉環", description: "履約+結算" },
    ],
    highlights: [
      "面試一句話：我把它定義成雙邊市場撮合系統，北極星是「合作落地」而不是「曝光點擊」",
    ],
  },

  // 2. 北極星與漏斗
  "nsm-funnel": {
    title: "北極星指標與雙邊漏斗",
    subtitle: "Two-sided Engagement Funnel",
    bullets: [
      "North Star：Matched GMV / Qualified Matches per week",
      "發行商漏斗：曝光→點擊KOL→邀約→開聊→簽約→交付→KPI達標→續約",
      "KOL漏斗：曝光→點擊Campaign→表達興趣→接受邀約→簽約→交付→KPI達標→續約",
      "每一段定義可觀測事件（events），驅動後續數據採集與模型設計",
    ],
    stats: [
      { label: "北極星", value: "GMV", description: "成交額/筆數" },
      { label: "漏斗深度", value: "8層", description: "曝光→續約" },
      { label: "雙邊對稱", value: "事件對齊", description: "供需同步追蹤" },
    ],
    highlights: [
      "關鍵洞察：用雙邊漏斗看成功，而不是單邊轉化率",
    ],
  },

  // 3. 數據策略
  "data-strategy": {
    title: "數據策略：三層信號架構",
    subtitle: "Explicit + Weak Behavioral + Outcome",
    bullets: [
      "(A) 顯式資料：受眾語言/地域、內容類型、報價、類目、排期、合規限制",
      "(B) 弱行為信號：停留、收藏、私訊、回覆速度、談判輪次、改價次數",
      "(C) 結果資料：成交、交付準時率、成效（CPA/CAC）、退款/爭議、續約",
      "策略：A+B+C 建成 Feature Store，用 Outcome 校準，避免只優化上層點擊",
    ],
    stats: [
      { label: "Explicit", value: "Profile", description: "靜態屬性" },
      { label: "Behavioral", value: "Events", description: "弱信號" },
      { label: "Outcome", value: "Label", description: "校準目標" },
    ],
    highlights: [
      "對應論文：suitability + preference 不只喜好，還要合適",
    ],
  },

  // 4. 兩階段算法
  "two-stage-algorithm": {
    title: "兩階段系統：Scoring + Allocation",
    subtitle: "Ranking → Matching/Allocation",
    bullets: [
      "第一階段（Scoring）：給每個發行商一個候選 KOL 池、給每個 KOL 一個候選 Campaign 池",
      "打分三塊：① Suitability（受眾/類目/合規）② Preference（預算/條款偏好）③ Success Prob（成交概率）",
      "第二階段（Allocation）：解決擁塞與資源約束（檔期、預算、頭部擁堵）",
      "把 KOL 可接單量、發行商可邀約量當作容量，做 capacity-aware rerank",
    ],
    stats: [
      { label: "Scoring", value: "3維", description: "適配+偏好+成功率" },
      { label: "Allocation", value: "容量", description: "檔期/預算約束" },
      { label: "Rerank", value: "公平", description: "防止頭部壟斷" },
    ],
    highlights: [
      "產品化說法：先給雙邊 TopN 候選，再用匹配層做 capacity-aware rerank",
    ],
  },

  // 5. Matching 方法論
  "matching-methods": {
    title: "匹配方法論：Stable Matching & OT",
    subtitle: "OWOJ / Congestion / Optimal Transport",
    bullets: [
      "OWOJ 問題：資源稀缺導致分配問題，不是單純排序",
      "Stable Matching：尊重雙邊偏好、避免不穩定配對（Gale-Shapley）",
      "Optimal Transport：更均衡的曝光/工作量分配，改善頭部擁塞",
      "Application Redistribution：預測某些項目/KOL 會爆量，動態降權或重分配",
    ],
    stats: [
      { label: "Stable", value: "偏好尊重", description: "雙邊穩定" },
      { label: "OT", value: "均衡分配", description: "防止擁塞" },
      { label: "Redistribution", value: "動態", description: "預測爆量" },
    ],
    highlights: [
      "同時優化成交率與市場健康（長尾曝光、頭部負載控制）",
    ],
  },

  // 6. 多方目標函數
  "multi-objective": {
    title: "多方目標函數：Multi-stakeholder",
    subtitle: "GMV + Quality − Congestion − Risk + Fairness",
    bullets: [
      "成交價值（GMV）：撮合帶來的交易總額",
      "成效品質（Quality）：達標率、留存、口碑",
      "擁塞成本（Congestion）：頭部過載、回覆延遲",
      "風險成本（Risk）：詐騙、洗量、爭議",
      "公平/成長項（Fairness）：新KOL/新項目曝光探索",
    ],
    stats: [
      { label: "GMV", value: "+", description: "成交價值" },
      { label: "Congestion", value: "−", description: "擁塞成本" },
      { label: "Risk", value: "−", description: "風險成本" },
    ],
    highlights: [
      "權重校準：先用業務策略定初始權重，再用 A/B 或因果推斷校準",
    ],
  },

  // 7. 實驗與驗證
  "experiment-validation": {
    title: "實驗與驗證：三層評估體系",
    subtitle: "Offline → Online A/B → Market Health",
    bullets: [
      "(1) Offline 評估：AUC/Logloss、校準度、分群評估（頭部/長尾、新/成熟）",
      "(2) Online A/B：成交率、成交額、time-to-match、邀約回覆率、談判輪次",
      "(3) 市場健康：曝光 Gini/Theil（集中度）、長尾存活率、頭部擁塞（回覆延遲）",
      "Guardrails：投訴率、退款率、詐騙標記率、供給留存",
    ],
    stats: [
      { label: "Offline", value: "AUC", description: "模型準確度" },
      { label: "Online", value: "A/B", description: "因果驗證" },
      { label: "Ecosystem", value: "Gini", description: "分配公平" },
    ],
    highlights: [
      "數據驅動的完整閉環：模型指標 → 產品指標 → 生態指標",
    ],
  },

  // 8. 風險與可解釋
  "risk-explainability": {
    title: "風險與可解釋性",
    subtitle: "Explainability + Fairness + Anti-fraud",
    bullets: [
      "推薦理由（Why this match）：受眾重疊、類目一致、歷史履約、風險等級",
      "反作弊：洗量/買粉/虛假成效的風控標籤進 rerank 負向權重",
      "公平機制：新KOL/新項目探索流量（Exploration Budget）+ 頭部限流",
      "合規披露：廣告標籤檢測、敏感詞過濾、監管適配",
    ],
    stats: [
      { label: "可解釋", value: "Why", description: "推薦理由" },
      { label: "風控", value: "標籤", description: "rerank負向" },
      { label: "公平", value: "探索", description: "長尾曝光" },
    ],
    highlights: [
      "Web3 場景必答：透明、可驗證、去中心化信任",
    ],
  },

};
