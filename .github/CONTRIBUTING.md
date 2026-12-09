# Hướng dẫn dành cho người đóng góp (bản dịch)

> [!NOTE]
> Đây là bản dịch tiếng Việt của [CONTRIBUTING.md gốc](../CONTRIBUTING.md) (tiếng Nhật) do nhóm VOICEVOX viết.
> Hướng dẫn này nói về việc đóng góp cho **dự án VOICEVOX gốc**. Các pull request gửi lên VOICEVOX phải theo quy định của họ và thường trao đổi bằng tiếng Nhật.
> Nếu có khác biệt, hãy theo bản gốc. Các tài liệu trong `docs/` mà bản này liên kết tới vẫn là tiếng Nhật.
>
> Muốn đóng góp cho **bản fork tiếng Việt** này (ví dụ sửa bản dịch), xem mục "Cách thêm / sửa bản dịch" trong [README](./README.md).

## Lời mở đầu

Trước hết, cảm ơn bạn đã quan tâm tới dự án VOICEVOX.
Chúng tôi hoan nghênh bạn tích cực tham gia.

Khi thực sự bắt tay vào tham gia, cộng đồng nào cũng có những quy tắc riêng. Nếu không hiểu chúng, bạn có thể thấy việc tham gia rất khó.

Hướng dẫn này được viết ra để ghi lại những quy tắc đó một cách dễ hiểu nhất có thể, giúp mọi người dễ tham gia vào cộng đồng. Vì giải thích chi tiết để người mới dễ bắt đầu, nên sẽ có những phần không cần thiết với người đã quen. Dự án hoan nghênh những người đóng góp có thiện chí, vì vậy hãy đọc tài liệu và thử tham gia.

## Người phụ trách

| Vai trò          | Người phụ trách              |
| ---------------- | ---------------------------- |
| Product owner    | @Hiroshiba                   |
| Maintainer       | @Hiroshiba、@y-chan、@qryxip |

## Những điều cần lưu ý khi tham gia

Dự án VOICEVOX là phần mềm mã nguồn mở phát triển theo kiểu tập thể. Người muốn tham gia cần lưu ý những điều sau.

- Đối chiếu đề xuất với [mục tiêu của VOICEVOX](../docs/ミッション・バリュー・ビジョン.md) thì việc trao đổi sẽ suôn sẻ hơn.

- Nội dung sẽ thực hiện cần được trao đổi và đạt đồng thuận trong cộng đồng. Ngoài ra, cũng có trường hợp đề xuất bị từ chối vì định hướng của dự án.

- Trong phát triển tập thể, vừa trao đổi vừa cùng làm ra sản phẩm là một trong những điều thú vị nhất. So với khi làm một mình, bạn cần giao tiếp cẩn thận hơn. Luôn tôn trọng người đang trao đổi với mình.

- Việc tham gia dự án không phân biệt tuổi tác, quốc tịch, hoàn cảnh hay giới tính. Dự án không chấp nhận bất kỳ sự phân biệt đối xử nào như vậy.

- Dự án tôn trọng tác giả và tác phẩm, luôn chú ý tuân thủ quyền và giấy phép của người khác. Khi đóng góp, đừng nộp chương trình sao chép trái phép.

- Lưu ý rằng chương trình bạn đóng góp sẽ được áp dụng giấy phép do dự án quy định.

- Những phần liên quan tới quyền riêng tư, hoặc có thể gây hại cho máy tính, cần được thảo luận cẩn thận. Đừng làm trước, mà hãy luôn đạt đồng thuận trước khi làm.

## Cách đóng góp

Tài liệu này chủ yếu hướng dẫn "cách tham gia" cho những người muốn giúp cải thiện chương trình.

Có những cách đóng góp cho VOICEVOX như sau:

- Sử dụng như một người dùng
- Viết bài hoặc làm video để lan tỏa
- Giúp cải thiện chương trình
- Viết tài liệu, v.v.

Chương trình được chia thành 3 phần, hãy tham gia dự án tương ứng với phần bạn muốn làm.

