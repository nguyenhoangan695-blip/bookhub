# BookHub (Bản Web Tĩnh cho Cloudflare Pages)

Phiên bản **HTML/CSS/JS thuần** được chuyển từ dự án ASP.NET Core MVC `BookHub.Web`, giữ nguyên thiết kế giao diện (`css/site.css`, font chữ, bố cục) và chạy 100% miễn phí trên **Cloudflare Pages** (không cần backend hay SQL Server; dữ liệu demo được lưu trực tiếp trong `localStorage` của trình duyệt).

## Tài khoản đăng nhập demo
- **Admin:** `admin@bookhub.vn` / `123456`
- **Member:** `nva@gmail.com` / `123456`

*(Có thể bấm nút **"↺ Khôi phục dữ liệu mẫu"** ở chân trang để đưa dữ liệu về trạng thái ban đầu.)*

## Cách đưa lên GitHub và Cloudflare Pages (miễn phí 24/7)
1. Tạo một repository mới trên GitHub (ví dụ: `bookhub-web`), chế độ **Public**.
2. Chọn **uploading an existing file** và kéo thả toàn bộ nội dung trong thư mục `E:\bookhub-cloudflare`:
   - `index.html`
   - `favicon.ico`
   - `README.md`
   - thư mục `css/` (chứa `site.css`)
   - thư mục `js/` (chứa `data.js`, `app.js`)
3. Bấm **Commit changes**.
4. Đăng nhập [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → tab **Pages** → **Connect to Git**.
5. Chọn repo `bookhub-web` vừa tạo.
6. Ở phần cấu hình build, để nguyên mặc định:
   - **Framework preset:** `None`
   - **Build command:** *(để trống)*
   - **Build output directory:** *(để trống hoặc `/`)*
7. Bấm **Save and Deploy** — sau khoảng 30 giây bạn sẽ nhận được đường link `https://bookhub-web.pages.dev` chạy 24/7 miễn phí!
