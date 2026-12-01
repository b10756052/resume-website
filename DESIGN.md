---
name: 蘇志傑 Jay Su 履歷網站
description: 用證據說話的工程師：時間軌上的證據布告欄，每個數字都附量測條件與量測方式。
colors:
  corkboard-sand: "#EBE1CB"
  paper-cream: "#F7F0E1"
  press-ink: "#1E1B18"
  faded-ink: "#4F4A42"
  kraft-rule: "#CDBF9F"
  result-red: "#BE3E2B"
  cobalt-pin: "#2445A8"
  mustard-marker: "#E2A824"
  olive-moss: "#6E7A2E"
  plum-press: "#6C3E91"
typography:
  display:
    fontFamily: "Noto Serif TC, serif"
    fontSize: "clamp(56px, 7vw, 96px)"
    fontWeight: 900
    lineHeight: 1.05
  headline:
    fontFamily: "Noto Serif TC, serif"
    fontSize: "clamp(32px, 4vw, 46px)"
    fontWeight: 900
    lineHeight: 1.15
  title:
    fontFamily: "Noto Serif TC, serif"
    fontSize: "24px"
    fontWeight: 900
    lineHeight: 1.35
  number:
    fontFamily: "Bungee, sans-serif"
    fontSize: "76px"
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: "Noto Sans TC, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Space Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 700
    letterSpacing: "0.02em"
rounded:
  sharp: "0px"
  node: "50%"
spacing:
  xs: "8px"
  sm: "14px"
  md: "22px"
  lg: "40px"
  xl: "72px"
components:
  achievement-card:
    backgroundColor: "{colors.paper-cream}"
    textColor: "{colors.press-ink}"
    rounded: "{rounded.sharp}"
    padding: "22px 26px"
  price-tag:
    backgroundColor: "{colors.result-red}"
    textColor: "{colors.paper-cream}"
    typography: "{typography.number}"
    rounded: "{rounded.sharp}"
    padding: "14px 20px 16px"
  button-mode:
    backgroundColor: "{colors.press-ink}"
    textColor: "{colors.paper-cream}"
    rounded: "{rounded.sharp}"
    padding: "0"
    width: "44px"
    height: "44px"
  button-mode-active:
    backgroundColor: "{colors.cobalt-pin}"
    textColor: "{colors.paper-cream}"
  evidence-row:
    textColor: "{colors.press-ink}"
    height: "46px"
  skill-chip:
    backgroundColor: "{colors.paper-cream}"
    textColor: "{colors.press-ink}"
    rounded: "{rounded.sharp}"
    padding: "2px 10px"
  sticker:
    backgroundColor: "{colors.mustard-marker}"
    textColor: "{colors.press-ink}"
    rounded: "{rounded.sharp}"
    padding: "8px 16px"
  cert-stub:
    backgroundColor: "{colors.paper-cream}"
    textColor: "{colors.press-ink}"
    rounded: "{rounded.sharp}"
    padding: "16px 20px"
---

# Design System: 蘇志傑 Jay Su 履歷網站

> 來源：比較六個視覺方向後的定案版（方向 4 的架構＋方向 5 的設計）。Angular 實作以本檔為準。

## Overview

**Creative North Star: "證據布告欄"（The Evidence Board）**

這個網站是一面布告欄：每項成果是一張釘上去的紙片，微微歪斜、帶著墨色的硬陰影，紙片上貼著印刷出來的紅色標價籤，寫著優化前後的數字；翻開紙片下緣的「證據」，就看得到量測條件與量測方式；再翻開「怎麼做到的」，就看得到做法。左側一條時間軌把所有紙片照時間排好，讓熱鬧的拼貼仍然有秩序。

氣質是**大膽、可信、有玩心**。大膽來自米色底上的撞色與巨大的標價數字；可信來自「每個數字都附證據」以及「長文字一律放在米色紙片上」的閱讀紀律；玩心來自微歪的卡片、貼紙與幾何節點。它是履歷，招募者 30 秒內要讀到工作經歷與最強的成果，所以拼貼永遠不擋閱讀。

