# V1.4 手機閱讀測試版｜變更稽核

## 本版目的
僅測試 **K｜居住與住宅負擔** 與 **E｜交通與移動** 的手機閱讀密度。

## 硬性限制
- 不修改研究文案
- 不修改任何數字
- 不修改資料來源
- 不修改年份／市長標示
- 不修改跨任期判斷
- 不修改評分／結論
- 不修改測驗邏輯、GA4 事件或 JavaScript

## 實際修改
只在 `index.html` 新增一段 `@media(max-width:640px)` CSS，且 scope 僅限：
- `body[data-route="housing"]`
- `body[data-route="transport"]`

調整項目：手機標題尺寸、卡片內距、section 間距、純數字摘要卡 2 欄、部分元件間距與圓角。正文內容與正文基準字級未縮小。

## 自動驗證
- 去除 `<style>` / `<script>` 後，V1.3 與 V1.4 的可見文字全文完全一致：**PASS**
- 所有 `<script>` 內容逐段完全一致：**PASS**

V1.3 index SHA256: `59d9cf82fe8124aa450cc8ad35ef2fd529b9b1faad00b8a69c014d585dbad1a0`
V1.4 index SHA256: `94f71cc675e108f748d0afd1a5e22a8709cbb09e5542abeefadb0374f7ee102b`

> SHA256 不同是因為新增 CSS；研究可見文字與 JavaScript 已另行逐項比對一致。
