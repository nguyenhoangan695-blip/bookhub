# BookHub v2 — Cloudflare Workers + Static Assets + Cloudflare D1

Phiên bản nâng cấp toàn diện của **BookHub**, tối ưu cho **Cloudflare Workers** (hỗ trợ cả **Cloudflare D1** miễn phí để đồng bộ dữ liệu thật cho mọi người dùng, và tự động chạy bằng `localStorage` khi chưa gắn D1).

## Tính năng nổi bật
- **14 đầu sách** thuộc 4 danh mục (*Tiểu Thuyết*, *Kinh Tế*, *Công Nghệ*, *Phát Triển Bản Thân*) kèm NXB, số trang, năm xuất bản, lượt bán.
- **Bộ lọc & sắp xếp nâng cao**: tìm kiếm từ khóa, lọc danh mục, loại sách (*Sách giấy / E-book*), khoảng giá, sắp xếp theo mới nhất / bán chạy / giá tăng-giảm / đánh giá cao nhất.
- **Đánh giá & bình luận** theo sao cho từng cuốn sách.
- **Danh sách Yêu thích (Wishlist)** đồng bộ theo tài khoản (D1) hoặc trình duyệt (local).
- **Trình đọc thử E-book** ngay trên web: 3 chủ đề *Sáng / Sepia / Tối*, chỉnh cỡ chữ `A-/A+`, đổi font *Serif / Sans*, chuyển chương, thanh tiến độ đọc.
- **Giỏ hàng trượt (Mini Cart Drawer)**, **Toast thông báo mượt**, **Mã giảm giá** (`BOOKHUB10`, `BOOKHUB50K`, `FREESHIP`), **Thanh toán COD / VietQR**.
- **Dashboard thống kê cho Admin**: KPI doanh thu/đơn hàng/tồn kho/khách hàng, cảnh báo sắp hết hàng, 2 biểu đồ SVG trực quan, quản lý CRUD sách/danh mục/đơn hàng (tự động hoàn tồn kho khi hủy đơn).
- **Sẵn sàng Cloudflare D1** qua `worker.js` + `schema.sql` (tự tạo bảng và nạp dữ liệu mẫu ở lần truy cập đầu tiên).

## Tài khoản đăng nhập demo
- **Admin:** `admin@bookhub.vn` / `123456`
- **Member:** `nva@gmail.com` / `123456`

## Cách đưa lên GitHub (phẳng, không thư mục con)
1. Mở repo `https://github.com/nguyenhoangan695-blip/bookhub` → **Add file** → **Upload files**.
2. Kéo thả toàn bộ các file trong `E:\bookhub-cloudflare\` lên ghi đè:
   - `index.html`, `site.css`, `data.js`, `app.js`, `favicon.ico`
   - `worker.js`, `wrangler.jsonc`, `.assetsignore`, `schema.sql`, `README.md`
3. Bấm **Commit changes**. Cloudflare sẽ tự động deploy lại bản v2 sau ~20–30 giây.

## Cách bật Cơ sở dữ liệu thật Cloudflare D1 (miễn phí, ~2 phút)
1. Vào [dash.cloudflare.com](https://dash.cloudflare.com) → **Storage & Databases** → **D1 SQL Database** → **Create**.
2. Đặt tên database là **`bookhub-db`** → bấm **Create**.
3. Vào **Workers & Pages** → chọn Worker **`bookhub`** → tab **Settings** → **Bindings** → bấm **Add**.
4. Chọn loại **D1 database**:
   - **Variable name:** `DB`
   - **D1 database:** chọn **`bookhub-db`**
5. Bấm **Deploy** / lưu cấu hình. Mở lại trang web `https://bookhub.nguyenhoangan695.workers.dev/` — nhãn trạng thái ở thanh menu sẽ tự chuyển sang **`☁️ Cloud D1`** và toàn bộ bảng + dữ liệu mẫu sẽ được khởi tạo tự động!
