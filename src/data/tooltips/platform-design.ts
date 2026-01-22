/**
 * Web3 平台設計模塊 - 懸浮提示內容
 * 為導航欄中的每個詞條提供擴展解釋
 */

export interface TooltipContent {
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
  keywords?: string[];
}

export const platformDesignTooltips: Record<string, TooltipContent> = {
  "platform-design": {
    id: "platform-design",
    title: "Web3 平台設計",
    summary:
      "不僅是信息撮合中介，更是「基於鏈上歸因與可編程履約的自動化商業協議」。定位為 Web3 版的「蒲公英/花火」。",
    keyPoints: [
      "類比：Google Ads + Upwork + Escrow.com",
      "核心：將行銷從「流量採購」轉型為「可驗證的資產投資」",
      "願景：讓每一次注意力交換都能在鏈上被驗證、激勵與資產化",
    ],
    keywords: ["雙邊市場", "鏈上歸因", "可編程履約"],
  },

  "vision-painpoints": {
    id: "vision-painpoints",
    title: "願景與市場痛點",
    summary:
      "解決 Web3 行銷中的「信任赤字」與「數據斷層」，建立雙邊互信機制。",
    keyPoints: [
      "痛點1：KOL與項目方嚴重不信任（Rug Pull、拿錢不辦事）",
      "痛點2：Web2平台無法支援代幣支付與鏈上歸因",
      "痛點3：現有Web3工具缺乏深度履約管理",
      "痛點4：無法追蹤 KOL 帶來的真實鏈上轉化",
    ],
    keywords: ["信任赤字", "數據斷層", "履約風險"],
  },

  observability: {
    id: "observability",
    title: "全棧數據可觀測性",
    summary:
      "Full-Stack Observability — 追蹤 KOL 帶來的實際鏈上交互，讓 ROI 可驗證。",
    keyPoints: [
      "鏈上歸因：追蹤 Mint、Swap、Stake 等鏈上行為",
      "集成 Spindl、Helika 計算「單個錢包獲客成本」（CPW）",
      "錢包重合度分析：KOL 粉絲的資產價值與持倉特徵",
      "精準投放：基於 NFT/DeFi 持倉標籤匹配目標受眾",
    ],
    keywords: ["CPW", "鏈上歸因", "受眾畫像", "Spindl", "Helika"],
  },

  "programmable-settlement": {
    id: "programmable-settlement",
    title: "可編程去信任履約",
    summary:
      "Programmable Trustless Settlement — 通過智能合約實現自動化、去信任的支付與結算。",
    keyPoints: [
      "智能合約託管（Escrow）：USDT/USDC 及項目代幣鎖定",
      "Vesting 線性解鎖：集成 Sablier，防止「收幣即砸盤」",
      "Streaming 流支付：集成 Superfluid，按秒支付",
      "去中心化仲裁：Kleros 法院處理爭議",
    ],
    keywords: ["Escrow", "Vesting", "Sablier", "Superfluid", "Kleros"],
  },

  "compliance-governance": {
    id: "compliance-governance",
    title: "合規與風險治理",
    summary: "Compliance & Governance — 在監管框架內構建可持續的商業生態。",
    keyPoints: [
      "強制披露：系統檢測廣告標籤（#ad），符合 FTC/FCA 要求",
      "KYB/KYC：高風險項目實施准入審核，過濾欺詐項目",
      "反女巫攻擊：Sybil Attack Detection — 識別虛假帳號",
      "刷量監控：鏈上黑名單 + 行為異常分析",
    ],
    keywords: ["#ad", "KYB/KYC", "Sybil Detection", "FTC", "FCA"],
  },

  "product-architecture": {
    id: "product-architecture",
    title: "產品架構與流程",
    summary: "狀態機驅動的交易閉環 — 從發布 Campaign 到自動結算的完整流程。",
    keyPoints: [
      "雙邊市場：需求方（Token Project）↔ 供給方（Crypto KOLs）",
      "RBAC權限：與 Gnosis Safe 多簽深度綁定",
      "狀態機流程：創建 → 匹配 → 託管 → 執行 → 驗收 → 結算",
      "自動驗收：Oracle/The Graph 監聽鏈上數據，達KPI自動放款",
    ],
    keywords: ["狀態機", "RBAC", "Gnosis Safe", "Oracle", "The Graph"],
  },

  "reputation-system": {
    id: "reputation-system",
    title: "信譽體系與北極星指標",
    summary:
      "Web3 原生的聲譽資產 — 將履約歷史轉化為可驗證的「鏈上履歷」，信譽即資產。",
    keyPoints: [
      "Karma3 Score：Web3原生信譽評分，履約歷史可驗證",
      "SBT（靈魂綁定代幣）：履約記錄鑄造為不可轉讓的鏈上履歷",
      "北極星指標：每週成功履約Campaign數 / 鏈上轉化總數 / GMV",
      "數據維度：Web2互動 + Web3轉化 全維度報告",
    ],
    keywords: ["Karma3", "SBT", "GMV", "北極星指標"],
  },

  "business-model": {
    id: "business-model",
    title: "商業模式與演進路線",
    summary: "從 MVP 到生態化 — 通過技術手段解決人性問題（信任、履約）。",
    keyPoints: [
      "基礎收費：平台服務費 Take Rate 5-20%",
      "增值服務：SaaS Pro 數據訂閱、白手套全案服務、API",
      "MVP（4-8週）：核心匹配 + 穩定幣 Escrow + 安全履約",
      "V1（3-6月）→ V2（6月+）：鏈上身份 → DAO治理 → 跨鏈支付",
    ],
    keywords: ["Take Rate", "SaaS", "MVP", "DAO", "跨鏈"],
  },
};

/**
 * 根據 section ID 獲取對應的懸浮提示內容
 */
export function getTooltipContent(sectionId: string): TooltipContent | null {
  return platformDesignTooltips[sectionId] || null;
}

/**
 * 檢查某個 section 是否有懸浮提示
 */
export function hasTooltip(sectionId: string): boolean {
  return sectionId in platformDesignTooltips;
}
