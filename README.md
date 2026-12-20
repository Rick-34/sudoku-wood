# 數獨 Pro 木質版

每日挑戰依本機日期開啟同一盤中等題，能用原有題號分享。智慧筆記重算所有空格的合法候選，支援一次復原。解題教學標示唯一候選及隱性單數，不直接代填。

手機友善的 9×9 數獨，純前端單頁，可「加入主畫面」並離線遊玩。

**線上遊玩：** https://rick-34.github.io/sudoku-wood/

- 三種難度、唯一解出題、筆記模式、復原、提示、檢查錯誤
- 進度自動儲存在各自裝置的瀏覽器（不同手機互不影響）
- 同題挑戰：每局都有題號（例如 `M-482913`，E 簡單／M 中等／H 困難 + 6 位數字），
  相同題號在任何手機都會產生同一盤題目；可分享連結 `…/sudoku-wood/#M-482913` 或手動輸入題號

## 部署
GitHub Pages：Settings → Pages → Source 選 `Deploy from a branch`，Branch 選 `main` / `(root)`。

## 加入主畫面
- iPhone（Safari）：分享 → 加入主畫面
- Android（Chrome）：右上選單 → 加到主畫面 / 安裝應用程式

## 更新版本
修改 `index.html` 後，請把 `sw.js` 的 `CACHE` 版本號 +1（例如 `sudoku-wood-v2`），手機才會抓到新版。

## 協作與開發

本專案由 Rick 與 AI 代理（Claude、Codex）協作改善，規則見 [AGENTS.md](AGENTS.md)：任務以 Issue 開立，AI 開分支提 PR、由另一個 AI 交叉審查，最後由 Rick 合併。

```bash
npm ci
npx playwright install --with-deps chromium
npm test   # 冒煙測試：桌機／iPad／手機
```

## 授權

[MIT License](LICENSE)
