import { PresentationConfig } from "@/types";
import { SlideContentData } from "./types";
import { algorithmSystemSlides } from "./slides/algorithm-system";
import { recruitmentPaperSlides } from "./slides/recruitment-paper";

export const presentationConfig: PresentationConfig = {
  title: "Web3 影響力行銷撮合平台",
  subtitle: "數據驅動的去中心化商業化系統",
  author: "Jenson",
  date: "2026",
  sections: [
    {
      id: "intro",
      title: "開場",
      subtitle: "演講大綱與背景",
    },
    // 第一層：市場分析與研究框架
    {
      id: "market-research",
      title: "市場研究與競品分析",
      subtitle: "第一層：理解市場",
      children: [
        { id: "platform-positioning", title: "平台定位與核心邏輯" },
        { id: "access-governance", title: "准入機制與生態治理" },
        { id: "transaction-models", title: "交易模式與功能" },
        { id: "metrics-system", title: "數據指標體系" },
        { id: "fee-structure", title: "費率結構對比" },
        { id: "opportunities", title: "機會點與未來展望" },
      ],
    },
    // 第二層：平台玩法設計
    {
      id: "platform-design",
      title: "Web3 平台設計",
      subtitle: "第二層：平台玩法",
      children: [
        { id: "vision-painpoints", title: "願景與市場痛點" },
        { id: "observability", title: "全棧數據可觀測性" },
        { id: "programmable-settlement", title: "可編程去信任履約" },
        { id: "compliance-governance", title: "合規與風險治理" },
        { id: "product-architecture", title: "產品架構與流程" },
        { id: "reputation-system", title: "信譽體系與北極星指標" },
        { id: "business-model", title: "商業模式與演進路線" },
      ],
    },
    // 第三層：數據與算法系統（擴充版）
    {
      id: "algorithm-system",
      title: "數據與算法系統",
      subtitle: "第三層：技術引擎",
      children: [
        { id: "nsm-strategy", title: "北極星指標與戰略" },
        { id: "identity-graph", title: "身份圖譜與歸因" },
        { id: "recall-layer", title: "召回層：Two-Tower" },
        { id: "ranking-layer", title: "排序層：GBDT→MMoE" },
        { id: "reranking-layer", title: "重排層：硬約束" },
        { id: "supply-risk-control", title: "供給側風控：KOL" },
        { id: "demand-risk-control", title: "需求側風控：Project" },
        { id: "content-compliance", title: "內容合規" },
        { id: "tech-roadmap", title: "技術實施路線" },
      ],
    },
    // 第四層：論文精讀與面試框架
    {
      id: "paper-overview",
      title: "論文精讀：雙邊撮合",
      subtitle: "E-recruitment 核心洞察",
      children: [
        { id: "problem-definition", title: "問題定義" },
        { id: "nsm-funnel", title: "北極星與雙邊漏斗" },
        { id: "data-strategy", title: "數據策略：三層信號" },
        { id: "two-stage-algorithm", title: "兩階段算法" },
        { id: "matching-methods", title: "匹配方法論" },
        { id: "multi-objective", title: "多方目標函數" },
        { id: "experiment-validation", title: "實驗與驗證" },
        { id: "risk-explainability", title: "風險與可解釋" },
      ],
    },
    {
      id: "qa",
      title: "Q&A",
      subtitle: "問答環節",
    },
  ],
};

// ==================== 基礎頁面內容 ====================
const baseSlides: Record<string, SlideContentData> = {
  intro: {
    title: "Web3 影響力行銷撮合平台",
    subtitle: "數據驅動的去中心化商業化系統",
    bullets: [
      "演講者：Jenson — 產品經理",
      "專注於 Web3 商業化產品策略與數據驅動增長",
      "本次演講將從市場研究、平台設計到技術實現三層遞進",
    ],
    highlights: [
      "第一層：市場研究與競品分析 — 理解賽道",
      "第二層：Web3 平台設計 — 定義玩法",
      "第三層：數據與算法系統 — 構建引擎",
    ],
  },

  qa: {
    title: "Q&A",
    subtitle: "感謝聆聽，期待您的提問！",
    bullets: [
      "市場研究相關：競品差異、機會點",
      "平台設計相關：撮合邏輯、商業模式",
      "技術方案相關：算法選型、風控策略",
    ],
  },
};