已確認不要的方向：民國書衣類的東亞復古道具化外觀；「冷灰底＋白卡片＋側邊控制面板」這種 SaaS 儀表板外觀；姓名用冷藍。

**Key Characteristics:**
- 兩欄骨架：左 22% 時間欄，右邊內容；工作經歷與成長歷程共用一條墨色時間軌。
- 紙片卡：2px 墨線、6px 硬陰影、旋轉 -1.2° 或 1°，後面墊一塊和時間軌節點同色的色塊。
- 標價籤：紅底、Bungee 巨字數字配宋體單位，是全頁唯一大面積的紅。
- 每個帶數字的成果都有一列可展開的「證據」；有填做法的成果再多一列「怎麼做到的」。
- 撞色各有一件事做，顏色不當裝飾亂用。

## Colors

米色布告欄上，墨色是骨架，五個壓過彩度的印刷撞色各有固定職責。

### Primary
- **Result Red 結果紅** (#BE3E2B)：只用在「優化後的結果」：成果的標價籤，以及通往案例研究的紅色三角箭頭。列印時變成紅框與紅字。

### Secondary
- **Mustard Marker 芥末螢光筆** (#E2A824)：姓名的螢光筆塊、「證據」與「怎麼做到的」列首的小方塊、證照票根的存根、手機「目錄」按鈕的硬陰影（案例研究 Demo 的「重新渲染」鈕同款）、貼紙、Demo 月曆選取日期的底色。
- **Cobalt Pin 鈷藍圖釘** (#2445A8)：時間軌節點與卡片底板、照片後的色塊、手機「目錄」展開時的按鈕底色、聯絡區塊、技能「DevOps 與工具」。

### Tertiary
- **Olive Moss 橄欖苔** (#6E7A2E)：時間軌節點與卡片底板、照片旁的圓、2021–22 階段色。只當底板或線條，不直接放文字（對比不足）。
- **Plum Press 梅紫** (#6C3E91)：時間軌節點與卡片底板、2025 階段色。

### Neutral
- **Corkboard Sand 布告欄米** (#EBE1CB)：頁面底色。
- **Paper Cream 紙片米白** (#F7F0E1)：所有卡片、標籤、票根的紙面；長文字一律放在這上面。
- **Press Ink 印刷墨** (#1E1B18)：文字、2px 框線、硬陰影、時間軌、2026 階段色、技能「主力」。
- **Faded Ink 褪墨** (#4F4A42)：次要文字、時間欄的小字、演講的日期。
- **Kraft Rule 牛皮紙線** (#CDBF9F)：卡片內的分隔細線。

### Named Rules
**The Red Means Result Rule（紅色只代表結果）.** 紅色只出現在優化後的結果與通往它的案例研究箭頭。姓名、技能分層、貼紙、時間軌節點、成長歷程階段都不用紅。違反這條，標價籤就不再是全頁第一眼。

**The One Job Per Color Rule（一色一職）.** 每個撞色都有固定職責（見上方）。新增畫面時先問「這個顏色在這裡做什麼事」，答不出來就用墨色或米白。

**The Paper Under Words Rule（字下有紙）.** 超過一行的文字一律放在紙片米白上，不直接放在撞色或布告欄米上；撞色上只放短標籤與巨字數字。

## Typography

**Display Font:** Noto Serif TC（宋體粗）
**Body Font:** Noto Sans TC（with system-ui）
**Label/Mono Font:** Space Mono；數字字體 Bungee

**Character:** 粗宋體標題像報紙與海報的鉛字標題，黑體正文確保中文長文好讀；Space Mono 用在日期與標籤，帶一點工程師的味道；Bungee 只負責標價籤上的巨字數字。

### Hierarchy
- **Display**（900，clamp(56px, 7vw, 96px)，1.05）：只有抬頭的姓名。姓名是墨字加芥末螢光筆塊（螢光筆佔字身 58%–92% 的高度），英文名在下方，字級 0.42em。
- **Headline**（900，clamp(32px, 4vw, 46px)，1.15）：公司名稱與區塊大標（Side Projects、成長歷程、歡迎來信）。
- **Title**（900，24px，1.35）：成果卡、作品卡的標題；成長歷程階段標題 22px。
- **Number**（Bungee 400，76px，1；手機 52px）：標價籤上優化後的數字，帶 4px 墨色硬陰影。單位（秒、毫秒、分鐘）用 Noto Serif TC 900、0.4em。優化前的數字用 Noto Sans TC 700、20px、細刪除線。
- **Body**（400，16px，1.65；摘要 19px）：成果摘要、成長歷程敘事。一行最多約 40em。
- **Label**（Space Mono 700，13px，0.02em）：時間欄的日期、區塊標籤、職稱、聯絡資訊。時間欄下方的小字最小 12px。

### Named Rules
**The Bungee Digits Only Rule（Bungee 只寫數字）.** Bungee 只有大寫，所以只排數字；單位一律交給宋體，避免出現「0.5S」。

**The No Faux Italic Rule（不合成斜體）.** 全站 `font-synthesis: none`，中文不用斜體；強調用字重、螢光筆或標籤。

## Layout

- **骨架**：內容最大寬 1240px，左右留白 44px。每個區塊都是兩欄格線：左欄 22% 放時間或區塊標籤，右欄放內容，欄距 40px。
- **時間軌**：工作經歷與成長歷程是同一種 rail：左欄 2px 墨色直線，節點是 16px 的方形、圓形或三角形，顏色和右側卡片底板相同。時間欄的日期用 Label 字級。
- **區塊順序**（依 spec）：抬頭 → 工作經歷 → 作品 → 技能 → 證照與學歷 → 關於我（成長歷程 → 工作方式）→ 聯絡。「先深再廣」結尾段落 2026-11-29 拿掉：招募者讀不到前面沒有的『前』，資訊也已由成果卡證明，故事留到面試。
- **節奏**：一般區塊上方 72px；時間軌每個節點上方約 40px；卡片內距 22px／26px。
- **頂欄**：sticky，高 60px，米色半透明加模糊，底部 2px 墨線；右側是區塊導覽（手機改成「目錄」按鈕）。
- **抬頭照片**：桌機寬 190px，3:4 直式，裁成半身（臉在上半部），歪 -1°；後方的鈷藍色塊歪 2°，只往右下多出約 4%／3%，左下的橄欖圓為照片寬的 22%，讓姓名當第一眼。手機版照片放在姓名與職稱右邊（寬 clamp(72px, 24vw, 150px)），定位語與聯絡方式接在下方，裝飾相同（2026-11-29 決定）。
- **導覽捲動**：點導覽連結順滑捲動到區塊，不做誇張的動態；`prefers-reduced-motion` 時直接跳轉。
- **響應式**（≤860px）：兩欄改成單欄；照片縮小，放在姓名右邊並排（見「抬頭照片」）；時間軌保留，卡片縮排 32px；標價籤數字 52px；證據的定義列改成單欄（列名在內容上方）；導覽連結收進「目錄」按鈕（只有圖示），展開成一張目錄紙片（見 Components、Navigation；2026-11-29 看過漢堡選單與橫向連結列兩張草圖後選定）。≤480px 時技能改成單欄。
- **列印**（A4，最多 2 頁，目前約 1.5 頁）：邊界 12mm／13mm，時間欄 24mm，只給工作經歷的公司那一層用；成果不標各自的日期，佔滿整寬、依亮點排序排在公司底下（帶日期的時間欄配上亮點排序，在紙上看起來像排錯了）。抬頭佔滿整寬，和工作經歷之間留 6mm。只印抬頭（加網站網址）、工作經歷與全部成果、演講、作品、技能、證照與學歷（含驗證網址）；不印關於我、工作方式、頁尾聯絡、互動元件、案例研究連結列、「怎麼做到的」與裝飾（含時間軌的直線與節點）。紙上不歪、不加陰影，標價籤變成紅框單行，證據精簡成一段「證據｜條件：…；量測方式：…」（有團隊分工時再加「；團隊分工：…」）；展開按鈕不印。（2026-12-01 ticket 13 使用者決定：紙本只留對紙本讀者加分的內容，做法是一整段，留給網站與面試。）

## Elevation & Depth

沒有柔和的模糊陰影。深度全部來自**硬偏移陰影**與**疊在後面的色塊**，像紙片疊在布告欄上，而且帶著些微旋轉。

### Shadow Vocabulary
- **Paper lift**（`box-shadow: 6px 6px 0 #1E1B18`）：成果卡、作品卡、成長歷程卡。
- **Pinned backdrop**（`box-shadow: 6px 6px 0 #1E1B18, -9px -8px 0 <節點色>`）：工作經歷的成果卡；左上方墊一塊和時間軌節點同色的色塊。
- **Tag lift**（`box-shadow: 5px 5px 0 #1E1B18`）：標價籤、定位語卡。
- **Sticker lift**（`box-shadow: 4px 4px 0 #1E1B18`）：工作方式貼紙。
- **Button offset**（`box-shadow: 3px 3px 0 #E2A824`）：手機「目錄」按鈕（展開時改成墨色陰影）、案例研究 Demo 的「重新渲染」鈕。
- **Number shadow**（`text-shadow: 4px 4px 0 #1E1B18`）：標價籤上的巨字數字。

### Named Rules
**The Hard Shadow Only Rule（只用硬陰影）.** 陰影一律 0 模糊、純色偏移。不要用 `blur` 的柔和陰影、玻璃擬態或發光。

**The Slight Tilt Rule（微歪）.** 卡片旋轉 -1.2° 或 1°（相鄰卡片交錯），標價籤 3° 與 -2°，貼紙 -3°～3°。歪的是紙，不是字：長文字所在的卡片角度不超過 1.2°。列印時全部歸零。案例研究這類閱讀頁的紙片不歪（見 Components 案例研究頁）。

## Shapes

全部直角（0px 圓角），邊框一律 2px 墨線。圓只出現在兩個地方：時間軌的圓形節點，與照片旁的橄欖色圓。幾何語彙是方、圓、三角：時間軌節點輪流使用；展開列的列首是 14px 方塊，案例研究是紅色三角箭頭。證照票根用 3px 墨色虛線當撕口。

## Components

### Buttons（手機目錄）
- **Shape:** 44×44px 直角（0px）方塊，只放三條線圖示（16×12px，線粗 2px），不放文字；名稱用 `aria-label`（收合「目錄」、展開「關閉目錄」）。2026-11-29 比較過圖示＋文字與只有圖示兩版，使用者選只有圖示：頂欄只剩姓名一個重點，方塊也呼應全站方、圓、三角的幾何語彙。
- **Default:** 墨底、米白圖示，芥末硬陰影 3px。
- **Expanded（aria-expanded="true"）:** 鈷藍底、墨色硬陰影 3px，三條線轉成 ×。
- **Focus:** 3px 鈷藍 outline，偏移 3px。

### 目錄紙片（手機導覽展開）
- 頂欄下方 12px、左右各留 18px 的一張紙片：米白底、2px 墨線、Paper lift、歪 -1.2°。
- 每列一個區塊連結，依區塊順序；列高至少 52px、左右內距 20px，宋體 900、20px；列與列之間 1px 牛皮紙線（#CDBF9F）；hover 與鍵盤焦點時底色換成布告欄米。
- **動態:** 展開與收合 0.16 秒 ease-out，淡入並由上方 8px 滑到定位；按鈕底色與圖示同步過渡。`prefers-reduced-motion` 時不做過渡。

### Chips（技能標籤）
- **分層名稱:** 2px 墨框、歪 -2°，底色依分層：主力墨底米白字、熟悉芥末、DevOps 與工具鈷藍米白字、延伸中米白。
- **項目:** 米白底、2px 墨框、內距 2px／10px、14.5px，不歪。

### Cards / Containers（成果卡）
- **Corner Style:** 直角。
- **Background:** 紙片米白。
- **Shadow Strategy:** Paper lift；工作經歷裡加 Pinned backdrop（見 Elevation）。
- **Border:** 2px 墨線。
- **Internal Padding:** 22px 26px（手機 18px）。
- **內部結構:** 標題（Title）→ 摘要 → 標價籤列 → 展開列。只有一個數字時，標價籤放在摘要右邊；兩個以上時，在摘要下方橫排。

### 標價籤（Signature）
紅底、2px 墨框、Tag lift、最小寬 240px、旋轉 3°／-2°。由上而下：13px 標籤（初始載入）→ 優化前數字（黑體 20px、細刪除線）→ 優化後巨字（Bungee 76px＋宋體單位）→ 米白小牌寫幅度（縮短約 96%）。只有「帶數字且附證據」的成果可以有標價籤。

### 證據展開列（Signature）
卡片內以 2px 墨色虛線開頭，每列高 46px，列與列之間是 1px 牛皮紙線：列首 14px 芥末方塊（展開時變墨色）、粗體標題、右端「＋／－」。順序是「證據」→「怎麼做到的」→ 案例研究；定性成果沒有「證據」，有填做法才有「怎麼做到的」，有案例研究才有案例研究列。
- **證據**：展開後是兩列定義：條件、量測方式（15px，列名欄 6.5em；≤860px 改成單欄，列名在上；這種定義列也用在 Agent 工作流的關卡內容）。只有確實有團隊分工時才多一列「團隊分工」；本人獨立完成的不標。
- **怎麼做到的**：展開後是一段做法文字，15px、褪墨色、一行最寬 44em。
- **案例研究**：用紅色三角與「→」。
- 每個按鈕都要有 `aria-expanded` 與 `aria-controls`；證據與怎麼做到的用不同的 id 前綴。

### 時間軌節點
16px 方形、圓形或三角形，2px 墨框，顏色依序取鈷藍、芥末、橄欖、梅紫，和右側卡片的底板同色；工作經歷起點用墨色方形。

### 證照票根
米白底、2px 墨框，右側 104px 存根是芥末底、3px 虛線撕口，存根上用 Bungee 寫代號或年份（AI 102、2018 2022）。

### 作品卡
紙片卡（Paper lift，相鄰卡片交錯微歪）：標題（Title）→ 說明 →（有填原始碼網址時）「看原始碼 ↗」連結。這個連結和證照的「線上驗證 ↗」是同一種外部連結：粗體、底線、可點高度至少 44px、在新分頁開啟。repo 公開前不填網址，連結就不出現；只在「履歷網站」放一個 repo 連結，不在各區塊放（2026-12-01 ticket 12 決定）。列印時不印。

### 成長歷程里程碑標籤
Space Mono 12.5px 粗體，墨底米白字，左側 5px 階段色邊（橄欖、鈷藍、梅紫、墨）。commit 風格的標籤（`perf(calendar)`）放在左邊，白話摘要接在右邊；≤860px 時標籤改放在摘要上方。

### 工作方式貼紙
每條分成短標題與一句說明。標題做成貼紙：2px 墨框、Sticker lift、各自歪 -3°～3°，底色依序芥末、米白、墨、鈷藍、米白、梅紫輪替，18px 粗體；說明接在貼紙下方。全部（目前五條）放在同一張紙片卡上（兩欄，≤860px 單欄），撞色上只有短標題（The Paper Under Words Rule）。

### 案例研究頁（閱讀頁）
案例研究是要讀完的頁面，不是掃讀的布告欄，所以裝飾減到最少（2026-11-30 使用者看過五段十張卡的長版後決定）：
- **結構**：抬頭一張紙片（左邊標題與一句結論；右邊只列方法論的步驟名稱，左側 2px 墨線隔開）→「案例研究｜親手試試」兩個 tab →（案例研究 tab）每個階段一張紙片 → 判斷一張紙片，紙片之間 40px；（親手試試 tab）一張 Demo 紙片。
- **紙片**：米白、2px 墨線、Paper lift，**不歪**（The Slight Tilt Rule 的例外），內距 40px／44px（手機 22px／18px）。不用左欄 22% 的骨架，紙片用整個內容寬度。
- **階段卡**：開頭左邊是標題與測試條件、右邊是這個階段的標價籤（測試條件就是它的證據，量測方式在主頁這項成果的證據列，所以可以用標價籤；抬頭的量測方式 2026-11-30 拿掉；位置固定在第二個，因此固定歪 -2°）；卡片內的小節（根因、做法）以 2px 墨色虛線分隔。根因段桌機左文右圖，圖解的說明文字放在左欄，也是圖的文字替代說明。
- **做法清單**：每項一列，列首是可控（墨底）或不可控・第三方（米白虛框）的標籤、粗體標題、省下的時間，下面一兩句說明；列與列之間 1px 牛皮紙線。
- **示意程式碼**：收在預設收合的展開列（和證據展開列同一個元件），每段標一張芥末底「示意」貼紙，程式碼放在墨底上、太寬時區塊內橫向捲動。
- **視覺重點**只留各階段的標價籤與強制 reflow 圖解；圖解只用全站色彩變數，在米色主題與列印下都看得清楚。
- 頂欄沿用主頁的 sticky 頂欄，左側換成「回到履歷」連結。
- **tab**（2026-11-30 從獨立 Demo 頁改成 tab，少導一次頁）：抬頭下方 22px 處兩顆相連的 2px 墨框方塊鈕「案例研究｜親手試試」，選取的墨底米白字（和 Demo 的模式切換同一種語彙），Label 字級 15px、至少 44px 高。預設是案例研究，沒有 JavaScript 時也讀得到；方向鍵切換。每次切到「親手試試」都重新建立 Demo，視為第一次打開（優化後、結果表清空）。列印時不印 tab 與 Demo，文章照印。

#### Agent 工作流案例研究
2026-12-01 ticket 10 定案、ticket 11 改成 tabs 設計導覽，沿用上面的閱讀頁語彙：
- **結構**：抬頭（只有標題與一句結論，沒有右欄；流程由關卡列呈現，名稱不在一屏內重複，2026-12-01 ticket 11 決定）→ 六道關卡（設計導覽）→ 實戰紀錄 → 持續優化 → 附註。
- **關卡**（2026-12-01 ticket 11 定案，取代 ticket 10 的 `<details>`）：紙片標題下方 22px 處是關卡列，六格相連的 2px 墨框方塊鈕（相鄰框線疊成一條），每格 Bungee 序號加粗體名稱，選取的墨底米白字（和行事曆頁 tab 同一種語彙），至少 52px 高；手機（≤860px）排成 3×2。WAI-ARIA tabs：方向鍵（頭尾循環）與 Home／End 移動選取，焦點跟著移動，焦點框是全站的鈷藍 outline。下方只顯示選取那一道的「規則／它防止的失敗／示意片段」三列定義（和證據列同一種定義列，列名用 Label 字級、褪墨色）。沒有 JavaScript 時六道依序展開，各自以小節虛線與 Bungee 序號標題開頭；列印時不印關卡列，六道全印。不做切換動畫。
- **實戰紀錄**：每個案例一列（粗體情境在上、15px 效果在下，列與列之間 1px 牛皮紙線）。帶數字的案例沒有可驗證的證據，不用標價籤也不用紅色。
- **持續優化對照表**（碰到的狀況 → 補上的規則）：真正的 `<table>`，表頭 Label 字級、褪墨、下方 2px 墨線，列與列之間 1px 牛皮紙線，兩欄各半。
- **附註**（本站也是用 Agent 工作流開發的）：紙片改成 2px 墨色虛框、不加陰影，表示是正文以外的旁支。

#### 親手試試 tab（Demo）
行事曆案例研究的優化前後 Demo，放在一張不歪的紙片上；切到這個 tab 才載入（`@defer`），切走就拿掉，再切回來視為第一次打開。2026-11-30 ticket 17 定案：
- **文字只留必要的**：一句操作說明（17px）→ 控制列 → 結果表 → 月曆框。結果表標題一行：芥末「示意」貼紙、「量測結果（毫秒）」（Label 字級）、13px 褪墨的約略筆數（取到百位，桌機「約 2,100 筆行程」、手機「約 1,000 筆行程」，不寫確切筆數）；最近一次結果只給螢幕報讀器念（表上已看得到）。為什麼用 v6 由案例研究的判斷卡交代，Demo 不重複。
- **控制列**：左邊模式切換是兩顆相連的 2px 墨框方塊鈕，按下的（`aria-pressed="true"`）墨底米白字；右邊「重新渲染」墨底米白字加 Button offset，量測中拿掉陰影、往右下位移 3px 像被按下，文字換成「量測中…」。量測中用 `aria-disabled`（焦點留在按鈕上）。一按就先畫出「量測中…」與遮罩，再做清空、渲染這些要等的工作；點日期時也先畫出遮罩再讓月曆處理選取，但不改按鈕（避免按鈕文字閃動）。按鈕至少 44px 高。
- **結果表**：列是量測項目、欄是模式，1px 牛皮紙線、欄名 Label 字級加 2px 墨色底線；格子只放數字（Space Mono 粗體靠右），單位「毫秒」寫在標題，手機上表格撐滿也放得下。這是示意數字，不用標價籤的紅與 Bungee。
- **遮罩**：量測中（初始渲染與點日期），月曆上蓋一層 80% 紙片米白的遮罩，中間 Label 字級 15px 寫「量測中…」，擋下點擊（游標 progress）。
- **月曆框**：2px 墨框、固定高度內部捲動（桌機 420px、手機 360px）；FullCalendar 的配色用它的 `--fc-*` 變數換成全站色彩，選取的日期用 45% 芥末（優化後點一下就呼叫套件的 `select()`，手機不必長按）。手機上月曆最小寬 600px，在框內左右捲動。行程一列是 Space Mono 時間加標題，標題太長以省略號截斷。

### Navigation
頂欄左側是宋體粗的姓名，右側 14px 區塊連結（hover 時出現 2px 底線）。手機（≤860px）把連結收進「目錄」按鈕：點按鈕展開目錄紙片，點連結後收合並順滑捲動到區塊，按 Esc 收合並把焦點還給按鈕，點目錄以外的地方也會收合。30 秒模式已在 2026-11-29 取消。

## Do's and Don'ts

### Do:
- **Do** 把紅色（#BE3E2B）留給優化後的結果與案例研究箭頭。
- **Do** 讓每張成果卡的底板顏色和它在時間軌上的節點同色。
- **Do** 把超過一行的文字放在紙片米白（#F7F0E1）上。
- **Do** 用 0 模糊的硬陰影與 2px 墨線表現深度與邊界。
- **Do** 讓帶數字的成果同時有標價籤與「證據」展開列；沒有證據就不放數字。
- **Do** 在列印時拿掉旋轉、陰影與裝飾，保持最多 2 頁 A4。
- **Do** 標籤最小 12px、正文最小 16px（手機）、可點元素至少 44px 高。

### Don't:
- **Don't** 把紅色用在姓名、技能分層、貼紙、時間軌節點或階段色。
- **Don't** 用 Bungee 排單位或中文；Bungee 只寫數字。
- **Don't** 用柔和的模糊陰影、玻璃擬態、發光或漸層。
- **Don't** 把長文字直接放在撞色上，或放在橄欖苔（#6E7A2E）上。
- **Don't** 做成「冷灰底＋白卡片＋側邊控制面板」的儀表板外觀。
- **Don't** 用民國書衣、書封這類東亞復古道具化的外觀。
- **Don't** 讓卡片旋轉超過 1.2°，或讓相鄰卡片朝同一個方向歪。
