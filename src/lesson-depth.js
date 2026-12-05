/* Original study notes: technique, exam signal, rationale, trap, worked action. */
window.CCAR_DEPTH={
  "1.1": [
    [
      "Agentic loop",
      "mixed text and tool_use",
      "Đọc stop_reason, giữ assistant message và trả đủ tool_result đúng ID; text có thể chỉ là tiến độ.",
      "Dừng khi gặp text làm mất công việc chưa xong.",
      "VIN chưa xác minh: tool_use gọi lookup_vehicle, host thực thi và trả kết quả."
    ],
    [
      "Prompt chaining",
      "known fixed sequence",
      "Các bước được định trước, phù hợp pipeline ổn định hơn là khám phá động.",
      "Ép sáu lượt cho mọi yêu cầu làm cả kết thúc sớm lẫn gọi thừa.",
      "Sau khi có VIN, model quyết định có cần policy lookup hay không; không ép số lượt."
    ],
    [
      "Safety cap / retry",
      "runaway execution; max_tokens",
      "Cap giới hạn chi phí; retry xử lý lỗi có thể phục hồi; end_turn mới là kết thúc thông thường.",
      "Cap hoặc max_tokens không phải chứng cứ nhiệm vụ hoàn tất.",
      "Nếu hết cap, báo thiếu kết quả; nếu end_turn, kiểm tra yêu cầu đã được giải quyết."
    ]
  ],
  "1.2": [
    [
      "Task decomposition",
      "entire categories missing despite agents completing assignments",
      "Sửa phạm vi và phân công ở coordinator nếu thiếu cả một chủ đề.",
      "Đổi model retrieval không giúp khi chưa ai được giao chủ đề đó.",
      "Lập coverage map giá, dịch vụ, phần mềm, thanh toán; giao từng concern."
    ],
    [
      "Retrieval quality",
      "assigned topic but insufficient evidence",
      "Kiểm tra truy vấn, quyền và nguồn của specialist khi chủ đề đã được giao.",
      "Không quy mọi thiếu sót cho coordinator.",
      "Agent thanh toán thiếu chứng cứ: yêu cầu tra nguồn bổ sung đúng phạm vi."
    ],
    [
      "Synthesis / routing",
      "evidence available but omitted; simple query",
      "Đối chiếu evidence và yêu cầu trước tổng hợp; câu đơn giản chỉ gọi agent liên quan.",
      "Chạy toàn bộ specialists cho mọi câu hỏi tốn chi phí; thêm caching không sửa routing.",
      "So sánh coverage map với findings, bổ sung phần thiếu rồi tổng hợp có nguồn."
    ]
  ],
  "1.3": [
    [
      "Explicit context passing",
      "subagent lacks constraints; misattributed findings",
      "Truyền input có mục tiêu, ràng buộc, claim, source và period.",
      "Không mặc định subagent biết toàn bộ lịch sử hoặc tự suy ra attribution.",
      "Agent chi phí trả claim 15% kèm URL và kỳ đo; coordinator giữ nguyên metadata."
    ],
    [
      "Parallel invocation",
      "independent tasks",
      "Hai task không phụ thuộc có thể chạy đồng thời; coordinator đợi và hợp nhất.",
      "Không chạy B song song nếu cần kết quả A trước.",
      "Gọi agent bảo hành và chi phí song song, nhưng synthesis đợi cả hai."
    ],
    [
      "Fork vs resume",
      "alternative approaches from shared history; continue ongoing task",
      "Fork tách hai hướng từ cùng lịch sử; resume tiếp tục cùng phiên.",
      "Fork không tự hợp nhất kết quả và không thay Task/Agent invocation.",
      "Khi cần so sánh hai thiết kế, fork; khi chỉ tiếp tục debug, resume."
    ]
  ],
  "1.4": [
    [
      "Programmatic prerequisite",
      "must never; mandatory verification; cannot bypass",
      "Kiểm tra trạng thái xác minh theo đúng giao dịch trước write; backend thực thi quyền.",
      "System prompt mạnh hơn vẫn không bảo đảm; PostToolUse quá muộn.",
      "Refund order A bị từ chối nếu chưa có identity và policy pass cho chính A."
    ],
    [
      "Human handoff",
      "human cannot access conversation; escalation required",
      "Gói chuyển giao chứa định danh, facts, concern đã xử lý, nguyên nhân và đề xuất.",
      "Chỉ gửi transcript ID hoặc mô tả chung khiến người tiếp nhận phải hỏi lại.",
      "Chuyển dispute ngoài policy với order ID, số tiền và kết quả kiểm tra."
    ],
    [
      "Independent concerns",
      "multiple issues in one conversation",
      "Tách các concern, giải quyết phần đủ điều kiện, báo rõ phần còn chờ.",
      "Không kết thúc toàn bộ khi một concern cần escalation.",
      "Đổi email sau xác minh nếu hợp lệ, giữ refund bị chặn, chuyển dispute."
    ]
  ],
  "1.5": [
    [
      "PreToolUse",
      "block before execution; mandatory approval",
      "Hook trước gọi tool có thể chặn hoặc yêu cầu điều kiện; backend vẫn phải tự phân quyền.",
      "PostToolUse không thể ngăn side effect đã xảy ra.",
      "Transfer chưa có approval: deny trước khi request đi tới backend."
    ],
    [
      "PostToolUse",
      "normalize heterogeneous tool results; redact result",
      "Sau thực thi, chuẩn hóa dữ liệu hoặc loại trường không cần thiết trong kết quả được chuyển tiếp, nếu SDK hỗ trợ.",
      "Không dùng pre-hook để sửa kết quả chưa tồn tại; không coi redaction là undo.",
      "Tool trả currency và date khác định dạng: chuyển về chuẩn, mask thông tin thừa."
    ],
    [
      "Prompt / authorization",
      "presentation preference vs enforce policy",
      "Prompt định hướng hành vi; quyền và kiểm tra xác định dành cho chính sách bắt buộc.",
      "Không xem hook là bảo vệ mọi đường truy cập ngoài agent.",
      "Giữ audit sự kiện, kiểm thử đường gọi trực tiếp cũng bị backend từ chối."
    ]
  ],
  "1.6": [
    [
      "Prompt chaining",
      "predictable sequence; standardized documents",
      "Pipeline cố định khi thứ tự đã biết, có thể kiểm thử từng stage.",
      "Dynamic orchestration thêm overhead không cần cho quy trình ổn định.",
      "Invoice: extract → validate → export; chỉ export sau khi validation qua."
    ],
    [
      "Dynamic decomposition",
      "unfamiliar codebase; unknown dependencies",
      "Chọn task sau khảo sát và kết quả trung gian.",
      "Không ép repo chưa biết vào checklist cứng thiếu phạm vi.",
      "Khảo sát entrypoint rồi mở nhánh auth hoặc DB theo dependency."
    ],
    [
      "Focused + integration review",
      "inconsistent findings across files; missed cross-file contract",
      "Kiểm tra từng file/nhóm nhỏ, sau đó pass liên kết đối chiếu contract.",
      "Chỉ per-file bỏ lỗi tương tác; lặp whole-PR có thể lặp phân tán chú ý.",
      "So sánh frontend customer_id với backend client_id ở pass tích hợp."
    ]
  ],
  "1.7": [
    [
      "Resume",
      "continue the same session; no material changes",
      "Tiếp tục lịch sử khi facts còn đúng, kiểm tra trạng thái hiện tại khi cần.",
      "Resume không tự refresh file cũ.",
      "Resume debug refund nhưng kiểm tra Git diff trước khi dùng finding cũ."
    ],
    [
      "Fork",
      "explore competing designs from common analysis",
      "Tạo nhánh lịch sử riêng để thử hai lựa chọn không trộn tiến độ.",
      "Fork không thay thế việc tái xác minh dữ liệu hay merge code.",
      "Thử adapter A và B trong hai nhánh từ phân tích đã xác minh."
    ],
    [
      "Fresh context + summary",
      "stale tool results; files changed since session",
      "Giữ facts còn đúng, ghi file đã đổi và đọc lại phần bị ảnh hưởng.",
      "Compaction chỉ cô đọng, không biến dữ liệu cũ thành mới.",
      "PaymentGateway đổi signature: bỏ kết luận cũ liên quan, đọc lại callers và test."
    ]
  ],
  "2.1": [
    [
      "Tool descriptions",
      "similar tool names; misrouting; overlapping purposes",
      "Làm rõ tên, mục đích, loại ID, kết quả và khi không dùng.",
      "Schema đúng kiểu string không phân biệt ngữ nghĩa customer ID và order ID.",
      "Đổi lookup_order mô tả rõ order status và loại ID cần nhập."
    ],
    [
      "Input schema",
      "invalid arguments; missing required field",
      "Ràng buộc hình dạng đầu vào, required fields và enum nếu phù hợp.",
      "Description không thay validation; schema không tự đảm bảo đúng nghiệp vụ.",
      "Reject ID không đúng định dạng trước backend; trả lỗi có hướng sửa."
    ],
    [
      "Router / prompt",
      "system prompt overrides tool descriptions",
      "Kiểm tra chỉ dẫn xung đột, chỉ thêm routing layer khi cần sau đo lỗi.",
      "Đừng xây classifier phức tạp ngay khi mô tả còn mơ hồ.",
      "Test tập câu hỏi mơ hồ trước/sau; xem tool selection và argument validity riêng."
    ]
  ],
  "2.2": [
    [
      "Empty success",
      "no matching records; query succeeded",
      "Không có match là kết quả hợp lệ, làm rõ định danh nếu cần.",
      "Không retry vô hạn vì query trả rỗng; khác lỗi truy cập.",
      "Lookup order trả []: xác nhận order ID thay vì giả định server hỏng."
    ],
    [
      "Transient vs validation error",
      "timeout; service unavailable; invalid arguments",
      "Lỗi đọc tạm thời retry giới hạn; validation cần sửa input; permission cần xử lý quyền.",
      "Không retry cùng postal code sai hoặc tự nâng quyền.",
      "Trả loại lỗi và khả năng retry do app định nghĩa; MCP isError cho lỗi thực thi."
    ],
    [
      "Uncertain write",
      "request timed out after submission; duplicate side effects",
      "Kiểm tra trạng thái giao dịch hoặc idempotency key trước retry.",
      "Timeout không chứng minh write chưa xảy ra.",
      "Refund timeout: query transaction ID, chỉ gửi lại an toàn nếu chưa thực hiện."
    ]
  ],
  "2.3": [
    [
      "Narrow tool distribution",
      "unnecessary round trips; least privilege",
      "Cấp tool đọc cần thiết cho specialist, giữ công cụ phức tạp ở coordinator.",
      "Không cấp toàn bộ catalog chỉ để giảm một lượt điều phối.",
      "Synthesis cần verify_fact: cấp lookup trên evidence đã duyệt, không cấp admin."
    ],
    [
      "Tool choice auto vs any",
      "optional tool call; must call a tool",
      "Auto cho model quyết định; any yêu cầu một tool phù hợp khi được hỗ trợ.",
      "Any không chỉ định đúng tool cụ thể; không đảm bảo kết quả đúng.",
      "Khi cần tool invocation bắt buộc nhưng có vài tool hợp lệ, cân nhắc any."
    ],
    [
      "Specific tool / gate",
      "must use specific tool; cannot skip verification",
      "Forced choice chỉ định tool ở lượt phù hợp; gate kiểm tra kết quả trước side effect.",
      "Forced choice không cưỡng chế toàn bộ workflow; kiểm tra khả năng model/mode.",
      "Ép extract_metadata ở lượt đầu nếu API hỗ trợ, kiểm tra dữ liệu rồi chuyển auto."
    ]
  ],
  "2.4": [
    [
      "Project MCP configuration",
      "shared repository; team onboarding",
      "Chia sẻ .mcp.json với biến môi trường và hướng dẫn thiết lập credential.",
      "Không commit token thật hoặc copy config cá nhân thủ công.",
      "Clone repo: mọi dev thấy cùng Jira server, đăng nhập riêng theo quyền."
    ],
    [
      "Resource vs tool",
      "provide reference context; perform action",
      "Resource cung cấp dữ liệu tham chiếu; tool thực hiện truy vấn/hành động tùy interface.",
      "Resource không đồng nghĩa write tool; khả năng cụ thể phụ thuộc server/client.",
      "Catalog tài liệu làm context; update_ticket dùng tool có permission."
    ],
    [
      "Existing vs custom server",
      "standard integration; minimize maintenance",
      "Đánh giá server có sẵn, capabilities, quyền, bảo mật trước custom.",
      "Không mặc định tự xây cho tích hợp chuẩn; không dùng server không đáng tin.",
      "Kiểm tra Jira MCP đáp ứng read/write và scope; chỉ mở rộng phần thiếu."
    ]
  ],
  "2.5": [
    [
      "Grep vs Glob",
      "find references; match file paths",
      "Grep tìm nội dung/symbol; Glob tìm file theo pattern.",
      "Glob không chứng minh tìm đủ call sites và alias.",
      "Grep processLegacyOrder, đọc re-export rồi grep alias."
    ],
    [
      "Read / Edit",
      "targeted modification; unique match",
      "Đọc ngữ cảnh trước, dùng Edit với đoạn khớp đủ riêng biệt.",
      "Thay toàn repo bằng regex có thể phá chuỗi hoặc alias khác.",
      "Read billing wrapper, edit đúng caller, xem diff."
    ],
    [
      "Write / Bash",
      "replace full file; execute tests",
      "Write phù hợp tạo file hoặc thay toàn file có chủ đích; Bash chạy test khi được phép.",
      "Không thay toàn file chỉ vì Edit anchor mơ hồ; không bypass quyền Bash.",
      "Mở rộng anchor trước, nếu buộc Write thì giữ phần không đổi và chạy test."
    ]
  ],
  "3.1": [
    [
      "Project CLAUDE.md",
      "shared conventions; newly onboarded developers",
      "Commit quy ước chung để mọi dev nhận cùng nguồn hướng dẫn.",
      "User scope chỉ ảnh hưởng người dùng, không giải quyết onboarding.",
      "Chuyển quy tắc Pinia vào repo và kiểm tra trên phiên mới."
    ],
    [
      "Nested / user scope",
      "package-specific instructions; personal preferences",
      "Hướng dẫn theo phạm vi package và sở thích cá nhân tách riêng.",
      "Không đẩy sở thích riêng vào root; @import tổ chức nội dung, không tự giảm context.",
      "Đặt quy tắc API ở package, ngôn ngữ trả lời ở user scope."
    ],
    [
      "Deterministic permissions",
      "must never access secrets; enforce",
      "CLAUDE.md là chỉ dẫn; kiểm soát bắt buộc cần permission/hook/backend phù hợp.",
      "Không dùng câu cấm trong Markdown như ranh giới bảo mật.",
      "Deny truy cập secret qua quyền, test đường gọi bị chặn."
    ]
  ],
  "3.2": [
    [
      "Project skill",
      "reusable workflow; available to every developer",
      "Đóng gói quy trình và tham số trong skill versioned; description nêu khi sử dụng.",
      "Không dồn checklist dài vào mọi prompt hay quy tắc toàn cục.",
      "Tạo review skill có checklist, đầu vào PR và output findings."
    ],
    [
      "Context fork",
      "verbose investigation; isolated context",
      "context: fork chạy workflow trong context riêng theo cấu hình skill.",
      "allowed-tools không tạo context độc lập.",
      "Audit đọc hàng chục file, trả findings ngắn về parent."
    ],
    [
      "Allowed-tools / rules",
      "pre-approved tools; always-on convention",
      "allowed-tools liên quan quyền dùng tool; convention thường trực ở CLAUDE.md/rules.",
      "Không coi allowed-tools là deny-list tổng quát hoặc thay cơ chế quyền.",
      "Chỉ cấp tool cần thiết; kiểm tra policy riêng nếu phải cấm ghi."
    ]
  ],
  "3.3": [
    [
      "Path-specific rules",
      "co-located tests across directories; conditional loading",
      "Dùng paths pattern trong .claude/rules để áp dụng quy tắc đúng nhóm file.",
      "Directory-level file không bao phủ tốt loại file rải khắp repo.",
      "Tạo pattern **/*.test.ts và **/*.spec.ts cho testing rule."
    ],
    [
      "Global rules",
      "applies throughout repository",
      "Quy tắc chung không cần paths; đặt ở nơi versioned phù hợp.",
      "Không nạp rule migration vào mọi lần sửa CSS.",
      "Giữ naming convention toàn dự án ở root; rule API chỉ match API."
    ],
    [
      "Skills vs path matching",
      "reusable command vs file-specific policy",
      "Skill phục vụ tác vụ; rule theo path phục vụ hướng dẫn theo file.",
      "Tự kích hoạt skill theo ngữ nghĩa không tương đương glob matching.",
      "Kiểm tra mở test file kích hoạt rule phù hợp, mở CSS không cần rule test."
    ]
  ],
  "3.4": [
    [
      "Plan Mode",
      "broad impact; unknown dependencies; multiple valid approaches",
      "Khảo sát, xác định phạm vi, trade-off và trình kế hoạch trước sửa.",
      "Không direct edit toàn repo khi API semantics chưa rõ.",
      "Map 45 call sites và behavior logging cũ/mới trước migration."
    ],
    [
      "Direct execution",
      "localized fix; known root cause",
      "Thực thi trực tiếp khi lỗi rõ và thay đổi nhỏ, vẫn chạy test.",
      "Không thêm planning overhead cho bug có stack trace và fix xác định.",
      "Sửa parseDate null, test null và valid date."
    ],
    [
      "Explore subagent",
      "large investigation; avoid context pollution",
      "Tách khảo sát và trả findings; sau đó main chọn plan.",
      "Explore không phải quyết định thay người dùng hoặc tự động thực thi migration.",
      "Thu thập wrapper, dependency, test coverage rồi xác nhận plan và sửa theo stage."
    ]
  ],
  "3.5": [
    [
      "Examples",
      "desired behavior known; inconsistent interpretation",
      "Dùng cặp input/output đối lập cho ranh giới khó.",
      "Không interview lại yêu cầu đã rõ; không tăng token để sửa mapping.",
      "Ví dụ null giữ null, chuỗi rỗng không thay null, negative rejected."
    ],
    [
      "Interview",
      "requirements unknown; ambiguous acceptance criteria",
      "Hỏi để quyết định hành vi chưa được định nghĩa.",
      "Ví dụ tự bịa có thể khóa sai yêu cầu.",
      "Hỏi TTL, xử lý cache stale và thời điểm xóa trước khi code."
    ],
    [
      "Tests / refinement",
      "edge cases; feedback from failed tests",
      "Test biểu diễn tiêu chí có thể xác minh; feedback lỗi cụ thể, sửa nhóm phụ thuộc cùng lúc.",
      "Không chỉ test cuối cùng hoặc sửa ngẫu nhiên từng lỗi liên quan.",
      "Tạo test mapping, chạy, sửa theo diff expected/actual rồi chạy regression."
    ]
  ],
  "3.6": [
    [
      "Headless CLI",
      "CI hangs awaiting input; automated invocation",
      "Dùng non-interactive mode như claude -p; schema/output format cho parser.",
      "JSON output không tự làm lệnh non-interactive.",
      "Runner gọi -p với diff và policy, lấy structured findings."
    ],
    [
      "Independent review",
      "same-session bias; prior generated code",
      "Phiên review độc lập đọc diff và tiêu chí; đưa prior findings để chống trùng.",
      "Không chỉ yêu cầu agent tự review lại hoặc cho quyền merge không cần.",
      "Review phiên mới; dedupe theo finding identity trước đăng comment."
    ],
    [
      "Sync vs batch",
      "blocks merge; overnight audit",
      "Gate merge cần kết quả theo SLA tương tác; audit offline có thể batch.",
      "Message Batches không phải headless CLI; schema không đảm bảo finding đúng.",
      "Kiểm tra exit status và schema; lỗi review không được coi là clean."
    ]
  ],
  "4.1": [
    [
      "Explicit criteria",
      "false positives in one category; inconsistent severity",
      "Định nghĩa điều kiện flag, skip, evidence và severity riêng cho nhóm nhiễu.",
      "Không chỉ nhắc be accurate hoặc tăng model size.",
      "Tạm hạn chế documentation warnings; giữ security findings đã đáng tin."
    ],
    [
      "Confidence threshold",
      "unreliable self-reported confidence",
      "Chỉ dùng threshold có hiệu chuẩn trên dữ liệu gán nhãn.",
      "Confidence cao không sửa tiêu chí mơ hồ.",
      "Đo precision theo category trước bật lại rule."
    ],
    [
      "Precision vs recall",
      "developers ignore alerts; missed real issues",
      "Precision giảm khi nhiều false positives; recall giảm khi bỏ sót lỗi thật.",
      "Tắt mọi kiểm tra có thể tăng precision biểu kiến nhưng mất recall.",
      "Đo cả hai trên tập PR mới, gồm lỗi bảo mật thật và style-only."
    ]
  ],
  "4.2": [
    [
      "Few-shot",
      "information exists but is missed; ambiguous classification",
      "Ví dụ tương phản cho cách nhận ra evidence ở format khác hoặc intent gần nhau.",
      "Không thêm hàng trăm ví dụ tương tự không giải quyết edge case.",
      "Cho total trong bảng, bằng chữ và trong footnote cùng output kỳ vọng."
    ],
    [
      "Schema",
      "invalid output shape; inconsistent keys",
      "Schema kiểm soát cấu trúc, không dạy nhận biết thông tin ngữ nghĩa.",
      "Không nhầm few-shot với bảo đảm parse JSON.",
      "Giữ cấu trúc amount và dueDate nhất quán trong schema."
    ],
    [
      "Nullable field",
      "source truly omits value",
      "Cho phép null/omission theo contract khi nguồn thiếu.",
      "Không dùng ví dụ ép model đoán ngày; khác missed evidence.",
      "Test ba tài liệu mới: có ngày trong prose, có ngày trong bảng, không có ngày."
    ]
  ],
  "4.3": [
    [
      "Required vs nullable",
      "field must exist but source may omit value",
      "Required kiểm soát key; nullable cho phép null nếu không có evidence.",
      "Required không đồng nghĩa non-null.",
      "dueDate bắt buộc có key nhưng value null khi hóa đơn không ghi hạn."
    ],
    [
      "Structured outputs",
      "predictable JSON; schema validity",
      "Dùng schema phù hợp để kiểm soát cấu trúc; xử lý refusal/truncation.",
      "JSON hợp lệ không có nghĩa factual correctness.",
      "Parse total, category và dueDate; phân biệt parse failure với missing value."
    ],
    [
      "Semantic validation",
      "totals inconsistent; business rule violated",
      "Ứng dụng kiểm tra số học, nguồn và quy tắc nghiệp vụ.",
      "Không tự coi schema valid là thành công.",
      "Tính sum line items, so với total; ghi conflict hoặc retry đúng nguyên nhân."
    ]
  ],
  "4.4": [
    [
      "Targeted retry",
      "specific error; evidence present",
      "Gửi lỗi xác định, nguồn và output cũ để sửa trường bị bỏ sót.",
      "Retry y nguyên hoặc vô hạn không có tín hiệu sửa lỗi.",
      "Invoice A total 500, items 450: chỉ ra fee 50 bị bỏ sót, chạy lại có giới hạn."
    ],
    [
      "Missing source",
      "field absent from original document",
      "Trả null hoặc chuyển review nếu trường bắt buộc theo nghiệp vụ.",
      "Retry không tạo bằng chứng mới.",
      "Invoice B thiếu department: ghi missing, không bịa department."
    ],
    [
      "Source conflict",
      "source values disagree; printed total inconsistent",
      "Giữ stated và calculated values kèm conflict; người có thẩm quyền xử lý.",
      "Không tự sửa nguồn hoặc lấy trung bình để ép khớp.",
      "Invoice C in 500 nhưng cộng 450: lưu cả hai và flag."
    ]
  ],
  "4.5": [
    [
      "Batch vs synchronous",
      "latency-tolerant; blocking workflow",
      "Batch cho volume offline, synchronous cho tác vụ có SLA tức thời.",
      "Giảm chi phí batch không đồng nghĩa giảm latency.",
      "Audit 1.000 file ban đêm dùng batch; review chặn merge xử lý ngay."
    ],
    [
      "SLA budgeting",
      "within 30 hours of arrival; processing window",
      "Tính gom + xử lý + retry + dự phòng; theo dõi expired/canceled.",
      "Polling nhanh không bảo đảm hoàn thành sớm.",
      "Nếu gom 4h và dự trù 24h, chỉ còn 2h dự phòng, cần fallback."
    ],
    [
      "Partial failure",
      "some requests failed; custom_id",
      "Map từng request với custom_id, sửa và gửi lại phần lỗi.",
      "Không gửi lại toàn batch gây lãng phí và trùng kết quả.",
      "3/100 lỗi: phân loại lỗi, retry đúng ID, lưu 97 kết quả thành công."
    ]
  ],
  "4.6": [
    [
      "Independent instance",
      "reviewer defends its own design; self-review bias",
      "Phiên mới nhận diff, tiêu chí và evidence, tách khỏi lập luận tạo code.",
      "Tăng thinking trong cùng phiên không tạo independence.",
      "Reviewer độc lập kiểm tra 14 file mà không nhận lời tự biện hộ của generator."
    ],
    [
      "Focused passes",
      "uneven depth; attention dilution",
      "Chia theo file/concern để tăng độ sâu và nhất quán.",
      "Lặp whole-PR không chắc sửa phân tán chú ý.",
      "Pass frontend kiểm mapping; pass backend kiểm response."
    ],
    [
      "Integration pass",
      "cross-file contract; data flow",
      "Kiểm tra tương tác giữa components sau pass cục bộ; dedupe findings.",
      "Per-file không thấy lỗi contract giữa API và UI.",
      "So sánh field names, nullability và callers; hợp nhất findings kèm evidence."
    ]
  ],
  "5.1": [
    [
      "Persistent case facts",
      "exact IDs or amounts lost after compaction",
      "Lưu facts xác minh theo từng issue bên ngoài lịch sử tóm tắt, đưa lại phần cần thiết.",
      "Summary không bảo toàn chắc chắn từng con số.",
      "Hai order A/B có refund khác nhau: lưu ID, amount, status riêng."
    ],
    [
      "Context trimming",
      "verbose tool results; irrelevant fields",
      "Lọc field theo nhiệm vụ, giữ reference để truy xuất lại nếu cần.",
      "Xóa toàn bộ history làm mất quyết định; tăng output budget không giảm input.",
      "Từ 40 fields chỉ trả 5 cần cho refund, giữ order ID."
    ],
    [
      "Prompt caching",
      "repeated prefix; reduce repeated processing",
      "Caching tối ưu xử lý prefix phù hợp, không tự xóa nội dung khỏi context.",
      "Không dùng cache thay state hay coi cache chữa mất facts.",
      "Đưa policy ổn định vào prefix; facts động cập nhật theo transaction."
    ]
  ],
  "5.2": [
    [
      "Clarify ambiguity",
      "multiple matching accounts; insufficient identity",
      "Hỏi thông tin phân biệt tối thiểu trước khi truy cập/ghi.",
      "Không chọn account dựa tên gần nhất hoặc confidence.",
      "Hai người cùng tên: hỏi order ID, xác minh theo policy."
    ],
    [
      "Escalate",
      "explicit human request; policy gap; exception authority",
      "Chuyển người khi được yêu cầu hoặc ngoài phạm vi quyền; handoff có context.",
      "Không trì hoãn yêu cầu gặp người thật để điều tra thêm không cần thiết.",
      "Ngoại lệ giá đối thủ chưa có policy: chuyển người có thẩm quyền."
    ],
    [
      "Resolve within policy",
      "negative sentiment; routine known policy",
      "Cảm xúc tiêu cực không tự là điều kiện escalation; giải quyết nếu đủ quyền và facts.",
      "Không dùng sentiment làm trigger duy nhất; policy đã cấm khác policy gap.",
      "Khách tức vì giao muộn: áp dụng policy rõ, nếu yêu cầu người thật thì chuyển."
    ]
  ],
  "5.3": [
    [
      "Local recovery",
      "transient timeout in subagent",
      "Thử phục hồi có giới hạn nếu an toàn, trước khi báo coordinator.",
      "Không retry vô hạn; không biến timeout thành empty success.",
      "Agent C đã có hai nguồn, retry nguồn thứ ba có backoff giới hạn."
    ],
    [
      "Structured propagation",
      "failed attempt; partial results; alternatives",
      "Trả loại lỗi, hành động đã thử, partial evidence và phần còn thiếu.",
      "Generic error không đủ cho coordinator quyết định.",
      "C trả failureType timeout và hai nguồn đã xác minh."
    ],
    [
      "Partial completion",
      "other agents succeeded; coverage gap remains",
      "Giữ kết quả hợp lệ, tìm alternative nếu phù hợp, ghi rõ coverage chưa đủ.",
      "Không hủy toàn bộ pipeline hoặc tuyên bố nguồn không có dữ liệu.",
      "A/B hoàn thành, C thiếu: tổng hợp có caveat và nguồn thay thế nếu có."
    ]
  ],
  "5.4": [
    [
      "Scratchpad",
      "specific class names become generic; lost findings",
      "Lưu path, class, dependency, evidence và nguồn kiểm chứng.",
      "Manifest chỉ ghi tiến độ không thay kiến thức cụ thể.",
      "Ghi RefundProcessor → PaymentGateway với file và line evidence."
    ],
    [
      "State manifest",
      "interrupted exploration; resume next phase",
      "Lưu phase, tasks completed, pending, next step và version code.",
      "Không dùng prose summary mơ hồ làm checklist tiến độ.",
      "Đã đọc auth, đang đọc refund, còn test; lưu commit đang khảo sát."
    ],
    [
      "Summary injection / subagent",
      "cold start; too much exploration context",
      "Đưa findings đã chọn vào phiên mới; tách khảo sát theo câu hỏi.",
      "Không giả định subagent tự biết toàn lịch sử; compaction không tự refresh facts.",
      "Resume từ manifest, đọc scratchpad, kiểm tra diff và xác minh file đã thay đổi."
    ]
  ],
  "5.5": [
    [
      "Confidence vs calibration",
      "self-reported confidence; threshold 95%",
      "So sánh confidence với độ đúng thực tế trên labelled validation set.",
      "95% confidence không đảm bảo 95% accuracy.",
      "Chia predictions theo confidence bins, đo observed accuracy theo field."
    ],
    [
      "Aggregate vs subgroup",
      "high overall accuracy; rare class failures",
      "Đo theo loại tài liệu và field rủi ro, không chỉ overall.",
      "97% tổng có thể che nhóm handwritten chỉ 60%.",
      "Lấy mẫu đủ handwritten, digital và bank-account fields để đánh giá."
    ],
    [
      "Human review / audit",
      "auto-approved high confidence; selection bias",
      "Route cases rủi ro theo threshold đã hiệu chỉnh và kiểm tra mẫu cả nhóm auto-approved.",
      "Chỉ xem nhóm low-confidence không đo được lỗi lọt qua.",
      "Chọn threshold theo chi phí sai, audit phân tầng và cập nhật khi distribution đổi."
    ]
  ],
  "5.6": [
    [
      "Provenance",
      "preserve attribution; source-level evidence",
      "Giữ claim, source, excerpt, phương pháp, phạm vi và kỳ đo xuyên các agent.",
      "Không gửi con số trần khiến synthesis gán nhầm nguồn.",
      "A: 12% năm 2023 toàn thị trường, lưu source và period."
    ],
    [
      "Temporal / scope context",
      "different reporting periods; publication date",
      "Phân biệt ngày xuất bản, kỳ dữ liệu và đối tượng đo.",
      "Nguồn mới hơn không tự thay thế dữ liệu khác kỳ/phạm vi.",
      "B: 8% năm 2024 toàn thị trường; C: 15% phân khúc riêng năm 2024."
    ],
    [
      "Conflict handling",
      "conflicting evidence in same period and scope",
      "Giữ các claim kèm nguồn và nêu bất đồng; kiểm tra methodology.",
      "Không tự trung bình hoặc chọn số theo confidence chưa xác minh.",
      "Nếu A/B cùng kỳ và phạm vi vẫn lệch, báo cả hai và giới hạn kết luận."
    ]
  ]
};
