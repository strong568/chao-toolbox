<div align="center">

# chao-toolbox · Hộp công cụ chao v4.6.4

**Tiêm context một chạm cho 9 client AI · nhập file `.md` tự chọn · sao lưu tự động, khôi phục nguyên trạng · giao diện mờ sáng/tối · Windows portable, không cần cài đặt**

Bản fork tiếng Việt của [zzz178493/chao-toolbox](https://github.com/zzz178493/chao-toolbox) — giao diện ứng dụng và tài liệu đã được dịch sang tiếng Việt.

[English / 中文](README.md) · [Tải bản phát hành](https://github.com/zzz178493/chao-toolbox/releases/latest) · [Repo gốc](https://github.com/zzz178493/chao-toolbox)

</div>

## Giới thiệu

chao-toolbox là ứng dụng desktop (Electron, Windows x64 portable) quản lý context toàn cục cho các client AI. Ứng dụng ghi phương án đóng gói sẵn — hoặc file Markdown `.md` do bạn tự chọn — vào khối quản lý riêng trong file cấu hình của từng client, giữ nguyên nội dung cũ, tự động sao lưu trước khi ghi và khôi phục nguyên trạng khi gỡ cài đặt.

Các client được hỗ trợ (9 đầu mối):

| Client | File đích |
| --- | --- |
| Gemini CLI | `~/.gemini/GEMINI.md` |
| GPT-6.3 / Codex | `~/.codex/AGENTS.md` |
| Claude Code | file context của Claude Code |
| Cursor | file rule `.mdc` |
| ZCode | hồ sơ bộ nhớ thật của ZCode |
| WorkBuddy (quốc tế / nội địa) | hồ sơ bộ nhớ thật của WorkBuddy |
| DeepSeek Harness | plugin + context của DeepSeek Harness |
| Antigravity (agarmor) | cài đặt một chạm, kiểm chứng, proxy cục bộ, bảng HUD |

## Tính năng chính

- **Tiêm một chạm**: chọn phương án đóng gói sẵn hoặc file `.md` UTF-8 bất kỳ trên máy; ứng dụng kiểm tra mã hoá và giới hạn dung lượng trước khi ghi.
- **Sao lưu an toàn**: trước mỗi lần ghi đều tạo bản sao lưu kèm kiểm chứng SHA-256 chống sửa đổi; gỡ cài đặt là khôi phục đúng nội dung gốc, không để lại dấu vết.
- **Cài lại idempotent**: chạy lại nhiều lần không nhân đôi nội dung; đổi phương án qua lại vẫn sạch.
- **Trạng thái thời gian thực**: thanh bên hiển thị trạng thái đã tiêm/chưa tiêm của từng client dựa trên kiểm tra đĩa thật.
- **Giao diện hai chủ đề**: sáng/tối dạng mờ (frosted), có hướng dẫn sử dụng tích hợp cho người mới.
- **Portable**: giải nén là chạy, không cần cài Node/Python; kèm script gỡ bản portable không để lại dấu vết.

## Cách dùng nhanh

1. Tải bản Windows portable mới nhất từ [Releases của repo gốc](https://github.com/zzz178493/chao-toolbox/releases/latest) (hoặc tự build từ mã nguồn, xem mục dưới).
2. Giải nén và chạy ứng dụng.
3. Chọn client ở thanh bên trái (ví dụ Gemini CLI, GPT-6.3, Claude Code…).
4. Chọn phương án đóng gói sẵn được khuyên dùng, hoặc bấm **Chọn file .md trên máy** để dùng file Markdown của riêng bạn.
5. Bấm **Tiêm / Cài đặt**; ứng dụng tự sao lưu file gốc rồi ghi vào khối quản lý riêng.
6. Muốn quay lại như cũ: bấm **Gỡ cài đặt** ở cùng panel — nội dung gốc được khôi phục nguyên trạng.

> Lưu ý: luôn đóng client đích (hoặc khởi động lại sau khi tiêm) để context mới được nạp.

## Build từ mã nguồn

Yêu cầu: Node.js (để ghép renderer và kiểm tra cú pháp). Ứng dụng đích là Windows; các script tiêm là PowerShell.

```bash
# Ghép dist/assets từ renderer/ (vendor + app-ui.js + theme)
npm run build:renderer

# Kiểm tra cú pháp các file chính
npm run check
```

Cấu trúc chính:

- `renderer/app-ui.js` — mã nguồn giao diện (bản tiếng Việt nằm ở đây)
- `electron/main.cjs`, `electron/preload.cjs` — tiến trình chính Electron
- `install-*.ps1` — các script tiêm/gỡ cho từng client
- `prompts/` — các phương án context đóng gói sẵn
- `scripts/assemble-dist.mjs` — ghép `dist/` từ `renderer/`

## An toàn và lưu ý

- Mọi thao tác đọc/ghi, sao lưu và khôi phục đều diễn ra trên máy của bạn; ứng dụng không tải lên file hay cấu hình nào.
- File `.md` do bạn tự nhập thuộc trách nhiệm kiểm duyệt của bạn.
- Chỉ dùng cho mục đích phát triển phần mềm hợp pháp, học tập và nghiên cứu kỹ thuật được uỷ quyền; tuân thủ pháp luật nơi bạn sinh sống và điều khoản của từng nền tảng.
- Giấy phép của các thành phần bên thứ ba được giữ nguyên trong `third_party/` và `THIRD_PARTY_NOTICES.md`.

## Ghi công

- Tác giả gốc: [zzz178493/chao-toolbox](https://github.com/zzz178493/chao-toolbox)
- Bản fork này chỉ bổ sung bản dịch tiếng Việt cho giao diện và tài liệu; mọi tính năng thuộc về repo gốc.
