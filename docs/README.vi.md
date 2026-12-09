# VOICEVOX (bản dịch tiếng Việt của README gốc)

> [!NOTE]
> Đây là bản dịch tiếng Việt của [README.md gốc](../README.md) (tiếng Nhật) do nhóm phát triển VOICEVOX viết.
> Bản dịch có thể chậm hơn bản gốc; nếu có khác biệt, hãy theo bản gốc.
> Lệnh `pnpm` dưới đây có thể chạy bằng `corepack pnpm` nếu bạn chưa cài `pnpm` riêng.
> Các liên kết tới tài liệu trong `docs/` vẫn là tài liệu tiếng Nhật.

Đây là trình biên tập (editor) của [VOICEVOX](https://voicevox.hiroshiba.jp/).

(Engine ở [VOICEVOX ENGINE](https://github.com/VOICEVOX/voicevox_engine/),
core ở [VOICEVOX CORE](https://github.com/VOICEVOX/voicevox_core/),
cấu trúc tổng thể xem chi tiết [tại đây](./全体構成.md).)

## Dành cho người dùng

Đây là trang dành cho phát triển. Về cách sử dụng, hãy xem [trang chính thức của VOICEVOX](https://voicevox.hiroshiba.jp/).

## Dành cho người muốn đóng góp cho dự án

Dự án VOICEVOX hoan nghênh mọi người quan tâm tham gia.
Có sẵn [hướng dẫn quy trình đóng góp](../CONTRIBUTING.md).

Nói đến đóng góp thì người ta hay nghĩ đến viết code, nhưng còn nhiều cách tham gia khác như viết tài liệu, viết test, tham gia thảo luận các đề xuất cải tiến.
Cũng có các task dành cho người mới, rất mong mọi người tham gia.

Editor của VOICEVOX dùng Electron, TypeScript, Vue, Vuex…, nên cấu trúc tổng thể khá khó nắm bắt.
Tài liệu [Đi một vòng quanh code](./コードの歩き方.md) giới thiệu cấu trúc này, hy vọng sẽ giúp ích cho việc phát triển.

Khi tạo pull request để giải quyết một Issue, để tránh trùng việc với người khác, hãy báo trên Issue rằng bạn đã bắt đầu làm, hoặc tạo Draft pull request ngay từ đầu.

Việc thảo luận phát triển và trò chuyện diễn ra trên [server Discord không chính thức của VOICEVOX](https://discord.gg/WMwWetrzuh). Cứ thoải mái tham gia.

### Nguyên tắc thiết kế

Xem [Định hướng thiết kế UX/UI](./UX・UIデザインの方針.md).

## Thiết lập môi trường

Cài Node.js đúng phiên bản ghi trong [.node-version](../.node-version).
Dùng công cụ quản lý Node.js (như [nvs](https://github.com/jasongin/nvs) hay [nvm](https://github.com/nvm-sh/nvm)) sẽ cài dễ hơn và tự động chuyển phiên bản Node.js.

Sau khi cài Node.js, hãy Fork [repo này](https://github.com/VOICEVOX/voicevox.git) rồi `git clone` về.

### Cài thư viện phụ thuộc

Chạy lệnh sau để cài đặt / cập nhật thư viện phụ thuộc.

```bash
npm i -g pnpm # chỉ lần đầu
pnpm i
```

### Thiết lập AI agent (tùy chọn)

Chạy lệnh sau để tạo các file dành cho AI agent như Codex CLI hay Claude Code.

```bash
pnpm run setup-agents
```

## Chạy

### Chuẩn bị engine

Sao chép `.env.example` thành `.env`, rồi đặt `executionFilePath` trong `VITE_DEFAULT_ENGINE_INFOS` thành đường dẫn tới `vv-engine/run.exe` trong [bản VOICEVOX chính thức](https://voicevox.hiroshiba.jp/) là chạy được.

Trên Windows, nếu không đổi thư mục cài đặt thì dùng `%LOCALAPPDATA%/Programs/VOICEVOX/vv-engine/run.exe`.
Lưu ý: ký tự phân cách đường dẫn là `/`, không phải `\`.

Nếu dùng `VOICEVOX.app` cho macOS, dùng `/path/to/VOICEVOX.app/Contents/Resources/vv-engine/run`.

Trên Linux, dùng lệnh `vv-engine/run` có trong bản tar.gz tải từ [Releases](https://github.com/VOICEVOX/voicevox/releases/).
Với bản AppImage, có thể mount hệ thống file bằng `$ /path/to/VOICEVOX.AppImage --appimage-mount`.

Nếu bạn đã chạy server API của engine riêng (tách khỏi việc chạy VOICEVOX editor) thì không cần đặt `executionFilePath`, nhưng thay vào đó hãy đặt `executionEnabled` thành `false`.
Điều này cũng áp dụng khi bạn đang mở bản VOICEVOX chính thức.

Muốn đổi địa chỉ endpoint của API engine, hãy sửa `host` trong `VITE_DEFAULT_ENGINE_INFOS`.

### Chạy Electron

```bash
# Chạy ở môi trường thuận tiện cho phát triển
pnpm run electron:serve

# Chạy ở môi trường gần với bản build
pnpm run electron:serve --mode production

# Chạy kèm tham số
pnpm run electron:serve -- ...
```

Repo của engine tổng hợp giọng nói ở đây: <https://github.com/VOICEVOX/voicevox_engine>

### Chạy Storybook

Có thể dùng Storybook để phát triển component.

```bash
pnpm run storybook
```

Storybook của nhánh main có thể xem tại [VOICEVOX/preview-pages](https://github.com/VOICEVOX/preview-pages).
<https://voicevox.github.io/preview-pages/preview/editor/branch-main/storybook/index.html>

### Chạy bản trình duyệt (đang phát triển)

Khởi động engine tổng hợp giọng nói riêng, chạy lệnh dưới rồi mở địa chỉ localhost được hiển thị.

```bash
pnpm run browser:serve
```

Ngoài ra, bản build của nhánh main được deploy lên [VOICEVOX/preview-pages](https://github.com/VOICEVOX/preview-pages).
<https://voicevox.github.io/preview-pages/preview/editor/branch-main/editor/index.html>
Hiện tại vẫn cần chạy engine tổng hợp giọng nói trên máy của bạn.

## Build

```bash
pnpm run electron:build
```

### Build bằng Github Actions

Bật Actions trên repo đã fork, rồi chạy `build.yml` bằng workflow_dispatch là build được.
Kết quả build sẽ được tải lên Release.

## Test

### Unit test

Chạy các test trong `./tests/unit/` và test của Storybook.

```bash
pnpm run test:unit
pnpm run test-watch:unit # chế độ theo dõi (watch)
pnpm run test-ui:unit # hiện giao diện UI của Vitest
pnpm run test:unit --update # cập nhật snapshot
```

> [!NOTE]
> Test trong `./tests/unit` chạy ở môi trường khác nhau tùy theo tên file.
>
> - `.node.spec.ts`: môi trường Node.js
> - `.browser.spec.ts`: môi trường trình duyệt (Chromium)
> - `.spec.ts`: môi trường trình duyệt (giả lập bằng happy-dom)

### Test End to End trên trình duyệt

Chạy test End to End cho UI, tổng hợp giọng nói… (những phần không cần tính năng của Electron).

> [!NOTE]
> Một số test thay đổi cài đặt của engine chỉ chạy trên CI (Github Actions).

```bash
pnpm run test:browser-e2e
pnpm run test-watch:browser-e2e # chế độ theo dõi
pnpm run test-watch:browser-e2e --headed # hiện UI trong khi test
pnpm run test-ui:browser-e2e # hiện UI của Playwright
```

Vì dùng Playwright nên có thể tự sinh kịch bản test.
**Trong khi bản trình duyệt đang chạy**, hãy chạy lệnh sau.

```bash
pnpm exec playwright codegen http://localhost:5173/ --viewport-size=1024,630
```

Chi tiết xem [Test generator trong tài liệu Playwright](https://playwright.dev/docs/codegen-intro).

### Visual Regression Testing của Storybook

So sánh ảnh chụp màn hình các component của Storybook, nếu có thay đổi thì hiện phần khác biệt.

> [!NOTE]
> Test này chỉ chạy được trên Windows.

```bash
pnpm run test:storybook-vrt
pnpm run test-watch:storybook-vrt # chế độ theo dõi
pnpm run test-ui:storybook-vrt # hiện UI của Playwright
```

#### Cập nhật ảnh chụp màn hình

Test End to End trên trình duyệt và Storybook có kiểm tra hồi quy hình ảnh (Visual Regression Testing, VRT).
Hiện tại VRT chỉ chạy trên Windows.
Có thể cập nhật ảnh chụp màn hình theo các bước sau:

##### Cập nhật bằng Github Actions

1. Bật GitHub Actions trong cài đặt của repo đã fork.
2. Trong cài đặt repo, vào Actions > General > Workflow permissions, chọn Read and write permissions.
3. Từ tab Actions trên GitHub, chọn workflow "Test" rồi bấm "Run workflow".
4. Chọn nhánh cần cập nhật, tích vào "スナップショットを更新する" (cập nhật snapshot) rồi chạy.

   Cũng có thể chạy bằng lệnh gh.

   ```bash
   gh workflow run test.yml -R (tên người dùng)/voicevox --ref (tên nhánh) -f update_snapshots=true
   ```

5. Khi Github Workflow chạy xong, ảnh chụp màn hình đã cập nhật sẽ được commit.
6. Sau khi pull về, push một commit rỗng để chạy lại test.

   ```bash
   git commit --allow-empty -m "（テストを再実行）"
   git push
   ```

> [!NOTE]
> Có thể tự động chạy lại test bằng cách tạo token và thêm vào Secrets.
>
> 1. Truy cập [Fine-granted Tokens](https://github.com/settings/personal-access-tokens/new).
> 2. Nhập tên tùy ý, cấp quyền truy cập vào `tên người dùng/voicevox`, và trong Repository permissions mục Contents chọn Read and write.
>    <details>
>    <summary>Ví dụ cấu hình</summary>
>    <img src="./res/Fine-granted_Tokensの作成.png" width="320" alt="">
>    </details>
> 3. Tạo token và sao chép chuỗi token.
> 4. Mở Settings > Secrets and variables > Actions > New repository secret của repo `tên người dùng/voicevox`.
> 5. Nhập tên `PUSH_TOKEN`, dán chuỗi vừa sao chép rồi thêm Secret.

##### Cập nhật trên máy

Chỉ ảnh tương ứng với hệ điều hành của máy bạn được cập nhật.

```bash
pnpm run test:browser-e2e --update-snapshots
```

### Test End to End của Electron

Chạy test End to End cần tính năng của Electron, bao gồm khởi động / tắt engine…

```bash
pnpm run test:electron-e2e
pnpm run test-watch:electron-e2e # chế độ theo dõi
```

## Tạo thông tin giấy phép của thư viện phụ thuộc

Thông tin giấy phép của thư viện phụ thuộc được tạo tự động khi build bằng Github Workflow. Có thể tạo bằng lệnh sau.

```bash
# get licenses.json from voicevox_engine as engine_licenses.json

pnpm run license:generate -o voicevox_licenses.json
pnpm run license:merge -o public/licenses.json -i engine_licenses.json -i voicevox_licenses.json
```

## Định dạng code

Định dạng lại code. Hãy chạy trước khi gửi pull request.

```bash
pnpm run fmt
```

## Lint (phân tích tĩnh)

Phân tích tĩnh code để phòng lỗi từ trước. Hãy chạy trước khi gửi pull request.

```bash
pnpm run lint
```

Khi chạy lint, file cache `.eslintcache` được tạo ở thư mục gốc của repo.
Nếu ESLint được nâng cấp, cấu hình thay đổi, hoặc cache bị hỏng, hãy xóa file này.

## Kiểm tra lỗi chính tả

Dùng [typos](https://github.com/crate-ci/typos) để kiểm tra lỗi chính tả.

```bash
pnpm run typos
```

Chạy lệnh trên để kiểm tra lỗi chính tả.
Nếu bị báo sai hoặc có file nên loại khỏi kiểm tra, hãy sửa `_typos.toml` theo [hướng dẫn trong file cấu hình](https://github.com/crate-ci/typos#false-positives).

## Kiểm tra kiểu

Kiểm tra kiểu TypeScript.

```bash
pnpm run typecheck
```

## Markdownlint

Kiểm tra cú pháp Markdown.

```bash
pnpm run markdownlint
```

## Shellcheck

Kiểm tra cú pháp ShellScript.
Cách cài đặt xem [tại đây](https://github.com/koalaman/shellcheck#installing).

```bash
shellcheck ./build/*.sh
shellcheck ./tools/*.bash
```

## Lint cho GitHub Actions

Dùng [jactionlint](https://github.com/jdx/jactionlint) để kiểm tra workflow và composite action của GitHub Actions.

```bash
pnpm run jactionlint
```

Nếu đã cài [ShellCheck](https://github.com/koalaman/shellcheck), các đoạn shell script trong `run:` cũng được kiểm tra.
Nội dung kiểm tra được cấu hình trong `.github/jactionlint.yaml`.

## Cố định phiên bản GitHub Actions

Dùng [pinact](https://github.com/suzuki-shunsuke/pinact) để cố định phiên bản GitHub Actions theo full-length commit SHA.

```bash
# Cố định phiên bản
pinact run

# Cập nhật phiên bản rồi cố định
pinact run --update --min-age 7
```

## OpenAPI generator

Chạy lệnh sau trong khi [VOICEVOX ENGINE bản phát triển](https://github.com/voicevox/voicevox_engine) đang chạy.

```bash
pnpm run generate-openapi
```

### Nâng cấp OpenAPI generator

Kiểm tra và cài phiên bản mới bằng lệnh sau.

```bash
pnpm exec openapi-generator-cli version-manager list
```

## Debug trong VS Code

Với các bản build phát triển như npm script `serve` hay `electron:serve`, vite (công cụ build) xuất sourcemap, nên code nguồn và code đầu ra được ánh xạ với nhau.

Sao chép `.vscode/launch.template.json` thành `.vscode/launch.json`, và `.vscode/tasks.template.json` thành `.vscode/tasks.json`. Khi đó sẽ có các task để chạy bản build phát triển từ VS Code và debug được.

## Giấy phép

Giấy phép kép (dual license): LGPL v3 và một giấy phép khác không bắt buộc công khai mã nguồn.
Nếu muốn có giấy phép khác, hãy liên hệ Hiho.
Tài khoản X: [@hiho_karuta](https://x.com/hiho_karuta)
