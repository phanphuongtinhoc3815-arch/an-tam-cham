# Giải thích trang web An Tâm Chạm (dành cho nhóm, để trả lời giám khảo)

Tệp này giải thích 4 phần mà giám khảo hay hỏi. Mỗi phần có: **nói ngắn gọn**, **ví dụ dễ hiểu**, và **chỗ nằm trong mã** để các em mở ra chỉ cho giám khảo. Các em đọc, mở mã ra xem, rồi tự nói lại bằng lời của mình. Đừng học thuộc lòng.

Trang web gồm các tệp chính:
- `index.html`: khung trang (nút, chữ, ô nhập).
- `styles.css`: màu sắc, cỡ chữ.
- `data.js`: dữ liệu (24 tình huống, từ khóa nhận diện lừa đảo).
- `risk.js`: cách chấm điểm lời kể.
- `app.js`: các việc trang làm khi ông bà bấm nút.
- `sw.js`: tệp chạy ngầm giúp mở trang khi mất mạng.

---

## 1. Số điện thoại lưu ở đâu?

**Nói ngắn gọn:** Số điện thoại và Mật khẩu nhà mình được lưu **ngay trong trình duyệt trên điện thoại của ông bà**, gọi là *localStorage*. Trang web không có máy chủ riêng, nên không gửi số lên đâu cả.

**Ví dụ:** localStorage giống một ngăn kéo nhỏ trong điện thoại, mỗi trang web có một ngăn riêng. Trang An Tâm Chạm chỉ mở được ngăn của mình. Máy khác, người khác không mở được ngăn này.

**Vì thế:**
- Chip NFC và mã QR trên thẻ chỉ chứa địa chỉ trang web, **không chứa số điện thoại hay mật khẩu**. Rơi thẻ, người nhặt được chạm vào cũng chỉ thấy trang trống chưa cài.
- Điểm yếu cần nói thật: số viết tay ở mặt sau thẻ cố định thì ai cầm thẻ cũng đọc được.
- Nếu ông bà quét QR bằng Zalo, Zalo mở một trình duyệt khác, tức là một "ngăn kéo" khác, nên không thấy số đã lưu. Khi đó ông bà gọi số viết tay.

**Chỗ trong mã:** `app.js`, tìm `localStorage.setItem(STORAGE_KEY` (lưu) và `localStorage.getItem(STORAGE_KEY)` (đọc ra).

---

## 2. Trang nhận ra lời kể lừa đảo bằng cách nào?

**Nói ngắn gọn:** Trang **so khớp từ khóa**, không phải trí tuệ nhân tạo. Nó tìm trong câu ông bà kể xem có những cụm từ hay gặp trong các vụ lừa không.

**Các bước:**
1. Bỏ dấu và viết thường câu kể. Ví dụ “Chuyển TIỀN gấp!” thành “chuyen tien gap”. Nhờ vậy câu gõ không dấu cũng nhận được.
2. Mỗi nhóm lừa đảo (giả công an, giả người thân, lừa mã OTP, bán thuốc và du lịch, giục gấp) có 2 danh sách:
   - **Từ khóa mạnh** (2 điểm), ví dụ “mã OTP”, “tài khoản an toàn”.
   - **Từ khóa phụ** (1 điểm), ví dụ “công an”, “ngân hàng”. Một mình từ phụ thì chưa chắc là lừa.
3. Trang **cảnh báo** khi có 1 từ khóa mạnh trở lên, hoặc có từ 3 từ khóa phụ trở lên.
4. Thêm **quy tắc kết hợp**: câu vừa nói tới tiền hoặc mã số, vừa có dấu hiệu người lạ hoặc ép gấp (“xưng là”, “gấp”, “bị khóa”…) thì cũng cảnh báo.
5. Nhóm nào được nhiều điểm nhất thì trang nói đó là kiểu lừa gì.
6. **Không nhận ra** thì trang vẫn khuyên: gọi hỏi con cháu một câu cho chắc.

**Kết quả thử thật (nói trung thực):** với 20 câu kể theo lối người cao tuổi (do AI viết) chưa từng dùng để sửa từ khóa, trang nhận ra 9 câu (trước khi sửa chỉ 6 câu). Nghĩa là chức năng này **chỉ hỗ trợ thêm**. Cách bảo vệ chính vẫn là gọi người nhà và hỏi Mật khẩu nhà mình.

**Tự thử:** mở `kiem-thu/kiem_thu_tu_khoa.html` trên máy tính, gõ lời kể thật của ông bà vào ô, bấm Thử.

**Chỗ trong mã:** `risk.js`, hàm `scoreText`; danh sách từ khóa trong `data.js` ở phần `riskRules` và `comboRule`.

---

## 3. Vì sao kẻ gian không gửi link để đổi số của ông bà được?

**Chuyện có thể xảy ra:** bản cũ của trang cho phép đặt số điện thoại qua đường link, kiểu `...?p=0912xxxxxx`. Kẻ gian có thể gửi cho ông bà một link như vậy qua Zalo. Ông bà bấm vào là số "con cháu" bị đổi thành số của kẻ gian. Lúc ông bà bấm "Gọi con cháu" thì lại gọi trúng kẻ gian.

**Cách trang chặn:**
1. Khi mở trang, `app.js` kiểm tra đường link. Thấy các phần lạ chứa số điện thoại hay mật khẩu (`p`, `n`, `q`, `a`…) thì **bỏ qua, không lưu**.
2. Nếu số trong link khác số đã lưu, trang hiện **khung cảnh báo** cho ông bà biết có người gửi link lạ.
3. Trang xóa các phần lạ đó khỏi thanh địa chỉ.
4. Muốn đổi số hoặc đổi mật khẩu đã lưu thì phải nhập **4 số cuối của số cũ**. Kẻ gian không biết 4 số này.

**Chỗ trong mã:** `app.js`, tìm `SENSITIVE_PARAMS` (danh sách phần bị chặn) và `input-guard` (ô nhập 4 số cuối).

---

## 4. Vì sao mất mạng vẫn mở được trang?

**Nói ngắn gọn:** Lần đầu mở trang khi có mạng, tệp `sw.js` (gọi là *service worker*, "người giúp việc chạy ngầm") lưu sẵn một bản trang vào điện thoại. Lần sau mất mạng, nó lấy bản đã lưu ra cho ông bà dùng.

**Ví dụ:** giống như chép bài ra vở. Có mạng thì đọc bản mới nhất trên mạng và chép lại vào vở. Mất mạng thì mở vở ra đọc.

**Lưu ý:**
- Phải mở trang **ít nhất 1 lần khi có mạng** thì mới lưu được.
- Mất mạng thì vẫn gọi điện được, vì gọi điện dùng sóng điện thoại, không cần 4G. Riêng nút "Bấm để nói" thì cần mạng.
- Khi sửa trang, tăng số phiên bản trong `sw.js` (ví dụ từ `antamcham-v5` lên `antamcham-v6`) để điện thoại tải bản mới.

**Chỗ trong mã:** `sw.js` (cả tệp chỉ khoảng 30 dòng); `app.js`, tìm `serviceWorker.register`.
