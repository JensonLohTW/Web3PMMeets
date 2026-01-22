/**
 * 市場痛點的詳細解釋
 * 參考來源：Web3_Docs 目錄下的平台設計文檔
 */

export interface PainpointTooltip {
  title: string;
  summary: string;
  details: string[];
  solution?: string;
  keywords?: string[];
}

export const painpointTooltips: Record<string, PainpointTooltip> = {
  "painpoint-1": {
    title: "KOL與項目方嚴重不信任",
    summary: "Token Project 與 KOL 之間的合作面臨嚴重的「信任赤字」，雙方都存在違約風險。",
    details: [
      "KOL 常見問題：數據造假、拿錢不辦事、收幣即砸盤",
      "項目方常見問題：惡意不驗收、拖欠款項、Rug Pull 後跑路",
      "傳統模式依賴「人品」與「口碑」，缺乏強制約束機制",
      "合作雙方常因缺乏保障而互相猜疑，成交效率低下",
    ],
    solution: "智能合約託管（Escrow）+ Kleros 去中心化仲裁，確保資金安全與爭議公正處理",
    keywords: ["Rug Pull", "信任赤字", "Escrow", "Kleros", "智能合約"],
  },

  "painpoint-2": {
    title: "Web2平台無法支援代幣支付與鏈上歸因",
    summary: "傳統 Web2 平台（蒲公英/花火）的中心化結算體系無法適配 Web3 的代幣支付需求。",
    details: [
      "法幣結算流程繁瑣，賬期長，跨境支付成本高",
      "無法支援項目代幣作為支付手段（Token Payment）",
      "只能追蹤平台內閉環數據（Views, Likes），無法歸因鏈上轉化",
      "缺乏「單個錢包獲客成本」（CPW）等 Web3 原生指標",
    ],
    solution: "支持 USDC/USDT 穩定幣 + 項目代幣混合支付，集成 Spindl/Helika 實現鏈上歸因",
    keywords: ["代幣支付", "鏈上歸因", "CPW", "On-chain Conversion"],
  },

  "painpoint-3": {
    title: "現有Web3工具缺乏深度履約管理",
    summary: "現有的 Web3 廣告網絡或黃頁式目錄（如 Lever.io）往往缺乏深度的履約管理與風控機制。",
    details: [
      "大多數工具只提供「信息撮合」，不涉及交易閉環",
      "缺乏合約約束，依賴私下談判與手工轉賬",
      "創作者面臨收款不透明、合約爭議無處仲裁的困境",
      "無法驗證交付質量，無法追溯履約歷史",
    ],
    solution: "狀態機驅動的交易閉環：創建→匹配→託管→執行→驗收→結算，全程可追蹤",
    keywords: ["履約管理", "交易閉環", "狀態機", "風控機制"],
  },

  "painpoint-4": {
    title: "無法追蹤 KOL 帶來的真實鏈上轉化",
    summary: "Web2 社交數據（Twitter/YouTube）與 Web3 鏈上行為（Wallet Interaction）存在嚴重割裂。",
    details: [
      "傳統指標（曝光量、互動率）無法反映真實商業價值",
      "無法知道哪些用戶是因為某個 KOL 而進行鏈上操作的",
      "身份圖譜缺失：KOL ↔ 社媒帳號 ↔ 錢包 ↔ 設備 無法關聯",
      "「擼毛黨」混在真實用戶中，難以區分有效流量",
    ],
    solution: "建立身份圖譜（Identity Graph），打通鏈下社交與鏈上行為，追蹤 Mint/Swap/Stake 真實轉化",
    keywords: ["身份圖譜", "鏈上轉化", "Identity Graph", "數據斷層"],
  },
};

/**
 * 根據 bullet 文本匹配對應的 tooltip ID
 */
export function getPainpointId(bulletText: string): string | null {
  if (bulletText.includes("痛點1") || bulletText.includes("KOL與項目方嚴重不信任")) {
    return "painpoint-1";
  }
  if (bulletText.includes("痛點2") || bulletText.includes("Web2平台無法支援")) {
    return "painpoint-2";
  }
  if (bulletText.includes("痛點3") || bulletText.includes("缺乏深度履約管理")) {
    return "painpoint-3";
  }
  if (bulletText.includes("痛點4") || bulletText.includes("無法追蹤")) {
    return "painpoint-4";
  }
  return null;
}
