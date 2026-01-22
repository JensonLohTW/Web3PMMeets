/**
 * Web3平台設計各頁面的詞條解釋
 * 參考來源：Web3_Docs 目錄下的平台設計文檔
 */

import { PainpointTooltip } from "./painpoints";

// ==================== 全棧數據可觀測性 ====================
export const observabilityTooltips: Record<string, PainpointTooltip> = {
  "obs-chain-attribution": {
    title: "鏈上歸因追蹤",
    summary: "不止追蹤 Web2 的曝光量（Impressions），更通過技術手段追蹤由 KOL 帶來的實際鏈上交互行為。",
    details: [
      "Mint：追蹤用戶鑄造 NFT 或代幣的行為",
      "Swap：追蹤用戶在 DEX 上的交易行為",
      "Stake：追蹤用戶質押代幣參與生態的行為",
      "時間窗口歸因：將社媒點擊與鏈上合約交互進行關聯",
    ],
    solution: "集成 Spindl、Helika 等專業鏈上歸因工具，建立完整的轉化漏斗",
    keywords: ["Mint", "Swap", "Stake", "On-chain Attribution"],
  },

  "obs-cpw": {
    title: "單個錢包獲客成本（CPW）",
    summary: "Web3 原生的核心指標，計算獲取一個真實活躍錢包用戶的成本，取代傳統的 CPA/CPM。",
    details: [
      "CPW = 總投放成本 / 新增活躍錢包數",
      "活躍定義：完成至少一次鏈上交互（非零交易）",
      "排除女巫錢包：過濾機器人和刷量帳號",
      "對比基準：行業平均 CPW、歷史 Campaign CPW",
    ],
    solution: "通過 Spindl/Helika 集成自動計算，支持多維度拆解分析",
    keywords: ["CPW", "Cost Per Wallet", "獲客成本", "Web3 Metrics"],
  },

  "obs-wallet-overlap": {
    title: "錢包重合度分析",
    summary: "分析 KOL 粉絲的鏈上資產畫像，了解其持倉特徵與資產價值，實現精準投放匹配。",
    details: [
      "持倉分析：統計粉絲持有的 NFT、DeFi 代幣種類",
      "資產價值：評估粉絲錢包的總資產規模",
      "行為標籤：DeFi Degen、NFT Collector、Airdrop Hunter 等",
      "重合度計算：KOL 粉絲與目標項目用戶的重疊比例",
    ],
    solution: "建立 KOL 受眾資產畫像庫，支持按標籤篩選匹配",
    keywords: ["Wallet Overlap", "資產畫像", "持倉分析", "精準投放"],
  },

  "obs-precision-targeting": {
    title: "精準投放匹配",
    summary: "基於 NFT/DeFi 持倉標籤，將品牌需求與 KOL 受眾特徵進行智能匹配。",
    details: [
      "標籤體系：按鏈（ETH/SOL/BNB）、按協議、按資產類型分類",
      "匹配算法：計算品牌目標用戶與 KOL 粉絲的相似度",
      "推薦排序：綜合考慮匹配度、歷史 ROI、價格等因素",
      "A/B 測試：支持多組 KOL 對比投放效果",
    ],
    solution: "Two-Tower 模型召回 + GBDT 排序，實現智能匹配推薦",
    keywords: ["Precision Targeting", "智能匹配", "標籤體系", "推薦算法"],
  },
};

