(window.SUBJECTS = window.SUBJECTS || {}).math = {
  "id": "math",
  "name": "數學",
  "minutes": 80,
  "format": "選擇題 25 題（85%）＋非選擇題 2 題（15%，每題 0–3 級分）",
  "levels": [
    {
      "label": "A++",
      "min": 92
    },
    {
      "label": "A+",
      "min": 86
    },
    {
      "label": "A",
      "min": 77
    },
    {
      "label": "B++",
      "min": 62
    },
    {
      "label": "B+",
      "min": 46
    },
    {
      "label": "B",
      "min": 30
    },
    {
      "label": "C",
      "min": 0
    }
  ],
  "levelsNote": "數學用加權分數：選擇題答對率 × 85 ＋ 非選級分 / 6 × 15。A++ 門檻 114 年 93.2、115 年 91.6，A 門檻 115 年約 77.1；其餘等級為依近年對照表估算的約略值，每年會微調，僅供參考。",
  "trends": [
    {
      "title": "題目變長了，閱讀力就是計算力",
      "body": "近年題幹明顯加長，115 年被形容為「難度降低、題幹變長」，數學程度好但閱讀較弱的學生最吃虧，補教界甚至稱數學成績出現「M 型化」。作答時先圈關鍵數字與條件，再動筆。"
    },
    {
      "title": "壓軸固定是生活情境題組",
      "body": "最後 2 題連續多年是生活題組：111 年燈具效率、112 年老年人口比例、113 年理想體重、114 年腳踏車齒輪比。要從表格、圖表、說明書擷取資訊再建立數學式。"
    },
    {
      "title": "抽象幾何變少，但仍佔約三分之一",
      "body": "抽象的純幾何題近年有減少的趨勢，但 115 年分析仍指出幾何約佔三分之一，而且最難、最能拉開 A++ 的題目常出在幾何（圓、相似、三心）。"
    },
    {
      "title": "由易到難排列，前段要穩拿",
      "body": "114 年前 13 題以單一概念、低計算量為主，第 9 題起出現情境題，約 19 題以後才是難題。前 15 題不能錯，時間留給後段與非選。"
    },
    {
      "title": "非選擇題考「策略＋表達」",
      "body": "非選兩題每題 0–3 級分，看的是解題策略與說明理由。114 年非選第 2 題（圖形排列結合公倍數、公因數的應用）空白率約四分之一，創 108 課綱以來新高；但只要寫出合理想法就可能拿到 1 級分，千萬不要留白。"
    },
    {
      "title": "百分之百必考單元",
      "body": "近年每年必出：標準分解式（因倍數）、二次方根與畢氏定理、相似三角形、幾何推理與三心、統計與機率；聯立方程式、三角形性質、圓也是高頻常客。"
    }
  ],
  "blueprint": [
    {
      "topic": "數與量",
      "count": 4
    },
    {
      "topic": "代數",
      "count": 6
    },
    {
      "topic": "函數",
      "count": 4
    },
    {
      "topic": "幾何",
      "count": 8
    },
    {
      "topic": "統計與機率",
      "count": 3
    }
  ],
  "sources": [
    {
      "title": "聯合報：115 會考等級對照表公布（數學 A++ 91.6、A 77.1）",
      "url": "https://udn.com/news/story/6898/9541567"
    },
    {
      "title": "蕃新聞：115 年會考試題分析（幾何約三分之一、數學 M 型化）",
      "url": "https://n.yam.com/Article/20260517493137"
    },
    {
      "title": "聯合報：114 會考數學難易排序、19 題後才有難題",
      "url": "https://udn.com/news/story/124448/8746335"
    },
    {
      "title": "聯合報：114 會考數學近 3 年命題趨勢、出題率 100% 單元",
      "url": "https://udn.com/news/story/124448/8693381"
    },
    {
      "title": "聯合報：114 會考數學非選第 2 題空白率創新高",
      "url": "https://udn.com/news/story/6885/8789276"
    },
    {
      "title": "聯合報：115 會考非選擇題與容錯搶分策略",
      "url": "https://udn.com/news/story/124826/9397465"
    },
    {
      "title": "中央社：114 年會考等級對照表（數學 A++ 93.2）",
      "url": "https://www.cna.com.tw/news/ahel/202506030363.aspx"
    },
    {
      "title": "心測中心：國中教育會考計分說明（數學加權計分）",
      "url": "https://cap.rcpet.edu.tw/exam/109/109國中教育會考計分說明.pdf"
    }
  ],
  "notes": [
    {
      "topic": "標準分解式與因倍數",
      "fig": "<svg viewBox='0 0 340 190' width='340' role='img'><text x='30' y='30' font-size='15' fill='var(--blue)' font-weight='700'>2</text><text x='60' y='30' font-size='15' fill='var(--ink)'>12</text><text x='95' y='30' font-size='15' fill='var(--ink)'>18</text><path d='M48,16 L48,36 L125,36' fill='none' stroke='var(--ink)' stroke-width='1.5'/><text x='30' y='58' font-size='15' fill='var(--blue)' font-weight='700'>3</text><text x='64' y='58' font-size='15' fill='var(--ink)'>6</text><text x='99' y='58' font-size='15' fill='var(--ink)'>9</text><path d='M48,44 L48,64 L125,64' fill='none' stroke='var(--ink)' stroke-width='1.5'/><text x='64' y='84' font-size='15' fill='var(--red)' font-weight='700'>2</text><text x='99' y='84' font-size='15' fill='var(--red)' font-weight='700'>3</text><text x='122' y='84' font-size='12' fill='var(--mute)'>← 互質，停！</text><text x='180' y='34' font-size='13' fill='var(--blue)' font-weight='700'>最大公因數 = 2×3 = 6</text><text x='180' y='58' font-size='13' fill='var(--red)' font-weight='700'>最小公倍數 = 6×2×3 = 36</text><text x='330' y='80' font-size='12' fill='var(--mute)' text-anchor='end'>（左邊 × 底下）</text><line x1='30' y1='160' x2='300' y2='160' stroke='var(--ink)' stroke-width='1.5'/><line x1='30' y1='156' x2='30' y2='164' stroke='var(--ink)' stroke-width='1.5'/><text x='30' y='178' font-size='12' fill='var(--mute)' text-anchor='middle'>0</text><line x1='75' y1='156' x2='75' y2='164' stroke='var(--ink)' stroke-width='1.5'/><text x='75' y='178' font-size='12' fill='var(--mute)' text-anchor='middle'>6</text><line x1='120' y1='156' x2='120' y2='164' stroke='var(--ink)' stroke-width='1.5'/><text x='120' y='178' font-size='12' fill='var(--mute)' text-anchor='middle'>12</text><line x1='165' y1='156' x2='165' y2='164' stroke='var(--ink)' stroke-width='1.5'/><text x='165' y='178' font-size='12' fill='var(--mute)' text-anchor='middle'>18</text><line x1='210' y1='156' x2='210' y2='164' stroke='var(--ink)' stroke-width='1.5'/><text x='210' y='178' font-size='12' fill='var(--mute)' text-anchor='middle'>24</text><line x1='255' y1='156' x2='255' y2='164' stroke='var(--ink)' stroke-width='1.5'/><text x='255' y='178' font-size='12' fill='var(--mute)' text-anchor='middle'>30</text><line x1='300' y1='156' x2='300' y2='164' stroke='var(--ink)' stroke-width='1.5'/><text x='300' y='178' font-size='12' fill='var(--mute)' text-anchor='middle'>36</text><text x='314' y='178' font-size='12' fill='var(--mute)'>秒</text><circle cx='120' cy='138' r='7' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1.5'/><circle cx='210' cy='138' r='7' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1.5'/><circle cx='300' cy='138' r='7' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1.5'/><circle cx='165' cy='118' r='7' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><circle cx='300' cy='118' r='7' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><text x='30' y='142' font-size='12' fill='var(--red)'>紫燈每 12 秒</text><text x='30' y='122' font-size='12' fill='var(--blue)'>藍燈每 18 秒</text><rect x='287' y='105' width='26' height='46' fill='none' stroke='var(--yellow)' stroke-width='2' rx='6'/><text x='282' y='122' font-size='12' fill='var(--ink)' text-anchor='end' font-weight='700'>36 秒相遇！</text></svg>",
      "figcap": "短除法剝到互質為止；紫燈藍燈各走各的，36 秒（最小公倍數）才第一次同時閃。",
      "hook": "最大公因數是「分東西」，最小公倍數是「等相遇」。搞反的人，就像把喜帖寄給前任。",
      "points": [
        "「平均分裝、剪成最大正方形、每組一樣多」→ 找 <b>最大公因數</b>。",
        "「同時發生、再次相遇、鋪成正方形」→ 找 <b>最小公倍數</b>。",
        "短除法：同時除到兩數 <b>互質</b> 為止；左邊相乘＝最大公因數，左邊乘下面＝最小公倍數。",
        "兩數乘積 ＝ 最大公因數 × 最小公倍數（只限兩個數）。"
      ],
      "mnemonic": "分給大家找公因，等你相遇找公倍。",
      "trap": "三個數時，「三數乘積＝最大公因數×最小公倍數」不一定成立；三個數直接相乘也不一定是最小公倍數。",
      "joke": "12 秒閃一次的紫燈和 18 秒閃一次的藍燈，就像兩個約會老是遲到的人，36 秒後才終於對上眼。"
    },
    {
      "topic": "根式與畢氏定理",
      "fig": "<svg viewBox='0 0 340 200' width='340' role='img'><rect x='18' y='76' width='48' height='48' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><rect x='66' y='124' width='64' height='64' fill='var(--greensoft)' stroke='var(--green)' stroke-width='1.5'/><polygon points='66,76 130,124 178,60 114,12' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1.5'/><polygon points='66,124 66,76 130,124' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='2'/><path d='M66,116 L74,116 L74,124' fill='none' stroke='var(--ink)' stroke-width='1'/><text x='42' y='101' font-size='15' fill='var(--blue)' text-anchor='middle' font-weight='700'>9</text><text x='98' y='157' font-size='15' fill='var(--green)' text-anchor='middle' font-weight='700'>16</text><text x='122' y='69' font-size='15' fill='var(--red)' text-anchor='middle' font-weight='700'>25</text><text x='42' y='117' font-size='12' fill='var(--mute)' text-anchor='middle'>3×3</text><text x='98' y='173' font-size='12' fill='var(--mute)' text-anchor='middle'>4×4</text><text x='122' y='85' font-size='12' fill='var(--mute)' text-anchor='middle'>5×5</text><text x='205' y='50' font-size='16' fill='var(--ink)' font-weight='700'>9 + 16 = 25</text><text x='205' y='76' font-size='15' fill='var(--red)' font-weight='700'>a² + b² = c²</text><text x='205' y='102' font-size='12' fill='var(--mute)'>兩個小正方形</text><text x='205' y='118' font-size='12' fill='var(--mute)'>剛好拼成大正方形</text><text x='205' y='150' font-size='13' fill='var(--ink)'>c 是斜邊，最長！</text><text x='205' y='176' font-size='12' fill='var(--mute)'>3-4-5、5-12-13</text></svg>",
      "figcap": "三塊正方形磁磚：藍 9 加綠 16，剛好鋪滿紫色的 25，一塊都不浪費。",
      "hook": "根號就像洋蔥，剝到最後剩下的才是本體，剝的過程可能會想哭。",
      "points": [
        "化簡：把平方數拉出來，√48 ＝ √(16×3) ＝ 4√3。",
        "<b>同類方根</b> 才能加減：4√3 ＋ 3√3 ＝ 7√3，但 √2 ＋ √3 ≠ √5。",
        "直角三角形：a<sup>2</sup> ＋ b<sup>2</sup> ＝ c<sup>2</sup>，c 一定是斜邊（最長邊）。",
        "常見勾股數：3-4-5、5-12-13、<span style='white-space:nowrap'>8-15-17</span>、<span style='white-space:nowrap'>7-24-25</span>，以及它們的倍數。"
      ],
      "mnemonic": "三四五、五一二一三，八一五一七，七二四二五。",
      "trap": "梯子滑動題：梯子長度不變，但「下降多少」要用兩次畢氏定理相減，不是直接用滑動的距離。",
      "joke": "√2 ＋ √3 ＝ √5？那你的身高加我的身高，是不是等於一位巨人？"
    },
    {
      "topic": "乘法公式與因式分解",
      "fig": "<svg viewBox='0 0 340 220' width='340' role='img'><rect x='24' y='30' width='84' height='84' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><rect x='108' y='30' width='46' height='84' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='1.5'/><rect x='24' y='114' width='84' height='46' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='1.5'/><rect x='108' y='114' width='46' height='46' fill='var(--greensoft)' stroke='var(--green)' stroke-width='1.5'/><text x='66' y='77' font-size='16' fill='var(--blue)' text-anchor='middle' font-weight='700'>a²</text><text x='131' y='77' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='700'>ab</text><text x='66' y='142' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='700'>ab</text><text x='131' y='142' font-size='14' fill='var(--green)' text-anchor='middle' font-weight='700'>b²</text><text x='66' y='22' font-size='13' fill='var(--ink)' text-anchor='middle'>a</text><text x='131' y='22' font-size='13' fill='var(--ink)' text-anchor='middle'>b</text><text x='16' y='76' font-size='13' fill='var(--ink)' text-anchor='middle'>a</text><text x='16' y='141' font-size='13' fill='var(--ink)' text-anchor='middle'>b</text><text x='89' y='182' font-size='13' fill='var(--ink)' text-anchor='middle' font-weight='700'>(a+b)² = a² + 2ab + b²</text><text x='89' y='200' font-size='12' fill='var(--yellow)' text-anchor='middle' font-weight='700'>黃色 ab 有兩塊！</text><text x='246' y='32' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='700'>x² − 5x − 24</text><text x='196' y='66' font-size='16' fill='var(--ink)' text-anchor='middle'>x</text><text x='286' y='66' font-size='16' fill='var(--red)' text-anchor='middle'>−8</text><text x='196' y='126' font-size='16' fill='var(--ink)' text-anchor='middle'>x</text><text x='286' y='126' font-size='16' fill='var(--blue)' text-anchor='middle'>+3</text><line x1='208' y1='62' x2='272' y2='116' stroke='var(--mute)' stroke-width='1.5'/><line x1='208' y1='116' x2='272' y2='62' stroke='var(--mute)' stroke-width='1.5'/><text x='196' y='148' font-size='12' fill='var(--mute)' text-anchor='middle'>x·x = x²</text><text x='286' y='148' font-size='12' fill='var(--mute)' text-anchor='middle'>(−8)×3 = −24</text><text x='246' y='170' font-size='12' fill='var(--ink)' text-anchor='middle'>交叉相加：3x − 8x = −5x</text><text x='246' y='194' font-size='14' fill='var(--red)' text-anchor='middle' font-weight='700'>= (x − 8)(x + 3)</text></svg>",
      "figcap": "左邊拆箱：正方形切四塊，兩塊黃色 ab 最常被吃掉；右邊打包：十字交叉一乘一加就包回去。",
      "hook": "乘法公式是把東西拆開，因式分解是把它包回去，會考兩個都要，像搬家要會打包也要會拆箱。",
      "points": [
        "(a ± b)<sup>2</sup> ＝ a<sup>2</sup> ± 2ab ＋ b<sup>2</sup>，中間的 <b>2ab</b> 最常被吃掉。",
        "(a ＋ b)(a − b) ＝ a<sup>2</sup> − b<sup>2</sup>，平方差。",
        "十字交乘：x<sup>2</sup> − 5x − 24，找兩數相乘 −24、相加 −5 → −8 與 3。",
        "因式分解順序：先提公因式，再看公式，最後十字交乘。"
      ],
      "mnemonic": "首平方、尾平方、首尾相乘兩倍放中央。",
      "trap": "(2x − 3)<sup>2</sup> 寫成 4x<sup>2</sup> − 9 是頭號錯誤；常數項正負號也要檢查。",
      "joke": "(a ＋ b)<sup>2</sup> 不等於 a<sup>2</sup> ＋ b<sup>2</sup>，就像兩個人一起去吃到飽，不會只付一個人的錢，中間還有 2ab 的服務費。"
    },
    {
      "topic": "一元二次方程式",
      "fig": "<svg viewBox='0 0 340 210' width='340' role='img'><line x1='10' y1='110' x2='110' y2='110' stroke='var(--mute)' stroke-width='1.2'/><text x='110' y='124' font-size='12' fill='var(--mute)' text-anchor='end'>x</text><polyline points='16,83.6 18.2,88.7 20.4,93.6 22.6,98.3 24.8,102.6 27,106.7 29.2,110.5 31.4,114.1 33.6,117.4 35.8,120.4 38,123.2 40.2,125.7 42.4,128 44.6,129.9 46.8,131.6 49,133.1 51.2,134.3 53.4,135.2 55.6,135.9 57.8,136.3 60,136.4 62.2,136.3 64.4,135.9 66.6,135.2 68.8,134.3 71,133.1 73.2,131.6 75.4,129.9 77.6,128 79.8,125.7 82,123.2 84.2,120.4 86.4,117.4 88.6,114.1 90.8,110.5 93,106.7 95.2,102.6 97.4,98.3 99.6,93.6 101.8,88.7 104,83.6' fill='none' stroke='var(--blue)' stroke-width='2.2'/><circle cx='28.9' cy='110' r='3.5' fill='var(--ink)'/><circle cx='91.1' cy='110' r='3.5' fill='var(--ink)'/><text x='60' y='150' font-size='14' fill='var(--blue)' text-anchor='middle' font-weight='700'>D > 0</text><text x='60' y='168' font-size='12' fill='var(--mute)' text-anchor='middle'>兩個根</text><circle cx='60' cy='190' r='10' fill='var(--bg)' stroke='var(--blue)' stroke-width='1.5'/><circle cx='56.5' cy='188' r='1.8' fill='var(--blue)'/><circle cx='63.5' cy='188' r='1.8' fill='var(--blue)'/><path d='M55.5,192 Q60,196.5 64.5,192' fill='none' stroke='var(--blue)' stroke-width='1.5'/><line x1='120' y1='110' x2='220' y2='110' stroke='var(--mute)' stroke-width='1.2'/><text x='220' y='124' font-size='12' fill='var(--mute)' text-anchor='end'>x</text><polyline points='126,57.2 128.2,62.3 130.4,67.2 132.6,71.9 134.8,76.2 137,80.3 139.2,84.1 141.4,87.7 143.6,91 145.8,94 148,96.8 150.2,99.3 152.4,101.6 154.6,103.5 156.8,105.2 159,106.7 161.2,107.9 163.4,108.8 165.6,109.5 167.8,109.9 170,110 172.2,109.9 174.4,109.5 176.6,108.8 178.8,107.9 181,106.7 183.2,105.2 185.4,103.5 187.6,101.6 189.8,99.3 192,96.8 194.2,94 196.4,91 198.6,87.7 200.8,84.1 203,80.3 205.2,76.2 207.4,71.9 209.6,67.2 211.8,62.3 214,57.2' fill='none' stroke='var(--green)' stroke-width='2.2'/><circle cx='170' cy='110' r='3.5' fill='var(--ink)'/><text x='170' y='150' font-size='14' fill='var(--green)' text-anchor='middle' font-weight='700'>D = 0</text><text x='170' y='168' font-size='12' fill='var(--mute)' text-anchor='middle'>重根（一個）</text><circle cx='170' cy='190' r='10' fill='var(--bg)' stroke='var(--green)' stroke-width='1.5'/><circle cx='166.5' cy='188' r='1.8' fill='var(--green)'/><circle cx='173.5' cy='188' r='1.8' fill='var(--green)'/><circle cx='170' cy='193.5' r='1.8' fill='none' stroke='var(--green)' stroke-width='1.5'/><line x1='230' y1='110' x2='330' y2='110' stroke='var(--mute)' stroke-width='1.2'/><text x='330' y='124' font-size='12' fill='var(--mute)' text-anchor='end'>x</text><polyline points='236,35.2 238.2,40.3 240.4,45.2 242.6,49.9 244.8,54.2 247,58.3 249.2,62.1 251.4,65.7 253.6,69 255.8,72 258,74.8 260.2,77.3 262.4,79.6 264.6,81.5 266.8,83.2 269,84.7 271.2,85.9 273.4,86.8 275.6,87.5 277.8,87.9 280,88 282.2,87.9 284.4,87.5 286.6,86.8 288.8,85.9 291,84.7 293.2,83.2 295.4,81.5 297.6,79.6 299.8,77.3 302,74.8 304.2,72 306.4,69 308.6,65.7 310.8,62.1 313,58.3 315.2,54.2 317.4,49.9 319.6,45.2 321.8,40.3 324,35.2' fill='none' stroke='var(--red)' stroke-width='2.2'/><text x='280' y='150' font-size='14' fill='var(--red)' text-anchor='middle' font-weight='700'>D < 0</text><text x='280' y='168' font-size='12' fill='var(--mute)' text-anchor='middle'>沒有實數根</text><circle cx='280' cy='190' r='10' fill='var(--bg)' stroke='var(--red)' stroke-width='1.5'/><circle cx='276.5' cy='188' r='1.8' fill='var(--red)'/><circle cx='283.5' cy='188' r='1.8' fill='var(--red)'/><path d='M275.5,195 Q280,191 284.5,195' fill='none' stroke='var(--red)' stroke-width='1.5'/><text x='170' y='16' font-size='13' fill='var(--ink)' text-anchor='middle' font-weight='700'>D = b² − 4ac：拋物線和 x 軸碰幾次？</text></svg>",
      "figcap": "判別式就是在問：拋物線跟 x 軸握手幾次？兩次、一次，或是根本不想理它。",
      "hook": "一元二次方程式通常有兩個解，像你媽問你「功課寫完了沒」也有兩個答案：真的和你說的。",
      "points": [
        "解法三寶：因式分解、配方法、公式解 x ＝ [−b ± √(b<sup>2</sup> − 4ac)] / (2a)。",
        "判別式 D ＝ b<sup>2</sup> − 4ac：D ＞ 0 兩相異根、D ＝ 0 重根、D ＜ 0 無實數解。",
        "應用題解出兩個根後，一定要 <b>檢查合不合理</b>（長度不能負、步道寬不能比空地寬）。"
      ],
      "mnemonic": "負 b 加減根號下，b 方減 4ac，通通除以 2a。",
      "trap": "應用題把不合理的根也寫上去；或忘了先移項成「＝ 0」就開始因式分解。",
      "joke": "解出步道寬 30 公尺、空地只有 12 公尺寬，這不是步道，這是把整塊地鋪成停車場。"
    },
    {
      "topic": "等差與等比數列",
      "fig": "<svg viewBox='0 0 340 210' width='340' role='img'><rect x='16' y='154' width='22' height='16' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><text x='27' y='149' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>2</text><rect x='46' y='130' width='22' height='40' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><text x='57' y='125' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>5</text><text x='42' y='186' font-size='12' fill='var(--blue)' text-anchor='middle'>+3</text><rect x='76' y='106' width='22' height='64' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><text x='87' y='101' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>8</text><text x='72' y='186' font-size='12' fill='var(--blue)' text-anchor='middle'>+3</text><rect x='106' y='82' width='22' height='88' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><text x='117' y='77' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>11</text><text x='102' y='186' font-size='12' fill='var(--blue)' text-anchor='middle'>+3</text><rect x='136' y='58' width='22' height='112' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><text x='147' y='53' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>14</text><text x='132' y='186' font-size='12' fill='var(--blue)' text-anchor='middle'>+3</text><rect x='186' y='162' width='22' height='8' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1.5'/><text x='197' y='157' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>1</text><rect x='216' y='154' width='22' height='16' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1.5'/><text x='227' y='149' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>2</text><text x='212' y='186' font-size='12' fill='var(--red)' text-anchor='middle'>×2</text><rect x='246' y='138' width='22' height='32' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1.5'/><text x='257' y='133' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>4</text><text x='242' y='186' font-size='12' fill='var(--red)' text-anchor='middle'>×2</text><rect x='276' y='106' width='22' height='64' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1.5'/><text x='287' y='101' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>8</text><text x='272' y='186' font-size='12' fill='var(--red)' text-anchor='middle'>×2</text><rect x='306' y='42' width='22' height='128' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1.5'/><text x='317' y='37' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>16</text><text x='302' y='186' font-size='12' fill='var(--red)' text-anchor='middle'>×2</text><line x1='10' y1='170' x2='330' y2='170' stroke='var(--mute)' stroke-width='1'/><text x='86' y='22' font-size='13' fill='var(--blue)' text-anchor='middle' font-weight='700'>等差：每次 +3</text><text x='86' y='40' font-size='12' fill='var(--mute)' text-anchor='middle'>穩穩爬樓梯</text><text x='256' y='22' font-size='13' fill='var(--red)' text-anchor='middle' font-weight='700'>等比：每次 ×2</text><text x='256' y='40' font-size='12' fill='var(--mute)' text-anchor='middle'>越長越快</text><text x='170' y='200' font-size='12' fill='var(--mute)' text-anchor='middle'>第 1 到第 5 項</text></svg>",
      "figcap": "左邊是每天多存一點的你，右邊是一傳二、二傳四的八卦，第 5 天就超車了。",
      "hook": "等差數列像每天多存 10 元的你，等比數列像每天翻倍的謠言，後者跑得快多了。",
      "points": [
        "等差：a<sub>n</sub> ＝ a<sub>1</sub> ＋ (n − 1)d；和 S<sub>n</sub> ＝ n(a<sub>1</sub> ＋ a<sub>n</sub>) / 2。",
        "等比：a<sub>n</sub> ＝ a<sub>1</sub> × r<sup>n − 1</sup>，每項是前一項乘同一個數。",
        "2<sup>10</sup> ＝ 1024 ≈ 1000，對折、細菌分裂題的好朋友。"
      ],
      "mnemonic": "首項加末項，乘項數再除二（梯形公式的親戚）。",
      "trap": "第 n 項是加 (n − 1) 個公差，不是 n 個；植樹問題（頭尾都種）也一樣「間隔比棵數少一」。",
      "joke": "一張 0.1 毫米厚的紙，真能對折 10 次就超過 10 公分厚，所以你的考卷不要亂折，會變成一塊磚頭。"
    },
    {
      "topic": "直線與二次函數",
      "fig": "<svg viewBox='0 0 340 200' width='340' role='img'><line x1='10' y1='100' x2='121.6' y2='100' stroke='var(--mute)' stroke-width='1'/><line x1='46' y1='42.4' x2='46' y2='157.6' stroke='var(--mute)' stroke-width='1'/><text x='121.6' y='113' font-size='12' fill='var(--mute)' text-anchor='end'>x</text><text x='34' y='50.4' font-size='12' fill='var(--mute)'>y</text><line x1='64' y1='42.4' x2='64' y2='157.6' stroke='var(--blue)' stroke-width='1.2' stroke-dasharray='4 3'/><polyline points='24.4,48.9 26.2,56.6 28,64 29.8,71 31.6,77.7 33.4,84 35.2,89.9 37,95.5 38.8,100.7 40.6,105.6 42.4,110.1 44.2,114.2 46,118 47.8,121.4 49.6,124.5 51.4,127.2 53.2,129.5 55,131.5 56.8,133.1 58.6,134.4 60.4,135.3 62.2,135.8 64,136 65.8,135.8 67.6,135.3 69.4,134.4 71.2,133.1 73,131.5 74.8,129.5 76.6,127.2 78.4,124.5 80.2,121.4 82,118 83.8,114.2 85.6,110.1 87.4,105.6 89.2,100.7 91,95.5 92.8,89.9 94.6,84 96.4,77.7 98.2,71 100,64 101.8,56.6 103.6,48.9' fill='none' stroke='var(--blue)' stroke-width='2.4'/><circle cx='64' cy='136' r='4' fill='var(--blue)'/><text x='72' y='150' font-size='12' fill='var(--blue)' font-weight='700'>頂點 (1, −2)</text><text x='68' y='53.2' font-size='12' fill='var(--mute)'>x = 1</text><text x='90' y='172' font-size='13' fill='var(--ink)' text-anchor='middle' font-weight='700'>y = (x − 1)² − 2</text><text x='90' y='190' font-size='12' fill='var(--blue)' text-anchor='middle'>a > 0 開口向上，有最小值</text><circle cx='64' cy='74.8' r='11' fill='var(--bg)' stroke='var(--blue)' stroke-width='1.5'/><circle cx='60.2' cy='72.6' r='1.8' fill='var(--blue)'/><circle cx='67.9' cy='72.6' r='1.8' fill='var(--blue)'/><path d='M59.1,77 Q64,82 69,77' fill='none' stroke='var(--blue)' stroke-width='1.5'/><line x1='180' y1='100' x2='291.6' y2='100' stroke='var(--mute)' stroke-width='1'/><line x1='216' y1='42.4' x2='216' y2='157.6' stroke='var(--mute)' stroke-width='1'/><text x='291.6' y='113' font-size='12' fill='var(--mute)' text-anchor='end'>x</text><text x='204' y='50.4' font-size='12' fill='var(--mute)'>y</text><line x1='234' y1='42.4' x2='234' y2='157.6' stroke='var(--red)' stroke-width='1.2' stroke-dasharray='4 3'/><polyline points='194.4,151.1 196.2,143.4 198,136 199.8,129 201.6,122.3 203.4,116 205.2,110.1 207,104.5 208.8,99.3 210.6,94.4 212.4,89.9 214.2,85.8 216,82 217.8,78.6 219.6,75.5 221.4,72.8 223.2,70.5 225,68.5 226.8,66.9 228.6,65.6 230.4,64.7 232.2,64.2 234,64 235.8,64.2 237.6,64.7 239.4,65.6 241.2,66.9 243,68.5 244.8,70.5 246.6,72.8 248.4,75.5 250.2,78.6 252,82 253.8,85.8 255.6,89.9 257.4,94.4 259.2,99.3 261,104.5 262.8,110.1 264.6,116 266.4,122.3 268.2,129 270,136 271.8,143.4 273.6,151.1' fill='none' stroke='var(--red)' stroke-width='2.4'/><circle cx='234' cy='64' r='4' fill='var(--red)'/><text x='242' y='58' font-size='12' fill='var(--red)' font-weight='700'>頂點 (1, 2)</text><text x='238' y='150.8' font-size='12' fill='var(--mute)'>x = 1</text><text x='260' y='172' font-size='13' fill='var(--ink)' text-anchor='middle' font-weight='700'>y = −(x − 1)² + 2</text><text x='260' y='190' font-size='12' fill='var(--red)' text-anchor='middle'>a < 0 開口向下，有最大值</text><circle cx='234' cy='116.2' r='11' fill='var(--bg)' stroke='var(--red)' stroke-width='1.5'/><circle cx='230.2' cy='114' r='1.8' fill='var(--red)'/><circle cx='237.9' cy='114' r='1.8' fill='var(--red)'/><path d='M229.1,121.7 Q234,117.3 239,121.7' fill='none' stroke='var(--red)' stroke-width='1.5'/></svg>",
      "figcap": "a 是心情開關：a > 0 拋物線在笑（底部最低點），a < 0 在哭（頂端最高點）。",
      "hook": "二次函數的圖形是拋物線，開口向上像在笑，向下像在哭，考完試的你通常是向下那種。",
      "points": [
        "y ＝ a(x − h)<sup>2</sup> ＋ k：頂點 (h, k)，對稱軸 x ＝ h。",
        "a ＞ 0 開口向上有最小值，a ＜ 0 開口向下有最大值；|a| 越大開口越窄。",
        "與 x 軸交點：令 y ＝ 0 解方程式；與 y 軸交點：令 x ＝ 0。",
        "直線 y ＝ ax ＋ b：a ＞ 0 往右上、a ＜ 0 往右下，x 每加 1，y 就加 a；和 y 軸交於 <span style='white-space:nowrap'>(0, b)</span>。"
      ],
      "mnemonic": "括號裡變號、括號外照抄：(x − 3) 的頂點橫坐標是 3。",
      "trap": "y ＝ −2(x − 3)<sup>2</sup> ＋ 8 的頂點是 (3, 8)，不是 (−3, 8)；有最大值不是最小值。",
      "joke": "噴泉的水柱、投出去的籃球、你的成績曲線，都是拋物線，差別只在你希望頂點出現在會考那天。"
    },
    {
      "topic": "相似形",
      "fig": "<svg viewBox='0 0 340 205' width='340' role='img'><polygon points='30,112 30,160 94,160' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><text x='24' y='140' font-size='12' fill='var(--ink)' text-anchor='end'>3</text><text x='62' y='176' font-size='12' fill='var(--ink)' text-anchor='middle'>4</text><text x='68' y='132' font-size='12' fill='var(--ink)'>5</text><text x='62' y='74' font-size='13' fill='var(--blue)' text-anchor='middle' font-weight='700'>小 △</text><text x='62' y='92' font-size='12' fill='var(--mute)' text-anchor='middle'>面積 6</text><line x1='114' y1='120' x2='152' y2='120' stroke='var(--red)' stroke-width='2'/><polygon points='152,120 145.7,123 145.7,117' fill='var(--red)' stroke='var(--red)' stroke-width='1'/><text x='133' y='108' font-size='13' fill='var(--red)' text-anchor='middle' font-weight='700'>×2</text><polygon points='176,64 176,112 240,112' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><polygon points='176,112 176,160 240,160' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><polygon points='240,112 240,160 304,160' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><polygon points='176,112 240,160 240,112' fill='var(--yellowsoft)' stroke='var(--blue)' stroke-width='1.5'/><polygon points='176,64 176,160 304,160' fill='none' stroke='var(--red)' stroke-width='2.2'/><text x='170' y='116' font-size='12' fill='var(--ink)' text-anchor='end'>6</text><text x='240' y='176' font-size='12' fill='var(--ink)' text-anchor='middle'>8</text><text x='248' y='106' font-size='12' fill='var(--ink)'>10</text><text x='197.3' y='101' font-size='13' fill='var(--ink)' text-anchor='middle' font-weight='700'>1</text><text x='197.3' y='149' font-size='13' fill='var(--ink)' text-anchor='middle' font-weight='700'>2</text><text x='261.3' y='149' font-size='13' fill='var(--ink)' text-anchor='middle' font-weight='700'>3</text><text x='218.7' y='133' font-size='13' fill='var(--ink)' text-anchor='middle' font-weight='700'>4</text><text x='270' y='40' font-size='13' fill='var(--red)' text-anchor='middle' font-weight='700'>大 △ 面積 24</text><text x='270' y='58' font-size='12' fill='var(--mute)' text-anchor='middle'>剛好塞 4 個小 △</text><text x='170' y='194' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='700'>邊長比 1 : 2　→　面積比 1 : 4</text></svg>",
      "figcap": "邊長放大 2 倍，面積不是 2 倍而是 4 倍：大三角形裡數得到 4 個小三角形。",
      "hook": "相似就是形狀一模一樣、大小可以不同，就像同一張大頭照洗成一吋和兩吋。",
      "points": [
        "判別：AA、SAS（兩邊成比例且夾角相等）、SSS（三邊成比例）。",
        "邊長比 a : b，則 <b>面積比 a<sup>2</sup> : b<sup>2</sup></b>。",
        "影子題：同一時刻，「物高 : 影長」的比都相等。路燈題要畫出大三角形與小三角形。",
        "地圖比例尺 1 : n，換算實際面積要乘 n<sup>2</sup>。"
      ],
      "mnemonic": "邊長比一次方，面積比平方，體積比立方。",
      "trap": "路燈題的大三角形底邊是「人到燈柱的距離＋影長」，很多人只放人到燈柱的距離。",
      "joke": "比例尺 1 : 25000 的地圖面積要乘 25000 的平方，所以地圖上一個手掌，實際上可能是你家整個里。"
    },
    {
      "topic": "圓：圓心角、圓周角、切線",
      "fig": "<svg viewBox='0 0 340 205' width='340' role='img'><circle cx='100' cy='100' r='72' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><path d='M37.6,136 A72,72 0 0 0 162.4,136' fill='none' stroke='var(--red)' stroke-width='4'/><line x1='100' y1='100' x2='37.6' y2='136' stroke='var(--red)' stroke-width='1.5'/><line x1='100' y1='100' x2='162.4' y2='136' stroke='var(--red)' stroke-width='1.5'/><line x1='87.5' y1='29.1' x2='37.6' y2='136' stroke='var(--ink)' stroke-width='1.5'/><line x1='87.5' y1='29.1' x2='162.4' y2='136' stroke='var(--ink)' stroke-width='1.5'/><circle cx='100' cy='100' r='3.5' fill='var(--red)'/><circle cx='37.6' cy='136' r='3.5' fill='var(--ink)'/><circle cx='162.4' cy='136' r='3.5' fill='var(--ink)'/><circle cx='87.5' cy='29.1' r='3.5' fill='var(--ink)'/><path d='M86.1,108 A16,16 0 0 0 113.9,108' fill='none' stroke='var(--red)' stroke-width='1.5'/><text x='100' y='132' font-size='13' fill='var(--red)' text-anchor='middle' font-weight='700'>120°</text><text x='106' y='94' font-size='12' fill='var(--ink)'>O</text><path d='M79.9,45.4 A18,18 0 0 0 97.8,43.8' fill='none' stroke='var(--ink)' stroke-width='1.5'/><text x='90.5' y='67' font-size='13' fill='var(--ink)' text-anchor='middle' font-weight='700'>60°</text><text x='87.5' y='21.1' font-size='12' fill='var(--ink)' text-anchor='middle'>P</text><text x='31.6' y='148' font-size='12' fill='var(--ink)' text-anchor='end'>A</text><text x='168.4' y='148' font-size='12' fill='var(--ink)'>B</text><circle cx='268' cy='92' r='50' fill='var(--greensoft)' stroke='var(--green)' stroke-width='1.5'/><line x1='218' y1='92' x2='318' y2='92' stroke='var(--green)' stroke-width='2'/><line x1='293' y1='48.7' x2='218' y2='92' stroke='var(--ink)' stroke-width='1.5'/><line x1='293' y1='48.7' x2='318' y2='92' stroke='var(--ink)' stroke-width='1.5'/><path d='M285.2,53.2 L289.7,61 L297.5,56.5' fill='none' stroke='var(--ink)' stroke-width='1.2'/><circle cx='218' cy='92' r='3.5' fill='var(--ink)'/><circle cx='318' cy='92' r='3.5' fill='var(--ink)'/><circle cx='293' cy='48.7' r='3.5' fill='var(--ink)'/><circle cx='268' cy='92' r='3.5' fill='var(--green)'/><text x='268' y='110' font-size='12' fill='var(--green)' text-anchor='middle' font-weight='700'>直徑</text><text x='299' y='42.7' font-size='13' fill='var(--ink)' font-weight='700'>90°</text><text x='268' y='168' font-size='12' fill='var(--mute)' text-anchor='middle'>直徑對的圓周角</text><text x='268' y='184' font-size='12' fill='var(--mute)' text-anchor='middle'>一定是直角</text><text x='100' y='196' font-size='14' fill='var(--ink)' text-anchor='middle' font-weight='700'>圓周角 = 圓心角 ÷ 2</text></svg>",
      "figcap": "同一段紫色弧：老大 O 拿 120°，小弟 P 只敢拿一半 60°；直徑那段弧（180°）分到的就是 90°。",
      "hook": "對同一段弧，圓周角永遠只有圓心角的一半，好像跟老大一起出門的小弟，只敢拿一半。",
      "points": [
        "圓周角 ＝ 所對弧的圓心角的一半；<b>直徑所對的圓周角是 90°</b>。",
        "圓內接四邊形 <b>對角互補</b>（相加 180°）。",
        "切線垂直於過切點的半徑；圓外一點到圓的兩條切線段等長。",
        "切線長 ＝ √(圓外點到圓心的距離<sup>2</sup> − <span style='white-space:nowrap'>半徑<sup>2</sup>)</span>，又是畢氏定理出場。"
      ],
      "mnemonic": "直徑對直角，內接對角補，切線垂半徑。",
      "trap": "看到切線卻沒連半徑，就找不到直角；圓周角要看清楚對的是哪一段弧。",
      "joke": "切線和半徑的關係是 90 度，正直到一個不行，所以看到切線請立刻把半徑連起來，這是禮貌。"
    },
    {
      "topic": "三角形的三心",
      "fig": "<svg viewBox='0 0 340 195' width='340' role='img'><polygon points='57,42 22.4,102 86.7,108.8' fill='var(--redsoft)' stroke='var(--ink)' stroke-width='1.6'/><circle cx='57' cy='82' r='40' fill='none' stroke='var(--red)' stroke-width='1.2' stroke-dasharray='4 3'/><line x1='31' y1='67' x2='63.9' y2='86' stroke='var(--red)' stroke-width='1.2'/><line x1='53.5' y1='115.3' x2='57.8' y2='74' stroke='var(--red)' stroke-width='1.2'/><line x1='81' y1='71.3' x2='49.7' y2='85.3' stroke='var(--red)' stroke-width='1.2'/><circle cx='57' cy='82' r='3.5' fill='var(--red)'/><text x='57' y='148' font-size='14' fill='var(--red)' text-anchor='middle' font-weight='700'>外心</text><text x='57' y='166' font-size='12' fill='var(--ink)' text-anchor='middle'>中垂線交點</text><text x='57' y='183' font-size='12' fill='var(--mute)' text-anchor='middle'>到三「頂點」等距</text><polygon points='170,42 135.4,102 199.7,108.8' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='1.6'/><circle cx='167.7' cy='85.5' r='19.8' fill='none' stroke='var(--blue)' stroke-width='1.2' stroke-dasharray='4 3'/><line x1='170' y1='42' x2='167.7' y2='85.5' stroke='var(--blue)' stroke-width='1.2'/><line x1='135.4' y1='102' x2='167.7' y2='85.5' stroke='var(--blue)' stroke-width='1.2'/><line x1='199.7' y1='108.8' x2='167.7' y2='85.5' stroke='var(--blue)' stroke-width='1.2'/><circle cx='167.7' cy='85.5' r='3.5' fill='var(--blue)'/><text x='170' y='148' font-size='14' fill='var(--blue)' text-anchor='middle' font-weight='700'>內心</text><text x='170' y='166' font-size='12' fill='var(--ink)' text-anchor='middle'>角平分線交點</text><text x='170' y='183' font-size='12' fill='var(--mute)' text-anchor='middle'>到三「邊」等距</text><polygon points='283,42 248.4,102 312.7,108.8' fill='var(--greensoft)' stroke='var(--ink)' stroke-width='1.6'/><line x1='283' y1='42' x2='280.5' y2='105.4' stroke='var(--green)' stroke-width='1.2'/><circle cx='280.5' cy='105.4' r='2.2' fill='var(--green)'/><line x1='248.4' y1='102' x2='297.9' y2='75.4' stroke='var(--green)' stroke-width='1.2'/><circle cx='297.9' cy='75.4' r='2.2' fill='var(--green)'/><line x1='312.7' y1='108.8' x2='265.7' y2='72' stroke='var(--green)' stroke-width='1.2'/><circle cx='265.7' cy='72' r='2.2' fill='var(--green)'/><circle cx='281.4' cy='84.3' r='3.5' fill='var(--green)'/><text x='272.5' y='73' font-size='12' fill='var(--green)' font-weight='700'>2</text><text x='285.5' y='102' font-size='12' fill='var(--green)' font-weight='700'>1</text><text x='283' y='148' font-size='14' fill='var(--green)' text-anchor='middle' font-weight='700'>重心</text><text x='283' y='166' font-size='12' fill='var(--ink)' text-anchor='middle'>中線交點</text><text x='283' y='183' font-size='12' fill='var(--mute)' text-anchor='middle'>中線切成 2 : 1</text></svg>",
      "figcap": "三兄弟認人法：外心抱住三個頂點（外接圓），內心被三邊包住（內切圓），重心把中線切成 2 : 1。",
      "hook": "外心、內心、重心是三兄弟，名字很像，個性完全不同，認錯人會很尷尬。",
      "points": [
        "<b>外心</b>：三邊中垂線交點，到三 <b>頂點</b> 等距；直角三角形的外心在斜邊中點。",
        "<b>內心</b>：三內角平分線交點，到三 <b>邊</b> 等距；直角三角形內切圓半徑 r ＝ (a ＋ b − c) / 2（a、b 是兩股，c 是斜邊）。",
        "<b>重心</b>：三中線交點，把中線分成 2 : 1（靠頂點那段較長），並把面積六等分。",
        "正三角形三心合一。"
      ],
      "mnemonic": "外垂點、內角邊、重中線二比一。",
      "trap": "把外心（到頂點等距）和內心（到邊等距）搞混；重心 2 : 1 方向放反。",
      "joke": "重心就是那個很會平衡的人，你用一根手指頂住三角形紙板的重心，它就不會掉，跟你頂住會考壓力一樣。"
    },
    {
      "topic": "尺規作圖",
      "fig": "<svg viewBox='0 0 340 200' width='340' role='img'><line x1='24' y1='160' x2='154' y2='160' stroke='var(--ink)' stroke-width='1.5'/><line x1='24' y1='160' x2='107.6' y2='60.4' stroke='var(--ink)' stroke-width='1.5'/><path d='M83.4,168.4 A60,60 0 0 0 55.8,109.1' fill='none' stroke='var(--blue)' stroke-width='1.3'/><path d='M123.7,126.4 A52,52 0 0 0 103.3,111.7' fill='none' stroke='var(--green)' stroke-width='1.3'/><path d='M112,130.3 A52,52 0 0 0 113.8,105.2' fill='none' stroke='var(--green)' stroke-width='1.3'/><line x1='24' y1='160' x2='150.9' y2='100.8' stroke='var(--red)' stroke-width='2'/><circle cx='24' cy='160' r='3.5' fill='var(--ink)'/><circle cx='84' cy='160' r='3.5' fill='var(--blue)'/><circle cx='62.6' cy='114' r='3.5' fill='var(--blue)'/><circle cx='114.4' cy='117.8' r='3.5' fill='var(--green)'/><text x='20' y='176' font-size='12' fill='var(--ink)'>O</text><text x='96' y='176' font-size='12' fill='var(--blue)' text-anchor='middle'>①</text><text x='52.6' y='112' font-size='12' fill='var(--blue)' text-anchor='end'>①</text><text x='116' y='100' font-size='12' fill='var(--green)'>②</text><text x='85' y='22' font-size='14' fill='var(--red)' text-anchor='middle' font-weight='700'>角平分線</text><text x='85' y='40' font-size='12' fill='var(--mute)' text-anchor='middle'>① 頂點畫弧　② 等半徑交弧</text><line x1='210' y1='120' x2='320' y2='120' stroke='var(--ink)' stroke-width='2'/><path d='M272.8,89.1 A70,70 0 0 0 254.8,66.2' fill='none' stroke='var(--green)' stroke-width='1.3'/><path d='M254.8,173.8 A70,70 0 0 0 272.8,150.9' fill='none' stroke='var(--green)' stroke-width='1.3'/><path d='M275.2,66.2 A70,70 0 0 0 257.2,89.1' fill='none' stroke='var(--green)' stroke-width='1.3'/><path d='M257.2,150.9 A70,70 0 0 0 275.2,173.8' fill='none' stroke='var(--green)' stroke-width='1.3'/><line x1='265' y1='62.7' x2='265' y2='177.3' stroke='var(--red)' stroke-width='2'/><path d='M265,112 L273,112 L273,120' fill='none' stroke='var(--ink)' stroke-width='1'/><circle cx='210' cy='120' r='3.5' fill='var(--ink)'/><circle cx='320' cy='120' r='3.5' fill='var(--ink)'/><circle cx='265' cy='76.7' r='3.5' fill='var(--green)'/><circle cx='265' cy='163.3' r='3.5' fill='var(--green)'/><text x='210' y='138' font-size='12' fill='var(--ink)' text-anchor='middle'>A</text><text x='320' y='138' font-size='12' fill='var(--ink)' text-anchor='middle'>B</text><text x='265' y='22' font-size='14' fill='var(--red)' text-anchor='middle' font-weight='700'>中垂線</text><text x='265' y='40' font-size='12' fill='var(--mute)' text-anchor='middle'>A、B 各畫同半徑弧</text><text x='265' y='190' font-size='12' fill='var(--mute)' text-anchor='middle'>線上每點到 A、B 等距</text></svg>",
      "figcap": "兩招必背：角平分線（左）和中垂線（右），弧線交叉的點就是答案的落腳處。",
      "hook": "尺規作圖只准用沒有刻度的直尺和圓規，像是只准用筷子吃牛排，很考驗技術。",
      "points": [
        "會辨認五種基本作圖：等線段、等角、中垂線、角平分線、過一點作垂線。",
        "角平分線：頂點畫弧交兩邊，再從兩交點畫等半徑弧相交，連頂點與交點。",
        "中垂線上的點到線段兩端等距；角平分線上的點到角兩邊等距。",
        "三角形內角平分線分對邊的比 ＝ 兩鄰邊的比：△ABC 中，∠A 的平分線交 <span class='seg'>BC</span> 於 P，則 <span class='seg'>AB</span> : <span class='seg'>AC</span> ＝ <span class='seg'>BP</span> : <span class='seg'>PC</span>。"
      ],
      "mnemonic": "中垂線管兩點，角平分管兩邊。",
      "trap": "會考常給一段作圖步驟要你判斷作出了什麼，要把步驟一筆一筆畫出來，別用猜的。",
      "joke": "直尺不能量長度，只能畫直線，就像有些同學的直尺只拿來敲桌子。"
    },
    {
      "topic": "統計：四分位數與盒狀圖",
      "fig": "<svg viewBox='0 0 340 208' width='340' role='img'><line x1='24' y1='166' x2='320' y2='166' stroke='var(--mute)' stroke-width='1'/><line x1='24' y1='163' x2='24' y2='169' stroke='var(--mute)' stroke-width='1'/><text x='24' y='183' font-size='12' fill='var(--mute)' text-anchor='middle'>0</text><line x1='61' y1='163' x2='61' y2='169' stroke='var(--mute)' stroke-width='1'/><text x='61' y='183' font-size='12' fill='var(--mute)' text-anchor='middle'>2</text><line x1='98' y1='163' x2='98' y2='169' stroke='var(--mute)' stroke-width='1'/><text x='98' y='183' font-size='12' fill='var(--mute)' text-anchor='middle'>4</text><line x1='135' y1='163' x2='135' y2='169' stroke='var(--mute)' stroke-width='1'/><text x='135' y='183' font-size='12' fill='var(--mute)' text-anchor='middle'>6</text><line x1='172' y1='163' x2='172' y2='169' stroke='var(--mute)' stroke-width='1'/><text x='172' y='183' font-size='12' fill='var(--mute)' text-anchor='middle'>8</text><line x1='209' y1='163' x2='209' y2='169' stroke='var(--mute)' stroke-width='1'/><text x='209' y='183' font-size='12' fill='var(--mute)' text-anchor='middle'>10</text><line x1='246' y1='163' x2='246' y2='169' stroke='var(--mute)' stroke-width='1'/><text x='246' y='183' font-size='12' fill='var(--mute)' text-anchor='middle'>12</text><line x1='283' y1='163' x2='283' y2='169' stroke='var(--mute)' stroke-width='1'/><text x='283' y='183' font-size='12' fill='var(--mute)' text-anchor='middle'>14</text><line x1='320' y1='163' x2='320' y2='169' stroke='var(--mute)' stroke-width='1'/><text x='320' y='183' font-size='12' fill='var(--mute)' text-anchor='middle'>16</text><circle cx='61' cy='154' r='4' fill='var(--ink)'/><circle cx='79.5' cy='154' r='4' fill='var(--ink)'/><circle cx='116.5' cy='154' r='4' fill='var(--blue)'/><circle cx='135' cy='154' r='4' fill='var(--ink)'/><circle cx='153.5' cy='154' r='4' fill='var(--ink)'/><circle cx='172' cy='154' r='4' fill='var(--red)'/><circle cx='190.5' cy='154' r='4' fill='var(--ink)'/><circle cx='209' cy='154' r='4' fill='var(--ink)'/><circle cx='246' cy='154' r='4' fill='var(--blue)'/><circle cx='264.5' cy='154' r='4' fill='var(--ink)'/><circle cx='301.5' cy='154' r='4' fill='var(--ink)'/><line x1='61' y1='82' x2='116.5' y2='82' stroke='var(--ink)' stroke-width='2'/><line x1='246' y1='82' x2='301.5' y2='82' stroke='var(--ink)' stroke-width='2'/><line x1='61' y1='72' x2='61' y2='92' stroke='var(--ink)' stroke-width='2'/><line x1='301.5' y1='72' x2='301.5' y2='92' stroke='var(--ink)' stroke-width='2'/><rect x='116.5' y='64' width='129.5' height='36' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='2'/><line x1='172' y1='64' x2='172' y2='100' stroke='var(--red)' stroke-width='2.5'/><text x='61' y='26' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>最小 2</text><line x1='61' y1='30' x2='61' y2='62' stroke='var(--mute)' stroke-width='0.8' stroke-dasharray='2 2'/><text x='116.5' y='44' font-size='12' fill='var(--blue)' text-anchor='middle' font-weight='700'>Q₁ = 5</text><line x1='116.5' y1='48' x2='116.5' y2='62' stroke='var(--mute)' stroke-width='0.8' stroke-dasharray='2 2'/><text x='172' y='26' font-size='12' fill='var(--red)' text-anchor='middle' font-weight='700'>Q₂ = 8</text><line x1='172' y1='30' x2='172' y2='62' stroke='var(--mute)' stroke-width='0.8' stroke-dasharray='2 2'/><text x='246' y='44' font-size='12' fill='var(--blue)' text-anchor='middle' font-weight='700'>Q₃ = 12</text><line x1='246' y1='48' x2='246' y2='62' stroke='var(--mute)' stroke-width='0.8' stroke-dasharray='2 2'/><text x='301.5' y='26' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>最大 15</text><line x1='301.5' y1='30' x2='301.5' y2='62' stroke='var(--mute)' stroke-width='0.8' stroke-dasharray='2 2'/><text x='181.3' y='117' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>盒子 = 中間 50%</text><text x='181.3' y='133' font-size='12' fill='var(--mute)' text-anchor='middle'>IQR = 12 − 5 = 7</text><text x='24' y='200' font-size='12' fill='var(--mute)'>11 筆資料排好隊，第 6 個是中位數</text></svg>",
      "figcap": "便當盒（黃色盒子）裝中間一半的資料，兩根筷子伸到最小值和最大值。",
      "hook": "盒狀圖像一個便當盒，兩根筷子是最大最小值，盒子裡裝了中間 50% 的資料。",
      "points": [
        "先 <b>由小到大排好</b>，再找中位數 Q<sub>2</sub>。",
        "Q<sub>1</sub>：中位數左邊那一半的中位數；Q<sub>3</sub>：右邊那一半的中位數（資料奇數個時，中位數本身不算進去）。有些課本用「第幾筆」來算，少數筆數的答案會不同，考試照課本的算法。",
        "四分位距 IQR ＝ Q<sub>3</sub> − Q<sub>1</sub>；全距 ＝ 最大值 − 最小值。",
        "盒子越長，中間 50% 的資料越分散。"
      ],
      "mnemonic": "先排隊，再切三刀，分成四段一樣多人。",
      "trap": "沒排序就直接找中位數；把四分位距和全距搞混。",
      "joke": "資料沒排序就找中位數，就像沒排隊就說自己站在中間，大家會很想揍你。"
    },
    {
      "topic": "機率",
      "fig": "<svg viewBox='0 0 340 190' width='340' role='img'><text x='106' y='16' font-size='12' fill='var(--mute)' text-anchor='middle'>第二顆</text><text x='14' y='94' font-size='12' fill='var(--mute)' text-anchor='middle'>第</text><text x='14' y='108' font-size='12' fill='var(--mute)' text-anchor='middle'>一</text><text x='14' y='122' font-size='12' fill='var(--mute)' text-anchor='middle'>顆</text><text x='51' y='30' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>1</text><text x='73' y='30' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>2</text><text x='95' y='30' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>3</text><text x='117' y='30' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>4</text><text x='139' y='30' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>5</text><text x='161' y='30' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>6</text><text x='32' y='49' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>1</text><text x='32' y='71' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>2</text><text x='32' y='93' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>3</text><text x='32' y='115' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>4</text><text x='32' y='137' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>5</text><text x='32' y='159' font-size='12' fill='var(--ink)' text-anchor='middle' font-weight='700'>6</text><rect x='40' y='34' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='51' y='49' font-size='12' fill='var(--ink)' text-anchor='middle'>2</text><rect x='62' y='34' width='22' height='22' fill='var(--redsoft)' stroke='var(--mute)' stroke-width='0.8'/><text x='73' y='49' font-size='12' fill='var(--red)' text-anchor='middle' font-weight='700'>3</text><rect x='84' y='34' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='95' y='49' font-size='12' fill='var(--ink)' text-anchor='middle'>4</text><rect x='106' y='34' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='117' y='49' font-size='12' fill='var(--ink)' text-anchor='middle'>5</text><rect x='128' y='34' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='139' y='49' font-size='12' fill='var(--ink)' text-anchor='middle'>6</text><rect x='150' y='34' width='22' height='22' fill='var(--bluesoft)' stroke='var(--mute)' stroke-width='0.8'/><text x='161' y='49' font-size='12' fill='var(--blue)' text-anchor='middle' font-weight='700'>7</text><rect x='40' y='56' width='22' height='22' fill='var(--redsoft)' stroke='var(--mute)' stroke-width='0.8'/><text x='51' y='71' font-size='12' fill='var(--red)' text-anchor='middle' font-weight='700'>3</text><rect x='62' y='56' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='73' y='71' font-size='12' fill='var(--ink)' text-anchor='middle'>4</text><rect x='84' y='56' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='95' y='71' font-size='12' fill='var(--ink)' text-anchor='middle'>5</text><rect x='106' y='56' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='117' y='71' font-size='12' fill='var(--ink)' text-anchor='middle'>6</text><rect x='128' y='56' width='22' height='22' fill='var(--bluesoft)' stroke='var(--mute)' stroke-width='0.8'/><text x='139' y='71' font-size='12' fill='var(--blue)' text-anchor='middle' font-weight='700'>7</text><rect x='150' y='56' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='161' y='71' font-size='12' fill='var(--ink)' text-anchor='middle'>8</text><rect x='40' y='78' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='51' y='93' font-size='12' fill='var(--ink)' text-anchor='middle'>4</text><rect x='62' y='78' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='73' y='93' font-size='12' fill='var(--ink)' text-anchor='middle'>5</text><rect x='84' y='78' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='95' y='93' font-size='12' fill='var(--ink)' text-anchor='middle'>6</text><rect x='106' y='78' width='22' height='22' fill='var(--bluesoft)' stroke='var(--mute)' stroke-width='0.8'/><text x='117' y='93' font-size='12' fill='var(--blue)' text-anchor='middle' font-weight='700'>7</text><rect x='128' y='78' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='139' y='93' font-size='12' fill='var(--ink)' text-anchor='middle'>8</text><rect x='150' y='78' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='161' y='93' font-size='12' fill='var(--ink)' text-anchor='middle'>9</text><rect x='40' y='100' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='51' y='115' font-size='12' fill='var(--ink)' text-anchor='middle'>5</text><rect x='62' y='100' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='73' y='115' font-size='12' fill='var(--ink)' text-anchor='middle'>6</text><rect x='84' y='100' width='22' height='22' fill='var(--bluesoft)' stroke='var(--mute)' stroke-width='0.8'/><text x='95' y='115' font-size='12' fill='var(--blue)' text-anchor='middle' font-weight='700'>7</text><rect x='106' y='100' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='117' y='115' font-size='12' fill='var(--ink)' text-anchor='middle'>8</text><rect x='128' y='100' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='139' y='115' font-size='12' fill='var(--ink)' text-anchor='middle'>9</text><rect x='150' y='100' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='161' y='115' font-size='12' fill='var(--ink)' text-anchor='middle'>10</text><rect x='40' y='122' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='51' y='137' font-size='12' fill='var(--ink)' text-anchor='middle'>6</text><rect x='62' y='122' width='22' height='22' fill='var(--bluesoft)' stroke='var(--mute)' stroke-width='0.8'/><text x='73' y='137' font-size='12' fill='var(--blue)' text-anchor='middle' font-weight='700'>7</text><rect x='84' y='122' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='95' y='137' font-size='12' fill='var(--ink)' text-anchor='middle'>8</text><rect x='106' y='122' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='117' y='137' font-size='12' fill='var(--ink)' text-anchor='middle'>9</text><rect x='128' y='122' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='139' y='137' font-size='12' fill='var(--ink)' text-anchor='middle'>10</text><rect x='150' y='122' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='161' y='137' font-size='12' fill='var(--ink)' text-anchor='middle'>11</text><rect x='40' y='144' width='22' height='22' fill='var(--bluesoft)' stroke='var(--mute)' stroke-width='0.8'/><text x='51' y='159' font-size='12' fill='var(--blue)' text-anchor='middle' font-weight='700'>7</text><rect x='62' y='144' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='73' y='159' font-size='12' fill='var(--ink)' text-anchor='middle'>8</text><rect x='84' y='144' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='95' y='159' font-size='12' fill='var(--ink)' text-anchor='middle'>9</text><rect x='106' y='144' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='117' y='159' font-size='12' fill='var(--ink)' text-anchor='middle'>10</text><rect x='128' y='144' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='139' y='159' font-size='12' fill='var(--ink)' text-anchor='middle'>11</text><rect x='150' y='144' width='22' height='22' fill='none' stroke='var(--mute)' stroke-width='0.8'/><text x='161' y='159' font-size='12' fill='var(--ink)' text-anchor='middle'>12</text><text x='200' y='50' font-size='13' fill='var(--ink)' font-weight='700'>全部 6 × 6 = 36 格</text><rect x='200' y='70' width='14' height='14' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1'/><text x='220' y='82' font-size='12' fill='var(--red)' font-weight='700'>和為 3：2 格</text><text x='220' y='100' font-size='12' fill='var(--ink)'>P = 2/36 = 1/18</text><rect x='200' y='116' width='14' height='14' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1'/><text x='220' y='128' font-size='12' fill='var(--blue)' font-weight='700'>和為 7：6 格</text><text x='220' y='146' font-size='12' fill='var(--ink)'>P = 6/36 = 1/6</text><text x='200' y='176' font-size='12' fill='var(--mute)'>(1,2) 和 (2,1) 是兩格！</text></svg>",
      "figcap": "列表格最不會漏：和為 3 有兩格，和為 7 整條斜線六格，是兩顆骰子最常出現的點數和。",
      "hook": "機率就是「想要的情況數 ÷ 全部的情況數」，但前提是每種情況一樣公平，不能像你抽籤一定抽到掃廁所。",
      "points": [
        "機率 ＝ 有利結果數 ÷ 所有可能結果數（每個結果發生機會相同）。",
        "擲兩顆骰子有 6 × 6 ＝ 36 種，<b>用表格列出</b>最不會漏。",
        "「不是 A」的機率 ＝ 1 − A 的機率。",
        "機率在 0 到 1 之間；0 是不可能，1 是一定發生。"
      ],
      "mnemonic": "要的除以全部，表格列好不漏數。",
      "trap": "兩顆骰子點數和 3 有 (1,2) 和 (2,1) 兩種，很多人只算一種。",
      "joke": "下雨機率 50% 不是說今天只會淋濕一半的你，是有一半的機會你要後悔沒帶傘。"
    },
    {
      "topic": "生活情境題組",
      "fig": "<svg viewBox='0 0 340 190' width='340' role='img'><line x1='50' y1='165' x2='323' y2='165' stroke='var(--ink)' stroke-width='1.5'/><line x1='50' y1='165' x2='50' y2='24.2' stroke='var(--ink)' stroke-width='1.5'/><text x='44' y='28.2' font-size='12' fill='var(--mute)' text-anchor='end'>元</text><text x='50' y='181' font-size='12' fill='var(--mute)' text-anchor='middle'>0</text><text x='180' y='181' font-size='12' fill='var(--mute)' text-anchor='middle'>5</text><text x='310' y='181' font-size='12' fill='var(--mute)' text-anchor='middle'>10 GB</text><text x='44' y='103.2' font-size='12' fill='var(--mute)' text-anchor='end'>299</text><line x1='50' y1='99.2' x2='180' y2='99.2' stroke='var(--mute)' stroke-width='0.8' stroke-dasharray='3 3'/><text x='44' y='48.2' font-size='12' fill='var(--mute)' text-anchor='end'>549</text><line x1='50' y1='44.2' x2='310' y2='44.2' stroke='var(--mute)' stroke-width='0.8' stroke-dasharray='3 3'/><line x1='310' y1='44.2' x2='310' y2='165' stroke='var(--mute)' stroke-width='0.8' stroke-dasharray='3 3'/><line x1='50' y1='99.2' x2='180' y2='99.2' stroke='var(--blue)' stroke-width='3'/><line x1='180' y1='99.2' x2='310' y2='44.2' stroke='var(--red)' stroke-width='3'/><line x1='180' y1='99.2' x2='180' y2='165' stroke='var(--mute)' stroke-width='0.8' stroke-dasharray='3 3'/><circle cx='180' cy='99.2' r='4' fill='var(--ink)'/><circle cx='310' cy='44.2' r='4' fill='var(--red)'/><text x='115' y='89.2' font-size='12' fill='var(--blue)' text-anchor='middle' font-weight='700'>月租 299，含 5 GB</text><text x='206' y='110' font-size='12' fill='var(--red)' font-weight='700'>每多 1 GB +50</text><text x='306' y='34.2' font-size='12' fill='var(--ink)' text-anchor='end'>用 10 GB：299 + 50×5 = 549</text><text x='186' y='159' font-size='12' fill='var(--mute)'>轉折點 x = 5</text></svg>",
      "figcap": "前 5 GB 躺平（月租已包），過了轉折點才開始一路爬坡，別把前 5 GB 也算錢。",
      "hook": "會考選擇題最後兩題近年常是生活題組，像連續劇的最終回，資訊量大、劇情長，但看懂就是送分。",
      "points": [
        "先讀題目問什麼，再回去表格找需要的數字，別從頭到尾背整篇。",
        "資費、折扣、齒輪比、BMI、效率…本質多是 <b>比例、一次函數、分段計費</b>。",
        "把文字翻譯成式子：「超過 5 GB 每 GB 50 元」→ 費用 ＝ 299 ＋ 50(x − 5)，x ＞ 5。",
        "多個月份比較時，列表逐月算，最後再加總。"
      ],
      "trap": "分段計費忘了「前 5 GB 已含在月租」，把全部用量都乘單價。",
      "joke": "看到題目一大段文字不要怕，它只是話多，不是難；就像班導的訓話，重點其實只有最後一句。"
    }
  ],
  "passages": {
    "p1": {
      "title": "閱讀下文，回答第 24–25 題",
      "html": "<p>小美要選手機上網方案，電信公司提供兩種方案：</p><table><tr><th>方案</th><th>月租費</th><th>內含流量</th><th>超過內含流量</th></tr><tr><td>甲</td><td>299 元</td><td>5 GB</td><td>每 1 GB 加收 50 元</td></tr><tr><td>乙</td><td>499 元</td><td>無限制</td><td>不另外收費</td></tr></table><p>小美記錄自己過去 6 個月每月使用的流量（單位：GB，皆為整數）：</p><table><tr><th>月份</th><th>1 月</th><th>2 月</th><th>3 月</th><th>4 月</th><th>5 月</th><th>6 月</th></tr><tr><td>流量</td><td>6</td><td>11</td><td>8</td><td>10</td><td>12</td><td>7</td></tr></table>"
    }
  },
  "questions": [
    {
      "stem": "計算 (−2)<sup>3</sup> ＋ 12 ÷ (−3) × 2 的值為何？",
      "options": [
        "−10",
        "−16",
        "0",
        "−2"
      ],
      "answer": 1,
      "topic": "數與量",
      "level": "易",
      "explain": "先算次方：(−2)<sup>3</sup> ＝ −8。乘除由左而右：12 ÷ (−3) ＝ −4，−4 × 2 ＝ −8。所以 −8 ＋ (−8) ＝ −16。<br>若先算 (−3) × 2 ＝ −6，再 12 ÷ (−6) ＝ −2，會得到錯誤的 −10（選項 A）。"
    },
    {
      "stem": "糕餅店有綠豆糕 84 個、紅豆糕 120 個，要全部裝進禮盒，且每盒的綠豆糕個數都相同、紅豆糕個數也都相同，沒有剩下。最多可以裝成幾盒？",
      "options": [
        "4 盒",
        "6 盒",
        "12 盒",
        "24 盒"
      ],
      "answer": 2,
      "topic": "數與量",
      "level": "易",
      "explain": "盒數必須同時整除 84 和 120，最多盒數就是最大公因數。84 ＝ 2<sup>2</sup> × 3 × 7，120 ＝ 2<sup>3</sup> × 3 × 5，最大公因數 ＝ 2<sup>2</sup> × 3 ＝ 12。每盒綠豆糕 7 個、紅豆糕 10 個。"
    },
    {
      "stem": "展開 (2x − 3)<sup>2</sup>，結果為下列何者？",
      "options": [
        "4x<sup>2</sup> ＋ 12x − 9",
        "4x<sup>2</sup> − 9",
        "4x<sup>2</sup> − 6x ＋ 9",
        "4x<sup>2</sup> − 12x ＋ 9"
      ],
      "answer": 3,
      "topic": "代數",
      "level": "易",
      "explain": "(a − b)<sup>2</sup> ＝ a<sup>2</sup> − 2ab ＋ b<sup>2</sup>，a ＝ 2x、b ＝ 3：(2x)<sup>2</sup> − 2(2x)(3) ＋ 3<sup>2</sup> ＝ 4x<sup>2</sup> − 12x ＋ 9。(B) 漏了中間項；(C) 中間項少乘 2；(A) 符號錯。"
    },
    {
      "stem": "計算 √48 ＋ √27 − √12 的值為何？",
      "options": [
        "√63",
        "9√3",
        "7√3",
        "5√3"
      ],
      "answer": 3,
      "topic": "數與量",
      "level": "易",
      "explain": "√48 ＝ 4√3，√27 ＝ 3√3，√12 ＝ 2√3。所以 4√3 ＋ 3√3 − 2√3 ＝ 5√3。(A) 是把根號內直接加減 48 ＋ 27 − 12 ＝ 63 的錯誤做法；(B) 把 −√12 誤當成 ＋√12（4 ＋ 3 ＋ 2 ＝ 9）；(C) 忘了減 2√3。"
    },
    {
      "stem": "手搖飲料店的套餐中，買 3 杯飲料和 2 份鬆餅共 310 元，買 1 杯飲料和 3 份鬆餅共 290 元。若每杯飲料價錢相同、每份鬆餅價錢相同，則一杯飲料多少元？",
      "options": [
        "45 元",
        "50 元",
        "55 元",
        "60 元"
      ],
      "answer": 1,
      "topic": "代數",
      "level": "易",
      "explain": "設飲料 x 元、鬆餅 y 元：3x ＋ 2y ＝ 310，x ＋ 3y ＝ 290。由第二式 x ＝ 290 − 3y 代入第一式：870 − 9y ＋ 2y ＝ 310，7y ＝ 560，y ＝ 80，x ＝ 290 − 240 ＝ 50。驗算：3 × 50 ＋ 2 × 80 ＝ 310。"
    },
    {
      "stem": "△ABC 中，∠A ＝ 40°，延長 <span class='seg'>BC</span> 到 D 點，若 ∠ACD ＝ 115°，則 ∠B ＝ ？",
      "options": [
        "65°",
        "70°",
        "75°",
        "85°"
      ],
      "answer": 2,
      "topic": "幾何",
      "level": "易",
      "explain": "三角形外角等於兩個不相鄰內角的和：∠ACD ＝ ∠A ＋ ∠B，所以 ∠B ＝ 115° − 40° ＝ 75°。(A) 65° 是 ∠ACB ＝ 180° − 115°，不是 ∠B。"
    },
    {
      "stem": "將 x<sup>2</sup> − 5x − 24 因式分解，結果為下列何者？",
      "options": [
        "(x ＋ 8)(x − 3)",
        "(x − 6)(x ＋ 4)",
        "(x − 8)(x ＋ 3)",
        "(x ＋ 6)(x − 4)"
      ],
      "answer": 2,
      "topic": "代數",
      "level": "易",
      "explain": "找兩數相乘 −24、相加 −5：−8 與 3。所以 x<sup>2</sup> − 5x − 24 ＝ (x − 8)(x ＋ 3)。驗算：x<sup>2</sup> ＋ 3x − 8x − 24 ＝ x<sup>2</sup> − 5x − 24。(A) 展開後中間項是 ＋5x。"
    },
    {
      "stem": "一個不透明袋子裡有 3 顆紅球、5 顆白球、2 顆藍球，大小材質都相同。從袋中隨機抽出 1 顆，抽到的「不是白球」的機率為何？",
      "options": [
        "1/2",
        "3/10",
        "1/5",
        "7/10"
      ],
      "answer": 0,
      "topic": "統計與機率",
      "level": "易",
      "explain": "共 3 ＋ 5 ＋ 2 ＝ 10 顆，不是白球的有 3 ＋ 2 ＝ 5 顆，機率 ＝ 5/10 ＝ 1/2。也可用 1 − 白球機率 ＝ 1 − 5/10 ＝ 1/2。(B) 只算了紅球，(C) 只算了藍球。"
    },
    {
      "stem": "坐標平面上，一直線通過 (1, 3) 與 (3, −1) 兩點，則此直線與 y 軸的交點坐標為何？",
      "options": [
        "(0, 5)",
        "(0, 4)",
        "(0, −5)",
        "(0, 7)"
      ],
      "answer": 0,
      "topic": "函數",
      "level": "中",
      "explain": "設直線為 y ＝ ax ＋ b，代入兩點：3 ＝ a ＋ b，−1 ＝ 3a ＋ b。相減得 −4 ＝ 2a，a ＝ −2，再代回得 b ＝ 5。所以直線 y ＝ −2x ＋ 5，與 y 軸交於 (0, 5)。驗算 (3, −1)：−6 ＋ 5 ＝ −1。"
    },
    {
      "stem": "小翔查看比例尺為 1 : 25000 的地圖，學校附近一座公園在地圖上的面積是 8 平方公分。這座公園的實際面積大約是多少平方公里？",
      "options": [
        "0.02 平方公里",
        "0.2 平方公里",
        "0.5 平方公里",
        "2 平方公里"
      ],
      "answer": 2,
      "topic": "數與量",
      "level": "中",
      "explain": "長度放大 25000 倍，面積放大 25000<sup>2</sup> 倍。實際面積 ＝ 8 × 25000<sup>2</sup> ＝ 8 × 625000000 ＝ 5000000000 平方公分。1 平方公里 ＝ 100000<sup>2</sup> ＝ 10<sup>10</sup> 平方公分，所以是 5 × 10<sup>9</sup> ÷ 10<sup>10</sup> ＝ 0.5 平方公里。只乘 25000（忘記平方）會得到極小的錯誤值。"
    },
    {
      "stem": "學校禮堂的座位由前往後排列，第 1 排有 18 個座位，之後每一排都比前一排多 2 個座位，共有 20 排。禮堂共有多少個座位？",
      "options": [
        "680 個",
        "700 個",
        "720 個",
        "740 個"
      ],
      "answer": 3,
      "topic": "代數",
      "level": "中",
      "explain": "等差數列 a<sub>1</sub> ＝ 18、d ＝ 2、n ＝ 20。第 20 排 a<sub>20</sub> ＝ 18 ＋ 19 × 2 ＝ 56。總和 S ＝ 20 × (18 ＋ 56) / 2 ＝ 10 × 74 ＝ 740。若誤把第 20 排算成 18 ＋ 20 × 2 ＝ 58，會得到 760。"
    },
    {
      "stem": "一支長 2.5 公尺的梯子斜靠在垂直的牆上，梯腳距離牆角 0.7 公尺。若梯腳沿地面向外滑動，使梯腳距離牆角變為 1.5 公尺，則梯子頂端沿牆面下降了多少公尺？",
      "fig": "<svg viewBox=\"0 0 240 230\" width=\"240\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"20\" y1=\"190\" x2=\"220\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"40\" y1=\"46\" x2=\"82\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/><line x1=\"40\" y1=\"70\" x2=\"130\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" fill=\"none\"/><text x=\"52\" y=\"62\" font-size=\"12\" fill=\"currentColor\">2.5 m</text><text x=\"61\" y=\"204\" font-size=\"11\" fill=\"currentColor\" text-anchor=\"middle\">0.7 m</text><text x=\"108\" y=\"150\" font-size=\"11\" fill=\"currentColor\">滑動後</text><text x=\"10\" y=\"50\" font-size=\"11\" fill=\"currentColor\">牆</text><text x=\"196\" y=\"184\" font-size=\"11\" fill=\"currentColor\">地面</text><line x1=\"40\" y1=\"212\" x2=\"130\" y2=\"212\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"40\" y1=\"208\" x2=\"40\" y2=\"216\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"130\" y1=\"208\" x2=\"130\" y2=\"216\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"85\" y=\"226\" font-size=\"11\" fill=\"currentColor\" text-anchor=\"middle\">1.5 m（滑動後）</text></svg>",
      "options": [
        "0.3 公尺",
        "0.4 公尺",
        "0.5 公尺",
        "0.8 公尺"
      ],
      "answer": 1,
      "topic": "幾何",
      "level": "中",
      "explain": "原本頂端高度 ＝ √(2.5<sup>2</sup> − 0.7<sup>2</sup>) ＝ √(6.25 − 0.49) ＝ √5.76 ＝ 2.4。滑動後高度 ＝ √(2.5<sup>2</sup> − 1.5<sup>2</sup>) ＝ √(6.25 − 2.25) ＝ √4 ＝ 2。下降 2.4 − 2 ＝ 0.4 公尺。(D) 0.8 是梯腳滑動的距離，不是頂端下降的距離。"
    },
    {
      "stem": "某班 11 位同學記錄一週的課外閱讀時數（小時）如下：<br>8、3、12、5、2、9、6、3、8、4、7<br>這組資料的四分位距（Q<sub>3</sub> − Q<sub>1</sub>）為多少小時？",
      "options": [
        "4 小時",
        "5 小時",
        "6 小時",
        "10 小時"
      ],
      "answer": 1,
      "topic": "統計與機率",
      "level": "中",
      "explain": "由小到大排列：2、3、3、4、5、6、7、8、8、9、12。中位數 Q<sub>2</sub> 是第 6 個數 6。前半部 2、3、3、4、5 的中位數 Q<sub>1</sub> ＝ 3；後半部 7、8、8、9、12 的中位數 Q<sub>3</sub> ＝ 8。四分位距 ＝ 8 − 3 ＝ 5。(D) 10 是全距 12 − 2。"
    },
    {
      "stem": "關於二次函數 y ＝ −2(x − 3)<sup>2</sup> ＋ 8 的圖形，下列敘述何者正確？",
      "options": [
        "對稱軸為 x ＝ 3",
        "頂點坐標為 (−3, 8)",
        "圖形開口向上",
        "圖形與 x 軸沒有交點"
      ],
      "answer": 0,
      "topic": "函數",
      "level": "中",
      "explain": "a ＝ −2 ＜ 0，開口向下，(C) 錯。頂點 (3, 8)，(B) 錯。對稱軸 x ＝ 3，(A) 對。令 y ＝ 0：(x − 3)<sup>2</sup> ＝ 4，x ＝ 1 或 5，與 x 軸有兩個交點，(D) 錯。"
    },
    {
      "stem": "如圖，A、B、C、D 四點依序在圓 O 上，且 <span class='seg'>AB</span> 為圓 O 的直徑。若 ∠BAC ＝ 28°，則 ∠ADC 的度數為何？",
      "fig": "<svg viewBox=\"0 0 260 218\" width=\"260\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"130\" cy=\"120\" r=\"90\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"120\" x2=\"220\" y2=\"120\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"120\" x2=\"180.3\" y2=\"45.4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"180.3\" y1=\"45.4\" x2=\"72.1\" y2=\"51.1\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"72.1\" y1=\"51.1\" x2=\"40\" y2=\"120\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"120\" x2=\"180.3\" y2=\"45.4\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"130\" cy=\"120\" r=\"2\" fill=\"currentColor\"/><text x=\"126\" y=\"136\" font-size=\"12\" fill=\"currentColor\">O</text><text x=\"24\" y=\"124\" font-size=\"13\" fill=\"currentColor\">A</text><text x=\"226\" y=\"124\" font-size=\"13\" fill=\"currentColor\">B</text><text x=\"184\" y=\"40\" font-size=\"13\" fill=\"currentColor\">C</text><text x=\"60\" y=\"46\" font-size=\"13\" fill=\"currentColor\">D</text><path d=\"M 66 120 A 26 26 0 0 0 63 107.8\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"1\"/><text x=\"71\" y=\"116\" font-size=\"10\" fill=\"currentColor\">28°</text></svg>",
      "options": [
        "62°",
        "128°",
        "152°",
        "118°"
      ],
      "answer": 3,
      "topic": "幾何",
      "level": "中",
      "explain": "<span class='seg'>AB</span> 為直徑，所以 ∠ACB ＝ 90°。△ABC 中 ∠ABC ＝ 180° − 90° − 28° ＝ 62°。ABCD 是圓內接四邊形，對角互補：∠ADC ＝ 180° − 62° ＝ 118°。(A) 62° 是 ∠ABC 本身。"
    },
    {
      "stem": "晚上，一盞路燈的燈泡距離地面 6 公尺。身高 1.5 公尺的小安站在距離燈柱底部 9 公尺的地方，燈光照出小安在地面上的影子。小安的影子長多少公尺？",
      "fig": "<svg viewBox=\"0 0 260 212\" width=\"260\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"10\" y1=\"190\" x2=\"250\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"20\" y1=\"82\" x2=\"20\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"2.5\"/><circle cx=\"20\" cy=\"82\" r=\"4\" stroke=\"currentColor\" fill=\"none\"/><line x1=\"182\" y1=\"163\" x2=\"182\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"2.5\"/><line x1=\"20\" y1=\"82\" x2=\"236\" y2=\"190\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"4 3\" fill=\"none\"/><text x=\"26\" y=\"140\" font-size=\"11\" fill=\"currentColor\">6 m</text><text x=\"150\" y=\"180\" font-size=\"11\" fill=\"currentColor\">1.5 m</text><text x=\"92\" y=\"206\" font-size=\"11\" fill=\"currentColor\">9 m</text><text x=\"198\" y=\"206\" font-size=\"11\" fill=\"currentColor\">影子</text><text x=\"20\" y=\"74\" font-size=\"11\" fill=\"currentColor\">路燈</text><line x1=\"182\" y1=\"190\" x2=\"182\" y2=\"198\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"236\" y1=\"190\" x2=\"236\" y2=\"198\" stroke=\"currentColor\" stroke-width=\"1\"/><line x1=\"20\" y1=\"190\" x2=\"20\" y2=\"198\" stroke=\"currentColor\" stroke-width=\"1\"/></svg>",
      "options": [
        "3 公尺",
        "3.6 公尺",
        "4.5 公尺",
        "6 公尺"
      ],
      "answer": 0,
      "topic": "幾何",
      "level": "中",
      "explain": "設影長 s 公尺。人與影子形成的小三角形和路燈形成的大三角形相似：1.5 / 6 ＝ s / (9 ＋ s)。6s ＝ 1.5(9 ＋ s)，6s ＝ 13.5 ＋ 1.5s，4.5s ＝ 13.5，s ＝ 3。若把大三角形的底只寫成 9，會得到 2.25 的錯誤答案。"
    },
    {
      "stem": "直角三角形 ABC 中，∠C ＝ 90°，<span class='seg'>AC</span> ＝ 6、<span class='seg'>BC</span> ＝ 8。若 O 為 △ABC 的外心、G 為 △ABC 的重心，則 <span class='seg'>OG</span> 的長度為何？",
      "options": [
        "1",
        "4/3",
        "5/3",
        "5/2"
      ],
      "answer": 2,
      "topic": "幾何",
      "level": "中",
      "explain": "斜邊 <span class='seg'>AB</span> ＝ √(6<sup>2</sup> ＋ 8<sup>2</sup>) ＝ 10。直角三角形的外心 O 在斜邊中點，所以 <span class='seg'>CO</span> 是斜邊上的中線，長 ＝ 10 ÷ 2 ＝ 5。重心 G 在中線 <span class='seg'>CO</span> 上，且 <span class='seg'>CG</span> : <span class='seg'>GO</span> ＝ 2 : 1，所以 <span class='seg'>OG</span> ＝ 5 × 1/3 ＝ 5/3。"
    },
    {
      "stem": "同時投擲兩顆公正的骰子，兩顆骰子的點數和為質數的機率為何？",
      "options": [
        "1/4",
        "1/3",
        "7/18",
        "5/12"
      ],
      "answer": 3,
      "topic": "統計與機率",
      "level": "中",
      "explain": "共 36 種結果。點數和可能的質數：2（1 種）、3（2 種）、5（4 種）、7（6 種）、11（2 種），合計 15 種。機率 ＝ 15/36 ＝ 5/12。漏算順序（例如把 (1,2)、(2,1) 當同一種）就會算錯。"
    },
    {
      "stem": "社區有一塊長 20 公尺、寬 12 公尺的長方形空地，要在中間鋪一條橫向和一條直向、寬度相同的十字形步道，其餘部分種花。若種花的面積是 180 平方公尺，則步道寬多少公尺？",
      "options": [
        "1 公尺",
        "2 公尺",
        "2.5 公尺",
        "3 公尺"
      ],
      "answer": 1,
      "topic": "代數",
      "level": "中",
      "explain": "把步道「推到邊邊」，種花區合起來是 (20 − x) × (12 − x) 的長方形。(20 − x)(12 − x) ＝ 180 → x<sup>2</sup> − 32x ＋ 240 ＝ 180 → x<sup>2</sup> − 32x ＋ 60 ＝ 0 → (x − 2)(x − 30) ＝ 0。x ＝ 30 比空地寬還大，不合，所以 x ＝ 2。驗算：18 × 10 ＝ 180。"
    },
    {
      "stem": "一張厚度 0.1 毫米的紙，每對折一次厚度就變為原來的 2 倍。至少要對折幾次，紙的總厚度才會超過 10 公分？",
      "options": [
        "8 次",
        "9 次",
        "10 次",
        "11 次"
      ],
      "answer": 2,
      "topic": "代數",
      "level": "中",
      "explain": "10 公分 ＝ 100 毫米。對折 n 次厚度 ＝ 0.1 × 2<sup>n</sup> 毫米，需 0.1 × 2<sup>n</sup> ＞ 100，即 2<sup>n</sup> ＞ 1000。2<sup>9</sup> ＝ 512（厚 51.2 毫米，不夠），2<sup>10</sup> ＝ 1024（厚 102.4 毫米，超過），所以至少 10 次。"
    },
    {
      "stem": "△ABC 中，<span class='seg'>AB</span> ＝ 6、<span class='seg'>AC</span> ＝ 9、<span class='seg'>BC</span> ＝ 10。小真依下列步驟作圖：<br>(1) 以 A 為圓心、適當長為半徑畫弧，分別交 <span class='seg'>AB</span>、<span class='seg'>AC</span> 於 D、E 兩點。<br>(2) 分別以 D、E 為圓心、相同的適當長為半徑畫弧，兩弧交於 F 點（F 在 ∠BAC 內部）。<br>(3) 畫直線 AF，交 <span class='seg'>BC</span> 於 P 點。<br>則 <span class='seg'>BP</span> 的長度為何？",
      "options": [
        "4",
        "4.5",
        "5",
        "6"
      ],
      "answer": 0,
      "topic": "幾何",
      "level": "難",
      "explain": "步驟 (1)–(3) 是角平分線作圖，<span class='seg'>AP</span> 平分 ∠BAC。由三角形內角平分線性質：<span class='seg'>BP</span> : <span class='seg'>PC</span> ＝ <span class='seg'>AB</span> : <span class='seg'>AC</span> ＝ 6 : 9 ＝ 2 : 3。（沒學過這個性質也能推：角平分線上的點 P 到 <span class='seg'>AB</span>、<span class='seg'>AC</span> 等距，所以 △ABP 和 △ACP 的面積比＝<span class='seg'>AB</span> : <span class='seg'>AC</span>；兩個三角形又同高（以 <span class='seg'>BP</span>、<span class='seg'>PC</span> 為底），面積比也＝<span class='seg'>BP</span> : <span class='seg'>PC</span>。）<span class='seg'>BP</span> ＝ 10 × 2/5 ＝ 4。(C) 5 是誤以為 P 是 <span class='seg'>BC</span> 中點（那是中線，不是角平分線）。"
    },
    {
      "stem": "公園噴泉的水柱可視為拋物線的一部分。以噴頭所在位置的地面為原點，水平距離 x 公尺時，水柱距地面的高度 y 公尺滿足 y ＝ −(1/2)x<sup>2</sup> ＋ 2x ＋ 1.5（x ≥ 0）。水柱落到地面的位置，與噴頭的水平距離是多少公尺？",
      "options": [
        "4 公尺",
        "(2 ＋ √3) 公尺",
        "(3 ＋ √2) 公尺",
        "(2 ＋ √7) 公尺"
      ],
      "answer": 3,
      "topic": "函數",
      "level": "難",
      "explain": "令 y ＝ 0：−(1/2)x<sup>2</sup> ＋ 2x ＋ 1.5 ＝ 0，兩邊乘 −2：x<sup>2</sup> − 4x − 3 ＝ 0。公式解 x ＝ [4 ± √(16 ＋ 12)] / 2 ＝ 2 ± √7。x ≥ 0，取 x ＝ 2 ＋ √7（約 4.65 公尺）。另外，配方得 y ＝ −(1/2)(x − 2)<sup>2</sup> ＋ 3.5，最高點離地 3.5 公尺，可用來檢查。"
    },
    {
      "stem": "如圖，圓 O 的半徑為 5，P 為圓外一點，<span class='seg'>PO</span> ＝ 13。過 P 作圓 O 的兩條切線，切點分別為 A、B。四邊形 PAOB 的面積為何？",
      "fig": "<svg viewBox=\"0 0 250 220\" width=\"250\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"90\" cy=\"110\" r=\"50\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"1.5\"/><line x1=\"90\" y1=\"110\" x2=\"220\" y2=\"110\" stroke=\"currentColor\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"220\" y1=\"110\" x2=\"109.2\" y2=\"63.8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"110\" x2=\"109.2\" y2=\"156.2\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"90\" y1=\"110\" x2=\"109.2\" y2=\"63.8\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"90\" y1=\"110\" x2=\"109.2\" y2=\"156.2\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"90\" cy=\"110\" r=\"2\" fill=\"currentColor\"/><text x=\"74\" y=\"114\" font-size=\"13\" fill=\"currentColor\">O</text><text x=\"226\" y=\"114\" font-size=\"13\" fill=\"currentColor\">P</text><text x=\"102\" y=\"56\" font-size=\"13\" fill=\"currentColor\">A</text><text x=\"102\" y=\"174\" font-size=\"13\" fill=\"currentColor\">B</text><text x=\"84\" y=\"86\" font-size=\"11\" fill=\"currentColor\">5</text><text x=\"150\" y=\"124\" font-size=\"11\" fill=\"currentColor\">13</text></svg>",
      "options": [
        "30",
        "60",
        "65",
        "120"
      ],
      "answer": 1,
      "topic": "幾何",
      "level": "難",
      "explain": "切線垂直於過切點的半徑，∠OAP ＝ 90°。<span class='seg'>PA</span> ＝ √(13<sup>2</sup> − 5<sup>2</sup>) ＝ √144 ＝ 12。△OAP 面積 ＝ (1/2) × 5 × 12 ＝ 30，△OBP 與它全等（RHS），所以四邊形 PAOB 面積 ＝ 2 × 30 ＝ 60。(A) 只算了一個三角形；(C) 誤用 (1/2) × 5 × 13 × 2。"
    },
    {
      "passage": "p1",
      "stem": "若小美選擇甲方案，則她 3 月份需付的費用是多少元？",
      "options": [
        "449 元",
        "399 元",
        "499 元",
        "549 元"
      ],
      "answer": 0,
      "topic": "函數",
      "level": "中",
      "explain": "3 月用 8 GB，超過內含 5 GB 的部分是 8 − 5 ＝ 3 GB，加收 3 × 50 ＝ 150 元。費用 ＝ 299 ＋ 150 ＝ 449 元。若把 8 GB 全部乘 50 再加月租，就會算錯。"
    },
    {
      "passage": "p1",
      "stem": "若小美這 6 個月都用同一種方案，比較甲、乙兩方案 6 個月的總費用，下列敘述何者正確？",
      "options": [
        "甲方案比乙方案少付 100 元",
        "乙方案比甲方案少付 100 元",
        "兩種方案的總費用相同",
        "甲方案比乙方案少付 500 元"
      ],
      "answer": 2,
      "topic": "函數",
      "level": "難",
      "explain": "甲方案每月費用 ＝ 299 ＋ 50 × (流量 − 5)：1 月 349、2 月 599、3 月 449、4 月 549、5 月 649、6 月 399，總和 ＝ 2994 元。乙方案 ＝ 499 × 6 ＝ 2994 元。兩者相同。<br>快速法：6 個月超出流量共 1 ＋ 6 ＋ 3 ＋ 5 ＋ 7 ＋ 2 ＝ 24 GB，甲 ＝ 299 × 6 ＋ 24 × 50 ＝ 1794 ＋ 1200 ＝ 2994。"
    }
  ],
  "open": [
    {
      "stem": "校慶晚會的走廊掛了三串燈：紅燈每 12 秒閃一次、藍燈每 18 秒閃一次、綠燈每 30 秒閃一次。晚上 7:00:00 三串燈恰好同時閃了一次。<br>(1) 小翊說：「12 × 18 × 30 ＝ 6480，所以每隔 6480 秒三串燈才會再同時閃一次。」他的說法正確嗎？請說明理由。<br>(2) 從 7:00:00 到 7:30:00（含頭尾兩個時刻），三串燈同時閃了幾次？請寫出你的解題過程。",
      "rubric": [
        "3 分：(1) 正確判斷小翊錯誤，並說明應找最小公倍數 180 秒（6480 只是公倍數，不是最小）；(2) 正確算出 11 次，且過程完整。",
        "2 分：求出最小公倍數 180 秒（3 分鐘），但 (1) 理由說明不完整，或 (2) 計數錯誤（例如忘了算 7:00:00 那一次而寫 10 次）。",
        "1 分：知道要找 12、18、30 的公倍數或列出部分同時閃的時刻，但未能正確求出最小公倍數或後續推理有誤。",
        "0 分：空白、只寫答案沒有過程，或解法與題意無關。"
      ],
      "sample": "(1) 不正確。三串燈同時閃的時間間隔必須是 12、18、30 的公倍數，而「再一次」同時閃要找最小的公倍數。12 ＝ 2<sup>2</sup> × 3、18 ＝ 2 × 3<sup>2</sup>、30 ＝ 2 × 3 × 5，最小公倍數 ＝ 2<sup>2</sup> × 3<sup>2</sup> × 5 ＝ 180 秒。6480 是公倍數但不是最小的（6480 ＝ 180 × 36），所以小翊說錯了，其實每 180 秒（3 分鐘）就會同時閃一次。<br>(2) 同時閃的時刻為 7:00、7:03、7:06、…、7:30，也就是 0、3、6、…、30 分。30 ÷ 3 ＝ 10，含 7:00 那一次共 10 ＋ 1 ＝ 11 次。"
    },
    {
      "stem": "如圖，ABCD 為平行四邊形，E 為 <span class='seg'>AD</span> 的中點。連接 <span class='seg'>BE</span> 並延長，與 <span class='seg'>CD</span> 的延長線交於 F 點。<br>(1) 請說明 <span class='seg'>DF</span> ＝ <span class='seg'>CD</span> 的理由。<br>(2) 若平行四邊形 ABCD 的面積為 48 平方公分，求 △BCF 的面積，並寫出理由。",
      "fig": "<svg viewBox=\"0 0 260 220\" width=\"260\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"70,110 40,200 180,200 210,110\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"200\" x2=\"240\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"210\" y1=\"110\" x2=\"240\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><circle cx=\"140\" cy=\"110\" r=\"2\" fill=\"currentColor\"/><text x=\"56\" y=\"106\" font-size=\"13\" fill=\"currentColor\">A</text><text x=\"26\" y=\"212\" font-size=\"13\" fill=\"currentColor\">B</text><text x=\"182\" y=\"214\" font-size=\"13\" fill=\"currentColor\">C</text><text x=\"216\" y=\"116\" font-size=\"13\" fill=\"currentColor\">D</text><text x=\"132\" y=\"104\" font-size=\"13\" fill=\"currentColor\">E</text><text x=\"244\" y=\"22\" font-size=\"13\" fill=\"currentColor\">F</text></svg>",
      "rubric": [
        "3 分：(1) 用全等（ASA 或 AAS）正確說明 △ABE <span class='cong'>≅</span> △DFE，得 <span class='seg'>DF</span> ＝ <span class='seg'>AB</span> ＝ <span class='seg'>CD</span>；(2) 正確求出 △BCF 面積 48 平方公分且理由完整。",
        "2 分：(1) 全等說明正確但 (2) 面積推理有誤或未說明；或 (1) 理由不完整但 (2) 用 <span class='seg'>CF</span> ＝ <span style='white-space:nowrap'>2<span class='seg'>CD</span></span> 正確求出 48。",
        "1 分：能指出 <span class='seg'>AB</span> ∥ <span class='seg'>CF</span> 的內錯角相等、對頂角相等或 <span class='seg'>AE</span> ＝ <span class='seg'>DE</span> 等部分條件，但無法完成全等或面積推論。",
        "0 分：空白、只寫答案，或理由錯誤。"
      ],
      "sample": "(1) 因為 ABCD 是平行四邊形，<span class='seg'>AB</span> ∥ <span class='seg'>CD</span>，所以 <span class='seg'>AB</span> ∥ <span class='seg'>CF</span>。在 △ABE 與 △DFE 中：<span class='seg'>AE</span> ＝ <span class='seg'>DE</span>（E 為 <span class='seg'>AD</span> 中點）；∠AEB ＝ ∠DEF（對頂角）；∠BAE ＝ ∠FDE（<span class='seg'>AB</span> ∥ <span class='seg'>CF</span> 的內錯角）。由 ASA 全等，△ABE <span class='cong'>≅</span> △DFE，所以 <span class='seg'>DF</span> ＝ <span class='seg'>AB</span>。又平行四邊形對邊相等，<span class='seg'>AB</span> ＝ <span class='seg'>CD</span>，故 <span class='seg'>DF</span> ＝ <span class='seg'>CD</span>。<br>(2) 由 (1)，<span class='seg'>CF</span> ＝ <span class='seg'>CD</span> ＋ <span class='seg'>DF</span> ＝ <span style='white-space:nowrap'>2<span class='seg'>CD</span></span>。設平行四邊形以 <span class='seg'>CD</span> 為底的高為 h，則 <span class='seg'>CD</span> × h ＝ 48。△BCF 以 <span class='seg'>CF</span> 為底，B 到直線 CF 的距離也是 h，所以 △BCF 面積 ＝ (1/2) × <span style='white-space:nowrap'>2<span class='seg'>CD</span></span> × h ＝ <span class='seg'>CD</span> × h ＝ 48 平方公分。"
    }
  ]
};
