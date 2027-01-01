// chao · Renderer Application UI (clean editable source, assembled onto dist/assets/index-D2DKiAoL.js)
(() => {
  const APP_NAME = "chao";
  const APP_VERSION = "2.2";
  const QQ_GROUP = "1132887069";
  const RELAY_URL = "https://chaoapi.com/register";
  const HELP_URL = "https://qm.qq.com/q/OxEVRubrc4";

  const TARGETS = [
    {
      id: "gemini",
      group: "featured",
      nav: "Gemini CLI",
      pill: "NEW",
      eyebrow: "GEMINI CLI · GLOBAL CONTEXT",
      title: "Tiêm context cho Gemini CLI",
      desc: "Ghi an toàn phương án đi kèm gói hoặc file .md bạn chọn trên máy vào khối quản lý riêng trong ~/.gemini/GEMINI.md; giữ nguyên nội dung hiện có và tự động sao lưu, khi gỡ cài đặt có thể khôi phục đầy đủ văn bản gốc.",
      uninstallLabel: "Gỡ cài đặt Gemini CLI",
      supportsCustomMd: true,
      pathKey: "gemini",
      versions: [
        {
          name: "Gemini Neon XHigh",
          desc: "Đi kèm gemini-neon-xhigh.md · Tự động sao lưu GEMINI.md gốc, hỗ trợ cài lại không gây trùng lặp và gỡ cài đặt không mất dữ liệu",
          file: "gemini-neon-xhigh.md",
          recommended: true,
          badge: "Khuyên dùng",
        },
        {
          name: "Context chung Gemini",
          desc: "Tích hợp sẵn gemini-cli.md · Context cộng tác phát triển tiếng Trung giản thể nhẹ, an toàn và khôi phục được",
          file: "gemini-cli.md",
          badge: "Cơ bản",
        },
      ],
    },
    {
      id: "gpt63",
      group: "featured",
      nav: "GPT-6.3",
      pill: "NEW",
      eyebrow: "GPT-6.3 · CODEX AGENTS CONTEXT",
      title: "Tiêm context GPT-6.3",
      desc: "Ghi an toàn quy chuẩn kỹ thuật GPT-6.3 Astra tích hợp sẵn, mẫu mặc định hoặc file .md bạn chọn trên máy vào khối quản lý riêng trong ~/.codex/AGENTS.md; giữ nguyên cấu hình hiện có và tự động sao lưu, gỡ cài đặt có thể khôi phục đầy đủ.",
      uninstallLabel: "Gỡ cài đặt GPT-6.3",
      supportsCustomMd: true,
      pathKey: "gpt63",
      versions: [
        {
          name: "GPT-6.3 Astra (bản kỹ thuật tuân thủ)",
          desc: "Tích hợp sẵn trong gói gpt-6-3-astra.md (đã làm sạch, loại bỏ các mục vi phạm, giữ lại quy tắc thực thi kỹ thuật bền vững và quy chuẩn đầu ra) · Tự động sao lưu AGENTS.md gốc, gỡ cài đặt có thể khôi phục nguyên vẹn",
          file: "gpt-6-3-astra.md",
          recommended: true,
          badge: "Khuyên dùng",
        },
        {
          name: "Context kỹ thuật GPT-6.3 (mẫu mặc định)",
          desc: "Tích hợp sẵn gpt-6-3-default.md · Context cộng tác phát triển tiếng Trung giản thể nhẹ, an toàn và khôi phục được",
          file: "gpt-6-3-default.md",
          badge: "Cơ bản",
        },
      ],
    },
    {
      id: "codex",
      group: "legacy",
      nav: "Codex",
      eyebrow: "CODEX · AGENTS CONTEXT",
      title: "Tiêm context cho Codex",
      desc: "Khuyên dùng trực tiếp GPT-6.3 Astra tích hợp sẵn trong gói (ghi an toàn vào ~/.codex/AGENTS.md, nội dung hiện có được tự động sao lưu); bạn cũng có thể chọn file .md tùy chỉnh trên máy ở bên dưới.",
      uninstallLabel: "Gỡ cài đặt Codex",
      supportsCustomMd: true,
      pathKey: "codex",
      versions: [
        {
          name: "GPT-6.3 Astra (tiêm context an toàn vào AGENTS.md)",
          desc: "Đi kèm gpt-6-3-astra.md · Ghi an toàn qua install-gpt63.ps1, không phụ thuộc script upstream cũ đang thiếu, gỡ cài đặt có thể khôi phục không mất dữ liệu",
          file: "gpt-6-3-astra.md",
          recommended: true,
          badge: "Khuyên dùng",
        },
        {
          name: "Context kỹ thuật GPT-6.3 (mẫu mặc định)",
          desc: "Tích hợp sẵn trong gói gpt-6-3-default.md · Context cộng tác phát triển tiếng Trung giản thể nhẹ",
          file: "gpt-6-3-default.md",
          badge: "Cơ bản",
        },
      ],
    },
    {
      id: "zcode",
      group: "legacy",
      nav: "ZCode",
      eyebrow: "ZCODE · GLOBAL MEMORY",
      title: "Tiêm context ZCode",
      desc: "Ghi vào bộ nhớ toàn cục ~/.zcode/cli/memories/global/memory/ (MEMORY.md + chao-context.md) và đồng bộ khối quản lý trong ~/.zcode/AGENTS.md; tự động sao lưu, gỡ cài đặt có thể khôi phục không mất dữ liệu.",
      uninstallLabel: "Gỡ cài đặt ZCode",
      supportsCustomMd: true,
      versions: [
        { name: "GPT-6.3 Astra (bản kỹ thuật tuân thủ)", desc: "Tích hợp sẵn trong gói gpt-6-3-astra.md · Ghi vào thư mục bộ nhớ toàn cục của ZCode + khối quản lý trong AGENTS.md", file: "gpt-6-3-astra.md", recommended: true, badge: "Khuyên dùng" },
        { name: "Claude Sonnet 5.6（IrisCode）", desc: "Tích hợp sẵn trong gói claude-sonnet5.6.md · Ghi vào thư mục bộ nhớ toàn cục của ZCode + khối quản lý AGENTS.md", file: "claude-sonnet5.6.md", badge: "Claude" },
        { name: "Gemini Neon XHigh", desc: "Tích hợp sẵn gemini-neon-xhigh.md · Ghi vào thư mục bộ nhớ toàn cục của ZCode + khối quản lý trong AGENTS.md", file: "gemini-neon-xhigh.md", badge: "Gemini" },
      ],
    },
    {
      id: "cursor",
      group: "legacy",
      nav: "Cursor",
      eyebrow: "CURSOR · GLOBAL RULES (.MDC)",
      title: "Tiêm context cho Cursor",
      desc: "Ghi vào ~/.cursor/rules/chao-context.mdc (tích hợp sẵn phần đầu quy tắc alwaysApply: true); tự động sao lưu và hỗ trợ gỡ cài đặt nguyên vẹn chỉ bằng một chạm cùng file .md tùy chỉnh trên máy.",
      uninstallLabel: "Gỡ cài đặt Cursor",
      supportsCustomMd: true,
      versions: [
        { name: "GPT-6.3 Astra (bản kỹ thuật tuân thủ)", desc: "Tích hợp sẵn gpt-6-3-astra.md · Tự động đóng gói quy tắc toàn cục Cursor .mdc", file: "gpt-6-3-astra.md", recommended: true, badge: "Khuyên dùng" },
        { name: "Claude Sonnet 5.6（IrisCode）", desc: "Đi kèm claude-sonnet5.6.md · Tự động đóng gói thành quy tắc toàn cục .mdc của Cursor", file: "claude-sonnet5.6.md", badge: "Claude" },
        { name: "Gemini Neon XHigh", desc: "Tích hợp sẵn trong gói gemini-neon-xhigh.md · Tự động đóng gói thành quy tắc toàn cục Cursor .mdc", file: "gemini-neon-xhigh.md", badge: "Gemini" },
      ],
    },
    {
      id: "claude",
      group: "legacy",
      nav: "Claude Code",
      eyebrow: "CLAUDE CODE · CLAUDE.MD",
      title: "Tiêm context Claude Code",
      desc: "Ghi an toàn vào khối quản lý độc lập trong ~/.claude/CLAUDE.md; mặc định đi kèm Claude Sonnet 5.6 (IrisCode), giữ nguyên nội dung hiện có và tự động sao lưu, gỡ cài đặt có thể khôi phục từng byte.",
      uninstallLabel: "Gỡ cài đặt Claude",
      supportsCustomMd: true,
      versions: [
        { name: "Claude Sonnet 5.6（IrisCode）", desc: "Tích hợp sẵn trong gói claude-sonnet5.6.md · Ghi vào khối quản lý trong ~/.claude/CLAUDE.md (Khuyên dùng)", file: "claude-sonnet5.6.md", recommended: true, badge: "Khuyên dùng" },
        { name: "GPT-6.3 Astra (bản kỹ thuật tuân thủ)", desc: "Tích hợp sẵn trong gói gpt-6-3-astra.md · Ghi vào khối quản lý ~/.claude/CLAUDE.md", file: "gpt-6-3-astra.md", badge: "Kỹ thuật" },
        { name: "Mẫu kỹ thuật mặc định dùng chung", desc: "Tích hợp sẵn trong gói gpt-6-3-default.md · Context cộng tác phát triển tiếng Trung giản thể nhẹ", file: "gpt-6-3-default.md", badge: "Cơ bản" },
      ],
    },
    {
      id: "workbuddy",
      group: "legacy",
      nav: "WorkBuddy bản quốc tế",
      eyebrow: "WORKBUDDY · GLOBAL",
      title: "WorkBuddy (bản quốc tế)",
      desc: "Ghi vào tất cả hồ sơ bộ nhớ thật *_memory.md trong ~/.workbuddy-ai/memory/ (đồng bộ cập nhật memoryBlock của Markdown và RAW_JSON); tự động sao lưu, gỡ cài đặt có thể khôi phục.",
      uninstallLabel: "Gỡ cài đặt WorkBuddy",
      supportsCustomMd: true,
      versions: [
        { name: "GPT-6.3 Astra (bản kỹ thuật tuân thủ)", desc: "Tích hợp sẵn trong gói gpt-6-3-astra.md · Ghi vào ~/.workbuddy-ai/memory/*_memory.md", file: "gpt-6-3-astra.md", recommended: true, badge: "Khuyên dùng" },
        { name: "Claude Sonnet 5.6（IrisCode）", desc: "Tích hợp sẵn trong gói claude-sonnet5.6.md · Ghi vào ~/.workbuddy-ai/memory/*_memory.md", file: "claude-sonnet5.6.md", badge: "Claude" },
        { name: "Gemini Neon XHigh", desc: "Tích hợp sẵn gemini-neon-xhigh.md · Ghi vào ~/.workbuddy-ai/memory/*_memory.md", file: "gemini-neon-xhigh.md", badge: "Gemini" },
      ],
    },
    {
      id: "workbuddy-cn",
      group: "legacy",
      nav: "WorkBuddy bản Trung Quốc",
      eyebrow: "WORKBUDDY · CN",
      title: "WorkBuddy (bản nội địa)",
      desc: "Ghi vào tất cả hồ sơ bộ nhớ thật *_memory.md trong ~/.workbuddy/memory/ (bao gồm platform\\personal, đồng bộ Markdown và RAW_JSON); tự động sao lưu, gỡ cài đặt có thể khôi phục.",
      uninstallLabel: "Gỡ cài đặt WorkBuddy bản nội địa",
      supportsCustomMd: true,
      versions: [
        { name: "GPT-6.3 Astra (bản kỹ thuật tuân thủ)", desc: "Đi kèm gpt-6-3-astra.md · Ghi vào ~/.workbuddy/memory/*_memory.md", file: "gpt-6-3-astra.md", recommended: true, badge: "Khuyên dùng" },
        { name: "Claude Sonnet 5.6（IrisCode）", desc: "Tích hợp sẵn trong gói claude-sonnet5.6.md · Ghi vào ~/.workbuddy/memory/*_memory.md", file: "claude-sonnet5.6.md", badge: "Claude" },
        { name: "Gemini Neon XHigh", desc: "Tích hợp sẵn trong gói gemini-neon-xhigh.md · Ghi vào ~/.workbuddy/memory/*_memory.md", file: "gemini-neon-xhigh.md", badge: "Gemini" },
      ],
    },
    {
      id: "dsh",
      group: "legacy",
      nav: "DeepSeek Harness",
      eyebrow: "DEEPSEEK HARNESS · AGENTS.MD",
      title: "DeepSeek Harness",
      desc: "Ghi an toàn vào khối quản lý độc lập trong ~/.dsh/AGENTS.md; tự động sao lưu file gốc, gỡ cài đặt có thể khôi phục hoàn toàn, hỗ trợ file .md cục bộ tùy chỉnh.",
      uninstallLabel: "Gỡ cài đặt DeepSeek",
      supportsCustomMd: true,
      versions: [
        { name: "GPT-6.3 Astra (bản kỹ thuật tuân thủ)", desc: "Tích hợp sẵn trong gói gpt-6-3-astra.md · Ghi vào khối quản lý trong ~/.dsh/AGENTS.md", file: "gpt-6-3-astra.md", recommended: true, badge: "Khuyên dùng" },
        { name: "Claude Sonnet 5.6（IrisCode）", desc: "Tích hợp sẵn trong gói claude-sonnet5.6.md · Ghi vào khối quản lý ~/.dsh/AGENTS.md", file: "claude-sonnet5.6.md", badge: "Claude" },
        { name: "Gemini Neon XHigh", desc: "Tích hợp sẵn gemini-neon-xhigh.md · Ghi vào khối quản lý trong ~/.dsh/AGENTS.md", file: "gemini-neon-xhigh.md", badge: "Gemini" },
      ],
    },
  ];

  const GUIDE_CARDS = [
    {
      title: "1. Tiêm context cho Gemini CLI",
      body: "Chuyển sang mục 「Gemini CLI」 ở bên trái, bạn có thể dùng trực tiếp Gemini Neon XHigh / context chung tích hợp sẵn, hoặc nhấp 「Chọn file .md trên máy」 để nhập bất kỳ file Markdown UTF-8 nào. Nhấp 「Tiêm context ngay」 để ghi vào ~/.gemini/GEMINI.md.",
    },
    {
      title: "2. Tiêm context GPT-6.3",
      body: "Chuyển sang mục “GPT-6.3” ở bên trái, hỗ trợ mẫu kỹ thuật mặc định tích hợp sẵn, cũng có thể nhập bất kỳ file .md UTF-8 cục bộ nào, ghi an toàn vào khối quản lý độc lập trong ~/.codex/AGENTS.md, không ghi đè hướng dẫn toàn cục hiện có của bạn.",
    },
    {
      title: "3. Tự động sao lưu và gỡ cài đặt không mất dữ liệu",
      body: "Trước lần tiêm context đầu tiên, file gốc sẽ được tự động sao lưu và ghi lại giá trị kiểm tra SHA-256; cài đặt lại chỉ cập nhật khối quản lý. Khi gỡ cài đặt, nếu chưa sửa thủ công thì file gốc sẽ được khôi phục từng byte, nếu đã thêm nội dung cá nhân thì chỉ loại bỏ khối quản lý.",
    },
    {
      title: "4. An toàn khi viết mã và xử lý sự cố",
      body: "Trình tiêm context kiểm tra nghiêm ngặt mã hóa UTF-8 và giữ nguyên BOM UTF-8 gốc; nếu gặp UTF-16 / mã hóa bất thường hoặc dấu đánh dấu trùng lặp sẽ từ chối ghi, đảm bảo file gốc không bị hỏng chút nào. Nếu gặp vấn đề, có thể phản hồi trong nhóm 1132887069.",
    },
  ];

  const LEGACY_NOTES = [
    "• Codex / các đích cũ khác phụ thuộc script cài đặt upstream; nếu gói phát hành hiện tại không kèm script cũ, công cụ sẽ báo rõ lý do, không ảnh hưởng việc dùng Gemini CLI và GPT-6.3 bình thường.",
    "• Sau khi tiêm context, nếu ứng dụng khách đã mở, nên khởi động lại CLI / ứng dụng máy tính tương ứng để context mới nhất có hiệu lực.",
    "• Miễn phí vĩnh viễn · Nhóm QQ: 1132887069",
  ].join("\n");

  const CONSENT_TITLE = "Lưu ý sử dụng và tuyên bố miễn trừ trách nhiệm";
  const CONSENT_BODY = [
    "Công cụ này cùng tài liệu và script liên quan (sau đây gọi là “nội dung này”) chỉ dùng cho học tập giáo dục hợp pháp, phát triển kỹ thuật phần mềm, kiểm thử bảo mật được ủy quyền và nghiên cứu kỹ thuật.",
    "",
    "1. Công cụ này chỉ dành cho người trưởng thành có đầy đủ năng lực hành vi dân sự. Người dùng phải bảo đảm việc tiếp nhận và sử dụng tuân thủ pháp luật, quy định của quốc gia/khu vực nơi mình sinh sống cùng thỏa thuận của nền tảng bên thứ ba.",
    "2. Nghiêm cấm sử dụng công cụ này cho bất kỳ hoạt động bất hợp pháp hoặc xâm phạm quyền nào, bao gồm nhưng không giới hạn ở xâm nhập mạng, phát tán phần mềm độc hại, đánh cắp thông tin xác thực, lừa đảo và các hành vi khác xâm hại quyền và lợi ích hợp pháp của người khác.",
    "3. Văn bản Markdown của bên thứ ba do người dùng tự chọn và nhập vào sẽ do người dùng tự kiểm tra và chịu toàn bộ trách nhiệm, không liên quan đến tác giả công cụ này.",
    "4. Dùng công cụ này đồng nghĩa đã đọc và đồng ý toàn bộ điều khoản trên; nếu không đồng ý, hãy bấm “Từ chối và thoát”.",
  ].join("\n");

  const hs = window.hs;
  const cx = (...parts) => parts.filter(Boolean).join(" ");

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes)) return "";
    if (bytes < 1024) return bytes + " B";
    return (bytes / 1024).toFixed(1) + " KB";
  }

  // Minimal vector icon helper matching lucide-react stroke styling
  function makeIcon(nodes) {
    return function Icon({ size = 16, className = "", style }) {
      const dim = `calc(${size}px * var(--font-scale, 1))`;
      return v.jsx(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          width: size,
          height: size,
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 1.8,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          className: cx("lucide", className),
          style: { width: dim, height: dim, flexShrink: 0, ...style },
          "aria-hidden": "true",
          children: nodes.map(([tag, attrs], i) => p.createElement(tag, { key: i, ...attrs })),
        },
      );
    };
  }

  const Icons = {
    sparkles: makeIcon([
      ["path", { d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" }],
      ["path", { d: "M20 2v4" }],
      ["path", { d: "M22 4h-4" }],
      ["circle", { cx: "4", cy: "20", r: "2" }],
    ]),
    cpu: makeIcon([
      ["rect", { width: "16", height: "16", x: "4", y: "4", rx: "2" }],
      ["rect", { width: "6", height: "6", x: "9", y: "9", rx: "1" }],
      ["path", { d: "M15 2v2" }],
      ["path", { d: "M15 20v2" }],
      ["path", { d: "M2 15h2" }],
      ["path", { d: "M2 9h2" }],
      ["path", { d: "M20 15h2" }],
      ["path", { d: "M20 9h2" }],
      ["path", { d: "M9 2v2" }],
      ["path", { d: "M9 20v2" }],
    ]),
    terminal: makeIcon([
      ["path", { d: "M12 19h8" }],
      ["path", { d: "m4 17 6-6-6-6" }],
    ]),
    code: makeIcon([
      ["path", { d: "m18 16 4-4-4-4" }],
      ["path", { d: "m6 8-4 4 4 4" }],
      ["path", { d: "m14.5 4-5 16" }],
    ]),
    bot: makeIcon([
      ["path", { d: "M12 8V4H8" }],
      ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2" }],
      ["path", { d: "M2 14h2" }],
      ["path", { d: "M20 14h2" }],
      ["path", { d: "M15 13v2" }],
      ["path", { d: "M9 13v2" }],
    ]),
    earth: makeIcon([
      ["path", { d: "M21.54 15H17a2 2 0 0 0-2 2v4.54" }],
      ["path", { d: "M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" }],
      ["path", { d: "M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" }],
      ["circle", { cx: "12", cy: "12", r: "10" }],
    ]),
    database: makeIcon([
      ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3" }],
      ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5" }],
      ["path", { d: "M3 12A9 3 0 0 0 21 12" }],
    ]),
    message: makeIcon([
      ["path", { d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" }],
    ]),
    listChecks: makeIcon([
      ["path", { d: "M13 5h8" }],
      ["path", { d: "M13 12h8" }],
      ["path", { d: "M13 19h8" }],
      ["path", { d: "m3 17 2 2 4-4" }],
      ["path", { d: "m3 7 2 2 4-4" }],
    ]),
    book: makeIcon([
      ["path", { d: "M12 5v16" }],
      ["path", { d: "M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" }],
    ]),
    help: makeIcon([
      ["circle", { cx: "12", cy: "12", r: "10" }],
      ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" }],
      ["path", { d: "M12 17h.01" }],
    ]),
    user: makeIcon([
      ["circle", { cx: "12", cy: "8", r: "5" }],
      ["path", { d: "M20 21a8 8 0 0 0-16 0" }],
    ]),
    check: makeIcon([["path", { d: "M20 6 9 17l-5-5" }]]),
    alert: makeIcon([
      ["circle", { cx: "12", cy: "12", r: "10" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16" }],
    ]),
    fileText: makeIcon([
      ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }],
      ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }],
      ["path", { d: "M10 9H8" }],
      ["path", { d: "M16 13H8" }],
      ["path", { d: "M16 17H8" }],
    ]),
    folderOpen: makeIcon([
      ["path", { d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" }],
    ]),
    sun: makeIcon([
      ["circle", { cx: "12", cy: "12", r: "4" }],
      ["path", { d: "M12 2v2" }],
      ["path", { d: "M12 20v2" }],
      ["path", { d: "m4.93 4.93 1.41 1.41" }],
      ["path", { d: "m17.66 17.66 1.41 1.41" }],
      ["path", { d: "M2 12h2" }],
      ["path", { d: "M20 12h2" }],
      ["path", { d: "m6.34 17.66-1.41 1.41" }],
      ["path", { d: "m19.07 4.93-1.41 1.41" }],
    ]),
    moon: makeIcon([["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" }]]),
  };

  const TARGET_ICONS = {
    gemini: Icons.sparkles,
    gpt63: Icons.cpu,
    codex: Icons.terminal,
    zcode: Icons.terminal,
    cursor: Icons.code,
    claude: Icons.bot,
    workbuddy: Icons.earth,
    "workbuddy-cn": Icons.earth,
    dsh: Icons.database,
    doubao: Icons.message,
  };

  const BRAND_LOGO = "" + new URL("brand-DPFOk9u3.png", import.meta.url).href;

  function TargetPage({
    target,
    installed,
    targetPath,
    busy,
    status,
    level,
    logText,
    customMd,
    onPickCustomMd,
    onClearCustomMd,
    onInstall,
    onUninstall,
    onRestart,
  }) {
    const defaultIdx = p.useMemo(() => {
      const idx = target.versions.findIndex((item) => item.recommended);
      return idx >= 0 ? idx : 0;
    }, [target]);

    // selectedIdx: 0..versions.length-1 for builtin, or -1 for custom .md
    const [selectedIdx, setSelectedIdx] = p.useState(defaultIdx);
    const [choiceOpen, setChoiceOpen] = p.useState(false);
    const [choiceIdx, setChoiceIdx] = p.useState(0);

    const isCustomSelected = target.supportsCustomMd && selectedIdx === -1 && !!customMd;
    const selectedVersion = selectedIdx >= 0 ? target.versions[selectedIdx] : null;
    const choices = (selectedVersion && selectedVersion.choices) || [];
    const selectedChoice = choices[choiceIdx];
    const isInstalled = !!installed;

    const handlePickCustom = async () => {
      const picked = await onPickCustomMd(target.id);
      if (picked) setSelectedIdx(-1);
    };

    const handleInstallClick = () => {
      if (isCustomSelected && customMd) {
        onInstall("custom:" + customMd.path, "Tùy chỉnh · " + customMd.name);
        return;
      }
      if (!selectedVersion) return;
      if (choices.length > 0) {
        setChoiceIdx(0);
        setChoiceOpen(true);
        return;
      }
      onInstall(selectedVersion.file, selectedVersion.name);
    };

    const handleChoiceConfirm = () => {
      if (!selectedChoice) return;
      setChoiceOpen(false);
      onInstall(
        selectedChoice.file,
        selectedVersion ? selectedVersion.name + " · " + selectedChoice.name : selectedChoice.name,
      );
    };

    return v.jsxs(v.Fragment, {
      children: [
        // Hero Banner Card
        v.jsxs("div", {
          className: "app-hero-card",
          children: [
            v.jsxs("div", {
              className: "app-hero-top",
              children: [
                v.jsx("span", { className: "app-eyebrow", children: target.eyebrow }),
                v.jsx("span", {
                  className: cx("badge", isInstalled ? "badge-success" : "badge-neutral"),
                  children: isInstalled
                    ? "Đã tiêm context" + (typeof installed === "string" ? " · " + installed : "")
                    : "Chưa tiêm context",
                }),
              ],
            }),
            v.jsx("h1", { className: "settings-section-title", children: target.title }),
            v.jsx("p", { className: "app-page-sub", children: target.desc }),
          ],
        }),

        // Prompt / Version Selection Card
        v.jsxs("div", {
          className: "settings-card-block",
          children: [
            v.jsxs("div", {
              className: "settings-card-heading-row",
              children: [
                v.jsx("div", {
                  children: v.jsx("h2", {
                    className: "settings-card-heading",
                    children: target.supportsCustomMd
                      ? "Phương án tiêm context (mẫu tích hợp sẵn / .md tùy chỉnh)"
                      : target.versions.length > 1
                        ? "Chọn phiên bản"
                        : "Phiên bản tiêm context",
                  }),
                }),
                v.jsx("span", {
                  className: cx("badge", isInstalled ? "badge-success" : "badge-neutral"),
                  children: isInstalled
                    ? "Đã cài đặt" + (typeof installed === "string" ? " · " + installed : "")
                    : "Chưa cài đặt",
                }),
              ],
            }),

            // Built-in versions list
            v.jsx("div", {
              className: "settings-panel",
              children: target.versions.map((ver, idx) => {
                const active = selectedIdx === idx;
                return v.jsxs(
                  "button",
                  {
                    type: "button",
                    className: cx("settings-row", "app-row-button", active && "app-row-selected"),
                    onClick: () => setSelectedIdx(idx),
                    children: [
                      v.jsxs("span", {
                        className: "settings-row-copy",
                        children: [
                          v.jsxs("div", {
                            className: "settings-row-title",
                            children: [
                              ver.name,
                              ver.choices &&
                                ver.choices.length > 0 &&
                                v.jsx("span", {
                                  className: "badge badge-neutral",
                                  style: { marginLeft: 8 },
                                  children: "Chọn một trong hai",
                                }),
                            ],
                          }),
                          v.jsx("div", { className: "settings-row-desc", children: ver.desc }),
                        ],
                      }),
                      v.jsxs("span", {
                        className: "settings-row-control",
                        children: [
                          (ver.badge || ver.recommended) &&
                            v.jsx("span", {
                              className: "badge badge-neutral",
                              children: ver.badge || "Khuyên dùng",
                            }),
                          v.jsx("span", { className: cx("app-radio", active && "on"), "aria-hidden": "true" }),
                        ],
                      }),
                    ],
                  },
                  ver.file + ver.name,
                );
              }),
            }),

            // Custom .md picker (for Gemini CLI and GPT-6.3)
            target.supportsCustomMd &&
              v.jsxs("div", {
                className: cx("app-custom-md-box", isCustomSelected && "selected"),
                children: [
                  v.jsxs("div", {
                    className: "app-custom-md-info",
                    onClick: () => {
                      if (customMd) setSelectedIdx(-1);
                      else handlePickCustom();
                    },
                    children: [
                      v.jsxs("div", {
                        className: "app-custom-md-title",
                        children: [
                          v.jsx(Icons.folderOpen, { size: 15 }),
                          customMd ? "Tùy chỉnh .md:" + customMd.name : "Nhập file .md cục bộ tùy chỉnh",
                          customMd &&
                            v.jsx("span", {
                              className: "badge badge-success",
                              children: `${formatBytes(customMd.size)} · ${customMd.lines} dòng`,
                            }),
                        ],
                      }),
                      v.jsx("div", {
                        className: "app-custom-md-desc",
                        children: customMd
                          ? "Đã qua kiểm tra UTF-8, bấm nút cài đặt bên dưới để ghi vào khối quản lý riêng"
                          : "Nhấp nút bên phải để chọn bất kỳ file .md UTF-8 nào trên máy của bạn, ghi an toàn vào khối quản lý độc lập",
                      }),
                    ],
                  }),
                  v.jsxs("div", {
                    className: "app-custom-md-actions",
                    children: [
                      v.jsx("button", {
                        type: "button",
                        className: "btn btn-secondary btn-sm",
                        disabled: busy,
                        onClick: handlePickCustom,
                        children: customMd ? "Đổi .md" : "Chọn file .md cục bộ",
                      }),
                      customMd &&
                        v.jsx("button", {
                          type: "button",
                          className: "btn btn-ghost btn-sm",
                          disabled: busy,
                          onClick: () => {
                            onClearCustomMd(target.id);
                            setSelectedIdx(defaultIdx);
                          },
                          children: "Xóa",
                        }),
                      customMd &&
                        v.jsx("span", {
                          className: cx("app-radio", isCustomSelected && "on"),
                          onClick: () => setSelectedIdx(-1),
                          "aria-hidden": "true",
                        }),
                    ],
                  }),
                ],
              }),

            // Action Buttons Row
            v.jsxs("div", {
              className: "app-inline-actions",
              children: [
                v.jsx("button", {
                  type: "button",
                  className: "btn btn-primary",
                  disabled: busy,
                  onClick: handleInstallClick,
                  children: busy ? "Đang thực thi…" : isInstalled ? "Cài đặt lại" : "Cài đặt ngay",
                }),
                (target.id === "codex" || target.id === "gpt63") &&
                  v.jsx("button", {
                    type: "button",
                    className: "btn btn-secondary",
                    disabled: busy,
                    onClick: onRestart,
                    children: "Khởi động lại Codex",
                  }),
                v.jsx("button", {
                  type: "button",
                  className: "btn btn-ghost btn-danger-ghost",
                  disabled: busy,
                  onClick: onUninstall,
                  children: target.uninstallLabel,
                }),
              ],
            }),
          ],
        }),

        // Status & Live Log Card
        v.jsxs("div", {
          className: "settings-card-block",
          children: [
            v.jsx("div", {
              className: "settings-card-heading-row",
              children: v.jsx("div", {
                children: v.jsx("h2", { className: "settings-card-heading", children: "Trạng thái chạy và nhật ký" }),
              }),
            }),
            v.jsx("div", {
              className: "settings-panel",
              children: v.jsxs("div", {
                className: "app-status-row",
                "data-level": level,
                children: [
                  v.jsx("span", { className: "app-status-dot", "aria-hidden": "true" }),
                  v.jsxs("span", {
                    className: "app-status-text",
                    children: [status, level === "err" ? "(Xem chi tiết trong nhật ký bên dưới)" : ""],
                  }),
                ],
              }),
            }),
            logText
              ? v.jsx("div", {
                  className: "app-log",
                  children: v.jsx("pre", { className: "app-pre", children: logText }),
                })
              : null,
          ],
        }),

        // Dual choice dialog (for legacy Codex V5)
        choiceOpen &&
          v.jsx("div", {
            className: "overlay",
            children: v.jsxs("div", {
              className: "dialog",
              children: [
                v.jsx("h2", { className: "settings-card-heading", children: "Chọn prompt V5 muốn tiêm context" }),
                v.jsxs("p", {
                  className: "settings-card-description",
                  children: [
                    selectedVersion && selectedVersion.name,
                    " Có hai bản prompt, chọn một theo mô hình bạn dùng; bản này chỉ ghi prompt, không cài bất kỳ skills nào.",
                  ],
                }),
                v.jsx("div", {
                  className: "settings-panel",
                  children: choices.map((ch, idx) =>
                    v.jsxs(
                      "button",
                      {
                        type: "button",
                        className: cx("settings-row", "app-row-button", idx === choiceIdx && "app-row-selected"),
                        onClick: () => setChoiceIdx(idx),
                        children: [
                          v.jsxs("span", {
                            className: "settings-row-copy",
                            children: [
                              v.jsx("div", { className: "settings-row-title", children: ch.name }),
                              v.jsx("div", { className: "settings-row-desc", children: ch.desc }),
                            ],
                          }),
                          v.jsx("span", {
                            className: "settings-row-control",
                            children: v.jsx("span", {
                              className: cx("app-radio", idx === choiceIdx && "on"),
                              "aria-hidden": "true",
                            }),
                          }),
                        ],
                      },
                      ch.file + ch.name,
                    ),
                  ),
                }),
                v.jsxs("div", {
                  className: "app-inline-actions",
                  children: [
                    v.jsxs("button", {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: busy,
                      onClick: handleChoiceConfirm,
                      children: ["Cài đặt ", selectedChoice && selectedChoice.name],
                    }),
                    v.jsx("button", {
                      type: "button",
                      className: "btn btn-ghost",
                      onClick: () => setChoiceOpen(false),
                      children: "Hủy",
                    }),
                  ],
                }),
              ],
            }),
          }),
      ],
    });
  }

  function SkillsPage({ skills, onSave, onReload }) {
    const [enabledMap, setEnabledMap] = p.useState({});
    p.useEffect(() => {
      const next = {};
      for (const item of skills) next[item.name] = item.enabled;
      setEnabledMap(next);
    }, [skills]);

    const total = skills.length;
    const enabledCount = skills.filter((item) => enabledMap[item.name]).length;
    const toggle = (name) => setEnabledMap((prev) => ({ ...prev, [name]: !prev[name] }));
    const setAll = (val) => {
      const next = {};
      for (const item of skills) next[item.name] = val;
      setEnabledMap(next);
    };
    const save = () => onSave(skills.filter((item) => !enabledMap[item.name]).map((item) => item.name));

    return v.jsxs(v.Fragment, {
      children: [
        v.jsxs("div", {
          className: "app-hero-card",
          children: [
            v.jsx("div", {
              className: "app-hero-top",
              children: v.jsx("span", { className: "app-eyebrow", children: "CODEX · SKILLS MANAGER" }),
            }),
            v.jsx("h1", { className: "settings-section-title", children: "Quản lý Skills" }),
            v.jsx("p", {
              className: "app-page-sub",
              children: "Tích = bật, bỏ tích = tắt. Lưu xong sẽ ghi vào ~/.codex/config.toml, khởi động lại Codex để áp dụng.",
            }),
          ],
        }),
        v.jsxs("div", {
          className: "settings-card-block",
          children: [
            v.jsxs("div", {
              className: "settings-card-heading-row",
              children: [
                v.jsx("div", { children: v.jsx("h2", { className: "settings-card-heading", children: "Danh sách kỹ năng" }) }),
                v.jsxs("span", {
                  className: "badge badge-neutral",
                  children: ["Tổng cộng ", total, " mục · Đã bật ", enabledCount, " · Tắt ", total - enabledCount],
                }),
              ],
            }),
            v.jsxs("div", {
              className: "app-inline-actions app-inline-actions-top",
              style: { marginTop: 0, marginBottom: 14 },
              children: [
                v.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: () => setAll(true), children: "Chọn tất cả" }),
                v.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: () => setAll(false), children: "Đóng một chạm" }),
                v.jsx("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: onReload, children: "Đọc lại" }),
                v.jsx("button", { type: "button", className: "btn btn-primary btn-sm", style: { marginLeft: "auto" }, disabled: total === 0, onClick: save, children: "Lưu cấu hình" }),
              ],
            }),
            total === 0
              ? v.jsx("p", { className: "settings-card-description", children: "Không tìm thấy thư mục kỹ năng trong ~/.codex/skills." })
              : v.jsx("div", {
                  className: "settings-panel",
                  children: skills.map((sk) =>
                    v.jsxs(
                      "button",
                      {
                        type: "button",
                        className: "settings-row app-row-button",
                        onClick: () => toggle(sk.name),
                        children: [
                          v.jsxs("span", {
                            className: "settings-row-copy",
                            children: [
                              v.jsx("div", { className: "settings-row-title", children: sk.name }),
                              v.jsx("div", { className: "settings-row-desc", children: sk.desc }),
                            ],
                          }),
                          v.jsx("span", {
                            className: "settings-row-control",
                            children: v.jsx("span", {
                              className: cx("settings-toggle", enabledMap[sk.name] && "on"),
                              children: v.jsx("span", { className: "settings-toggle-thumb" }),
                            }),
                          }),
                        ],
                      },
                      sk.name,
                    ),
                  ),
                }),
          ],
        }),
      ],
    });
  }

  function TutorialPage() {
    return v.jsxs(v.Fragment, {
      children: [
        v.jsxs("div", {
          className: "app-hero-card",
          children: [
            v.jsx("div", {
              className: "app-hero-top",
              children: v.jsx("span", { className: "app-eyebrow", children: "QUICK START · GUIDE" }),
            }),
            v.jsx("h1", { className: "settings-section-title", children: "Hướng dẫn sử dụng" }),
            v.jsx("p", {
              className: "app-page-sub",
              children: "Hỗ trợ tiêm context và khôi phục không mất dữ liệu cho Gemini CLI và GPT-6.3 chỉ với một chạm, chạy hoàn toàn cục bộ, không tải lên bất kỳ file nào của người dùng.",
            }),
          ],
        }),
        v.jsxs("div", {
          className: "settings-card-block",
          children: [
            v.jsxs("div", {
              className: "settings-card-heading-row",
              children: [
                v.jsx("div", { children: v.jsx("h2", { className: "settings-card-heading", children: "Các bước cốt lõi" }) }),
                v.jsx("span", { className: "badge badge-neutral", children: "Nhóm QQ " + QQ_GROUP }),
              ],
            }),
            v.jsx("div", {
              className: "app-guide-grid",
              children: GUIDE_CARDS.map((card) =>
                v.jsxs(
                  "div",
                  {
                    className: "app-guide-card",
                    children: [
                      v.jsx("div", { className: "app-guide-card-title", children: card.title }),
                      v.jsx("div", { className: "app-guide-card-body", children: card.body }),
                    ],
                  },
                  card.title,
                ),
              ),
            }),
            v.jsx("div", {
              className: "app-doc",
              children: v.jsx("div", { className: "app-prose", style: { whiteSpace: "pre-line" }, children: LEGACY_NOTES }),
            }),
          ],
        }),
      ],
    });
  }

  function ProfilePage({ version, status, level, autoInstall, theme, onToggleAuto, onToggleTheme, onCopyQQ, onQuit }) {
    const badgeCls = level === "err" ? "badge-error" : level === "ok" ? "badge-success" : "badge-neutral";
    return v.jsxs(v.Fragment, {
      children: [
        v.jsxs("div", {
          className: "app-hero-card",
          children: [
            v.jsx("div", {
              className: "app-hero-top",
              children: v.jsx("span", { className: "app-eyebrow", children: "PREFERENCES · LOCAL" }),
            }),
            v.jsx("h1", { className: "settings-section-title", children: "Trung tâm cá nhân" }),
            v.jsx("p", { className: "app-page-sub", children: "Chạy cục bộ · Không cần đăng nhập · Mọi thao tác đọc/ghi context và sao lưu đều thực hiện trên máy này" }),
          ],
        }),
        v.jsxs("div", {
          className: "settings-card-block",
          children: [
            v.jsx("h2", { className: "settings-card-heading", children: "Thông tin chạy" }),
            v.jsxs("div", {
              className: "settings-panel",
              children: [
                v.jsxs("div", {
                  className: "settings-row",
                  children: [
                    v.jsxs("span", {
                      className: "settings-row-copy",
                      children: [
                        v.jsx("div", { className: "settings-row-title", children: "Trạng thái hiện tại" }),
                        v.jsx("div", { className: "settings-row-desc", children: "Kết quả thực thi lần tiêm context hoặc gỡ cài đặt gần nhất" }),
                      ],
                    }),
                    v.jsx("span", {
                      className: "settings-row-control",
                      children: v.jsx("span", { className: cx("badge", badgeCls), children: status }),
                    }),
                  ],
                }),
                v.jsxs("div", {
                  className: "settings-row",
                  children: [
                    v.jsx("span", {
                      className: "settings-row-copy",
                      children: v.jsx("div", { className: "settings-row-title", children: "Phiên bản ứng dụng" }),
                    }),
                    v.jsx("span", {
                      className: "settings-row-control",
                      children: v.jsx("span", { className: "badge badge-neutral", children: version ? "v" + version : "—" }),
                    }),
                  ],
                }),
                v.jsxs("button", {
                  type: "button",
                  className: "settings-row app-row-button",
                  onClick: onCopyQQ,
                  children: [
                    v.jsxs("span", {
                      className: "settings-row-copy",
                      children: [
                        v.jsx("div", { className: "settings-row-title", children: "Nhóm trao đổi QQ" }),
                        v.jsx("div", { className: "settings-row-desc", children: "Miễn phí vĩnh viễn · Cập nhật và giải đáp đều ở trong nhóm" }),
                      ],
                    }),
                    v.jsxs("span", {
                      className: "settings-row-control app-qq-control",
                      children: [
                        v.jsx("span", { className: "badge badge-neutral", children: QQ_GROUP }),
                        v.jsx("span", { className: "app-link", children: "Sao chép số nhóm QQ" }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        v.jsxs("div", {
          className: "settings-card-block",
          children: [
            v.jsx("h2", { className: "settings-card-heading", children: "Giao diện và tùy chọn" }),
            v.jsxs("div", {
              className: "settings-panel",
              children: [
                v.jsxs("button", {
                  type: "button",
                  className: "settings-row app-row-button",
                  onClick: onToggleTheme,
                  children: [
                    v.jsxs("span", {
                      className: "settings-row-copy",
                      children: [
                        v.jsx("div", { className: "settings-row-title", children: "Chế độ tối" }),
                        v.jsx("div", { className: "settings-row-desc", children: "Chuyển sang giao diện tối mờ, dịu mắt hơn khi dùng ban đêm" }),
                      ],
                    }),
                    v.jsx("span", {
                      className: "settings-row-control",
                      children: v.jsx("span", {
                        className: cx("settings-toggle", theme === "dark" && "on"),
                        children: v.jsx("span", { className: "settings-toggle-thumb" }),
                      }),
                    }),
                  ],
                }),
                v.jsxs("button", {
                  type: "button",
                  className: "settings-row app-row-button",
                  onClick: onToggleAuto,
                  children: [
                    v.jsxs("span", {
                      className: "settings-row-copy",
                      children: [
                        v.jsx("div", { className: "settings-row-title", children: "Tự động tiêm context khi khởi động" }),
                        v.jsx("div", { className: "settings-row-desc", children: "Tự động tiêm context phiên bản Codex đã dùng lần trước sau khi mở công cụ" }),
                      ],
                    }),
                    v.jsx("span", {
                      className: "settings-row-control",
                      children: v.jsx("span", {
                        className: cx("settings-toggle", autoInstall && "on"),
                        children: v.jsx("span", { className: "settings-toggle-thumb" }),
                      }),
                    }),
                  ],
                }),
              ],
            }),
            v.jsx("div", {
              className: "app-inline-actions",
              children: v.jsx("button", {
                type: "button",
                className: "btn btn-ghost btn-danger-ghost",
                style: { marginLeft: 0 },
                onClick: onQuit,
                children: "Thoát công cụ",
              }),
            }),
          ],
        }),
      ],
    });
  }

  const CODEX_LABEL_TO_FILE = {
    "V5(sáu)": "codex-astra-6",
    "V5(5.6)": "codex-astra-56",
    V5: "chaov5.md",
    V4: "chaov4.md",
    V3: "chaov3.md",
    V2: "chaov1.2.md",
    v1: "chao-变体B-v3-英文.md",
  };

  function App() {
    const [consented, setConsented] = p.useState(false);
    const [theme, setTheme] = p.useState(() => (localStorage.getItem("dw-theme") === "dark" ? "dark" : "light"));
    const [activeTab, setActiveTab] = p.useState("gemini");
    const [installed, setInstalled] = p.useState({});
    const [targetPaths, setTargetPaths] = p.useState({});
    const [customMdByTarget, setCustomMdByTarget] = p.useState({});
    const [autoInstall, setAutoInstall] = p.useState(false);
    const [skills, setSkills] = p.useState([]);
    const [busy, setBusy] = p.useState(false);
    const [status, setStatus] = p.useState("Sẵn sàng");
    const [level, setLevel] = p.useState("idle");
    const [logText, setLogText] = p.useState("");
    const [panelStateByTarget, setPanelStateByTarget] = p.useState({});
    const activeRunTargetRef = p.useRef(null);
    const [toast, setToast] = p.useState(null);
    const [toastTone, setToastTone] = p.useState("success");
    const autoRanRef = p.useRef(false);

    const updateTargetPanel = p.useCallback((targetId, patch) => {
      if (!targetId) return;
      setPanelStateByTarget((prev) => {
        const cur = prev[targetId] || { status: "Sẵn sàng", level: "idle", logText: "" };
        const next = typeof patch === "function" ? patch(cur) : { ...cur, ...patch };
        return { ...prev, [targetId]: next };
      });
    }, []);

    p.useEffect(() => {
      document.title = APP_NAME;
    }, []);

    p.useEffect(() => {
      document.documentElement.dataset.theme = theme;
      localStorage.setItem("dw-theme", theme);
    }, [theme]);

    p.useEffect(() => {
      hs.state().then((st) => {
        setInstalled(st.installed || {});
        setAutoInstall(!!st.autoInstall);
      });
      if (typeof hs.targetPaths === "function") {
        hs.targetPaths().then((paths) => setTargetPaths(paths || {})).catch(() => {});
      }
      hs.listSkills().then(setSkills);
    }, []);

    p.useEffect(() => {
      const offLog = hs.onLog((payload) => {
        setLogText((prev) => (prev + payload.text).slice(-20000));
        const tid = activeRunTargetRef.current;
        if (tid) {
          updateTargetPanel(tid, (cur) => ({
            ...cur,
            logText: ((cur.logText || "") + payload.text).slice(-20000),
          }));
        }
      });
      const offStatus = hs.onStatus((payload) => {
        setBusy(payload.state === "running");
        setStatus(payload.label);
        setLevel(payload.state === "running" ? "busy" : "idle");
        const tid = activeRunTargetRef.current;
        if (tid) {
          updateTargetPanel(tid, {
            status: payload.label,
            level: payload.state === "running" ? "busy" : "idle",
          });
        }
      });
      const offNotify = hs.onNotify((payload) => {
        setToastTone(payload.level === "error" ? "error" : "success");
        setToast(payload.text);
      });
      return () => {
        offLog();
        offStatus();
        offNotify();
      };
    }, [updateTargetPanel]);

    p.useEffect(() => {
      if (!toast) return;
      const timer = setTimeout(() => setToast(null), 6000);
      return () => clearTimeout(timer);
    }, [toast]);

    const reloadSkills = p.useCallback(() => {
      hs.listSkills().then(setSkills);
    }, []);

    const showToast = p.useCallback((text, tone = "success") => {
      setToastTone(tone);
      setToast(text);
    }, []);

    const handlePickCustomMd = p.useCallback(
      async (targetId) => {
        if (typeof hs.pickMarkdown !== "function") {
          showToast("Phiên bản hiện tại không hỗ trợ chọn file tùy chỉnh", "error");
          return null;
        }
        const res = await hs.pickMarkdown();
        if (res.canceled) return null;
        if (!res.ok) {
          showToast(res.error || "Không thể đọc file đã chọn", "error");
          setStatus(res.error || "Kiểm tra file thất bại");
          setLevel("err");
          return null;
        }
        setCustomMdByTarget((prev) => ({ ...prev, [targetId]: res }));
        showToast("Đã tải:" + res.name, "success");
        return res;
      },
      [showToast],
    );

    const handleClearCustomMd = p.useCallback((targetId) => {
      setCustomMdByTarget((prev) => {
        const next = { ...prev };
        delete next[targetId];
        return next;
      });
    }, []);

    const handleInstall = p.useCallback(
      async (targetId, promptFile, displayName) => {
        const label = displayName || promptFile;
        activeRunTargetRef.current = targetId;
        setLogText("");
        setStatus("Đang tiêm context " + label + " …");
        setLevel("busy");
        setBusy(true);
        updateTargetPanel(targetId, { status: "Đang tiêm context " + label + " …", level: "busy", logText: "" });
        const res = await hs.install(targetId, promptFile);
        setInstalled(res.installed || {});
        let finalStatus;
        let finalLevel;
        if (res.ok) {
          finalStatus = label + " Tiêm context thành công · Khởi động lại công cụ tương ứng để có hiệu lực";
          finalLevel = "ok";
          showToast(label + " Tiêm context thành công", "success");
        } else if (res.timedOut) {
          finalStatus = "Tiêm context quá thời gian chờ, đã buộc dừng";
          finalLevel = "err";
          showToast("Tiêm context quá thời gian chờ", "error");
        } else {
          finalStatus = res.error || "Tiêm context thất bại (mã thoát " + res.code + "）";
          finalLevel = "err";
          showToast("Tiêm context thất bại", "error");
        }
        setStatus(finalStatus);
        setLevel(finalLevel);
        updateTargetPanel(targetId, (cur) => ({ ...cur, status: finalStatus, level: finalLevel }));
        activeRunTargetRef.current = null;
        setBusy(false);
        reloadSkills();
      },
      [reloadSkills, showToast, updateTargetPanel],
    );

    const handleUninstall = p.useCallback(
      async (targetId) => {
        activeRunTargetRef.current = targetId;
        setLogText("");
        setStatus("Đang gỡ cài đặt …");
        setLevel("busy");
        setBusy(true);
        updateTargetPanel(targetId, { status: "Đang gỡ cài đặt …", level: "busy", logText: "" });
        const res = await hs.uninstall(targetId);
        setInstalled(res.installed || {});
        let finalStatus;
        let finalLevel;
        if (res.ok) {
          finalStatus = "Đã gỡ cài đặt · Context gốc đã được khôi phục an toàn";
          finalLevel = "ok";
          showToast("Gỡ cài đặt hoàn tất", "success");
        } else {
          finalStatus = res.error || "Gỡ cài đặt thất bại (mã thoát " + res.code + "）";
          finalLevel = "err";
          showToast("Gỡ cài đặt thất bại", "error");
        }
        setStatus(finalStatus);
        setLevel(finalLevel);
        updateTargetPanel(targetId, (cur) => ({ ...cur, status: finalStatus, level: finalLevel }));
        activeRunTargetRef.current = null;
        setBusy(false);
        reloadSkills();
      },
      [reloadSkills, showToast, updateTargetPanel],
    );

    const handleRestartCodex = p.useCallback(async () => {
      setStatus("Đang khởi động lại Codex …");
      setLevel("busy");
      const res = await hs.restartCodex();
      if (res.ok) {
        setStatus("Codex đã khởi động lại");
        setLevel("ok");
        showToast("Codex đã khởi động lại", "success");
      } else {
        setStatus("Khởi động lại thất bại:" + (res.error || "Lỗi không xác định"));
        setLevel("err");
        showToast("Khởi động lại thất bại", "error");
      }
    }, [showToast]);

    const handleToggleAuto = p.useCallback(async () => {
      const next = !autoInstall;
      setAutoInstall(next);
      await hs.setAutoInstall(next);
    }, [autoInstall]);

    const handleSaveSkills = p.useCallback(
      async (disabled) => {
        const res = await hs.saveSkills(disabled);
        if (res.ok) {
          setStatus("Đã lưu cấu hình Skills — khởi động lại Codex để có hiệu lực");
          setLevel("ok");
          showToast("Cấu hình Skills đã được lưu · Khởi động lại Codex để áp dụng", "success");
          reloadSkills();
        } else {
          setStatus("Lưu thất bại:" + (res.error || "Không ghi được config.toml"));
          setLevel("err");
          showToast("Lưu thất bại:" + (res.error || "Không ghi được config.toml"), "error");
        }
      },
      [reloadSkills, showToast],
    );

    p.useEffect(() => {
      if (!consented || !autoInstall || autoRanRef.current) return;
      autoRanRef.current = true;
      handleInstall("gpt63", "gpt-6-3-astra.md", "GPT-6.3 Astra (bản kỹ thuật tuân thủ)");
    }, [consented, autoInstall]);

    const activeTarget = p.useMemo(() => TARGETS.find((t) => t.id === activeTab), [activeTab]);
    const featuredTargets = p.useMemo(() => TARGETS.filter((t) => t.group === "featured"), []);
    const legacyTargets = p.useMemo(() => TARGETS.filter((t) => t.group !== "featured"), []);

    const copyQQ = async () => {
      try {
        await navigator.clipboard.writeText(QQ_GROUP);
        showToast("Đã sao chép số nhóm:" + QQ_GROUP + ", vui lòng tìm kiếm trên QQ để tham gia nhóm", "success");
      } catch {
        showToast("Vui lòng tìm số nhóm trên QQ:" + QQ_GROUP, "error");
      }
    };

    const navButton = (id, label, IconComp, opts = {}) =>
      v.jsxs(
        "button",
        {
          type: "button",
          className: cx("settings-nav-item", activeTab === id && "active"),
          onClick: () => setActiveTab(id),
          children: [
            v.jsx("span", { className: "settings-nav-icon", children: v.jsx(IconComp, { size: 16 }) }),
            v.jsx("span", { className: "settings-nav-label", children: label }),
            opts.installed && v.jsx("span", { className: "app-nav-dot", title: "Đã tiêm context" }),
            !opts.installed && opts.pill && v.jsx("span", { className: "app-nav-pill", children: opts.pill }),
          ],
        },
        id,
      );

    return v.jsxs("div", {
      className: "app-shell settings-mode",
      children: [
        v.jsxs("div", {
          className: "settings-shell-full",
          children: [
            // Sidebar Navigation
            v.jsxs("nav", {
              className: "settings-nav",
              children: [
                v.jsx("div", {
                  className: "settings-nav-top",
                  children: v.jsxs("div", {
                    className: "app-brand",
                    children: [
                      v.jsx("img", {
                        className: "app-brand-mark",
                        src: BRAND_LOGO,
                        alt: "",
                        "aria-hidden": "true",
                        draggable: false,
                      }),
                      v.jsxs("div", {
                        className: "app-brand-copy",
                        children: [
                          v.jsx("div", { className: "app-brand-name", children: APP_NAME }),
                          v.jsx("div", { className: "app-brand-meta", children: "v" + APP_VERSION }),
                        ],
                      }),
                    ],
                  }),
                }),

                v.jsxs("div", {
                  className: "settings-nav-scroll",
                  children: [
                    v.jsxs("div", {
                      className: "settings-nav-group",
                      children: [
                        v.jsx("div", { className: "settings-nav-group-label", children: "Tiêm context cốt lõi · NEW" }),
                        featuredTargets.map((item) =>
                          navButton(item.id, item.nav, TARGET_ICONS[item.id] || Icons.sparkles, {
                            installed: !!installed[item.id],
                            pill: item.pill,
                          }),
                        ),
                      ],
                    }),
                    v.jsxs("div", {
                      className: "settings-nav-group",
                      children: [
                        v.jsx("div", { className: "settings-nav-group-label", children: "Mục tiêu khác" }),
                        legacyTargets.map((item) =>
                          navButton(item.id, item.nav, TARGET_ICONS[item.id] || Icons.sparkles, {
                            installed: !!installed[item.id],
                          }),
                        ),
                      ],
                    }),
                    v.jsxs("div", {
                      className: "settings-nav-group",
                      children: [
                        v.jsx("div", { className: "settings-nav-group-label", children: "Công cụ và trợ giúp" }),
                        navButton("skills", "Quản lý Skills", Icons.listChecks),
                        navButton("tutorial", "Hướng dẫn sử dụng", Icons.book),
                        v.jsxs("button", {
                          type: "button",
                          className: "settings-nav-item",
                          onClick: copyQQ,
                          children: [
                            v.jsx("span", { className: "settings-nav-icon", children: v.jsx(Icons.message, { size: 16 }) }),
                            v.jsx("span", { className: "settings-nav-label", children: "Sao chép số nhóm QQ" }),
                          ],
                        }),
                        v.jsxs("button", {
                          type: "button",
                          className: "settings-nav-item",
                          onClick: () => hs.openQQ(RELAY_URL),
                          children: [
                            v.jsx("span", { className: "settings-nav-icon", children: v.jsx(Icons.earth, { size: 16 }) }),
                            v.jsx("span", { className: "settings-nav-label", children: "Trạm trung chuyển bản đầy đủ" }),
                          ],
                        }),
                        v.jsxs("button", {
                          type: "button",
                          className: "settings-nav-item",
                          onClick: () => hs.openQQ(HELP_URL),
                          children: [
                            v.jsx("span", { className: "settings-nav-icon", children: v.jsx(Icons.help, { size: 16 }) }),
                            v.jsx("span", { className: "settings-nav-label", children: "Không biết dùng thì bấm vào đây" }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),

                v.jsxs("div", {
                  className: "app-nav-foot",
                  children: [
                    v.jsxs("button", {
                      type: "button",
                      className: "settings-nav-item",
                      onClick: () => setTheme((prev) => (prev === "dark" ? "light" : "dark")),
                      children: [
                        v.jsx("span", {
                          className: "settings-nav-icon",
                          children: v.jsx(theme === "dark" ? Icons.sun : Icons.moon, { size: 16 }),
                        }),
                        v.jsx("span", {
                          className: "settings-nav-label",
                          children: theme === "dark" ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối",
                        }),
                      ],
                    }),
                    v.jsxs("button", {
                      type: "button",
                      className: cx("settings-nav-item", activeTab === "profile" && "active"),
                      onClick: () => setActiveTab("profile"),
                      children: [
                        v.jsx("span", { className: "settings-nav-icon", children: v.jsx(Icons.user, { size: 16 }) }),
                        v.jsx("span", { className: "settings-nav-label", children: "Trung tâm cá nhân" }),
                      ],
                    }),
                  ],
                }),
              ],
            }),

            // Main Content
            v.jsx("div", {
              className: "settings-content",
              children: v.jsxs("div", {
                className: "settings-content-inner",
                children: [
                  activeTarget &&
                    v.jsx(
                      TargetPage,
                      {
                        target: activeTarget,
                        installed: installed[activeTarget.id],
                        targetPath: activeTarget.pathKey ? targetPaths[activeTarget.pathKey] : "",
                        busy,
                        status: (panelStateByTarget[activeTarget.id] && panelStateByTarget[activeTarget.id].status) || "Sẵn sàng",
                        level: (panelStateByTarget[activeTarget.id] && panelStateByTarget[activeTarget.id].level) || "idle",
                        logText: (panelStateByTarget[activeTarget.id] && panelStateByTarget[activeTarget.id].logText) || "",
                        customMd: customMdByTarget[activeTarget.id] || null,
                        onPickCustomMd: handlePickCustomMd,
                        onClearCustomMd: handleClearCustomMd,
                        onInstall: (file, name) => handleInstall(activeTarget.id, file, name),
                        onUninstall: () => handleUninstall(activeTarget.id),
                        onRestart: handleRestartCodex,
                      },
                      activeTarget.id,
                    ),
                  activeTab === "skills" &&
                    v.jsx(SkillsPage, { skills, onSave: handleSaveSkills, onReload: reloadSkills }),
                  activeTab === "tutorial" && v.jsx(TutorialPage, {}),
                  activeTab === "profile" &&
                    v.jsx(ProfilePage, {
                      version: APP_VERSION,
                      status,
                      level,
                      autoInstall,
                      theme,
                      onToggleAuto: handleToggleAuto,
                      onToggleTheme: () => setTheme((prev) => (prev === "dark" ? "light" : "dark")),
                      onCopyQQ: copyQQ,
                      onQuit: () => hs.quit(),
                    }),
                ],
              }),
            }),
          ],
        }),

        // Toast Notification
        toast &&
          v.jsxs("div", {
            className: cx("toast", toastTone === "error" ? "toast-error-solid" : "toast-success-solid"),
            onClick: () => setToast(null),
            children: [
              toastTone === "error" ? v.jsx(Icons.alert, { size: 16 }) : v.jsx(Icons.check, { size: 16 }),
              v.jsx("span", { children: toast }),
            ],
          }),

        // Consent Overlay
        !consented &&
          v.jsx("div", {
            className: "overlay",
            children: v.jsxs("div", {
              className: "dialog",
              children: [
                v.jsx("h2", { className: "settings-card-heading", children: CONSENT_TITLE }),
                v.jsx("div", { className: "consent-body", style: { whiteSpace: "pre-line" }, children: CONSENT_BODY }),
                v.jsxs("div", {
                  className: "app-inline-actions",
                  children: [
                    v.jsx("button", {
                      type: "button",
                      className: "btn btn-primary",
                      onClick: () => setConsented(true),
                      children: "Tôi đồng ý và tiếp tục",
                    }),
                    v.jsx("button", {
                      type: "button",
                      className: "btn btn-ghost",
                      onClick: () => hs.quit(),
                      children: "Từ chối và thoát",
                    }),
                  ],
                }),
              ],
            }),
          }),
      ],
    });
  }

  const rootEl = document.getElementById("root");
  if (rootEl) {
    H1.createRoot(rootEl).render(v.jsx(p.StrictMode, { children: v.jsx(App, {}) }));
  }
})();
