# 箴言：智慧建造房屋

走進箴言的像素體驗遊戲（HD-2D 風格）。你是一位旅人，走進箴言裡的小城。父親在門口教孩子，智慧在街上呼喊，懶惰人在床上翻身，螞蟻扛著麥子回家。一句箴言，就有一個小小的畫面：長了翅膀的金子、銀網裡的金蘋果、鐵磨鐵的火星、水裡照見的臉，還有七根柱子的房子。每走完一章，項鍊上就亮起一顆珠子，三十一章，三十一顆。經文會隨著畫面逐句亮起。

**開始玩：https://goodlife-techmj.github.io/proverbs/**

![遊戲畫面](cover.jpg)

所有書卷：[聖經目錄](https://goodlife-techmj.github.io/bible/)
前面幾卷：[創世記](https://goodlife-techmj.github.io/genesis/)、[出埃及記](https://goodlife-techmj.github.io/exodus/)、[利未記](https://goodlife-techmj.github.io/leviticus/)、[民數記](https://goodlife-techmj.github.io/numbers/)、[申命記](https://goodlife-techmj.github.io/deuteronomy/)、[約書亞記](https://goodlife-techmj.github.io/joshua/)、[士師記](https://goodlife-techmj.github.io/judges/)、[路得記](https://goodlife-techmj.github.io/ruth/)、[撒母耳記上](https://goodlife-techmj.github.io/1-samuel/)、[撒母耳記下](https://goodlife-techmj.github.io/2-samuel/)、[列王紀上](https://goodlife-techmj.github.io/1-kings/)、[列王紀下](https://goodlife-techmj.github.io/2-kings/)、[歷代志上](https://goodlife-techmj.github.io/1-chronicles/)、[歷代志下](https://goodlife-techmj.github.io/2-chronicles/)、[以斯拉記](https://goodlife-techmj.github.io/ezra/)、[尼希米記](https://goodlife-techmj.github.io/nehemiah/)、[以斯帖記](https://goodlife-techmj.github.io/esther/)、[約伯記](https://goodlife-techmj.github.io/job/)、[詩篇](https://goodlife-techmj.github.io/psalms/)

## 操作

- 手機：在畫面上拖曳
- 電腦：方向鍵或 WASD
- 進度存在自己的瀏覽器裡

## 已經做好的

全卷 31 章、915 節都走得到。

- 第一章「知識的開端」
- 第二章「隱藏的珍寶」
- 第三章「刻在你心版上」
- 第四章「黎明的光」
- 第五章「井裡的活水」
- 第六章「你去察看螞蟻」
- 第七章「從窗戶往外看」
- 第八章「智慧發聲」
- 第九章「兩間房子」
- 第十章「暴風一過」
- 第十一章「公平的法碼」
- 第十二章「一句良言」
- 第十三章「與智慧人同行」
- 第十四章「建立家室」
- 第十五章「回答柔和」
- 第十六章「指引他的腳步」
- 第十七章「喜樂的心」
- 第十八章「堅固臺」
- 第十九章「借給耶和華」
- 第二十章「耶和華的燈」
- 第二十一章「得勝的那一天」
- 第二十二章「當行的道」
- 第二十三章「將你的心歸我」
- 第二十四章「仍必興起」
- 第二十五章「金蘋果」
- 第二十六章「火缺了柴」
- 第二十七章「鐵磨鐵」
- 第二十八章「膽壯像獅子」
- 第二十九章「必得安穩」
- 第三十章「測不透的奇妙」
- 第三十一章「才德的婦人」

## 帶學生讀之前

有幾章寫引誘人的惡人、走錯路的少年人、酒醉，還有管教孩子的話，內容比較沉重。經文照原樣呈現，畫面只看得見影子和東西，不畫傷害人的樣子；這些章開始前也會先提醒。

## 程式怎麼分

- `js/engine.js`、`world.js`、`hero.js`：畫面、地形、旅人
- `js/kit.js`、`stagecraft.js`、`troupe.js`、`actors.js`、`narrate.js`、`visions.js`、`handy.js`：各章共用的舞台零件和說書方式
- `js/proverbstage.js`：地方怎麼擺、話怎麼從嘴裡說出去、兩種人怎麼對照、智慧的房子、項鍊上的三十一顆珠子
- `js/proverbthings.js`：七根柱子、螞蟻、金蘋果、紡線的工具、臼和杵、市場的攤子、窗欞
- `js/shiloh.js`、`philistia.js`、`kingdom.js`、`elah.js`、`wild.js`：約櫃、牛車、人群、巨人、曠野和山洞
- `js/art.js`、`scenery.js`、`props.js`、`wares.js`、`relics.js`、`regalia.js`、`cast.js`、`places.js`：像素圖、器物、人物、地方
- `js/scriptureNN.js`、`js/chNN.js`：每一章的經文和劇本

## 在自己的電腦上執行

不需要安裝或編譯，用任何靜態網頁伺服器打開這個資料夾就可以，例如：

```
python3 -m http.server 8000
```

再用瀏覽器開啟 http://localhost:8000

## 出處與授權

- 經文：FHL和合本，取自[信望愛站](https://bible.fhl.net/index.html)
- 3D 程式庫：[three.js](https://threejs.org/)（MIT）
- 字型：俐方體 11 號（Cubic 11）、思源宋體（Noto Serif CJK TC，SIL OFL 1.1）

授權全文放在 `licenses/`。
