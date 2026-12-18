---
title: Thông báo Quyền riêng tư của Dự án Mã nguồn mở XMCL
description: Thông báo quyền riêng tư cho trang web XMCL và trình khởi chạy mã nguồn mở, tuân thủ Nghị định 13/2023/NĐ-CP của Việt Nam, EU GDPR, UK GDPR và các tiêu chuẩn bảo vệ dữ liệu quốc tế.
---

# Thông báo Quyền riêng tư của Dự án Mã nguồn mở XMCL

**Ngày có hiệu lực: 18 tháng 12 năm 2026 · Phiên bản: OP4-2026-12-18**

Thông báo này áp dụng cho trang web công khai của XMCL ([xmcl.app](https://xmcl.app)) và trình khởi chạy XMCL miễn phí, mã nguồn mở. Thông báo không áp dụng cho các tính năng trả phí, tài khoản, thanh toán, AI hoặc dịch vụ báo hiệu/TURN nhiều người chơi do XMCL Together cung cấp; các dịch vụ đó được điều chỉnh riêng bởi [Chính sách Quyền riêng tư XMCL Together](./together/privacy).

---

## 1. Bên Kiểm soát Dữ liệu và Liên hệ

XMCL là dự án mã nguồn mở độc lập do **CI010** và cộng đồng đóng góp Voxelum vận hành.
- **Yêu cầu về Quyền riêng tư & Pháp lý:** [cijhn@hotmail.com](mailto:cijhn@hotmail.com)
- **Kho Mã nguồn:** [github.com/voxelum/x-minecraft-launcher](https://github.com/voxelum/x-minecraft-launcher)
- **Báo cáo Lỗ hổng Bảo mật:** [GitHub Security Advisories](https://github.com/voxelum/x-minecraft-launcher/security)
- **Hỗ trợ Cộng đồng:** [XMCL Discord](https://discord.gg/W5XVwYY7GQ)

---

## 2. Thông tin được Xử lý và Nguyên tắc Tối thiểu hóa Dữ liệu

XMCL tuân thủ nghiêm ngặt nguyên tắc tối thiểu hóa dữ liệu:

### Trang web Công khai (xmcl.app)
- **Phân tích Tổng hợp Không dùng Cookie:** Chúng tôi sử dụng Microsoft Azure Application Insights được cấu hình ở **chế độ không dùng cookie** (`disableCookiesUsage: true`) với máy chủ tiếp nhận đặt tại **Microsoft Azure Đông Á (Hồng Kông)** để ghi nhận lượt xem trang ẩn danh, lựa chọn tải xuống, thuộc tính mạng/thiết bị chung và user-agent của trình duyệt. Không có cookie phân tích hoặc theo dõi liên trang nào được lưu trên thiết bị của bạn.
- **Cookie Thực sự Cần thiết:** Chúng tôi chỉ lưu duy nhất một cookie chức năng cục bộ (`nf_lang`) thực sự cần thiết để ghi nhớ ngôn ngữ giao diện ưa thích của bạn. Chúng tôi không sử dụng cookie tiếp thị, quảng cáo hay theo dõi hành vi của bên thứ ba.

### Trình khởi chạy Mã nguồn mở
- **Dữ liệu đo từ xa & Chẩn đoán Sử dụng (Bật theo mặc định — Dễ dàng từ chối / Opt-out):** Để chẩn đoán sự cố, đo lường độ ổn định và cải thiện độ tin cậy của trình khởi chạy, dữ liệu đo từ xa giả danh được **bật theo mặc định** (`disableTelemetry: false`) và gửi đến **Microsoft Azure Application Insights (Đông Á — Hồng Kông)**. Bạn có thể **tắt dữ liệu đo từ xa bất cứ lúc nào** tại **Cài đặt → Chung → Tắt dữ liệu đo từ xa** (**Settings → General → Disable Telemetry**) (Opt-out). Khi dữ liệu đo từ xa đang hoạt động, trình khởi chạy có thể xử lý:
  - Một mã UUID giả danh ngẫu nhiên được tạo cục bộ (`clientToken`), **hoàn toàn không liên kết với tài khoản người dùng** hoặc danh tính thực của bạn;
  - Các sự kiện vòng đời ứng dụng, kết quả khởi chạy trò chơi, mã thoát và phiên bản trình khởi chạy;
  - Loại nhà cung cấp xác thực (ví dụ: loại xác thực Microsoft hoặc ngoại tuyến — **không bao giờ** bao gồm thông tin đăng nhập tài khoản);
  - Thông số môi trường chạy (hệ điều hành, phiên bản môi trường Java, kiến trúc CPU, nhận diện GPU);
  - Nhật ký lỗi sự cố (crash logs), dấu vết ngăn xếp (stack traces) và các tuyến điều hướng giao diện / lựa chọn thiết lập ban đầu được lấy mẫu (áp dụng lấy mẫu sự kiện để giảm thiểu khối lượng dữ liệu, ví dụ: 25% thao tác người dùng, 5% siêu dữ liệu nền/tài nguyên).
- **Làm sạch Dữ liệu & Những gì Chúng tôi Không bao giờ Thu thập:** Bộ lọc làm sạch sự kiện sẽ loại bỏ các URL chứa mã thông báo (token), đường dẫn tệp nhạy cảm và tên người dùng cục bộ ở mức khả thi. Chúng tôi **không bao giờ** thu thập hoặc lưu trữ mật khẩu tài khoản Microsoft/Mojang, mã thông báo OAuth/phiên đăng nhập, danh sách dạng văn bản thuần của các thế giới hoặc gói mod cá nhân của bạn, và chúng tôi **không bao giờ** gửi dữ liệu đo từ xa khi gỡ cài đặt.

---

## 3. Thời hạn Lưu trữ Dữ liệu

Chúng tôi tránh việc lưu trữ vô thời hạn:
- Tất cả nhật ký đo từ xa, bản ghi lỗi chẩn đoán và chỉ số hiệu suất được lưu trữ **tối đa 90 ngày**, sau đó sẽ bị xóa vĩnh viễn hoặc ẩn danh không thể đảo ngược.
- Các báo cáo sự cố công khai trên GitHub vẫn tồn tại theo chính sách nền tảng GitHub và quy chế quản trị kho lưu trữ cho đến khi được giải quyết hoặc xóa.

---

## 4. Bên Xử lý Dữ liệu Phụ & Chuyển Dữ liệu Cá nhân ra Nước ngoài

XMCL sử dụng các nhà cung cấp hạ tầng toàn cầu để phân phối tệp tải xuống, trang web và dữ liệu chẩn đoán trình khởi chạy:

| Nhà cung cấp | Vai trò & Dữ liệu được Xử lý | Khu vực Xử lý | Chính sách Quyền riêng tư |
| :--- | :--- | :--- | :--- |
| **Microsoft Azure (Application Insights)** | Phân tích web không cookie, dữ liệu đo từ xa giả danh & chẩn đoán sự cố trình khởi chạy | Hồng Kông (Đông Á), Hoa Kỳ, Liên minh Châu Âu (EU) | [Quyền riêng tư Microsoft](https://privacy.microsoft.com/privacystatement) |
| **Cloudflare** | CDN, định tuyến biên, bảo vệ chống DDoS | Mạng Biên Toàn cầu / Hoa Kỳ | [Quyền riêng tư Cloudflare](https://www.cloudflare.com/privacypolicy/) |
| **GitHub** | Lưu trữ mã nguồn, bản phát hành, theo dõi sự cố | Hoa Kỳ | [Quyền riêng tư GitHub](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement) |
| **Vercel** | Lưu trữ và phân phối trang web | Hoa Kỳ / Mạng Biên Toàn cầu | [Quyền riêng tư Vercel](https://vercel.com/legal/privacy-policy) |

- **Thông báo Chuyển Dữ liệu ra Nước ngoài & Biện pháp Bảo vệ:** Khi dữ liệu kỹ thuật được chuyển ra khỏi lãnh thổ Việt Nam, Khu vực Kinh tế Châu Âu (EEA), Vương quốc Anh hoặc Thụy Sĩ, chúng tôi áp dụng mã hóa khi truyền tải, nguyên tắc tối thiểu hóa dữ liệu, Điều khoản Hợp đồng Tiêu chuẩn của Ủy ban Châu Âu (SCCs), Thỏa thuận IDTA của Vương quốc Anh và các biện pháp bảo vệ tương đương phù hợp với **Nghị định số 13/2023/NĐ-CP** của Việt Nam.
- **Quyền Từ chối Chuyển Dữ liệu Đo từ xa ra Nước ngoài:** Bạn có thể dừng mọi hoạt động truyền dữ liệu chẩn đoán của trình khởi chạy bất cứ lúc nào bằng cách bật **Tắt dữ liệu đo từ xa** (**Disable Telemetry**) trong **Cài đặt → Chung** (**Settings → General**).
- **Không Bán Dữ liệu:** Chúng tôi không bao giờ bán thông tin cá nhân hoặc chia sẻ dữ liệu cho mục đích quảng cáo hành vi liên ngữ cảnh.

---

## 5. Quy định Theo Khu vực và Quyền, Nghĩa vụ của Chủ thể Dữ liệu

### Việt Nam (Nghị định số 13/2023/NĐ-CP về Bảo vệ Dữ liệu Cá nhân)
- **Quyền của Chủ thể Dữ liệu (Điều 9 Nghị định 13/2023/NĐ-CP):** Bạn có quyền được biết về hoạt động xử lý dữ liệu; quyền đồng ý hoặc không đồng ý; quyền truy cập để xem, chỉnh sửa hoặc yêu cầu chỉnh sửa; quyền rút lại sự đồng ý; quyền xóa dữ liệu; quyền hạn chế xử lý; quyền yêu cầu cung cấp dữ liệu; quyền phản đối xử lý; quyền khiếu nại, tố cáo, khởi kiện theo quy định pháp luật (bao gồm phản ánh tới cơ quan quản lý có thẩm quyền như Cục An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao — Bộ Công an); và quyền yêu cầu bồi thường thiệt hại.
- **Nghĩa vụ của Chủ thể Dữ liệu (Điều 10 Nghị định 13/2023/NĐ-CP):** Bạn có nghĩa vụ tự bảo vệ dữ liệu cá nhân của mình; tôn trọng và bảo vệ dữ liệu cá nhân của người khác; cung cấp đầy đủ, chính xác dữ liệu khi đồng ý cho phép xử lý; và tuân thủ các quy định pháp luật về bảo vệ dữ liệu cá nhân.
- **Bảo vệ Dữ liệu Trẻ em (Điều 20 Nghị định 13/2023/NĐ-CP):** Việc xử lý dữ liệu cá nhân của trẻ em phải có sự đồng ý của trẻ em (từ đủ 7 tuổi trở lên) và của cha, mẹ hoặc người giám hộ theo quy định pháp luật.

### Liên minh Châu Âu / EEA (GDPR), Vương quốc Anh (UK GDPR) và Hoa Kỳ (COPPA, CCPA / CPRA)
- **EU / EEA & Vương quốc Anh:** Cơ sở pháp lý gồm **Lợi ích Hợp pháp** (Điều 6(1)(f) GDPR) cho chẩn đoán sự cố giả danh, độ tin cậy của trình khởi chạy, bảo mật hạ tầng và phân tích web tổng hợp không cookie — được cân bằng bởi nguyên tắc tối thiểu hóa dữ liệu nghiêm ngặt, mã UUID ngẫu nhiên không liên kết, lấy mẫu sự kiện, làm sạch dữ liệu, lưu trữ tối đa 90 ngày và nút từ chối một chạm; **Sự đồng ý** (Điều 6(1)(a) GDPR) khi được yêu cầu rõ ràng cho các tính năng tùy chọn. Theo Điều 21 GDPR, bạn có quyền phản đối và tắt dữ liệu đo từ xa bất cứ lúc nào mà không chịu bất lợi nào tại **Cài đặt → Chung → Tắt dữ liệu đo từ xa** (**Settings → General → Disable Telemetry**). Bạn cũng có đầy đủ các quyền theo Điều 15–22 GDPR và quyền khiếu nại lên cơ quan giám sát quốc gia hoặc ICO Vương quốc Anh ([ico.org.uk](https://ico.org.uk)).
- **Hoa Kỳ (COPPA & CCPA / CPRA):** XMCL không nhắm đến trẻ em dưới 13 tuổi và không bán hay chia sẻ dữ liệu cá nhân cho quảng cáo hành vi. Cha mẹ hoặc người giám hộ có thể liên hệ [cijhn@hotmail.com](mailto:cijhn@hotmail.com) để yêu cầu xóa ngay lập tức.

### Các Khu vực Pháp lý Khác
- Chúng tôi tôn trọng các quyền tương đương của chủ thể dữ liệu theo pháp luật hiện hành trên toàn thế giới.

---

## 6. Cách Thực hiện Quyền của Bạn

Để thực hiện quyền truy cập, chỉnh sửa, xóa dữ liệu hoặc phản đối xử lý, bạn có thể tắt trực tiếp dữ liệu đo từ xa tại **Cài đặt → Chung → Tắt dữ liệu đo từ xa** (**Settings → General → Disable Telemetry**) hoặc liên hệ **CI010** qua email **[cijhn@hotmail.com](mailto:cijhn@hotmail.com)**.

---

## 7. Ngôn ngữ Áp dụng & Tuyên bố Miễn trừ Trách nhiệm

- **Ngôn ngữ Áp dụng:** Các bản dịch của thông báo này được cung cấp để thuận tiện tham khảo. Trong trường hợp có bất kỳ sự khác biệt nào giữa bản dịch và bản tiếng Anh, bản tiếng Anh sẽ được ưu tiên áp dụng trong phạm vi pháp luật bắt buộc tại địa phương cho phép.
- **Tuyên bố Miễn trừ về Minecraft & Mojang:** XMCL là dự án phần mềm mã nguồn mở độc lập, không liên kết, không được ủy quyền, tài trợ hay chứng thực bởi Microsoft Corporation hoặc Mojang Studios.