// ==================== 可編程去信任履約 ====================
export const settlementTooltips: Record<string, PainpointTooltip> = {
  "settle-escrow": {
    title: "智能合約託管（Escrow）",
    summary: "利用智能合約鎖定資金，在滿足預設條件時自動釋放，確保雙方交易安全。",
    details: [
      "資金鎖定：品牌方預存資金至合約，KOL 確認後開始工作",
      "支持幣種：USDT、USDC 穩定幣 + 項目原生代幣",
      "條件觸發：達成 KPI 後自動釋放，無需人工干預",
      "超時保護：設置最長等待期，超時後按規則處理",
    ],
    solution: "基於 OpenZeppelin 安全合約模板，經過審計的 Escrow 實現",
    keywords: ["Escrow", "智能合約", "資金託管", "條件釋放"],
  },

  "settle-vesting": {
    title: "Vesting 線性解鎖",
    summary: "集成 Sablier 協議，實現代幣分期解鎖，將 KOL 收益與項目長期發展綁定。",
    details: [
      "線性釋放：如 12 個月內每月解鎖 1/12 的代幣",
      "懸崖期（Cliff）：可設置初始鎖定期，如前 3 個月不解鎖",
      "防砸盤機制：避免 KOL 收幣後立即拋售",
      "可組合性：支持多種解鎖曲線（線性、指數、階梯）",
    ],
    solution: "集成 Sablier V2 協議，提供可視化的 Vesting 進度追蹤",
    keywords: ["Vesting", "Sablier", "代幣解鎖", "長期綁定"],
  },

  "settle-streaming": {
    title: "Streaming 流支付",
    summary: "集成 Superfluid 協議，實現按秒支付的實時資金流，適用於長期大使合作。",
    details: [
      "實時支付：資金按秒流向 KOL 錢包，無需等待結算",
      "靈活調整：可隨時暫停、調整流速或終止",
      "適用場景：品牌大使、長期內容合作、持續性推廣",
      "Gas 效率：單次授權即可持續支付，節省交易成本",
    ],
    solution: "集成 Superfluid SDK，支持多種代幣的流支付創建",
    keywords: ["Streaming", "Superfluid", "流支付", "實時結算"],
  },

  "settle-kleros": {
    title: "Kleros 去中心化仲裁",
    summary: "引入 Kleros 法院處理履約爭議，確保裁決的公正性與不可篡改性。",
    details: [
      "爭議觸發：任一方可在驗收階段發起爭議申訴",
      "陪審團機制：隨機選取代幣持有者組成陪審團",
      "證據提交：雙方提交鏈上/鏈下證據供審理",
      "裁決執行：裁決結果直接觸發智能合約執行",
    ],
    solution: "集成 Kleros Arbitration Standard，支持多輪上訴機制",
    keywords: ["Kleros", "仲裁", "爭議處理", "去中心化法院"],
  },
};

// ==================== 合規與風險治理 ====================
export const complianceTooltips: Record<string, PainpointTooltip> = {
  "comp-disclosure": {
    title: "強制廣告披露檢測",
    summary: "系統自動檢測內容是否包含 #ad 等廣告標籤，確保符合 FTC/FCA 等監管要求。",
    details: [
      "標籤檢測：自動掃描 #ad、#sponsored、#partnership 等標識",
      "合規提醒：發布前提示 KOL 添加必要的披露聲明",
      "風險標記：未披露的內容將被標記為「合規風險」",
      "監管對接：滿足美國 FTC、英國 FCA、歐盟數字服務法要求",
    ],
    solution: "NLP 模型自動識別廣告內容，結合規則引擎強制要求披露",
    keywords: ["#ad", "FTC", "FCA", "廣告披露", "合規"],
  },

  "comp-kyb": {
    title: "KYB/KYC 准入審核",
    summary: "對高風險項目實施商業身份驗證（KYB），利用鏈上黑名單過濾欺詐項目。",
    details: [
      "KYB 驗證：審核項目方的公司註冊、團隊背景、代幣合約",
      "鏈上掃描：檢測合約代碼是否為 Honeypot（貔貅盤）",
      "流動性檢查：驗證項目代幣的流動性深度與集中度",
      "黑名單比對：對接鏈上欺詐數據庫（如 Forta、ScamSniffer）",
    ],
    solution: "多維度風險評分模型，高風險項目需人工複審",
    keywords: ["KYB", "KYC", "項目准入", "欺詐檢測"],
  },

  "comp-sybil": {
    title: "反女巫攻擊檢測",
    summary: "識別虛假帳號矩陣和刷量行為，保護平台生態健康。",
    details: [
      "圖聚類算法：分析轉賬關係網絡，識別星狀資金分發模式",
      "行為指紋：檢測互動時間、來源 IP、設備特徵的異常模式",
      "社交圖譜：交叉驗證 Twitter/Discord 帳號的真實性",
      "歷史追溯：分析帳號的歷史行為模式和創建時間",
    ],
    solution: "GNN（圖神經網絡）+ 時序異常檢測模型",
    keywords: ["Sybil Attack", "女巫攻擊", "反作弊", "虛假帳號"],
  },

  "comp-monitoring": {
    title: "刷量監控與黑名單",
    summary: "實時監控互動數據異常，結合鏈上黑名單過濾惡意行為。",
    details: [
      "實時監控：短時間內互動激增觸發預警",
      "來源分析：識別異常流量的地理分布和設備類型",
      "黑名單庫：對接 Chainalysis、Elliptic 等鏈上風控數據",
      "自動處理：觸發閾值後自動凍結帳號或扣減數據",
    ],
    solution: "流式計算引擎（Flink）+ 實時風控規則引擎",
    keywords: ["刷量監控", "黑名單", "實時風控", "異常檢測"],
  },
};

