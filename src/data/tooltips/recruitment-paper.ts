import { PainpointTooltip } from "./painpoints";

/**
 * 論文精讀：雙邊撮合 模塊的詞條解釋
 * 基於 E-recruitment Recommendation Systems 論文核心概念
 */
export const recruitmentPaperTooltips: Record<string, PainpointTooltip> = {
  // ========== paper-overview ==========
  "paper-overview-1": {
    title: "雙邊撮合 vs 單邊推薦",
    summary: "傳統內容平台優化單邊 CTR，而撮合平台必須同時滿足供需雙方，成功定義是「雙方都願意且合作落地」。",
    details: [
      "內容平台（抖音/小紅書）：最大化用戶停留時長或點擊率，只需考慮消費側。",
      "撮合平台（蒲公英/花火/我們）：必須同時預測項目方邀約意願 + KOL 接單意願。",
      "核心差異：從「點擊即成功」轉變為「雙方簽約並履約才算成功」。",
    ],
    keywords: ["Two-sided Market", "Match Success", "Bilateral Optimization"],
  },
  "paper-overview-2": {
    title: "成功定義：合作落地閉環",
    summary: "成功不是曝光或點擊，而是從匹配到簽約、交付、驗收的完整閉環。",
    details: [
      "傳統廣告：曝光 → 點擊 → 轉化，關注單一漏斗。",
      "撮合平台：曝光 → 邀約 → 接受 → 簽約 → 交付 → KPI 達標 → 結算。",
      "論文核心：用 Outcome（成交/履約）作為最終校準目標，而非中間指標。",
    ],
    keywords: ["Closed Loop", "Outcome-based", "履約閉環"],
  },
  "paper-overview-3": {
    title: "算法目標：三維預測",
    summary: "同時預測雙方意願、衡量適配度，並在容量約束（檔期、預算）下做最優分配。",
    details: [
      "意願預測（Preference）：項目方是否會邀約？KOL 是否會接單？",
      "適配度（Suitability）：受眾匹配度、類目一致性、合規要求。",
      "容量分配（Allocation）：KOL 可接單數、項目方預算、檔期排斥。",
    ],
    keywords: ["Preference Prediction", "Suitability Score", "Capacity Constraint"],
  },

  // ========== problem-definition ==========
  "problem-definition-1": {
    title: "雙邊市場撮合系統",
    summary: "區別於單邊推薦系統，成功需要供需雙方同時「願意」且「合適」，是一個 Two-sided Matching 問題。",
    details: [
      "單邊系統：只需預測用戶是否點擊/購買。",
      "雙邊系統：必須同時預測 P(項目方邀約 | KOL) 和 P(KOL 接受 | 項目方)。",
      "論文觀點：Reciprocal Recommendation 是雙邊撮合的核心算法範式。",
    ],
    solution: "採用 Reciprocal Recommender Systems 框架，同時建模雙方意願。",
    keywords: ["Reciprocal Recommendation", "Two-sided Matching", "Bilateral Success"],
  },
  "problem-definition-2": {
    title: "核心任務：三重預測與分配",
    summary: "算法需要完成三件事：預測雙方意願、評估適配度、在資源約束下做最優分配。",
    details: [
      "Preference Modeling：基於歷史行為預測雙方偏好。",
      "Suitability Scoring：基於 Profile 特徵計算客觀適配度。",
      "Constrained Allocation：在 KOL 檔期、項目預算約束下做分配。",
    ],
    solution: "Two-stage 架構：Scoring（打分） → Allocation（分配）。",
    keywords: ["Preference", "Suitability", "Allocation", "Constraint"],
  },
  "problem-definition-3": {
    title: "對比內容平台",
    summary: "內容平台優化 CTR/Watch Time，撮合平台優化 Match Success Rate + Market Health。",
    details: [
      "抖音/小紅書：Feed 流推薦，目標是最大化用戶停留。",
      "蒲公英/花火：撮合推薦，目標是撮合成功且雙方滿意。",
      "我們的平台：還需考慮履約、結算、鏈上歸因等 Web3 特有環節。",
    ],
    solution: "北極星指標從「曝光/點擊」轉為「Verified Settled GMV」。",
    keywords: ["Match Success", "Market Health", "NSM"],
  },

  // ========== nsm-funnel ==========
  "nsm-funnel-1": {
    title: "North Star Metric",
    summary: "北極星指標是 Matched GMV（撮合成交額）或 Qualified Matches per week（每週有效撮合數）。",
    details: [
      "GMV 代表商業價值：每筆成交的實際金額。",
      "Qualified Matches 代表撮合效率：成功落地的合作數量。",
      "兩者結合：既關注「量」也關注「質」。",
    ],
    solution: "根據業務階段選擇：早期看撮合數，成熟期看 GMV。",
    keywords: ["NSM", "GMV", "Qualified Matches", "成交額"],
  },
  "nsm-funnel-2": {
    title: "發行商（項目方）漏斗",
    summary: "項目方視角的轉化漏斗：曝光 → 點擊 KOL → 邀約 → 開聊 → 簽約 → 交付 → KPI 達標 → 續約。",
    details: [
      "上層漏斗：曝光、點擊、邀約 — 考驗推薦算法的「召回」能力。",
      "中層漏斗：開聊、簽約 — 考驗「匹配」質量和談判效率。",
      "下層漏斗：交付、KPI、續約 — 考驗「履約」系統和長期價值。",
    ],
    solution: "每層定義可觀測事件，驅動數據採集與模型訓練。",
    keywords: ["Demand Funnel", "邀約率", "簽約率", "履約率"],
  },
  "nsm-funnel-3": {
    title: "KOL（供給側）漏斗",
    summary: "KOL 視角的轉化漏斗：曝光 → 點擊 Campaign → 表達興趣 → 接受邀約 → 簽約 → 交付 → KPI 達標 → 續約。",
    details: [
      "供給側活躍度：KOL 是否主動瀏覽、是否回覆邀約。",
      "接單意願：受報價、項目類型、檔期影響。",
      "長期留存：續約率反映 KOL 對平台的黏性。",
    ],
    solution: "供需漏斗對稱設計，同步追蹤雙邊行為。",
    keywords: ["Supply Funnel", "接單率", "回覆率", "留存率"],
  },
  "nsm-funnel-4": {
    title: "可觀測事件驅動",
    summary: "漏斗每一層都需要定義明確的可觀測事件（Events），作為模型訓練和監控的基礎。",
    details: [
      "事件採集：曝光、點擊、停留、收藏、邀約、回覆、簽約等。",
      "事件屬性：時間戳、用戶 ID、上下文特徵。",
      "事件驅動架構：Kafka / Flink 實時處理，構建 Feature Store。",
    ],
    solution: "Event-driven 架構統一數據管道，支撐實時推薦與監控。",
    keywords: ["Event-driven", "Feature Store", "實時數據管道"],
  },

  // ========== data-strategy ==========
  "data-strategy-1": {
    title: "(A) 顯式資料 (Explicit Data)",
    summary: "靜態的 Profile 屬性：受眾語言/地域、內容類型、報價、類目、排期、合規限制。",
    details: [
      "KOL Profile：粉絲畫像、內容類型、歷史報價、合作偏好。",
      "Project Profile：目標受眾、預算範圍、合規要求、時間節點。",
      "匹配規則：硬約束（如語言不符、類目排斥）可直接過濾。",
    ],
    solution: "結構化存儲，支持高效篩選和召回。",
    keywords: ["Profile", "Explicit Features", "硬約束過濾"],
  },
  "data-strategy-2": {
    title: "(B) 弱行為信號 (Weak Behavioral)",
    summary: "隱式的交互信號：停留時間、收藏、私訊、回覆速度、談判輪次、改價次數。",
    details: [
      "正向信號：停留 > 30s、收藏、主動私訊。",
      "負向信號：快速跳過、拒絕邀約、談判破裂。",
      "信號強度：私訊 > 收藏 > 停留 > 曝光。",
    ],
    solution: "用 Embedding 或 Sequence Model 捕捉行為序列模式。",
    keywords: ["Implicit Feedback", "Behavioral Signals", "行為序列"],
  },
  "data-strategy-3": {
    title: "(C) 結果資料 (Outcome Data)",
    summary: "最終的成交和履約數據：成交、交付準時率、成效（CPA/CAC）、退款/爭議、續約。",
    details: [
      "正向 Label：成交、按時交付、KPI 達標、續約。",
      "負向 Label：退款、爭議、投訴、流失。",
      "延遲反饋：Outcome 通常滯後數天到數週，需要處理 Delayed Feedback。",
    ],
    solution: "用 Outcome 校準模型，避免只優化「點擊」而非「成交」。",
    keywords: ["Outcome Label", "Delayed Feedback", "校準目標"],
  },
  "data-strategy-4": {
    title: "Feature Store 策略",
    summary: "A+B+C 三層數據建成統一 Feature Store，用 Outcome 校準，避免只優化上層點擊。",
    details: [
      "特徵工程：統計特徵 + 序列特徵 + 圖特徵（社交關係）。",
      "實時/離線：實時特徵（最近行為）+ 離線特徵（歷史統計）。",
      "版本管理：支持特徵回溯和 A/B 實驗對比。",
    ],
    solution: "Feature Store 統一管理，支撐模型訓練和在線推理。",
    keywords: ["Feature Store", "Feature Engineering", "實時特徵"],
  },

  // ========== two-stage-algorithm ==========
  "two-stage-algorithm-1": {
    title: "第一階段：Scoring（打分）",
    summary: "為每個發行商生成候選 KOL 池，為每個 KOL 生成候選 Campaign 池。",
    details: [
      "召回層：用 ANN（近似最近鄰）或 Two-Tower 模型快速檢索候選。",
      "粗排層：用輕量模型（LR/GBDT）初步打分。",
      "精排層：用深度模型（DNN/Transformer）精細打分。",
    ],
    solution: "層級架構：百萬級召回 → 千級粗排 → 百級精排。",
    keywords: ["Recall", "Ranking", "Two-Tower", "層級架構"],
  },
  "two-stage-algorithm-2": {
    title: "打分三維度",
    summary: "Suitability（適配度）+ Preference（偏好）+ Success Probability（成功概率）。",
    details: [
      "Suitability：受眾重疊、類目一致、合規相容 — 客觀適配。",
      "Preference：基於歷史行為預測的主觀偏好 — 會不會邀約/接單。",
      "Success Prob：綜合預測成交概率 — 最終 Label。",
    ],
    solution: "三分數加權融合，或用 Multi-task Learning 聯合建模。",
    keywords: ["Suitability", "Preference", "Success Probability", "Multi-task"],
  },
  "two-stage-algorithm-3": {
    title: "第二階段：Allocation（分配）",
    summary: "在容量約束下做最優分配：解決擁塞、檔期衝突、預算限制。",
    details: [
      "容量約束：KOL 每週可接單數、項目方預算上限。",
      "擁塞控制：頭部 KOL 被過度邀約 → 降權或分流。",
      "公平分配：新 KOL / 長尾 KOL 的探索流量。",
    ],
    solution: "用 Optimal Transport 或 Stable Matching 做全局最優分配。",
    keywords: ["Allocation", "Capacity Constraint", "擁塞控制"],
  },
  "two-stage-algorithm-4": {
    title: "Capacity-aware Rerank",
    summary: "把 KOL 可接單量、發行商可邀約量當作容量，做容量感知的重排序。",
    details: [
      "動態容量：根據 KOL 當前檔期實時調整可推薦量。",
      "預算感知：根據項目方剩餘預算調整推薦優先級。",
      "負載均衡：避免少數 KOL 被過度邀約，提升整體市場健康。",
    ],
    solution: "Rerank 層加入容量約束項，或用線性規劃求解。",
    keywords: ["Capacity-aware", "Rerank", "負載均衡", "Linear Programming"],
  },

  // ========== matching-methods ==========
  "matching-methods-1": {
    title: "OWOJ 問題",
    summary: "One-Winner-One-Job：資源稀缺導致的分配問題，不是單純排序。",
    details: [
      "問題本質：每個 KOL 只能接有限訂單，每個項目只能選有限 KOL。",
      "排序的侷限：Top-K 排序可能導致頭部過載、長尾飢餓。",
      "分配視角：需要全局優化，而非局部貪婪。",
    ],
    solution: "從 Ranking 問題轉化為 Assignment/Matching 問題。",
    keywords: ["OWOJ", "Assignment Problem", "資源稀缺", "全局優化"],
  },
  "matching-methods-2": {
    title: "Stable Matching (穩定匹配)",
    summary: "Gale-Shapley 算法：尊重雙邊偏好，避免不穩定配對。",
    details: [
      "穩定性：不存在「雙方都更偏好對方」的未匹配對。",
      "Proposer-optimal：提議方得到最優解，接受方得到次優解。",
      "應用場景：KOL 與項目方互選時，確保匹配穩定。",
    ],
    solution: "用 Deferred Acceptance 算法實現穩定匹配。",
    keywords: ["Stable Matching", "Gale-Shapley", "Deferred Acceptance"],
  },
  "matching-methods-3": {
    title: "Optimal Transport (最優傳輸)",
    summary: "更均衡的曝光/工作量分配，改善頭部擁塞，提升長尾存活。",
    details: [
      "OT 思想：把「推薦」看作把「曝光資源」從供給側運輸到需求側。",
      "運輸成本：距離（不匹配程度）越大，成本越高。",
      "均衡目標：在總成本最小的前提下，實現更均勻的分配。",
    ],
    solution: "Sinkhorn 算法高效求解大規模 OT 問題。",
    keywords: ["Optimal Transport", "Sinkhorn", "均衡分配", "Wasserstein"],
  },
  "matching-methods-4": {
    title: "Application Redistribution",
    summary: "預測某些項目/KOL 會爆量，動態降權或重分配，防止擁塞。",
    details: [
      "爆量預測：基於歷史數據預測哪些 KOL/項目會被過度邀約。",
      "動態降權：對即將過載的 KOL 降低曝光權重。",
      "重分配：把流量導向相似但負載較低的候選。",
    ],
    solution: "實時監控 + 預測模型 + 動態調控。",
    keywords: ["Congestion Prediction", "動態降權", "流量重分配"],
  },

  // ========== multi-objective ==========
  "multi-objective-1": {
    title: "成交價值 (GMV)",
    summary: "撮合帶來的交易總額，是平台商業價值的核心指標。",
    details: [
      "直接收益：平台服務費（Take Rate）與 GMV 正相關。",
      "間接價值：高 GMV 意味著高質量的供需匹配。",
      "風險：過度追求 GMV 可能犧牲長尾和新用戶。",
    ],
    solution: "GMV 作為主目標，但需與其他指標平衡。",
    keywords: ["GMV", "交易額", "Take Rate", "商業價值"],
  },
  "multi-objective-2": {
    title: "成效品質 (Quality)",
    summary: "履約達標率、用戶滿意度、長期留存和口碑。",
    details: [
      "KPI 達標率：KOL 交付是否達到約定指標。",
      "NPS/滿意度：雙方對合作的主觀評價。",
      "續約率：長期合作意願，反映真實匹配質量。",
    ],
    solution: "Quality 作為校準項，防止 GMV 導向的短視行為。",
    keywords: ["Quality", "達標率", "NPS", "續約率"],
  },
  "multi-objective-3": {
    title: "擁塞成本 (Congestion)",
    summary: "頭部過載、回覆延遲、體驗下降的負外部性。",
    details: [
      "頭部過載：少數 KOL 被大量邀約，無法及時回覆。",
      "長尾飢餓：優質長尾 KOL 得不到曝光機會。",
      "用戶體驗：等待時間長、拒絕率高、滿意度下降。",
    ],
    solution: "擁塞成本作為懲罰項，納入目標函數。",
    keywords: ["Congestion", "擁塞", "回覆延遲", "負外部性"],
  },
  "multi-objective-4": {
    title: "風險成本 (Risk)",
    summary: "詐騙、洗量、爭議帶來的平台聲譽和經濟損失。",
    details: [
      "詐騙風險：虛假項目騙取 KOL 資源。",
      "洗量風險：KOL 刷量造假，項目方預算浪費。",
      "爭議成本：履約糾紛的處理成本和聲譽損失。",
    ],
    solution: "風險成本作為懲罰項，高風險候選降權或過濾。",
    keywords: ["Risk", "詐騙", "洗量", "爭議成本"],
  },
  "multi-objective-5": {
    title: "公平/成長項 (Fairness)",
    summary: "新 KOL/新項目的曝光探索，維護生態多樣性。",
    details: [
      "冷啟動：新用戶缺乏歷史數據，需要探索流量。",
      "長尾扶持：避免馬太效應，讓優質長尾有機會。",
      "生態健康：多樣化供給是平台長期競爭力。",
    ],
    solution: "Exploration Budget + Fairness Constraint 納入目標函數。",
    keywords: ["Fairness", "Exploration", "冷啟動", "生態多樣性"],
  },

  // ========== experiment-validation ==========
  "experiment-validation-1": {
    title: "(1) Offline 評估",
    summary: "離線評估：AUC/Logloss、校準度、分群評估（頭部/長尾、新/成熟）。",
    details: [
      "AUC：模型區分正負樣本的能力。",
      "Logloss：概率預測的準確度。",
      "分群評估：頭部、長尾、新用戶的表現可能差異巨大。",
    ],
    solution: "離線先行，過濾明顯不合格的模型。",
    keywords: ["AUC", "Logloss", "Calibration", "分群評估"],
  },
  "experiment-validation-2": {
    title: "(2) Online A/B",
    summary: "線上 A/B 測試：成交率、成交額、time-to-match、邀約回覆率、談判輪次。",
    details: [
      "成交率：核心業務指標，直接反映算法效果。",
      "Time-to-match：從曝光到成交的時間，反映效率。",
      "談判輪次：越少表示匹配越精準。",
    ],
    solution: "A/B 驗證因果效應，避免相關性誤導。",
    keywords: ["A/B Test", "成交率", "Time-to-match", "因果推斷"],
  },
  "experiment-validation-3": {
    title: "(3) 市場健康",
    summary: "生態指標：曝光 Gini/Theil（集中度）、長尾存活率、頭部擁塞（回覆延遲）。",
    details: [
      "Gini 係數：曝光分配的不均衡程度，越低越公平。",
      "長尾存活率：非頭部 KOL 的活躍度和留存。",
      "頭部擁塞：頭部 KOL 的平均回覆時間和拒絕率。",
    ],
    solution: "生態指標作為 Guardrails，防止短期優化傷害長期健康。",
    keywords: ["Gini", "Theil", "長尾存活", "生態健康"],
  },
  "experiment-validation-4": {
    title: "Guardrails（護欄指標）",
    summary: "投訴率、退款率、詐騙標記率、供給留存 — 不可突破的底線。",
    details: [
      "投訴率：用戶體驗的直接反映。",
      "退款率：履約失敗的經濟損失。",
      "詐騙標記率：風控系統的有效性。",
      "供給留存：KOL 對平台的長期黏性。",
    ],
    solution: "Guardrails 優先於業務指標，任何實驗不得突破。",
    keywords: ["Guardrails", "投訴率", "退款率", "供給留存"],
  },

  // ========== risk-explainability ==========
  "risk-explainability-1": {
    title: "推薦理由 (Why this match)",
    summary: "向用戶解釋為什麼推薦這個 KOL/項目：受眾重疊、類目一致、歷史履約、風險等級。",
    details: [
      "受眾重疊：KOL 粉絲與項目目標用戶的匹配度。",
      "類目一致：內容類型與項目領域的相關性。",
      "歷史履約：過往合作的成功率和評價。",
    ],
    solution: "用 Explainable AI 技術生成推薦理由，提升用戶信任。",
    keywords: ["Explainability", "推薦理由", "XAI", "用戶信任"],
  },
  "risk-explainability-2": {
    title: "反作弊",
    summary: "洗量/買粉/虛假成效的風控標籤進 rerank 負向權重。",
    details: [
      "洗量檢測：異常互動模式、機器人特徵。",
      "買粉識別：粉絲增長曲線、粉絲質量分析。",
      "虛假成效：轉化數據與實際行為的不一致。",
    ],
    solution: "風控標籤作為 Rerank 的負向權重，或直接過濾。",
    keywords: ["Anti-fraud", "洗量", "買粉", "風控標籤"],
  },
  "risk-explainability-3": {
    title: "公平機制",
    summary: "新 KOL/新項目探索流量（Exploration Budget）+ 頭部限流。",
    details: [
      "Exploration Budget：預留一定比例流量給新用戶。",
      "頭部限流：限制頭部 KOL 的單日最大曝光。",
      "Long-tail Boost：對優質長尾給予額外曝光機會。",
    ],
    solution: "Fairness Constraint 納入 Rerank 層。",
    keywords: ["Fairness", "Exploration", "頭部限流", "Long-tail"],
  },
  "risk-explainability-4": {
    title: "合規披露",
    summary: "廣告標籤檢測、敏感詞過濾、監管適配（FTC/FCA）。",
    details: [
      "廣告標籤：自動檢測內容是否包含 #ad 等披露標籤。",
      "敏感詞過濾：攔截「保本」「高收益」等違規承諾。",
      "監管適配：根據不同地區監管要求調整合規策略。",
    ],
    solution: "內容審核系統 + 合規規則引擎。",
    keywords: ["Compliance", "廣告披露", "敏感詞", "FTC/FCA"],
  },
};

