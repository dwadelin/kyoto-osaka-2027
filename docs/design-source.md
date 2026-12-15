# 網站設計移植來源

依照使用者指定，將 [yclamd/ko](https://github.com/yclamd/ko) 與其[公開網站](https://yclamd.github.io/ko/)的設計移植至本 repo。

- 現行插畫來源版本：[fab637df9a29b23915ef1e3a42e6fa21f9691df8](https://github.com/yclamd/ko/commit/fab637df9a29b23915ef1e3a42e6fa21f9691df8)
- 首次整體移植版本：[2fd6c140ba1d08555ec5ee45dd057b8c82e0dd7f](https://github.com/yclamd/ko/commit/2fd6c140ba1d08555ec5ee45dd057b8c82e0dd7f)
- 移植日期：2026-12-15
- 移植檔案：`index.html`、`src/map-art.js`、`src/map.js`、`src/app.js`、`src/style.css`、`src/data.js`，以及對應的地圖色彩測試。
- 實際取得的參考網站 HTML 與此版本的 `index.html` 相同。

這次移植採用來源 repo 的完整 SVG 日式地圖、兩家七人插畫、每日顏色圖例，以及同色的景點標記、交通路線與交通卡片。原水彩點陣圖已從網站資產移除，歷史版本仍可由 Git 紀錄取得。

來源版本與本專案的航班、住宿、成員、景點、路線與行程資料一致；資料檔唯一差異是移除原本每條路線的固定 `color` 欄位，改依天數使用同一套顏色。原有實景照片、繁體中文照片署名與授權資訊、日期標籤排版、私密資料排除設定和部署工作流程保留。

本專案網址仍為 https://dwadelin.github.io/kyoto-osaka-2027/ ，Git remote 與 GitHub Pages 設定未改為參考 repo。

## 插畫後續同步

2026-12-15 再次依使用者指定同步至 `ec82f8cd49c17c7341419e26b695bf646493baa1`。來源差異僅有 `src/map-art.js`：更新爸爸與男孩的瀏海、媽媽的馬尾與頭髮前後圖層。此檔直接取自上游，其他網站程式及旅遊資料沒有修改。

2026-12-15 再次同步至 `fab637df9a29b23915ef1e3a42e6fa21f9691df8`。完整複製這次上游變更的 `src/map-art.js`、`src/data.js`、`src/map-layout.js`、`src/map.js`、`src/style.css`，涵蓋市區與田野配置、河川與道路銜接、景點與路線座標、人物縮放及標籤位置。資料檔修改僅涉及地圖座標、路徑及人物插畫配置，航班、住宿與行程資訊維持原內容。
