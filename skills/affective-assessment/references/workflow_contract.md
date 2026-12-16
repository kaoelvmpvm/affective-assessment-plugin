# 工作流程及交接契約 V1.1

此文件為本專案的操作化規約；正式流程的教師決議與模型語意審查不能由程式、範例或預設旗標代替。下列路徑相對 Skill 根目錄。

## 狀態與回退

| 狀態 | 輸入 | 產出與停止條件 |
|---|---|---|
| intake | 主題、情意面向；選填年級/焦點/時間 | 缺必要資訊詢問；完整則進入 items_review |
| items_review | 條目候選及證據 | 教師確認具體版本後保存stage2；否則維持草案 |
| tools_review | stage2 | 逐條選T或暫緩；確認後保存stage3；全暫緩為deferred_only |
| template_review | stage3 | 已選T學生卷及證據映射；教師確認後保存stage4快照 |
| rubric_review | stage4 | 逐條A–E規準及示例；教師確認後保存stage5 |
| quality_review | stage2/3/4/5 | 結構檢核、V06–V15審查與教師最終決議；待查則review_pending，錯誤則revision_required |
| completed | 同一版本已通過必要檢核及教師確認 | 三份材料；正式效度未建立 |
| deferred_only | 全部條目暫緩 | 待開發清單，無試卷或規準 |

每次呈現草案時記錄 revision、phase、完整 draft。教師對該版本的明確確認才保存確認快照及決議原意；不使用自動推測的同意。若修改條目（含構念/證據），清除後續工具、題目、規準及品質確認；若修改工具/轉化計畫，清除題目以後；若修改題目/證據映射，清除規準及品質；若修改規準/分值，清除品質；審查內容變更則清除最終決議。版面純格式調整若不改作答內容，仍須確認交付版面。完整教師決議保留在當前上下文或使用者要求的可下載工作紀錄，不聲稱跨聊天永續保存。

## 實際資料契約

- stage2：topic、grade_or_stage、domain、teaching_focus、time_scope、kb_version="2.0"、rule_version="1.0"、confirmation_status="confirmed"、confirmed_items。每條 item_id、statement、primary_construct_id、construct_name、domain、curriculum_mapping（逐字使用V2.0）、evidence_required、limitations、source_ids、status="confirmed"、feasibility。條件式需真實確認 conditions_confirmed、conditions_note；C11縱向條件也不解除既有工具缺口。
- stage3：status="confirmed_matching_handoff"、kb_version="2.0"、matching_rule_version="1.1"、topic、items、template_generation_allowed。逐條保留 item_id、construct_id、statement、evidence_required、mode、note、template_status；選T還有tool_id、fit、adaptation_plan；暫緩有defer_reason。第一決議與工具決議不能混同。○△及T01特殊旗標需教師確認補證計畫。
- stage4：保留完整已確認草案快照，草案含topic、selected_template_id、student_instructions、blocks、evidence_map、teacher_review_status="confirmed"。區塊有block_id、source_core_block_id_or_added、prompt、response_type、anchors_if_ordinal（按實際顯示順序；非序位可空陣列）、response_space、linked_item_ids。刺激與陳述不當作評分證據；輔助欄位可不計分。證據映射 item_id、construct_id、block_ids、evidence_required、adaptation_applied、review_status="confirmed"；block與item雙向對應。
- 工程五 bundle：status="teacher_confirmed_template_draft"、teacher_review_status="confirmed"、kb_version、matching_rule_version、topic、items（與stage3完全一致）、drafts（與stage4快照完全一致）、rubrics（每個非暫緩項一份）。規準依 scoring_generation.json；另含anchor_examples（status="synthetic"、examples A–E）、boundary_examples（AB/BC/CD/DE，各higher/lower/example/higher_example/lower_example/distinction）、reverse_review、stress_tests、equivalent_pathways（C07必需）、feedback_guidance、interpretation_limits。numeric分項同構念、獨立分項可加總假設須合理，禁止僅複製同一證據數次；ordinal有效選項順序要與確認卷一致，程式只支援高到低映射。若需改選項/題目回工程四。
- stage5：由真實教師確認規準後形成 status="teacher_confirmed_rubric_draft"、version、bundle、decision（teacher_confirmed、confirmation_status、version、review_note、semantic_review_confirmed、item_ids）、validation（實際檢核結果）、formal_validity="not_established"、quality_check_pending=true。無程式時validation標明人工核對及未程式驗證，不使用假的引擎輸出。
- 工程六輸入：stage2、stage3、stage5及review。另在工作紀錄核對stage4快照與stage5.bundle.drafts精確一致。review.reviewed_artifacts為stage2/3/5完整確認快照；review.source_ledger須符合source_policy.json，並以review.source_ledger_reviewed精確綁定同一來源清單；stage4快照另作確認紀錄；records每個非暫緩項V06–V10及全局V11–V15（item_id=null），含id/item_id/status/observation/evidence_refs；final_teacher_decision含teacher_confirmed、status、version、note。審查引用具體區塊/規準，不用虛構證據位置。AI初審可提出pass/revise/pending，教師最終確認才完成。任何待查或失敗均不交付可施測稿。

## 腳本（僅當實際可用）

從 Skill 根目錄執行，不需網路或第三方套件。

- `node scripts/match.mjs match stage2.json`；教師決議後 `node scripts/match.mjs confirm matching.json decision.json`。
- `node scripts/plan_template.mjs stage3.json`：產生設計摘要，AI再寫題，非直接生成學生卷。
- `node scripts/check_rubric.mjs bundle.json`：檢查規準結構，教師決議後可用 rubric_engine.mjs 的 confirm(bundle, decision) 建立stage5。
- `node scripts/check_quality.mjs quality_input.json`；教師確認後可加 `--package` 組裝三份資料。
- 腳本未執行時，人工照規則逐項核對且註明限制。不可將人工結果命名為「程式通過」。若學生卷、評分規準或品質確認仍有疑義，只呈現草案。

## 教師介面

每次只展示當階段可決議內容；用簡潔表格、穩定條目編號及自然語言。例：『請告訴我保留哪些條目，或直接修改其文字。』、『I1可選T01/T02；I2等待開發。你希望使用哪個？』。教師可輸入自然語言，不必填JSON或理解內部狀態。已提供的資訊不再重問。使用者只想看規則或例子則直接回覆，例子不計入正式確認。

## 輸出及限制

學生卷、教師指引、設計說明三份內容以相同版本與題號對齊。不得把答案或教師判分提示混入學生卷。文獻使用既有來源索引，能確認者採APA格式，缺漏不補造。三份資料可依能力產生實際文件或可複製稿；未生成的檔案不承諾下載。教師可要求輸出工作紀錄以供延續，但不要含學生敏感資料。機器人不自動評定真實學生或發布成績。


## Alpha.2 封閉來源與固定呈現

每個階段遵循source_policy.json及output_templates.json/md；NE內部碼保留、教師看見證據不足（待補充）或不適用（註明原因）。教師提供材料需明確內容；不開外部連結。V15未通過不得交付。反向判讀為AI自我校準非獨立實證。

固定報告JSON：phase、topic、version、status、sections（依規定章節順序，表格為heading/rows，非表格為heading/content）、source、validation、next_step；欄位數與模板一致。可選執行 node scripts/render_stage.mjs report.json。