| Loại            | Trang                                                 | Vai trò                                        |
| --------------- | ----------------------------------------------------- | ---------------------------------------------- |
| VOICEVOX        | [Dự án](https://github.com/VOICEVOX/voicevox/)        | Chủ yếu là phần giao diện người dùng (editor)  |
| VOICEVOX_ENGINE | [Dự án](https://github.com/VOICEVOX/voicevox_engine/) | Chủ yếu là phần Web API                        |
| VOICEVOX_CORE   | [Dự án](https://github.com/VOICEVOX/voicevox_core/)   | Chủ yếu là phần tổng hợp giọng nói và thư viện |

Nếu muốn tìm hiểu cấu trúc tổng thể, [tài liệu này](../docs/全体構成.md) sẽ có ích.

## Task chào đón người mới

Nếu bạn muốn học lập trình hoặc muốn thực hành hoạt động trong cộng đồng mã nguồn mở, chúng tôi khuyên bạn tham gia các "task chào đón người mới" (初心者歓迎タスク) đã được đề xuất trong Issues.

Với dự án VOICEVOX, "task chào đón người mới" là những việc "tương đối dễ nhưng thực sự cần thiết". Nhờ vậy bạn có thể vừa đóng góp vừa học trọn vẹn quy trình một cách khá thuận lợi.

| Loại            | Trang                                                                                                                         |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| VOICEVOX        | [Task chào đón người mới](https://github.com/VOICEVOX/voicevox/issues?q=is%3Aissue+is%3Aopen+label%3A初心者歓迎タスク)        |
| VOICEVOX_ENGINE | [Task chào đón người mới](https://github.com/VOICEVOX/voicevox_engine/issues?q=is%3Aissue+is%3Aopen+label%3A初心者歓迎タスク) |
| VOICEVOX_CORE   | [Task chào đón người mới](https://github.com/VOICEVOX/voicevox_core/issues?q=is%3Aissue+is%3Aopen+label%3A初心者歓迎タスク)   |

## Chuẩn bị

Từ đây, hướng dẫn giả định bạn dùng Windows và dựng môi trường cho VOICEVOX (editor). Trước tiên, hãy dựng môi trường cho bản VOICEVOX thử nghiệm.

### 1. Cài bản VOICEVOX chính thức

- Trước tiên, cài [bản chính thức của VOICEVOX](https://voicevox.hiroshiba.jp/). Nhờ đó bạn có ngay engine VOICEVOX dùng được.

### 2. Dựng môi trường phát triển

- Công cụ bắt buộc

  - [Node.js](https://nodejs.org/en/download/releases/)\
    Tải bộ cài đúng phiên bản ghi [tại đây](https://github.com/VOICEVOX/voicevox/blob/main/.node-version) rồi cài đặt.

- Khi cần
  - [Git](https://git-scm.com/downloads)
  - [Visual Studio Code](https://code.visualstudio.com/)
  - [GitHub CLI](https://github.com/cli/cli#installation)
  - [typos](https://github.com/crate-ci/typos#install) (nếu muốn kiểm tra lỗi chính tả)
  - [Tortoise Git](https://tortoisegit.org/download/)
    (nếu muốn thao tác trên File Explorer)

### 3. Fork

- Việc tạo bản sao của dự án về repo GitHub của bạn gọi là fork. Bấm [vào đây](https://github.com/VOICEVOX/voicevox/fork) để fork.

### 4. Lấy mã nguồn (clone)

- Tải mã nguồn trong repo GitHub của bạn về máy tính dùng để làm việc.

#### 4.1 Làm bằng dòng lệnh

- Nếu dùng lệnh GitHub (GitHub CLI)

```bash
gh repo clone https://github.com/(tên tài khoản GitHub của bạn)/voicevox.git
```

- Nếu dùng lệnh Git (Git CLI)

```bash
git clone git@github.com:(tên tài khoản GitHub của bạn)/voicevox.git
```

#### 4.2 Làm bằng giao diện đồ họa

- Dùng các công cụ như Visual Studio Code hay Tortoise Git để tải về.
- URL cần nhập tùy công cụ, có dạng `git@github.com:(tên tài khoản GitHub của bạn)/voicevox.git` hoặc `https://github.com/(tên tài khoản GitHub của bạn)/voicevox.git`.

### 5. Tải các chương trình cần thiết

- Mở thư mục đã tải ở bước 4, rồi mở Command Prompt tại đó.
- Chạy các lệnh sau để chuẩn bị môi trường. Mọi thứ sẽ được tải tự động.

```bash
npm install -g pnpm
pnpm i
```

- Có thể xuất hiện cảnh báo về tổ hợp công cụ hoặc cách cài đặt, nhưng khi dựng môi trường phát triển thì có thể bỏ qua.

### 6. Chỉ định engine

- Có một file tên `.env.example`, hãy sao chép nó và đổi tên thành `.env`.
- Mở file bằng trình soạn thảo, rồi điền đường dẫn thư mục ở bước 1 vào `executionFilePath` trong `VITE_DEFAULT_ENGINE_INFOS`. Ví dụ, nếu cài bản chính thức bằng bộ cài và không đổi thư mục cài đặt, hãy sửa như dưới đây rồi lưu.

```ini
VITE_APP_NAME=voicevox
VITE_DEFAULT_ENGINE_INFOS=`[
    {
        "uuid": "074fc39e-678b-4c13-8916-ffca8d505d1d",
        "name": "VOICEVOX Engine",
        "executionEnabled": true,
        "executionFilePath": "C:/Users/(tên người dùng)/AppData/Local/Programs/VOICEVOX/vv-engine/run.exe",
        "executionArgs": [],
        "host": "http://127.0.0.1:50021"
    }
]`
```

- Nếu bạn đã đổi thư mục cài đặt bản chính thức thì phải chỉ định riêng. Ví dụ, nếu cài bản chính thức ở `D:\VOICEVOX0.14.1`, hãy sửa như dưới đây rồi lưu.

```text
"executionFilePath": "D:/VOICEVOX0.14.1/vv-engine/run.exe",
```

### 7. Thử khởi động

- Chạy `pnpm run electron:serve`.
- Nếu cấu hình đúng, môi trường phát triển sẽ khởi động.

## Quy trình đóng góp cho dự án

### 1. Đề xuất và trao đổi

Trước tiên, nếu có những việc dưới đây, hãy tạo một Issue.

- Muốn thay đổi đặc tả của chương trình
- Muốn thêm tính năng mới
- Phát hiện lỗi

#### 1.1 Đề xuất

Khi đó, hãy nghĩ xem bạn muốn đề xuất về phần nào của VOICEVOX. Ghi thêm "điểm sẽ tốt lên nhờ cải tiến" và "điểm sẽ tệ đi / bị ảnh hưởng" trong phạm vi bạn hiểu được rồi tạo Issue.

#### 1.2 Thảo luận

Ở bước này, bạn và những người liên quan sẽ thống nhất về các ràng buộc và phạm vi ảnh hưởng khi thực hiện, cũng như mức ưu tiên và việc có nên làm hay không theo định hướng dự án.

Cộng đồng có nhiều người với lĩnh vực và trình độ kỹ thuật khác nhau. Trong lúc trao đổi chắc sẽ có nhiều chỗ bạn chưa hiểu. Hãy hỏi những điểm chưa rõ để hiểu sâu hơn.

#### 1.3 Nhận việc

Nếu muốn làm một vấn đề đã có Issue, để không trùng việc với người khác, hãy tuyên bố "tôi sẽ làm việc này" trên trang Issue đó.

Sau khi nhận việc, bạn sẽ làm theo các bước dưới đây. Hãy định kỳ trao đổi và báo cáo tiến độ. Ngoài ra, tùy thời gian hay trình độ, có thể bạn không viết xong code được. Khi đó, đừng ôm việc một mình mà hãy trao đổi trên trang Issue.

### 2. Tạo nhánh

- Trong thư mục làm việc của bạn, tạo một vùng làm việc cho lần sửa này.
- Nếu làm song song nhiều việc, hãy tạo nhiều nhánh theo bước này.
- Tên nhánh tùy bạn, miễn dễ hiểu với bạn.

### 3. Sửa chương trình

Bắt tay vào viết code. Khi viết code có một số quy ước.

- Tên hàm và tên biến nên đặt theo camelCase hết mức có thể. Nếu vì ràng buộc nào đó mà không đặt camelCase được, hãy để lại comment.

```ts
// FIXME: ●●のため、キャメルケースが採用できない
```

(Nghĩa: "FIXME: vì ●● nên không dùng camelCase được")

- Nếu code lần này vì ràng buộc cấu trúc mà "khác với cấu trúc lẽ ra nên có", cũng hãy để lại comment.

```ts
// TODO: ●●を使わずに、●●となる実装にしたい
```

(Nghĩa: "TODO: muốn viết lại theo hướng ●● mà không dùng ●●")

- Khi đặt tên biến hay tên kiểu, nếu cơ chế đó có quy tắc đặt tên phổ biến thì ưu tiên dùng quy tắc đó.

- Tên hàm đặt theo dạng động từ + vai trò.

  | Ví dụ tên   | Vai trò                                 |
  | ----------- | --------------------------------------- |
  | setVolume() | Đặt âm lượng                            |
  | getVolume() | Lấy âm lượng                            |
  | isMuted     | Lấy trạng thái tắt tiếng (boolean)      |

- Hạn chế viết tắt các từ tiếng Anh dùng trong tên biến và tên hàm.
- Giữ cho code dễ hiểu và đơn giản.
- Xóa các định nghĩa không cần thiết và code đang làm dở trước khi nộp.

### 4. Kiểm tra trước

- Kiểm tra code trước khi nộp. Việc kiểm tra dùng một số công cụ. Nếu bạn làm theo hướng dẫn này thì đã có đủ những gì cần thiết.

- Xác nhận code tuân theo quy tắc viết code. (Đặc biệt chú ý xem lần sửa này có làm tăng cảnh báo hay lỗi không.)

  ```bash
  pnpm run lint
  pnpm run fmt
  ```

Khi chạy lint, file cache `.eslintcache` được tạo ở thư mục gốc của repo.
Nếu ESLint được nâng cấp, cấu hình thay đổi, hoặc cache bị hỏng, hãy xóa file này.

- Kiểm tra kiểu TypeScript.

  ```bash
  pnpm run typecheck
  ```

- Xác nhận Markdown viết đúng cú pháp.

  ```bash
  pnpm run markdownlint ./*/*.md
  ```

- Xác nhận các từ tiếng Anh dùng để đặt tên không bị sai chính tả.

  ```bash
  pnpm run typos
  ```

- Chạy VOICEVOX trên máy của bạn và xác nhận mọi thứ chạy ổn trước khi nộp.

  ```bash
  pnpm run electron:serve
  ```

- Xác nhận không dùng thư viện có giấy phép không được phép sử dụng.

  ```bash
  pnpm run license:generate -o voicevox_licenses.json
  ```

- Xem kết quả test e2e.

  ```bash
  pnpm run test:unit
  pnpm run test:browser-e2e
  pnpm run test:electron-e2e
  ```

  - Test e2e có thể báo lỗi ở ngoài phạm vi bạn sửa, hoặc không hết hẳn cảnh báo.
  - Cách xác nhận: so sánh trước và sau khi sửa, xem số lỗi e2e có tăng lên không. (Vì lúc checkout có thể đã còn sẵn lỗi e2e, nên đánh giá bằng chênh lệch trước/sau là tốt nhất.)
  - Nếu có lỗi trong phạm vi bạn nộp, hãy sửa trước khi nộp.
  - Nếu có lý do không sửa được kết quả e2e, hoặc phân vân không biết đánh giá thế nào, hãy trao đổi khi review.

### 5. Nộp code

- Trước tiên commit vào repo của bạn. Lúc này hãy ghi rõ nội dung cụ thể của thay đổi trong phần mô tả. Tiêu đề nên ngắn gọn và dễ hiểu.

- Commit xong, hãy đề xuất code lên cộng đồng. Việc đề xuất code bạn viết lên cộng đồng gọi là "Pull Request".

- Có 2 loại Pull Request:

  - Draft Pull Request
  - Pull Request

- Draft Pull Request dùng để chia sẻ tiến độ. Vì người khác thấy được quá trình bạn cân nhắc, nên nó đặc biệt hữu ích với những việc cần thảo luận.

- Với Draft Pull Request, thêm `WIP:` vào đầu tiêu đề sẽ dễ nhận ra hơn.

- Khi thấy mọi thứ đã tương đối ổn, hãy gửi Pull Request.
  Từ đây trở đi là làm việc chung, nên hãy kiểm tra lại một lần nữa xem có quên gì hay có vấn đề gì không.

- Khi gửi Pull Request, ghi số Issue liên quan.

  Ví dụ:

  ```text
  タイトル：起動時の待ち時間を低減する
  内容：初期化を並列処理することで待ち時間を短縮させる
  関連Issue：ref #0000
  ```

  (Nghĩa: Tiêu đề: Giảm thời gian chờ khi khởi động / Nội dung: Rút ngắn thời gian chờ bằng cách khởi tạo song song / Issue liên quan: ref #0000)

- Nếu ghi như dưới đây trong mô tả Pull Request, Issue tương ứng sẽ tự đóng khi được merge.
  Nhờ đó tránh quên đóng Issue và tránh việc thảo luận bị phân tán.

  ```text
  close #0000
  ```

### 6. Review code

- Người phụ trách review và các thành viên cộng đồng sẽ đọc duyệt code. Nếu phát hiện vấn đề, họ sẽ đề xuất sửa.

- Nếu đồng ý, bạn có thể "sửa theo đề xuất". Nhưng nếu thấy có vấn đề, hãy thảo luận để tìm phương án tốt nhất.

- Ở giai đoạn này Pull Request đã được tạo, nên bạn chỉ cần push phần sửa lên repo của mình là nó tự động được cập nhật.

- Theo quy tắc merge hiện tại của VOICEVOX, về cơ bản cần ít nhất 1 người review.

### 7. Xử lý xung đột (conflict)

- Review xong thì bắt đầu chuẩn bị merge (đưa vào).

- Nếu trong lúc bạn làm có thay đổi khác đã được đưa vào, có thể xảy ra "xung đột" (conflict) do các chỗ sửa chồng lên nhau.

- Khi có xung đột, trang Pull Request sẽ hiện thông báo "đang có xung đột". Hãy sửa theo các bước sau.

  1. Pull về repo làm việc của bạn. Nguồn pull không phải repo GitHub của bạn, mà là [repo của VOICEVOX](https://github.com/VOICEVOX/voicevox.git).

  2. Xem phần thay đổi và sửa các chỗ xung đột thành cách làm đúng.

  3. Sửa xong hết, chạy lại phần "Kiểm tra trước" ở bước 4.

  4. Nếu không có vấn đề, commit.

  5. Quá trình kiểm tra tự động sẽ chạy trên trang Pull Request của VOICEVOX. Xác nhận rằng thông báo "đang có xung đột" đã biến mất.

- Vất vả rồi. Tới bước này là phần việc của người đóng góp đã xong.
- Người phụ trách merge sẽ kiểm tra rồi merge.
- Sau khi merge xong, bạn có thể xóa nhánh của mình.

### Khác

- Thành viên dự án VOICEVOX luôn hỗ trợ và sẵn sàng trao đổi để người đóng góp dễ hoạt động.
- Khi gặp khó khăn hay có điều chưa hiểu, hãy hỏi các thành viên dự án.
- Cũng có [cộng đồng Discord](https://discord.gg/gJamMrqFHg). Ví dụ khi muốn vừa thảo luận vừa sắp xếp ý tưởng, hãy tận dụng cộng đồng.
- Nếu vì lý do nào đó không thể tiếp tục, hoặc rào cản kỹ thuật quá cao khiến bạn nản lòng, bạn có thể tuyên bố bỏ cuộc. Đôi khi vẫn có thể điều chỉnh được, nên bạn nên trao đổi trước khi tuyên bố.

## Thông tin tham khảo

- Về thiết kế khi triển khai, hãy tham khảo [Định hướng thiết kế UX/UI](../docs/UX・UIデザインの方針.md).

- Về chi tiết thiết kế, hãy tham khảo [Các nguyên tắc thiết kế chi tiết](../docs/細かい設計方針.md).

- VOICEVOX dùng nhiều công nghệ khác nhau, nên có những phần khó đọc nếu không hiểu công nghệ đó. Về cấu trúc tổng thể, hãy tham khảo [Đi một vòng quanh code](../docs/コードの歩き方.md).

- Về màu sắc, hãy tham khảo tài liệu [Cách triển khai màu](../docs/色について.md).

- Về phông chữ VOICEVOX dùng, cách tạo được ghi trong [Về phông chữ](../docs/フォントについて.md).
