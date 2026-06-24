# 2026時間設計半日工作坊

這是一個活動報名網站，包含三列排版：

1. 活動標題
2. 活動圖片
3. 活動內容 | 報名表單

## Google Sheet 與 Apps Script 設定

1. 建立一個新的 Google Sheet。
2. 開啟 Google Sheet 後，進入「擴充功能」>「Apps Script」。
3. 將本專案的 `apps-script.gs` 內容貼到 Apps Script 編輯器。
4. 按下「部署」>「新增部署作業」。
5. 類型選擇「網頁應用程式」。
6. 執行身分選擇「我」。
7. 存取權選擇「所有人」。
8. 按下「部署」，依照畫面完成 OAuth 驗證。
9. 複製部署後產生的網頁應用程式網址，貼回給 Codex，讓我繼續設定網站並進行驗證與測試。

Apps Script 會操作 Google Sheet 的第一個工作表，並自動建立標題列。電話欄位會設定為文字型態。

## GitHub Pages

Pages 網址：https://tylee-ctrl.github.io/2026workshop/