// ==================== 產品架構與流程 ====================
export const architectureTooltips: Record<string, PainpointTooltip> = {
  "arch-marketplace": {
    title: "雙邊市場架構",
    summary: "連接需求方（Token Project）與供給方（Crypto KOLs），構建 Web3 影響力交易市場。",
    details: [
      "需求方：DeFi、GameFi、L1/L2 項目方發布 Campaign",
      "供給方：Crypto Native KOLs、Web3 社群主理人接單",
      "匹配機制：算法推薦 + 搜索篩選 + 自主邀約",
      "價格發現：競價模式、固定價格、效果分成多種定價",
    ],
    solution: "雙邊市場設計，平衡供需雙方的利益與體驗",
    keywords: ["雙邊市場", "Token Project", "Crypto KOL", "Marketplace"],
  },

  "arch-rbac": {
    title: "RBAC 多簽權限管理",
    summary: "設計精細的角色權限系統，與 Gnosis Safe 多簽深度綁定，區分管理/運營/財務角色。",
    details: [
      "管理員角色：項目設置、團隊管理、權限分配",
      "運營角色：Campaign 創建、KOL 溝通、內容審核",
      "財務角色：資金充值、提現審批、結算確認",
      "多簽保護：大額操作需多個簽名者共同確認",
    ],
    solution: "集成 Gnosis Safe SDK，支持 2/3、3/5 等多簽策略",
    keywords: ["RBAC", "Gnosis Safe", "多簽", "權限管理"],
  },

  "arch-state-machine": {
    title: "狀態機驅動流程",
    summary: "將交易全流程設計為嚴謹的狀態機，確保每個環節可追蹤、可驗證。",
    details: [
      "創建階段：需求方發布 Campaign，設置預算和 KPI",
      "匹配階段：系統推薦或 KOL 主動報名，雙方確認",
      "託管階段：資金存入 Escrow 合約，KOL 開始創作",
      "執行階段：內容創作、審核、發布、互動監測",
      "驗收階段：人工確認或 Oracle 自動驗收",
      "結算階段：滿足條件後自動放款，生成數據報告",
    ],
    solution: "有限狀態機（FSM）設計，每次狀態轉換記錄上鏈",
    keywords: ["狀態機", "State Machine", "交易流程", "閉環管理"],
  },

  "arch-oracle": {
    title: "Oracle 自動驗收",
    summary: "通過 Chainlink Oracle 或 The Graph 監聽鏈上數據，達成 KPI 時自動觸發放款。",
    details: [
      "數據來源：The Graph 索引器獲取鏈上事件",
      "驗收條件：如新增 1000 個 Mint 交易即視為完成",
      "自動執行：條件滿足後合約自動釋放資金",
      "人工備用：可設置人工審核作為備用驗收方式",
    ],
    solution: "Chainlink Functions + The Graph Subgraph 集成",
    keywords: ["Oracle", "The Graph", "自動驗收", "智能合約"],
  },
};

