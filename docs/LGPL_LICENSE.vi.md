# GNU LESSER GENERAL PUBLIC LICENSE, phiên bản 3 (bản dịch tiếng Việt không chính thức)

> [!IMPORTANT]
> Đây là bản dịch không chính thức của Giấy phép Công cộng Hạn chế GNU (GNU LGPL) sang tiếng Việt.
> Bản dịch này không do Free Software Foundation công bố và không có giá trị pháp lý về điều kiện phân phối phần mềm dùng GNU LGPL. Chỉ văn bản tiếng Anh gốc của GNU LGPL, tức file [LGPL_LICENSE](../LGPL_LICENSE), mới có giá trị pháp lý.
> Bản dịch chỉ nhằm giúp người đọc tiếng Việt hiểu GNU LGPL dễ hơn.
>
> This is an unofficial translation of the GNU Lesser General Public License into Vietnamese.
> It was not published by the Free Software Foundation, and does not legally state the distribution terms for software that uses the GNU LGPL — only the original English text of the GNU LGPL does that.
> However, we hope that this translation will help Vietnamese speakers understand the GNU LGPL better.

GNU LESSER GENERAL PUBLIC LICENSE
Phiên bản 3, ngày 29 tháng 6 năm 2007

Copyright (C) 2007 Free Software Foundation, Inc. <https://fsf.org/>
Mọi người đều được phép sao chép và phân phối nguyên văn văn bản giấy phép này, nhưng không được phép thay đổi nó.

Phiên bản này của Giấy phép Công cộng Hạn chế GNU (GNU Lesser General Public License) bao gồm các điều khoản và điều kiện của phiên bản 3 của Giấy phép Công cộng GNU (GNU General Public License), cộng thêm các quyền bổ sung liệt kê dưới đây.

## 0. Định nghĩa bổ sung

Trong văn bản này, "Giấy phép này" là phiên bản 3 của GNU Lesser General Public License, và "GNU GPL" là phiên bản 3 của GNU General Public License.

"Thư viện" là một tác phẩm thuộc phạm vi điều chỉnh của Giấy phép này, ngoại trừ Ứng dụng hoặc Tác phẩm Kết hợp được định nghĩa dưới đây.

"Ứng dụng" là bất kỳ tác phẩm nào sử dụng một giao diện do Thư viện cung cấp, nhưng ngoài ra không dựa trên Thư viện.
Việc định nghĩa một lớp con (subclass) của một lớp do Thư viện định nghĩa được coi là một cách sử dụng giao diện do Thư viện cung cấp.

"Tác phẩm Kết hợp" là tác phẩm được tạo ra bằng cách kết hợp hoặc liên kết (link) một Ứng dụng với Thư viện.
Phiên bản cụ thể của Thư viện được dùng để tạo ra Tác phẩm Kết hợp còn được gọi là "Phiên bản Được liên kết".

"Mã nguồn Tương ứng Tối thiểu" của một Tác phẩm Kết hợp là Mã nguồn Tương ứng của Tác phẩm Kết hợp đó, trừ mã nguồn của những phần của Tác phẩm Kết hợp mà, khi xét riêng, dựa trên Ứng dụng chứ không dựa trên Phiên bản Được liên kết.

"Mã Ứng dụng Tương ứng" của một Tác phẩm Kết hợp là mã đối tượng (object code) và/hoặc mã nguồn của Ứng dụng, bao gồm mọi dữ liệu và chương trình tiện ích cần thiết để tái tạo Tác phẩm Kết hợp từ Ứng dụng, nhưng không bao gồm các Thư viện Hệ thống của Tác phẩm Kết hợp.

## 1. Ngoại lệ đối với Điều 3 của GNU GPL

Bạn có thể chuyển giao (convey) một tác phẩm thuộc phạm vi điều chỉnh theo Điều 3 và Điều 4 của Giấy phép này mà không bị ràng buộc bởi Điều 3 của GNU GPL.

## 2. Chuyển giao Phiên bản Đã sửa đổi

Nếu bạn sửa đổi một bản sao của Thư viện, và trong phần sửa đổi đó, một chức năng (facility) tham chiếu tới một hàm hoặc dữ liệu do Ứng dụng sử dụng chức năng đó cung cấp (ngoài việc truyền làm đối số khi gọi chức năng), thì bạn có thể chuyển giao một bản sao của phiên bản đã sửa đổi:

- a) theo Giấy phép này, với điều kiện bạn nỗ lực một cách thiện chí để đảm bảo rằng, trong trường hợp Ứng dụng không cung cấp hàm hoặc dữ liệu đó, chức năng vẫn hoạt động và thực hiện phần mục đích nào của nó vẫn còn ý nghĩa, hoặc
- b) theo GNU GPL, và không áp dụng bất kỳ quyền bổ sung nào của Giấy phép này cho bản sao đó.

## 3. Mã đối tượng chứa nội dung từ các file header của Thư viện

Dạng mã đối tượng của một Ứng dụng có thể chứa nội dung từ một file header là một phần của Thư viện.
Bạn có thể chuyển giao mã đối tượng đó theo điều khoản tùy bạn chọn, với điều kiện là, nếu nội dung được đưa vào không chỉ giới hạn ở các tham số dạng số, bố cục cấu trúc dữ liệu và hàm truy cập (accessor), hoặc các macro nhỏ, hàm inline và template (dài không quá mười dòng), thì bạn phải làm cả hai điều sau:

- a) Kèm theo mỗi bản sao của mã đối tượng một thông báo dễ thấy rằng Thư viện được sử dụng trong đó, và rằng Thư viện cùng việc sử dụng nó chịu sự điều chỉnh của Giấy phép này.
- b) Kèm theo mã đối tượng một bản sao của GNU GPL và của văn bản giấy phép này.