/**
 * 根據 bullet 文本和 slideId 獲取對應的 tooltip ID
 */
export function getRecruitmentPaperTooltipId(itemText: string, slideId: string): string | undefined {
  // paper-overview
  if (slideId === "paper-overview") {
    if (itemText.includes("單邊推薦") || itemText.includes("雙邊撮合")) return "paper-overview-1";
    if (itemText.includes("成功定義") || itemText.includes("雙方都願意")) return "paper-overview-2";
    if (itemText.includes("算法目標") || itemText.includes("同時預測")) return "paper-overview-3";
  }

  // problem-definition
  if (slideId === "problem-definition") {
    if (itemText.includes("雙邊市場撮合系統") || itemText.includes("合作落地")) return "problem-definition-1";
    if (itemText.includes("核心任務") || itemText.includes("同時預測雙方")) return "problem-definition-2";
    if (itemText.includes("對比內容平台") || itemText.includes("Match Success")) return "problem-definition-3";
  }

  // nsm-funnel
  if (slideId === "nsm-funnel") {
    if (itemText.includes("North Star") || itemText.includes("Matched GMV")) return "nsm-funnel-1";
    if (itemText.includes("發行商漏斗") || itemText.includes("曝光→點擊KOL")) return "nsm-funnel-2";
    if (itemText.includes("KOL漏斗") || itemText.includes("曝光→點擊Campaign")) return "nsm-funnel-3";
    if (itemText.includes("可觀測事件") || itemText.includes("events")) return "nsm-funnel-4";
  }

  // data-strategy
  if (slideId === "data-strategy") {
    if (itemText.includes("(A)") || itemText.includes("顯式資料")) return "data-strategy-1";
    if (itemText.includes("(B)") || itemText.includes("弱行為信號")) return "data-strategy-2";
    if (itemText.includes("(C)") || itemText.includes("結果資料")) return "data-strategy-3";
    if (itemText.includes("策略") || itemText.includes("Feature Store")) return "data-strategy-4";
  }

  // two-stage-algorithm
  if (slideId === "two-stage-algorithm") {
    if (itemText.includes("第一階段") || itemText.includes("Scoring")) return "two-stage-algorithm-1";
    if (itemText.includes("打分三塊") || itemText.includes("Suitability")) return "two-stage-algorithm-2";
    if (itemText.includes("第二階段") || itemText.includes("Allocation")) return "two-stage-algorithm-3";
    if (itemText.includes("KOL 可接單量") || itemText.includes("capacity-aware")) return "two-stage-algorithm-4";
  }

  // matching-methods
  if (slideId === "matching-methods") {
    if (itemText.includes("OWOJ") || itemText.includes("資源稀缺")) return "matching-methods-1";
    if (itemText.includes("Stable Matching") || itemText.includes("Gale-Shapley")) return "matching-methods-2";
    if (itemText.includes("Optimal Transport") || itemText.includes("頭部擁塞")) return "matching-methods-3";
    if (itemText.includes("Application Redistribution") || itemText.includes("動態降權")) return "matching-methods-4";
  }

  // multi-objective
  if (slideId === "multi-objective") {
    if (itemText.includes("成交價值") || itemText.includes("GMV")) return "multi-objective-1";
    if (itemText.includes("成效品質") || itemText.includes("Quality")) return "multi-objective-2";
    if (itemText.includes("擁塞成本") || itemText.includes("Congestion")) return "multi-objective-3";
    if (itemText.includes("風險成本") || itemText.includes("Risk")) return "multi-objective-4";
    if (itemText.includes("公平") || itemText.includes("Fairness")) return "multi-objective-5";
  }

  // experiment-validation
  if (slideId === "experiment-validation") {
    if (itemText.includes("(1)") || itemText.includes("Offline")) return "experiment-validation-1";
    if (itemText.includes("(2)") || itemText.includes("Online A/B")) return "experiment-validation-2";
    if (itemText.includes("(3)") || itemText.includes("市場健康")) return "experiment-validation-3";
    if (itemText.includes("Guardrails") || itemText.includes("投訴率")) return "experiment-validation-4";
  }

  // risk-explainability
  if (slideId === "risk-explainability") {
    if (itemText.includes("推薦理由") || itemText.includes("Why this match")) return "risk-explainability-1";
    if (itemText.includes("反作弊") || itemText.includes("洗量")) return "risk-explainability-2";
    if (itemText.includes("公平機制") || itemText.includes("Exploration Budget")) return "risk-explainability-3";
    if (itemText.includes("合規披露") || itemText.includes("廣告標籤")) return "risk-explainability-4";
  }

  return undefined;
}
