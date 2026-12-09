# VOICEVOX tiếng Việt (voicevox-vi)

Đây là bản fork **không chính thức** của [VOICEVOX Editor](https://github.com/VOICEVOX/voicevox), trong đó giao diện đã được dịch sang tiếng Việt.

VOICEVOX là phần mềm đọc văn bản tiếng Nhật (text-to-speech) và hát (singing synthesis) miễn phí, với nhiều giọng nhân vật.
Bản gốc chỉ có giao diện tiếng Nhật. Bản fork này giúp người Việt dùng VOICEVOX dễ hơn mà vẫn đọc tiếng Nhật như bản gốc.

> [!IMPORTANT]
> Đây không phải sản phẩm của nhóm phát triển VOICEVOX. Đừng báo lỗi của bản fork này lên repo VOICEVOX gốc.

## Bản fork này thêm gì

- **Giao diện tiếng Việt**: đổi ngôn ngữ trong `Cài đặt` → `Ngôn ngữ` (日本語 / Tiếng Việt). Mặc định vẫn là tiếng Nhật.
  Phần đã dịch gồm menu, màn hình Nói (Talk), trình soạn bài hát (Song), các hộp thoại, thông báo, màn hình thiết lập engine và các hộp thoại hệ thống.
- **Hiển thị cách đọc bằng romaji**: trong `Cài đặt` → `Hiển thị cách đọc`, chọn Romaji. Khi đó cách đọc hiện dạng `watashi wa` thay vì `ワタシワ`.
  Phần này chỉ đổi cách hiển thị, không đổi cách đọc.
- **Nút dịch sang tiếng Nhật (DeepL)**: gõ tiếng Việt vào ô văn bản, bấm nút dịch để chuyển sang tiếng Nhật.
  Câu gốc được giữ lại dưới dạng ghi chú `[...]`, phần này không được đọc lên.
  Cần khóa API DeepL. Xem [Dùng nút dịch DeepL](#dùng-nút-dịch-deepl).

Những thứ **cố ý giữ tiếng Nhật**:

- Tên nhân vật và phong cách giọng.
- Tài liệu điều khoản sử dụng.
- Các tag trong mẫu tên file (`$キャラ$`, `$テキスト$`…), vì đây là định dạng dữ liệu.
- Thông báo lỗi dành cho lập trình viên.

## Cài đặt và chạy (Windows)

### 1. Chuẩn bị

1. Cài [VOICEVOX chính thức](https://voicevox.hiroshiba.jp/). Bản fork này **dùng engine tổng hợp giọng nói của bản chính thức**, nên đừng gỡ nó.
   Mở bản chính thức một lần để nó tải và cài engine, sau đó đóng lại.
2. Cài [Node.js](https://nodejs.org/) đúng phiên bản ghi trong file [.node-version](../.node-version).
3. Clone repo về máy:

   ```bash
   git clone https://github.com/Mirra-mira/voicevox-vi.git
   cd voicevox-vi
   git checkout voicevox-vi
   ```

4. Cài thư viện. Repo dùng `pnpm`, được bật qua `corepack` có sẵn trong Node.js:

   ```bash
   corepack enable
   corepack pnpm i
   ```

### 2. Cấu hình engine

Sao chép `.env.example` thành `.env`, rồi sửa 2 chỗ:

- `VITE_APP_NAME=voicevox-vi`: để bản này lưu cài đặt riêng (`%APPDATA%\voicevox-vi`), không đụng tới cài đặt của bản chính thức.
- `executionFilePath` trong `VITE_DEFAULT_ENGINE_INFOS`: đường dẫn tới file `run.exe` của engine. Tùy phiên bản VOICEVOX, file này nằm ở một trong hai chỗ:
  - `C:/Users/<tên bạn>/AppData/Roaming/voicevox/vvpp-engines/VOICEVOX_Engine+074fc39e-678b-4c13-8916-ffca8d505d1d/run.exe`
  - `C:/Users/<tên bạn>/AppData/Local/Programs/VOICEVOX/vv-engine/run.exe`

Trong đường dẫn phải dùng dấu `/`, không dùng `\`.

> [!WARNING]
> Không mở bản chính thức và bản này cùng lúc, vì cả hai cùng dùng cổng `50021` của engine.

### 3. Chạy thử (chế độ phát triển)

```bash
corepack pnpm electron:serve
```

### 4. Đóng gói thành app dùng hằng ngày

```bash
corepack pnpm electron:build:compile
corepack pnpm exec electron-builder --config ./build/electronBuilderConfig.ts --publish never --dir
```

App nằm ở `dist_electron/win-unpacked/VOICEVOX-vi.exe`. Thư mục `win-unpacked` là app hoàn chỉnh, không cần cài đặt.
Bạn có thể chép cả thư mục này ra chỗ khác và tạo shortcut ra Desktop.

- App không có chữ ký số, nên lần đầu mở Windows có thể cảnh báo: bấm **More info → Run anyway**.
- Mỗi lần cập nhật code, chạy lại 2 lệnh trên.

## Dùng nút dịch DeepL

VOICEVOX chỉ đọc được tiếng Nhật. Nút dịch giúp bạn viết câu bằng tiếng Việt (hoặc ngôn ngữ khác), rồi để DeepL dịch sang tiếng Nhật ngay trong ô văn bản.
Tính năng này chỉ có ở bản desktop (Electron), không có ở bản trình duyệt.

### 1. Lấy khóa API (miễn phí)

1. Đăng ký tài khoản **DeepL API Free** tại [deepl.com/pro-api](https://www.deepl.com/pro-api).
   Gói Free cho dịch 500.000 ký tự mỗi tháng. Lúc đăng ký DeepL có thể yêu cầu thẻ để xác minh, nhưng gói Free không bị tính phí.
2. Vào trang tài khoản DeepL, mục **API Keys**, sao chép khóa. Khóa của gói Free có đuôi `:fx`.

> [!CAUTION]
> Khóa API giống như mật khẩu. Đừng đưa nó vào code, file `.env` hay commit lên GitHub.
> Bạn chỉ cần nhập khóa trong app; app lưu nó trong file cài đặt trên máy bạn (`%APPDATA%\voicevox-vi\config.json`).

### 2. Bật tính năng

Mở `Cài đặt` → `Tùy chọn`, kéo xuống phần `Dịch thuật`:

1. Bật **Nút dịch sang tiếng Nhật (DeepL)**. Khi bật, app cũng tự bật **Tính năng ghi chú** (`[...]`) để giữ câu gốc.
2. Dán khóa vào ô **DeepL API key**.

### 3. Cách dùng

1. Gõ câu vào ô văn bản, ví dụ `Xin chào, rất vui được gặp bạn`.
2. Bấm nút dịch (biểu tượng chữ A/文) ở ô đó. Nội dung ô sẽ thành:

   ```text
   [Xin chào, rất vui được gặp bạn]こんにちは、お会いできてうれしいです
   ```

   Phần trong `[...]` là câu gốc, chỉ để ghi chú và **không được đọc lên**. VOICEVOX chỉ đọc phần tiếng Nhật phía sau.
3. Nếu sửa câu gốc trong `[...]` rồi bấm dịch lại, app sẽ dịch lại từ câu gốc và thay phần tiếng Nhật.

Kết quả dịch là văn bản bình thường, nên bạn vẫn sửa tay phần tiếng Nhật được nếu muốn đổi cách nói.

### Lỗi thường gặp

| Thông báo | Nguyên nhân / cách xử lý |
| --- | --- |
| Chưa nhập DeepL API key | Nhập khóa trong `Cài đặt` → `Tùy chọn` → `Dịch thuật`. |
| API key không đúng | Khóa sai hoặc đã bị thu hồi. Sao chép lại khóa từ trang tài khoản DeepL. |
| Đã dùng hết hạn mức ký tự | Đã dùng hết 500.000 ký tự của tháng. Chờ sang tháng sau hoặc nâng cấp gói. |
| Không kết nối được tới DeepL | Kiểm tra mạng Internet, tường lửa hoặc proxy. |

> [!NOTE]
> Khi bấm dịch, câu bạn nhập sẽ được gửi tới máy chủ của DeepL. Đừng dịch nội dung nhạy cảm nếu bạn không muốn gửi nó ra ngoài.

## Cập nhật từ VOICEVOX gốc

Repo này theo dõi VOICEVOX gốc qua remote `upstream`:

```bash
git remote add upstream https://github.com/VOICEVOX/voicevox.git  # chỉ làm lần đầu
git fetch upstream
git merge upstream/main
```

Sau khi merge, nếu bản gốc thêm chữ tiếng Nhật mới thì phần đó sẽ hiện tiếng Nhật cho tới khi được dịch.

## Cách thêm / sửa bản dịch

- Bản dịch nằm ở [src/i18n/locales/](../src/i18n/locales/): `ja.ts` là bản gốc (định nghĩa key), `vi.ts` là tiếng Việt.
- Thêm key mới vào `ja.ts` trước, rồi thêm vào `vi.ts`. Nếu `vi.ts` thiếu key, `corepack pnpm typecheck` sẽ báo lỗi.
- Trong component, dùng hàm `t("nhóm.key")` import từ `@/i18n`. Hàm này có kiểm tra kiểu nên gõ sai key sẽ bị báo lỗi.
- Các hộp thoại hệ thống của Electron (main process) dùng `tMain()` trong [src/backend/electron/i18n.ts](../src/backend/electron/i18n.ts).

Kiểm tra trước khi commit:

```bash
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm test:unit
```

## Tài liệu của VOICEVOX gốc

- [Bản dịch tiếng Việt của README gốc](../docs/README.vi.md): hướng dẫn phát triển, test, build… do nhóm VOICEVOX viết.
- [Hướng dẫn đóng góp cho VOICEVOX gốc (bản dịch)](./CONTRIBUTING.md) — bản gốc: [CONTRIBUTING.md](../CONTRIBUTING.md)
- [README gốc (tiếng Nhật)](../README.md)

## Giấy phép và điều khoản

- Mã nguồn: giữ nguyên giấy phép của VOICEVOX gốc, [LGPL v3](../LGPL_LICENSE) (xem thêm [LICENSE](../LICENSE)).
  Bản dịch tham khảo (không có giá trị pháp lý): [LICENSE.vi.md](../docs/LICENSE.vi.md), [LGPL_LICENSE.vi.md](../docs/LGPL_LICENSE.vi.md).
- **Giọng nhân vật**: mỗi nhân vật có điều khoản sử dụng riêng. Khi dùng âm thanh tạo ra (đăng video, v.v.) thường phải ghi tên dạng `VOICEVOX:<tên nhân vật>`.
  Hãy đọc điều khoản của từng nhân vật trong app (`Trợ giúp` → `Điều khoản thư viện giọng`) hoặc trên [trang chính thức](https://voicevox.hiroshiba.jp/).
