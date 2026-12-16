# HƯỚNG DẪN ĐƯA TRANG WEB "AN TÂM CHẠM" LÊN MẠNG VÀ NẠP THẺ NFC

Thư mục này chứa toàn bộ mã nguồn trang web An Tâm Chạm (HTML, CSS, JavaScript thuần), không cần máy chủ riêng, không mất phí duy trì.

> **Thay đổi quan trọng (bản sửa 12/2026):** Link nạp vào thẻ **không còn chứa số điện thoại hay mật khẩu**. Mọi bộ thẻ dùng chung một bộ link. Số điện thoại và Mật khẩu nhà mình chỉ được nhập trực tiếp trên máy ông bà. Nhờ vậy:
> - Chip và mã QR không chứa số hay mật khẩu. Số viết tay ở mặt sau thẻ thì cần giữ cẩn thận.
> - Kẻ gian không thể gửi link để đổi số con cháu đã lưu (trang bỏ qua và cảnh báo).
> - Nhóm nạp sẵn và khóa thẻ hàng loạt trước khi đóng hộp, không phải nạp riêng cho từng nhà.

---

## BƯỚC 1: Đưa trang web lên mạng miễn phí để có link `https://...`

Phải có link `https://` thì điện thoại mới cho dùng micro và tự mở trang khi chạm thẻ.

**Nhóm đang dùng: GitHub Pages (miễn phí, không có nhãn quảng cáo che màn hình)**
1. Đăng nhập GitHub, mở kho `an-tam-cham`.
2. Bấm **Add file → Upload files**, kéo toàn bộ các tệp bên trong thư mục `an-tam-cham-webapp` (index.html, app.js, data.js, styles.css, sw.js, thư mục audio...) thả vào, bấm **Commit changes**. Lưu ý: `index.html` phải nằm ngay ở gốc kho, không nằm trong thư mục con.
3. Vào **Settings → Pages**, chọn nhánh **main**, thư mục **/(root)**, bấm **Save**.
4. Khoảng 1 đến 2 phút sau, link web là: `https://phanphuongtinhoc3815-arch.github.io/an-tam-cham/`
   (phải có đuôi `/an-tam-cham/`; mở link gốc `...github.io/` sẽ báo lỗi 404, đó là bình thường).

Không dùng Netlify bản miễn phí vì nhãn "Powered by Netlify" che tab Cài đặt trên điện thoại.

Sau khi có link thật, mở `in_decal_a4.html`, dán link vào ô **Link WebApp thật của bạn**, bấm **Cập nhật Mã QR** rồi mới in decal.

---

## BƯỚC 2: Nạp link vào thẻ PVC NTAG215 (làm hàng loạt, giống nhau cho mọi bộ)

1. Mở trang web trên điện thoại, vào tab **Cài đặt**, kéo xuống phần **Link nạp vào 10 thẻ NFC**.
2. Mở ứng dụng miễn phí **NFC Tools**: **Write → Add a record → URL/URI**.
3. **2 Thẻ Chạm** (thẻ dán cạnh ổ sạc và thẻ bỏ ví): dán **link Thẻ Chạm** (link trang chính), bấm **Write**, áp thẻ vào lưng điện thoại 1 giây.
4. **8 thẻ tập 01 đến 08**: chép lần lượt từng link `?card=01` … `?card=08` và nạp vào thẻ tương ứng. Đánh số mặt sau bằng bút chì trước khi dán decal để không nhầm.
5. Nạp xong và chạm thử thấy mở đúng trang thì vào **Other → Lock tag** để khóa chip, tránh người khác ghi đè. Lưu ý: khóa rồi thì không nạp lại được nữa.

---

## BƯỚC 3: Con cháu cài cho ông bà (khoảng 1 phút)

1. Chạm điện thoại ông bà vào Thẻ Chạm để mở trang **bằng trình duyệt mặc định** (Chrome trên Android, Safari trên iPhone).
2. Vào **Cài đặt**, nhập tên và số con cháu, **tự đặt** câu hỏi và đáp án Mật khẩu nhà mình (không lấy theo ví dụ, tránh điều có trên Facebook).
3. Bấm **Lưu**, rồi chọn **Thêm vào màn hình chính**.
4. Viết số con cháu lên mặt sau Thẻ Cố Định. Nếu ông bà quét mã QR bằng Zalo, Zalo mở trình duyệt riêng nên không thấy số đã lưu; khi đó gọi số viết tay.
5. Muốn đổi số đã lưu thì phải nhập 4 số cuối của số cũ, để kẻ gian không xúi ông bà đổi số qua điện thoại.

---

## BƯỚC 4: Thu âm giọng các em (nên làm)

- Hiện trang dùng giọng đọc có sẵn của điện thoại. Nhiều máy Android chưa có giọng tiếng Việt nên sẽ không đọc được; trang sẽ báo để ông bà đọc chữ.
- Thu âm và đặt tên đúng `call_01.mp3` … `call_24.mp3` trong thư mục `audio/`, rồi sửa `useCustomMp3: false` thành `true` trong `data.js`. Thẻ nào chưa có file thì trang tự đọc bằng giọng máy.
- Tải các tệp đã sửa lên lại kho GitHub (Add file → Upload files, ghi đè tệp cũ). Không cần nạp lại thẻ.