// ==================== 第一層：市場研究 ====================
const marketResearchSlides: Record<string, SlideContentData> = {
  "market-research": {
    title: "市場研究與競品分析",
    subtitle: "小紅書「蒲公英」vs B站「花火」深度對標",
    bullets: [
      "蒲公英：「生活方式種草」的商業化基礎設施",
      "花火：「興趣圈層內容」的商業化基礎設施",
      "六維度對標：定位、准入、交易、指標、費率、趨勢",
    ],
    highlights: [
      "核心洞察：蒲公英是「流量與資產管理系統」，花火是「優質內容共創社區」",
    ],
  },

  "platform-positioning": {
    title: "平台定位與核心邏輯",
    subtitle: "種草經濟 vs 心智深耕",
    bullets: [
      "蒲公英：「生活方式種草營銷平台」— 品牌管理內容資產的陣地",
      "花火：「商業內容創作平台」— 品牌進入年輕興趣圈層的翻譯器",
      "小紅書定位「生活搜索引擎」，用戶帶明確解決問題心智",
      "B站內容具備深度說服力，視頻發布90天後仍有顯著長尾流量",
    ],
    stats: [
      { label: "蒲公英核心", value: "種草", description: "消費決策前鏈路" },
      { label: "花火核心", value: "心智", description: "深度說服+長尾" },
      { label: "2025戰略", value: "閉環", description: "全鏈路度量" },
    ],
    highlights: [
      "蒲公英2025：從流量採買 → 全鏈路度量 + 內容資產化（SPU維度數據打通）",
      "花火2025：「大開環」電商 — 藍鏈跳轉淘寶/京東，重構ROI邏輯",
    ],
  },

  "access-governance": {
    title: "准入機制與生態治理",
    subtitle: "「寬進嚴管」vs「精英化管理」",
    bullets: [
      "蒲公英（寬進嚴管）：2025新規門檻下調至粉絲≥1000，激活KOC潛力",
      "花火（精英管理）：基礎門檻粉絲≥10,000 + 電磁力分≥70 + 信用分≥90",
      "蒲公英引入「健康等級」Lv0-Lv3+，Lv0凍結接單，Lv3+無限接單",
      "花火嚴厲打擊私單：10萬粉以上商業合作必須走平台",
    ],
    stats: [
      { label: "蒲公英門檻", value: "1K粉", description: "開啟全民帶貨" },
      { label: "花火門檻", value: "1萬粉", description: "確保內容質量" },
      { label: "品牌選人", value: "Lv2+", description: "優先篩選標準" },
    ],
    highlights: [
      "治理核心差異：蒲公英用「信用分級」管理海量KOC，花火用「高門檻」保證質量",
    ],
  },

  "transaction-models": {
    title: "交易模式與功能",
    subtitle: "從定制合作到效果分成",
    bullets: [
      "蒲公英四種模式：定制合作、招募合作、共創合作（效果化）、新芽合作",
      "花火四種模式：內容定制、懸賞/招募、效果分成（CPVV/CPA）、聯合投稿",
      "2025重點：雙方都在推「效果化」— 按實際數據結算，風險轉移",
      "蒲公英「共創」：設預算+單價，未達標退還；花火「CPVV」：按有效播放付費",
    ],
    stats: [
      { label: "定制週期", value: "2-4週", description: "深度大，品質高" },
      { label: "招募效率", value: "KOC矩陣", description: "性價比高" },
      { label: "聯合投稿", value: "+12%", description: "完播率提升" },
    ],
    highlights: [
      "效果化趨勢：品牌從「買曝光」轉向「買結果」，平台從「撮合費」轉向「效果分成」",
    ],
  },

  "metrics-system": {
    title: "數據指標體系",
    subtitle: "度量標準決定商業邏輯",
    bullets: [
      "蒲公英核心：CPE（單次互動成本<10元）、爆文率、種草值、回搜率",
      "花火核心：播粉比（>20%代表破圈）、互動率（優質商單>6-7%）",
      "蒲公英進階：SPU顆粒度分析 — 具體到單品的搜索熱度貢獻",
      "花火轉化：藍鏈點擊率、成交新客率（B站拉新能力強）",
    ],
    stats: [
      { label: "CPE標準", value: "<10元", description: "小紅書合格線" },
      { label: "播粉比", value: ">20%", description: "B站破圈標準" },
      { label: "互動率", value: ">6%", description: "優質商單標準" },
    ],
    highlights: [
      "小紅書：以「互動與SPU」為核心 — 種草可量化",
      "B站：以「播放質量與開環轉化」為核心 — 深度可追蹤",
    ],
  },

  "fee-structure": {
    title: "費率結構對比（2025版）",
    subtitle: "平台抽成與結算模式",
    bullets: [
      "品牌方服務費：蒲公英10%（優效模式20%含流量）vs 花火5-7%",
      "創作者收費：蒲公英10%（含稅+服務費）vs 花火不另收佣金",
      "額外投流：蒲公英「薯條/聚光」vs 花火「起飛」（預留20-30%預算）",
      "結算週期：蒲公英驗收後7天 vs 花火次月10日前統一結算",
    ],
    stats: [
      { label: "蒲公英抽成", value: "10%", description: "品牌+創作者各10%" },
      { label: "花火抽成", value: "5-7%", description: "僅向品牌收取" },
      { label: "投流預算", value: "20-30%", description: "起飛流量助推" },
    ],
    highlights: [
      "花火對創作者更友好（不收佣金），蒲公英對品牌提供更多增值服務（優效模式）",
    ],
  },

  "opportunities": {
    title: "機會點與未來展望",
    subtitle: "從Web2到Web3的啟示",
    bullets: [
      "智能匹配提效：AI算法優化選人效率，目前仍較依賴手動篩選",
      "轉化閉環工具：小紅書讓種草變科學，B站加速電商數據回傳",
      "生態位互補：「B站做深度，小紅書做廣度」是品牌最佳組合拳",
    ],
    stats: [
      { label: "蒲公英適合", value: "高頻消費品", description: "種草轉化" },
      { label: "花火適合", value: "深度說服", description: "品牌心智" },
      { label: "Web3機會", value: "數據透明", description: "信任+結算" },
    ],
    highlights: [
      "Web3平台機會：解決「數據不透明」「信任缺失」「結算風險」三大痛點",
      "核心啟示：將「影響力」從模糊指標轉化為可驗證、可交易的「鏈上資產」",
    ],
  },
};