// ==================== 信譽體系與北極星指標 ====================
export const reputationTooltips: Record<string, PainpointTooltip> = {
  "rep-karma3": {
    title: "Karma3 信譽評分",
    summary: "Web3 原生的信譽評分系統，基於鏈上履約歷史計算可驗證的聲譽分數。",
    details: [
      "評分維度：履約成功率、交付質量、響應速度、爭議率",
      "數據來源：鏈上交易記錄、平台評價、社交圖譜",
      "動態更新：每次交易完成後實時更新評分",
      "可組合性：支持跨平台聲譽互認（如 Lens、Farcaster）",
    ],
    solution: "集成 Karma3 Labs API，支持自定義評分權重",
    keywords: ["Karma3", "信譽評分", "鏈上聲譽", "Reputation"],
  },

  "rep-sbt": {
    title: "SBT 靈魂綁定代幣",
    summary: "將履約記錄鑄造為不可轉讓的靈魂綁定代幣，形成不可篡改的鏈上履歷。",
    details: [
      "履約證明：每次成功交付生成一個 SBT 徽章",
      "不可轉讓：代幣綁定到錢包地址，無法交易或轉移",
      "可驗證性：任何人都可以在鏈上查詢 KOL 的履約歷史",
      "信任積累：歷史越豐富，信任度越高，獲得更多機會",
    ],
    solution: "ERC-5192 標準實現，支持元數據自定義",
    keywords: ["SBT", "靈魂綁定代幣", "履約證明", "鏈上履歷"],
  },

  "rep-nsm": {
    title: "北極星指標體系",
    summary: "不同階段聚焦不同的核心指標，從撮合效率到商業價值層層遞進。",
    details: [
      "MVP 階段：每週成功履約的 Campaign 數（驗證閉環）",
      "V1 階段：經驗證的鏈上轉化總數（驗證價值）",
      "V2 階段：Verified Settled GMV（驗證後已結算交易額）",
      "輔助指標：用戶留存率、NPS、平均交付時長",
    ],
    solution: "數據看板實時追蹤，支持多維度拆解分析",
    keywords: ["北極星指標", "NSM", "GMV", "核心指標"],
  },

  "rep-report": {
    title: "全維度數據報告",
    summary: "生成包含 Web2 互動與 Web3 轉化的完整數據報告，讓 ROI 清晰可見。",
    details: [
      "Web2 數據：曝光量、互動率、粉絲增長、評論情感",
      "Web3 數據：新增錢包、Mint 數量、Swap 金額、TVL 貢獻",
      "ROI 計算：CPW、CPA、ROAS 等多種口徑",
      "對比分析：與行業基準、歷史數據進行對比",
    ],
    solution: "自動化報告生成，支持 PDF 導出和 API 拉取",
    keywords: ["數據報告", "ROI", "全維度分析", "效果評估"],
  },
};

