# 評量品質檢核機制 V1.1

工程六。以已確認的條目、媒合、題目及規準為輸入；延續龍芝寧老師實務觀點與既有理論來源。所有規則為本專案操作化，不宣稱專家審定或信效度。

## 檢核規則

### V01｜版本與決議忠實
工程二條目、工程三媒合、工程四題目與工程五規準的已確認紀錄須完整；改動需回相應階段重確認。
類型：hard；返回工程：2–5；前階段規則：R09、M01、M09、Q01、Q10；來源：L01、L02、A01、A11（見 item_generation_sources.json、scoring_sources.json）。

### V02｜構念、課綱與原矩陣一致
V2.0代碼名稱分類及課綱映射一致；不更改既有◎○△×；全×待開發，無暫緩項題目或評分。
類型：hard；返回工程：2–3；前階段規則：R05、R06、M02、M07；來源：G01、G02、A01（見 item_generation_sources.json、scoring_sources.json）。

### V03｜工具結構及證據映射完整
保留所選T必要核心區塊及首現順序、作答類型；所有評分證據均能回指題目及條目；不出現孤立或未決議的評分欄位。
類型：hard；返回工程：4；前階段規則：M03、R05、Q01；來源：L03、L04、A01、A02（見 item_generation_sources.json、scoring_sources.json）。

### V04｜規準結構及數值界線
重新執行工程五引擎；每條一份規準，五級描述存在且不重複，量尺映射、可達分數及分界無缺漏，NE分開。
類型：hard；返回工程：5；前階段規則：Q05、Q06、Q07、Q08；來源：B01、B02、A11（見 item_generation_sources.json、scoring_sources.json）。

### V05｜交付材料完整與版本綁定
每條具備五級合成錨例、四組相鄰界線案例與回饋；學生版只取已確認作答內容，不附教師評分提示。確認後的內容變更使舊審查失效。
類型：hard；返回工程：4–5；前階段規則：Q09、Q10；來源：B01、B02、A11（見 item_generation_sources.json、scoring_sources.json）。

### V06｜條目及課綱語意對齊
確認條目目的、主構念、實際教學及課綱相符；非官方構念不得冒稱官方分類。
類型：item_review；返回工程：2；前階段規則：R01、R05、R06；來源：G01、A01、L01（見 item_generation_sources.json、scoring_sources.json）。

### V07｜必要證據與構念純度
逐條引用題目與必要證據，確認非知識記憶、服從、字數、恐懼、意向或信心等替代指標；共用區塊需可分辨的證據，不重複計分。
類型：item_review；返回工程：4；前階段規則：R03、R04、R08、M03、M04、Q03；來源：L03、L04、A01、A04、A05、A06、A09（見 item_generation_sources.json、scoring_sources.json）。

### V08｜工具使用建議注意事項及轉化
逐項核對所選工具usage_considerations，○△及T01爭議須落實補證／轉化，不只寫計畫；確認保留原型功能。
類型：item_review；返回工程：3–4；前階段規則：M02、M03、Q04；來源：L03、L04、G02、A01（見 item_generation_sources.json、scoring_sources.json）。

### V09｜A–E語意可辨識及可評
各級同一構念，界線可操作；C基準合理、上下級差異明確；錨例及相鄰案例能區辨，低有效表現與NE分開，不虛構引導、內化或真實行為。
類型：item_review；返回工程：5；前階段規則：Q02、Q03、Q05、Q08、Q09；來源：G02、B01、B02、A11（見 item_generation_sources.json、scoring_sources.json）。

### V10｜評分方向與推論界線
確認方向、理由品質、意向、信心及實際行為的分離；分數／加總假設合理；教師回饋不推論人格、疾病或能力。
類型：item_review；返回工程：5；前階段規則：R08、Q03、Q06、Q10；來源：A04、A05、A06、A11、A12（見 item_generation_sources.json、scoring_sources.json）。

### V11｜生活脈絡、語言與可行性
符合國中生發展、真實或合理假想生活脈絡、清楚用語、課時與作答負荷；避免雙重問題、暗示教師期待及無必要的長文。
類型：global_review；返回工程：4；前階段規則：R02、R07、M06；來源：L01、L02、A10（見 item_generation_sources.json、scoring_sources.json）。

### V12｜健康內容正確、安全及學生權益
涉及健康事實與行動須有可靠依據及時效；有疑義列待查，不編造；不強制隱私揭露、污名、危險行為或資源歧視，提供安全替代。
類型：global_review；返回工程：4–5；前階段規則：R08、Q08；來源：L02、A11、A12（見 item_generation_sources.json、scoring_sources.json）。

### V13｜來源、授權與結果解讀
原創轉化不照抄未授權原題、圖像、學生樣卷；來源可追溯，合成案例如實標示；不聲稱已取得效度或龍老師背書。
類型：global_review；返回工程：4–5；前階段規則：R10、Q09、Q10；來源：L01、L03、L04、A11、B02（見 item_generation_sources.json、scoring_sources.json）。

### V14｜學生卷與教師版可用性
學生卷無答案示例、評分指引或教師用提示；教師版具備對應規準、邊界、回饋、缺答處理及注意事項；版面、無障礙與施測說明需人工檢視。
類型：global_review；返回工程：4–5；前階段規則：R07、Q04、Q09、Q10；來源：L01、L02、B01、B02（見 item_generation_sources.json、scoring_sources.json）。

## 決議及修正

- revision_required：有結構錯誤或專業審查要求修正，返回對應工程，重確認受影響版本。
- review_pending：缺語意證據、健康事實查核、教師確認或版本已改動；不得標為可施測。
- deferred_only：所有條目暫緩，保留清單，不生成學生卷或評分指引。
- ready_for_teacher_classroom_use：結構及專業審查紀錄完整、教師確認；僅課室使用設計稿，仍須試測及校準，不代表信效度證明。

每條語意審查須引用實際題目、規準或證據位置，不能僅說「符合」。任何修訂後重新確認受影響工程並重跑檢查。AI可建議修正，不可改教師已決議內容或代填確認。無法確認健康知識、授權或安全時保留待查，不交付為可施測稿。

## 程式與人工分工

`node scripts/check_quality.mjs tests/stage6_example_input.json`

例檔為合成結構測試，審查紀錄故意留空；應回傳review_pending。另可加 `--package`，僅在真實教師確認及全部審查紀錄齊備時組裝材料。程式檢查結構、映射、版本、評分界線與紀錄完整性；不能自行理解語意或確認教師身分。完整輸入契約見 quality_check.json。

學生版不包含教師規準與錨例；教師版另列評分及評量工具使用建議注意事項；設計說明列出構念、課綱、工具來源與暫緩項。正式排版、實際AI語意測試、教師試用及信效度均待後續。


## V15｜知識庫來源忠實性

只允許內附資料、教師提供的具體內容及受限原創；不使用網路或模型記憶補充依據。`source_policy.json` 記錄來源追溯及缺口，`calibration.json` 規定雙案例、反向判讀及等價特殊測試。`output_templates.json` 固定研習呈現。程式只檢查結構及已記錄來源，不代表驗證模型全部知識來源或語意。