// ==================== 第二層：平台設計 ====================
const platformDesignSlides: Record<string, SlideContentData> = {
  "platform-design": {
    title: "Web3 影響力行銷撮合平台",
    subtitle: "可信商業化基礎設施",
    bullets: [
      "不僅是信息撮合中介，更是「基於鏈上歸因與可編程履約的自動化商業協議」",
      "定位：Web3版的「蒲公英/花火」= Google Ads + Upwork + Escrow.com",
      "核心價值：將行銷從「流量採購」轉型為「可驗證的資產投資」",
    ],
    highlights: [
      "讓每一次注意力交換都能在鏈上被驗證、激勵與資產化",
    ],
  },

  "vision-painpoints": {
    title: "願景與市場痛點",
    subtitle: "解決 Web3 行銷的「信任赤字」與「數據斷層」",
    bullets: [
      "痛點1：KOL與項目方嚴重不信任 — Rug Pull、拿錢不辦事",
      "痛點2：Web2平台無法支援代幣支付與鏈上歸因",
      "痛點3：現有Web3工具缺乏深度履約管理",
      "痛點4：無法追蹤 KOL 帶來的真實鏈上轉化",
    ],
    stats: [
      { label: "信任危機", value: "Rug Pull", description: "雙邊不信任" },
      { label: "數據斷層", value: "無歸因", description: "效果難追蹤" },
      { label: "履約風險", value: "無保障", description: "結算爭議多" },
    ],
    highlights: [
      "產品定位：基於鏈上歸因數據與可編程履約體系的自動化商業執行協議",
    ],
  },

  "observability": {
    title: "全棧數據可觀測性",
    subtitle: "Full-Stack Observability",
    bullets: [
      "鏈上歸因：追蹤 KOL 帶來的實際鏈上交互（Mint, Swap, Stake）",
      "集成 Spindl、Helika 計算「單個錢包獲客成本」（CPW）",
      "錢包重合度分析：KOL 粉絲的資產價值與持倉特徵",
      "精準投放：基於 NFT/DeFi 持倉標籤匹配目標受眾",
    ],
    stats: [
      { label: "歸因深度", value: "鏈上", description: "Mint/Swap/Stake" },
      { label: "核心指標", value: "CPW", description: "單錢包獲客成本" },
      { label: "畫像維度", value: "資產", description: "持倉+行為" },
    ],
    highlights: [
      "不止 Impressions — 追蹤真實的鏈上轉化，讓 ROI 可驗證",
    ],
  },

  "programmable-settlement": {
    title: "可編程去信任履約",
    subtitle: "Programmable Trustless Settlement",
    bullets: [
      "智能合約託管（Escrow）：USDT/USDC 及項目代幣鎖定",
      "Vesting 線性解鎖：集成 Sablier，代幣分期解鎖防止「收幣即砸盤」",
      "Streaming 流支付：集成 Superfluid，按秒支付適用長期大使合作",
      "去中心化仲裁：Kleros 法院處理爭議，裁決公正不可篡改",
    ],
    stats: [
      { label: "託管方式", value: "Escrow", description: "智能合約鎖定" },
      { label: "解鎖機制", value: "Vesting", description: "Sablier協議" },
      { label: "爭議處理", value: "Kleros", description: "去中心化仲裁" },
    ],
    highlights: [
      "KOL 收益與項目長期生命週期綁定 — 從「一次性交易」到「利益共同體」",
    ],
  },

  "compliance-governance": {
    title: "合規與風險治理",
    subtitle: "Compliance & Governance",
    bullets: [
      "強制披露：系統檢測廣告標籤（#ad），符合 FTC/FCA 監管要求",
      "KYB/KYC：高風險項目實施准入審核，過濾欺詐項目",
      "反女巫攻擊：Sybil Attack Detection — 識別虛假帳號矩陣",
      "刷量監控：鏈上黑名單 + 行為異常分析",
    ],
    stats: [
      { label: "廣告合規", value: "#ad", description: "強制披露檢測" },
      { label: "項目准入", value: "KYB", description: "高風險項目審核" },
      { label: "反作弊", value: "Sybil", description: "女巫攻擊檢測" },
    ],
    highlights: [
      "合規優先：在監管框架內構建可持續的商業生態",
    ],
  },

  "product-architecture": {
    title: "產品架構與流程",
    subtitle: "狀態機驅動的交易閉環",
    bullets: [
      "雙邊市場：需求方（Token Project）↔ 供給方（Crypto KOLs）",
      "RBAC權限：與 Gnosis Safe 多簽深度綁定，區分管理/運營/財務角色",
      "狀態機流程：創建Campaign → 匹配 → 託管 → 執行 → 驗收 → 結算",
      "自動驗收：Oracle/The Graph 監聽鏈上數據，達KPI自動放款",
    ],
    stats: [
      { label: "市場類型", value: "雙邊", description: "Project↔KOL" },
      { label: "權限管理", value: "RBAC", description: "多簽綁定" },
      { label: "驗收方式", value: "自動", description: "Oracle監聯" },
    ],
    highlights: [
      "流程：發布Campaign → 算法匹配 → Escrow託管 → 內容交付 → 鏈上驗收 → 自動結算 → 數據復盤",
    ],
  },

  "reputation-system": {
    title: "信譽體系與北極星指標",
    subtitle: "Web3 原生的聲譽資產",
    bullets: [
      "Karma3 Score：Web3原生信譽評分，履約歷史可驗證",
      "SBT（靈魂綁定代幣）：履約記錄鑄造為不可轉讓的鏈上履歷",
      "北極星指標：每週成功履約Campaign數 / 經驗證鏈上轉化總數 / GMV",
      "數據維度：Web2互動 + Web3轉化 全維度報告",
    ],
    stats: [
      { label: "信譽載體", value: "SBT", description: "靈魂綁定代幣" },
      { label: "評分系統", value: "Karma3", description: "鏈上聲譽" },
      { label: "核心指標", value: "GMV", description: "交易總額" },
    ],
    highlights: [
      "將履約歷史轉化為可驗證的「鏈上履歷」— 信譽即資產",
    ],
  },

  "business-model": {
    title: "商業模式與演進路線",
    subtitle: "從 MVP 到生態化",
    bullets: [
      "基礎收費：平台服務費 Take Rate 5-20%（向需求方或雙方收取）",
      "增值服務：SaaS Pro 數據訂閱、白手套全案服務、API 接口",
      "MVP（4-8週）：核心匹配 + 穩定幣 Escrow + 安全履約",
      "V1（3-6月）：鏈上身份 + 高級歸因 + Vesting 支付 + 自動釋放",
      "V2（6月+）：開放API + DAO治理 + 跨鏈支付 + 程序化投放",
    ],
    stats: [
      { label: "Take Rate", value: "5-20%", description: "平台服務費" },
      { label: "MVP週期", value: "4-8週", description: "驗證閉環" },
      { label: "V2目標", value: "生態化", description: "DAO+跨鏈" },
    ],
    highlights: [
      "核心邏輯：通過技術手段（智能合約、鏈上數據）解決人性問題（信任、履約）",
    ],
  },
};

// ==================== 合併所有內容 ====================
export const slideContents: Record<string, SlideContentData> = {
  ...baseSlides,
  ...marketResearchSlides,
  ...platformDesignSlides,
  ...algorithmSystemSlides,
  ...recruitmentPaperSlides,
};
