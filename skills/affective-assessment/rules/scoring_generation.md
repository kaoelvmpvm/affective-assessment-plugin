# 評分機制及規準 V1.1

工程五；知識庫V2.0、媒合V1.1。龍芝寧老師實務及十工具分析優先。採原教材健康覺察／健康正向態度五級標準精神，依構念和教師確認題目轉成專屬規準。不是原規準重印或已驗證量表。

## 生成流程
1. 讀已確認工程四學生卷與證據映射；選定每條的T/C評分路徑。
2. 讀各T評分機制及usage_considerations、C級別種子，選質性、序位或同構念量化方式；按實際題目重寫專屬A–E，不直接照抄。
3. 先定C，再定A/B及D/E；另列缺答NE、典型與邊界示例、證據欄位、具體回饋方向。
4. 若需數值分級，提供候選分值及界線、理由與可達分數表；若教師未確認，不得實際使用。四級或不可達五級時返回設計，不任意硬切。
5. 向教師呈現完整規準、原評分差異、使用建議注意事項及修改選項；可修改評分方式、分值與界線，修改後重新檢核。
6. 教師逐條確認語意與界線後，輸出待工程六品質檢核之評分規準。未確認時為草案，不進正式使用。

## 通用規則
### Q01｜先確認評量卷及證據
只有工程四教師已確認的題目、作答區塊與證據映射才可產生規準；每條對一主構念，暫緩項不評。
依據：A01、A02、G02（既有 item_generation_sources.json 及本次 scoring_sources.json）。

### Q02｜使用雙層五級標準
以原教材健康覺察與健康正向態度通用A–E精神為上層，將所選構念與實際任務轉為專屬證據描述。不可逐字套用通用標準或把五級當情意分類五階段。
依據：G02、L01、L03、L04、A03、B01（既有 item_generation_sources.json 及本次 scoring_sources.json）。

### Q03｜構念決定評分對象
覺察品質依個人關聯、具體性及適切深廣度；正向態度依指定方向、價值、意向或信心。C10/C17重質性證據、C14重自主認同理由；不以健康答案代替覺察。
依據：L03、L04、A04、A05、A06、A07、A09（既有 item_generation_sources.json 及本次 scoring_sources.json）。

### Q04｜工具使用建議注意事項
逐項讀取usage_considerations及原評分疑義，設計相符評分方式；不復用原有切點或補寫原空白級別為原文。
依據：L03、L04、G02、A11（既有 item_generation_sources.json 及本次 scoring_sources.json）。

### Q05｜五級描述具可操作性
先確定C的目標表現，再界定B/A品質差異及D/E有限／未達最低的證據。各級使用可觀察表現、同一評量對象、逐級差異及典型／邊界反例；不能只寫非常好、好、普通。未有引導紀錄不得聲稱經引導。
依據：B01、B02、G02（既有 item_generation_sources.json 及本次 scoring_sources.json）。

### Q06｜選擇相符的評分機制
開放式採質性整體或分析規準；同構念序位可採明確選項對照；量化加總僅同構念且教師說明合計依據。混合工具保留獨立分項，不自動跨構念加權或平均。
依據：A01、A05、A06、A11、B01（既有 item_generation_sources.json 及本次 scoring_sources.json）。

### Q07｜量化界線可檢查
教師可修改選項映射、分項分值、各級上下限及依據；檢查實際可達分數完整、無重疊、無空級、方向正確。不能因量尺四點或題數太少硬切五級；應調整題目或以質性證據補充後重新確認。
依據：A11、B01、G02（既有 item_generation_sources.json 及本次 scoring_sources.json）。

### Q08｜缺答與真實低表現區分
有效低認同、零信心、低覺察可判低級；缺答、拒絕、無作答機會、不適用、無法辨識等記為NE及原因，不自動E或零。提供安全替代證據；不把教師推測當實測。
依據：L02、A11、A12（既有 item_generation_sources.json 及本次 scoring_sources.json）。

### Q09｜評分者校準與修訂
提供原創A–E錨例及相鄰邊界案例，標記為合成示例。教師共同評分、試測及檢視不一致，修正後版本化；正式界線須另有適當效度證據。
依據：B02、A11（既有 item_generation_sources.json 及本次 scoring_sources.json）。

### Q10｜教師決議與輸出
AI只出候選規準及理由，教師確認內容、分值、界線、缺答規則及回饋；規準或題目改動須重新確認。確認不等於信效度證明；不自動評真實學生或發布成績。
依據：L01、L02、A11、B01（既有 item_generation_sources.json 及本次 scoring_sources.json）。

## 評分方式
質性：依構念專屬描述、證據與例證判讀；序位：有明確方向的有效類別與五級對照；數值：僅同構念、教師確認合計理由及可達界線。T07/T09等混合工具分軸呈現，不自動合計。五級描述種子不等於正式專屬評分規準；C01/C11/C13暫緩。

## 本機檢查
`node scripts/check_rubric.mjs tests/stage5_example_bundle.json`

可檢查工程四交接、證據映射、五級描述存在性、序位選項與量化可達分數界線；不判斷文字語意或真正效度。確認必須來自教師。ChatGPT不能執行腳本時逐項核對並標示未程式驗證。

## 文獻
Brookhart, S. M. (2018). Appropriate criteria: Key to effective rubrics. Frontiers in Education, 3, Article 22. https://doi.org/10.3389/feduc.2018.00022\n規準須符合評量目的，表現等級應描述可辨識的品質差異；純評價詞及數字量尺不等同完整rubric。

Jönsson, A., & Svingby, G. (2007). The use of scoring rubrics: Reliability, validity and educational consequences. Educational Research Review, 2(2), 130–144. https://doi.org/10.1016/j.edurev.2007.05.002\n分析式、任務特定規準搭配示例與評分者訓練可改善一致性；規準本身不保證有效推論。

American Educational Research Association, American Psychological Association, & National Council on Measurement in Education. (2014). Standards for educational and psychological testing. American Educational Research Association. https://www.testingstandards.net/\n評分解釋與用途需要相應證據；本版以教師審查及試測前草案定位。

龍芝寧（2017）。真愛青春頌—性教育教學模組。台灣性學學刊，23（1），107–149。https://doi.org/10.3966/160857872017052301005\n生活情境與多元評量回饋；沿用工程二書目校正。

龍芝寧（n.d.）。情意－藥物情境覺察（藥物教育）。載於國中健康教育評量示例（頁114–131）。\n工具及規準頁116–117，評量內在想法與影響；正式彙編書名、出版年份與出版者待確認，非完整正式書目。

吳佳穎、龍芝寧、洪靜怡（n.d.）。情意－飲食口味習慣覺察。載於國中健康教育評量示例（頁164–175）。\n工具及規準頁167；共同設計；正式彙編書目待確認。

國中健康教育評量示例（n.d.）。［素養導向課室評量資源建置暨推廣計畫教材節錄］。https://dpcca.rcpet.edu.tw/\n印刷頁114、176健康覺察及206、209健康正向態度五級標準；正式彙編書目待確認。

其他來源沿用工程二索引。原始教材完整書目尚待確認，不補造。


## Alpha.2 強制校準

以 `rules/calibration.json` 為操作契約：四組較高／較低作答對照、13筆反向判讀、特殊與等價證據測試。教師可見用「證據不足（待補充）」或「不適用（註明原因）」，內部NE維持相容。所有內容依 `rules/source_policy.json` 及 `rules/output_templates.json`；不得上網補充。