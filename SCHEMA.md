# 會考衝刺站 — 科目資料格式

每科一個檔案：`data/<id>.js`（id = chinese / english / math / social / science）。
檔案是純 JavaScript，內容只有一個指派：

```js
(window.SUBJECTS = window.SUBJECTS || {}).math = {
  id: "math",
  name: "數學",
  minutes: 80,                       // 實際會考作答時間
  format: "選擇題 25 題（85%）＋非選擇題 2 題（15%）",   // 一句話描述題型
  // 等級對照（依近年心測中心公布的答對題數門檻，取約略值；最高到最低）
  // 一般科目用答對題數；數學用加權分數 0–100；英語分 reading / listening 兩組
  levels: [ {label:"A++", min:40}, {label:"A+", min:38}, {label:"A", min:36}, {label:"B++", min:31}, {label:"B+", min:26}, {label:"B", min:16}, {label:"C", min:0} ],
  levelsNote: "依 113–115 年公布門檻估算，每年會微調，僅供參考",

  // 近五年（111–115）出題趨勢：3–6 條，每條要有根據
  trends: [ { title: "閱讀量越來越大", body: "……" } ],
  // 單元配分：近五年平均約幾題，用來畫長條圖；總和約等於總題數
  blueprint: [ { topic: "代數", count: 9 }, { topic: "幾何", count: 10 } ],
  sources: [ { title: "聯合報 115 會考數學解析", url: "https://..." } ],

  // 幽默重點整理：8–14 個單元卡
  notes: [
    {
      topic: "一元二次方程式",
      hook: "一句好笑的開場白（像老師上課在台上講的）",
      points: ["重點 1，可用 <b>粗體</b>", "重點 2"],
      mnemonic: "口訣（沒有就省略此欄）",
      trap: "會考最常見的陷阱",
      joke: "老師碎碎念：一段冷笑話或比喻，讓學生記住"
    }
  ],

  // 題組的共用文章（沒有題組就給 {}）
  passages: {
    p1: { title: "閱讀下文，回答 12–13 題", html: "<p>……</p>" }
  },

  // 選擇題：順序就是試卷題號，由易到難大致排列，題組題要連號
  questions: [
    {
      stem: "題目本文（可含 <b> <i> <sup> <sub> <u> <br> <table>）",
      fig: "（選填）一段內嵌 <svg>…</svg> 或 <table>…</table>",
      passage: "p1",                // （選填）屬於哪個題組
      options: ["選項A", "選項B", "選項C", "選項D"],   // 英語聽力 3 個，其他 4 個
      answer: 2,                     // 正解的索引，0 = (A)
      topic: "對應 blueprint 的單元名",
      level: "易" | "中" | "難",
      explain: "詳解：為什麼對、其他選項為什麼錯；數學寫出算式"
      // 英語聽力題另外加：listen: "要用語音念出來的英文稿（含說話者標示 M: / W:）"
    }
  ],

  // 只有數學：非選擇題 2 題
  open: [ { stem: "…", fig: "…", rubric: ["3 分：…","2 分：…","1 分：…","0 分：…"], sample: "參考解法" } ],
  // 只有國文：寫作測驗 1 題
  writing: { prompt: "<p>…</p>", tips: ["…"], rubric: [{ level: "六級分", desc: "…" }] }
};
```

## 加考的卷次（第二回、第 1–4 冊練習卷…）

每一卷一個檔案 `data/<科目id>-<卷代號>.js`，例如 `data/math-2.js`、`data/math-r14.js`。內容：

```js
(window.SETS = window.SETS || []).push({
  subject: "math",          // 科目 id
  key: "2",                 // 卷代號：第二回用 "2"，第 1–4 冊用 "r14"
  title: "第二回",           // 顯示名稱，第 1–4 冊用 "第 1–4 冊練習卷"
  scope: "全範圍（第 1–6 冊）", // 範圍說明
  passages: { … },          // 同上方格式，本卷自己的題組文章
  questions: [ … ],         // 同上方格式；英語一樣用 part: "reading"/"listening"
  open: [ … ],              // 只有數學
  writing: { … }            // 只有國文（選填）
});
```
等級門檻、重點整理沿用科目主檔，不用重寫。

## 寫作規則
- 繁體中文、台灣用語、108 課綱範圍。
- 題目全部自己原創，模仿會考風格與難度；**不可照抄歷屆原題**（可以換情境、換數字、換文本）。文言文可用古籍原文（公版），但題目與選項要自己出。
- 素養導向：生活情境、圖表判讀、跨段落統整，比例接近近年會考。
- 不要用 emoji。幽默但不嘲笑任何族群、不涉及政治立場。
- 每題答案要自己再解一次確認；四個選項長度與風格相近，正解位置分散（A/B/C/D 各約 1/4）。
- 字串裡的雙引號要跳脫；檔案必須能被瀏覽器直接執行（用 `node -e "require('./data/x.js')"` 前先 `global.window={}` 測）。
