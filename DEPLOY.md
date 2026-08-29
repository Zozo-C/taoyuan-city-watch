# GitHub → Vercel 部署

## 第一次

1. 在 GitHub 建一個新的 repository，例如 `taoyuan-city-watch`。
2. 把這個資料夾內的檔案全部 push 到 repository 根目錄。
3. 在 Vercel 選 `Add New → Project`，Import 該 GitHub repository。
4. Framework Preset 選 `Other`。
5. 不需要 Build Command；Output Directory 保持預設／根目錄。
6. Deploy。

之後每次 push 到 GitHub，Vercel 都會自動產生新部署。

## 建議測試流程

- `main`：目前要給別人看的穩定測試版。
- 新修改可以開 branch / Pull Request；Vercel 會產生 Preview URL。
- 確認沒問題再 merge 到 `main`。

這樣可以把「正在改」和「正在給別人測」的網址分開。
