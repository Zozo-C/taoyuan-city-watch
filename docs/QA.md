# QA 基準

v28 clean package 建立時：
- 網站內容與 v27 完全相同；v28 只整理專案包。
- `source/` 與 `scripts/` 從 v27 原樣複製。
- 根目錄 standalone `index.html` 從 v27 原樣複製。
- 所有 source JavaScript 重新做語法檢查。
- build 重新執行後，產物需與基準 `index.html` 一致。

日常修改後至少檢查：
1. 目標 route 手機／桌機。
2. 頁內錨點。
3. 手機收合與直接 hash 進入章節。
4. 重複 ID。
5. JS console/runtime error。
6. 已鎖定頁面是否被非預期修改。