// ==================== 商業模式與演進路線 ====================
export const businessModelTooltips: Record<string, PainpointTooltip> = {
  "biz-take-rate": {
    title: "平台服務費（Take Rate）",
    summary: "向需求方或雙方收取 5-20% 的交易服務費，這是平台的基礎收入來源。",
    details: [
      "收費對象：默認向需求方（品牌）收取，可選雙向收費",
      "費率區間：5-20%，根據服務等級和交易規模動態調整",
      "階梯優惠：大額客戶、長期合作客戶享受費率折扣",
      "支付方式：從 Escrow 資金中自動扣除",
    ],
    solution: "智能合約自動計算並扣除服務費，支持多幣種",
    keywords: ["Take Rate", "服務費", "平台抽成", "商業模式"],
  },

  "biz-saas": {
    title: "SaaS Pro 增值服務",
    summary: "提供高級數據訂閱、白手套全案服務、API 接口等增值服務，創造額外收入。",
    details: [
      "數據訂閱：高級歸因分析、競品情報、行業報告",
      "白手套服務：專屬客戶經理、Campaign 策劃、KOL 管理",
      "API 接口：數據接口、自動化接口、批量操作",
      "定制開發：企業級定制需求、私有化部署",
    ],
    solution: "分層定價（Free/Pro/Enterprise），支持月付/年付",
    keywords: ["SaaS", "增值服務", "數據訂閱", "白手套"],
  },

  "biz-mvp": {
    title: "MVP 階段（4-8週）",
    summary: "最小可行產品階段，核心目標是跑通「撮合→下單→交付→驗收→結算」閉環。",
    details: [
      "核心功能：KOL 目錄、Campaign 創建、基礎匹配",
      "結算方式：穩定幣 Escrow 託管，人工或半自動驗收",
      "風控基礎：基於規則的項目准入、KOL 身份驗證",
      "成功標準：完成 10+ 筆真實交易，驗證商業閉環",
    ],
    solution: "RICE 模型排序優先級，快速迭代驗證假設",
    keywords: ["MVP", "閉環驗證", "最小可行", "快速迭代"],
  },

  "biz-v1": {
    title: "V1 階段（3-6個月）",
    summary: "引入鏈上身份、高級歸因、智能合約自動釋放與 Vesting 支付，實現數據化與自動化。",
    details: [
      "身份體系：錢包簽名驗證、OAuth 社交帳號綁定",
      "高級歸因：集成 Spindl/Helika，追蹤鏈上轉化",
      "自動釋放：Oracle 監聽 KPI 達成，自動放款",
      "Vesting 支付：集成 Sablier，支持代幣線性解鎖",
    ],
    solution: "特徵平台（Feature Store）上線，支持算法迭代",
    keywords: ["V1", "數據化", "自動化", "身份綁定"],
  },

  "biz-v2": {
    title: "V2 階段（6個月+）",
    summary: "開放 API、DAO 治理、跨鏈支付與程序化投放，實現生態化發展。",
    details: [
      "開放 API：第三方開發者可基於平台構建應用",
      "DAO 治理：代幣持有者參與平台決策和收益分配",
      "跨鏈支付：支持 ETH/SOL/BNB 等多鏈結算",
      "程序化投放：實時競價（RTB）、自動化 Campaign 管理",
    ],
    solution: "平台代幣經濟模型設計，治理框架搭建",
    keywords: ["V2", "生態化", "DAO", "跨鏈", "程序化"],
  },
};

/**
 * 根據 slide ID 和 bullet 文本獲取對應的 tooltip ID
 */