## 4. Tác phẩm Kết hợp

Bạn có thể chuyển giao một Tác phẩm Kết hợp theo điều khoản tùy bạn chọn, miễn là các điều khoản đó, xét tổng thể, trên thực tế không hạn chế việc sửa đổi các phần của Thư viện có trong Tác phẩm Kết hợp và việc dịch ngược (reverse engineering) để gỡ lỗi những sửa đổi đó, nếu bạn đồng thời làm từng điều sau:

- a) Kèm theo mỗi bản sao của Tác phẩm Kết hợp một thông báo dễ thấy rằng Thư viện được sử dụng trong đó, và rằng Thư viện cùng việc sử dụng nó chịu sự điều chỉnh của Giấy phép này.
- b) Kèm theo Tác phẩm Kết hợp một bản sao của GNU GPL và của văn bản giấy phép này.
- c) Đối với Tác phẩm Kết hợp có hiển thị thông báo bản quyền khi chạy, đưa thông báo bản quyền của Thư viện vào trong số các thông báo đó, kèm một chỉ dẫn hướng người dùng tới bản sao của GNU GPL và của văn bản giấy phép này.
- d) Thực hiện một trong hai điều sau:
  - 0\) Chuyển giao Mã nguồn Tương ứng Tối thiểu theo các điều khoản của Giấy phép này, và Mã Ứng dụng Tương ứng ở dạng phù hợp, theo điều khoản cho phép người dùng kết hợp lại hoặc liên kết lại Ứng dụng với một phiên bản đã sửa đổi của Phiên bản Được liên kết để tạo ra một Tác phẩm Kết hợp đã sửa đổi, theo cách quy định tại Điều 6 của GNU GPL về việc chuyển giao Mã nguồn Tương ứng.
  - 1\) Sử dụng một cơ chế thư viện dùng chung (shared library) phù hợp để liên kết với Thư viện. Một cơ chế phù hợp là cơ chế (a) khi chạy sử dụng một bản sao của Thư viện đã có sẵn trên hệ thống máy tính của người dùng, và (b) sẽ hoạt động đúng với một phiên bản đã sửa đổi của Thư viện có giao diện tương thích với Phiên bản Được liên kết.
- e) Cung cấp Thông tin Cài đặt, nhưng chỉ khi bạn vốn đã có nghĩa vụ cung cấp thông tin đó theo Điều 6 của GNU GPL, và chỉ trong phạm vi thông tin đó cần thiết để cài đặt và chạy một phiên bản đã sửa đổi của Tác phẩm Kết hợp được tạo ra bằng cách kết hợp lại hoặc liên kết lại Ứng dụng với một phiên bản đã sửa đổi của Phiên bản Được liên kết.
  (Nếu bạn dùng lựa chọn 4d0, Thông tin Cài đặt phải đi kèm với Mã nguồn Tương ứng Tối thiểu và Mã Ứng dụng Tương ứng. Nếu bạn dùng lựa chọn 4d1, bạn phải cung cấp Thông tin Cài đặt theo cách quy định tại Điều 6 của GNU GPL về việc chuyển giao Mã nguồn Tương ứng.)

## 5. Thư viện Kết hợp

Bạn có thể đặt các chức năng thư viện là tác phẩm dựa trên Thư viện cạnh các chức năng thư viện khác (không phải Ứng dụng và không thuộc phạm vi điều chỉnh của Giấy phép này) trong cùng một thư viện, và chuyển giao thư viện kết hợp đó theo điều khoản tùy bạn chọn, nếu bạn làm cả hai điều sau:

- a) Kèm theo thư viện kết hợp một bản sao của cùng tác phẩm dựa trên Thư viện đó, không kết hợp với bất kỳ chức năng thư viện nào khác, được chuyển giao theo các điều khoản của Giấy phép này.
- b) Kèm theo thư viện kết hợp một thông báo dễ thấy rằng một phần của nó là tác phẩm dựa trên Thư viện, và giải thích nơi có thể tìm thấy dạng không kết hợp đi kèm của cùng tác phẩm đó.

## 6. Các phiên bản sửa đổi của GNU Lesser General Public License

Free Software Foundation có thể công bố các phiên bản sửa đổi và/hoặc phiên bản mới của GNU Lesser General Public License theo thời gian.
Các phiên bản mới đó sẽ có tinh thần tương tự phiên bản hiện tại, nhưng có thể khác về chi tiết để giải quyết các vấn đề hoặc mối quan tâm mới.

Mỗi phiên bản được gán một số hiệu phiên bản riêng.
Nếu Thư viện mà bạn nhận được quy định rằng một phiên bản có số hiệu cụ thể của GNU Lesser General Public License "hoặc bất kỳ phiên bản nào mới hơn" áp dụng cho nó, bạn có quyền chọn tuân theo các điều khoản và điều kiện của phiên bản đã công bố đó hoặc của bất kỳ phiên bản mới hơn nào do Free Software Foundation công bố.
Nếu Thư viện mà bạn nhận được không quy định số hiệu phiên bản của GNU Lesser General Public License, bạn có thể chọn bất kỳ phiên bản nào của GNU Lesser General Public License từng được Free Software Foundation công bố.

Nếu Thư viện mà bạn nhận được quy định rằng một bên đại diện (proxy) có thể quyết định các phiên bản tương lai nào của GNU Lesser General Public License sẽ được áp dụng, thì tuyên bố công khai chấp nhận một phiên bản nào đó của bên đại diện đó là sự cho phép vĩnh viễn để bạn chọn phiên bản đó cho Thư viện.
