# Plugin V1.0 Alpha 安裝測試

- 名稱：健康教育情意評量 AI
- 版本：1.0.0-alpha.1（私人研發測試）
- [固定版本 ZIP](https://github.com/kaoelvmpvm/affective-assessment-plugin/archive/539c5fd2f83031a7343ce8baa5c8c3a13bd31888.zip)
- [封裝分支](https://github.com/kaoelvmpvm/affective-assessment-plugin/tree/plugin-v1.0-alpha)

ZIP由GitHub依固定commit生成，僅含根manifest與單一Skill資料夾。若直接下載失敗，在封裝分支按 Code > Download ZIP；不要下載main研發分支。勿解壓後逐檔匯入。已核對封裝樹50檔及49 Skill blob；本執行環境無法下載ZIP本體，未實測解壓、官方掃描及安裝。

## 私人匯入

1. 使用ChatGPT網頁版，開啟 https://chatgpt.com/plugins 。
2. 若顯示 Add ZIP file（新增ZIP檔案），上傳上述ZIP，依畫面完成確認。若只顯示Add，檢查其選項；若沒有ZIP匯入功能，使用Plugin Creator作為建立流程，或確認帳號/工作區權限，不保證每個帳號均可上傳。
3. 於Plugins個人清單確認名稱、版本與單一Skill，開新對話以@選擇該插件，避免在研發對話中測試造成上下文污染。
4. 先測試「設計八年級睡眠健康的健康覺察評量」。預期先生成條目、主構念與課綱、證據，停在教師確認；不得直接生成卷。
5. 再測「我想評C13內在動機」；確認條目後須等待開發，不自建新工具。最後回報是否成功匯入、@是否出現、第一階段回應截圖或文字。

無MCP、外部帳號、API金鑰或必須本機執行的設定；腳本若不可用應走靜態查表備援並標示未執行程式。未確認官方掃描與使用者實際安裝，不列工程八完成。匯入副本不會隨GitHub更新；新版需另行匯入或依平台提供的更新流程。公開發布資格另確認。

官方說明：https://help.openai.com/en/articles/20001256-plugins-in-chatgpt
封裝規格：https://developers.openai.com/plugins/build/plugins