export function getSlideTooltipId(slideId: string, bulletText: string): string | null {
  switch (slideId) {
    case "observability":
      if (bulletText.includes("鏈上歸因") || bulletText.includes("Mint, Swap, Stake")) {
        return "obs-chain-attribution";
      }
      if (bulletText.includes("Spindl") || bulletText.includes("CPW") || bulletText.includes("錢包獲客成本")) {
        return "obs-cpw";
      }
      if (bulletText.includes("錢包重合度") || bulletText.includes("資產價值") || bulletText.includes("持倉特徵")) {
        return "obs-wallet-overlap";
      }
      if (bulletText.includes("精準投放") || bulletText.includes("NFT/DeFi") || bulletText.includes("目標受眾")) {
        return "obs-precision-targeting";
      }
      break;

    case "programmable-settlement":
      if (bulletText.includes("智能合約託管") || bulletText.includes("Escrow")) {
        return "settle-escrow";
      }
      if (bulletText.includes("Vesting") || bulletText.includes("線性解鎖") || bulletText.includes("Sablier")) {
        return "settle-vesting";
      }
      if (bulletText.includes("Streaming") || bulletText.includes("流支付") || bulletText.includes("Superfluid")) {
        return "settle-streaming";
      }
      if (bulletText.includes("Kleros") || bulletText.includes("去中心化仲裁") || bulletText.includes("爭議")) {
        return "settle-kleros";
      }
      break;

    case "compliance-governance":
      if (bulletText.includes("強制披露") || bulletText.includes("#ad") || bulletText.includes("FTC")) {
        return "comp-disclosure";
      }
      if (bulletText.includes("KYB") || bulletText.includes("KYC") || bulletText.includes("准入審核") || bulletText.includes("欺詐")) {
        return "comp-kyb";
      }
      if (bulletText.includes("反女巫") || bulletText.includes("Sybil") || bulletText.includes("虛假帳號")) {
        return "comp-sybil";
      }
      if (bulletText.includes("刷量監控") || bulletText.includes("黑名單") || bulletText.includes("異常分析")) {
        return "comp-monitoring";
      }
      break;

    case "product-architecture":
      if (bulletText.includes("雙邊市場") || bulletText.includes("Token Project") || bulletText.includes("需求方")) {
        return "arch-marketplace";
      }
      if (bulletText.includes("RBAC") || bulletText.includes("Gnosis Safe") || bulletText.includes("多簽") || bulletText.includes("權限")) {
        return "arch-rbac";
      }
      if (bulletText.includes("狀態機") || bulletText.includes("Campaign") || bulletText.includes("創建") && bulletText.includes("匹配")) {
        return "arch-state-machine";
      }
      if (bulletText.includes("Oracle") || bulletText.includes("The Graph") || bulletText.includes("自動驗收") || bulletText.includes("自動放款")) {
        return "arch-oracle";
      }
      break;

    case "reputation-system":
      if (bulletText.includes("Karma3") || bulletText.includes("信譽評分")) {
        return "rep-karma3";
      }
      if (bulletText.includes("SBT") || bulletText.includes("靈魂綁定") || bulletText.includes("履約記錄")) {
        return "rep-sbt";
      }
      if (bulletText.includes("北極星") || bulletText.includes("Campaign數") || bulletText.includes("GMV")) {
        return "rep-nsm";
      }
      if (bulletText.includes("數據維度") || bulletText.includes("Web2互動") || bulletText.includes("全維度")) {
        return "rep-report";
      }
      break;

    case "business-model":
      if (bulletText.includes("基礎收費") || bulletText.includes("Take Rate") || bulletText.includes("5-20%") || bulletText.includes("服務費")) {
        return "biz-take-rate";
      }
      if (bulletText.includes("增值服務") || bulletText.includes("SaaS") || bulletText.includes("白手套") || bulletText.includes("API 接口")) {
        return "biz-saas";
      }
      if (bulletText.includes("MVP") || bulletText.includes("4-8週")) {
        return "biz-mvp";
      }
      if (bulletText.includes("V1") || bulletText.includes("3-6月") || (bulletText.includes("鏈上身份") && bulletText.includes("歸因"))) {
        return "biz-v1";
      }
      if (bulletText.includes("V2") || bulletText.includes("6月+") || bulletText.includes("DAO治理") || bulletText.includes("跨鏈")) {
        return "biz-v2";
      }
      break;
  }

  return null;
}

// 導出所有 tooltips 的合併對象
export const allPlatformSlideTooltips: Record<string, PainpointTooltip> = {
  ...observabilityTooltips,
  ...settlementTooltips,
  ...complianceTooltips,
  ...architectureTooltips,
  ...reputationTooltips,
  ...businessModelTooltips,
};
