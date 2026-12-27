// ============================================================================
// BookHub v2 - Cloudflare Worker + Static Assets + Cloudflare D1 API
// Nếu chưa gắn Binding D1 ("DB"), trang vẫn chạy mượt với chế độ Demo cục bộ.
// Ngay khi gắn Binding D1 tên "DB", API sẽ tự tạo bảng & nạp dữ liệu mẫu.
// ============================================================================

const VOUCHERS = {
  BOOKHUB10: { type: "percent", value: 10, maxDiscount: 150000, minSubtotal: 0 },
  BOOKHUB50K: { type: "fixed", value: 50000, minSubtotal: 300000 },
  FREESHIP: { type: "freeship", value: 0, minSubtotal: 0 }
};

const SEED_CATEGORIES = [
  [1, "Tiểu Thuyết", "Những cuốn truyện và tiểu thuyết văn học kinh điển & hiện đại"],
  [2, "Kinh Tế", "Kinh doanh, tài chính cá nhân, quản trị và kinh tế học"],
  [3, "Công Nghệ", "Lập trình, kiến trúc hệ thống, dữ liệu và trí tuệ nhân tạo"],
  [4, "Phát Triển Bản Thân", "Kỹ năng sống, tư duy phản biện, tâm lý học và thói quen"]
];

const SEED_BOOKS = [
  [1, "Thép Đã Tôi Thế Đấy", "Nikolai Alekseyevich Ostrovsky", "Tác phẩm kể về cuộc đời gian khổ nhưng kiên cường của Pavel Korchagin (Pavka) — vượt lên số phận bằng nghị lực phi thường.", 1000000, 0, "https://cdn.thichdocsach.net/2026/04/05102043/review-thep-da-toi-the-day-body-2.jpg", 1, "Ebook", 0, "KINH ĐIỂN", "NXB Văn Học", 640, 2022, 184, JSON.stringify([{ title: "Chương 1: Tuổi thơ dữ dội", content: "Đời người chỉ sống có một lần. Phải sống sao cho khỏi xót xa, ân hận vì những năm tháng đã sống hoài, sống phí." }, { title: "Chương 2: Lửa thử vàng", content: "Khi con người có một lý tưởng đủ lớn, những khó khăn nhỏ bé không còn khả năng đánh gục họ nữa." }, { title: "Chương 3: Vượt lên số phận", content: "Dù thân thể không còn lành lặn, Pavka vẫn cầm bút — chọn văn chương làm mặt trận cuối cùng để tiếp tục cống hiến." }])],
  [2, "Kinh Tế Học", "Paul A. Samuelson & William D. Nordhaus", "Giới thiệu toàn diện về nguyên lý kinh tế học vi mô và vĩ mô, nền tảng vững chắc cho sinh viên và người làm kinh doanh.", 799000, 9, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwKpXBQVdhJgj_uZXwOZYOIYNp9mcl9w_BWSpdAJT0Yg2kFO_4ozk6aIU&s=10", 2, "Physical", 0, "", "NXB Chính Trị Quốc Gia", 812, 2024, 132, JSON.stringify([{ title: "Chương 1: Nền tảng kinh tế học", content: "Hai tư tưởng lớn nhất xuyên suốt lịch sử kinh tế học là sự khan hiếm và tính hiệu quả." }, { title: "Chương 2: Thị trường & cung cầu", content: "Giá cả thị trường là tín hiệu trung tâm điều phối hành vi của người mua và người bán." }, { title: "Chương 3: Kinh tế vĩ mô hiện đại", content: "GDP, lạm phát và thất nghiệp là ba chỉ số then chốt giúp đánh giá sức khỏe nền kinh tế." }])],
  [3, "Atomic Habits", "James Clear", "Thay đổi tí hon, hiệu quả bất ngờ. Cuốn sách thực tiễn giúp bạn xây dựng thói quen tốt bằng hệ thống 4 quy luật đơn giản.", 129000, 25, "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=85", 4, "Physical", 1, "BÁN CHẠY", "NXB Thế Giới", 320, 2024, 540, JSON.stringify([{ title: "Chương 1: Sức mạnh của 1% mỗi ngày", content: "Thói quen chính là lãi kép của sự phát triển bản thân." }, { title: "Chương 2: Xây hệ thống", content: "Điều tạo nên khác biệt là hệ thống những thói quen nhỏ lặp đi lặp lại mỗi ngày." }, { title: "Chương 3: 4 quy luật", content: "Rõ ràng, hấp dẫn, dễ dàng và thỏa mãn." }])],
  [4, "Tư duy nhanh và chậm", "Daniel Kahneman", "Công trình kinh điển về tâm lý học hành vi giải thích hai hệ thống tư duy chi phối mọi quyết định trong cuộc sống.", 159000, 18, "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=85", 4, "Physical", 1, "NOBEL", "NXB Lao Động", 612, 2023, 410, JSON.stringify([{ title: "Chương 1: Hai hệ thống tư duy", content: "Hệ thống 1 nhanh và tự động; Hệ thống 2 chậm rãi và cần nỗ lực tập trung." }, { title: "Chương 2: Thiên kiến neo giữ", content: "Con số đầu tiên bạn nghe thấy thường kéo ước lượng lệch về phía nó." }, { title: "Chương 3: Ác cảm mất mát", content: "Nỗi đau mất tiền luôn lớn hơn niềm vui kiếm được cùng số tiền đó." }])],
  [5, "Thế giới lập trình", "BookHub Collection", "Tuyển tập kiến thức nền tảng về thuật toán, cấu trúc dữ liệu, phát triển web hiện đại và trí tuệ nhân tạo.", 189000, 0, "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=700&q=85", 3, "Ebook", 1, "MỚI", "BookHub Press", 420, 2026, 295, JSON.stringify([{ title: "Chương 1: Tư duy giải quyết vấn đề", content: "Chia bài toán lớn thành những mảnh nhỏ độc lập, dễ kiểm chứng và tái sử dụng." }, { title: "Chương 2: Client - Server", content: "Tách biệt rõ giao diện người dùng, tầng API và cơ sở dữ liệu." }, { title: "Chương 3: Edge & Serverless", content: "Cloudflare Workers + D1 giúp web chạy toàn cầu với độ trễ cực thấp." }])],
  [6, "Cha giàu cha nghèo", "Robert T. Kiyosaki", "Bài học nền tảng về tư duy tài chính cá nhân, sự khác biệt giữa tài sản và tiêu sản.", 119000, 15, "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=700&q=85", 2, "Physical", 1, "", "NXB Trẻ", 336, 2023, 620, JSON.stringify([{ title: "Chương 1: Không làm việc vì tiền", content: "Người giàu học cách khiến đồng tiền làm việc ngược lại cho mình." }, { title: "Chương 2: Tài sản vs Tiêu sản", content: "Tài sản bỏ tiền vào túi bạn; tiêu sản lấy tiền ra khỏi túi bạn." }, { title: "Chương 3: Tự do tài chính", content: "Khi thu nhập thụ động vượt chi phí sinh hoạt, bạn đạt tự do tài chính." }])],
  [7, "Nhà Giả Kim", "Paulo Coelho", "Hành trình theo đuổi vận mệnh và lắng nghe trái tim của cậu bé chăn cừu Santiago.", 89000, 4, "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=700&q=85", 1, "Physical", 0, "SẮP HẾT", "NXB Hội Nhà Văn", 228, 2024, 780, JSON.stringify([{ title: "Chương 1: Giấc mơ lặp lại", content: "Khi bạn thực sự khao khát một điều gì, cả vũ trụ sẽ hợp lực giúp bạn." }, { title: "Chương 2: Lắng nghe trái tim", content: "Kho báu thực sự nằm trong những trải nghiệm suốt hành trình." }])],
  [8, "Đắc Nhân Tâm", "Dale Carnegie", "Nghệ thuật thu phục lòng người, giao tiếp tinh tế và xây dựng mối quan hệ bền vững.", 96000, 30, "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=700&q=85", 4, "Physical", 0, "BÁN CHẠY", "NXB Tổng Hợp TP.HCM", 320, 2025, 890, JSON.stringify([{ title: "Chương 1: Đừng chỉ trích", content: "Thấu hiểu và tha thứ luôn mở ra cánh cửa hợp tác bền vững." }, { title: "Chương 2: Quan tâm chân thành", content: "Quan tâm chân thành đến người khác là chìa khóa của giao tiếp." }])],
  [9, "Clean Code", "Robert C. Martin", "Cẩm nang kinh điển giúp lập trình viên viết mã nguồn sạch, dễ đọc và dễ bảo trì.", 265000, 12, "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=700&q=85", 3, "Physical", 0, "HOT IT", "NXB Khoa Học & Kỹ Thuật", 464, 2024, 365, JSON.stringify([{ title: "Chương 1: Đặt tên có ý nghĩa", content: "Tên biến và hàm tốt phải tự giải thích được nhiệm vụ của nó." }, { title: "Chương 2: Hàm ngắn gọn", content: "Mỗi hàm chỉ nên thực hiện một trách nhiệm duy nhất." }])],
  [10, "Sapiens: Lược Sử Loài Người", "Yuval Noah Harari", "Góc nhìn đột phá về hành trình phát triển của loài người qua các cuộc cách mạng lớn.", 198000, 3, "https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=700&q=85", 1, "Physical", 0, "SẮP HẾT", "NXB Tri Thức", 560, 2024, 510, JSON.stringify([{ title: "Chương 1: Cách mạng Nhận thức", content: "Khả năng kể chuyện chung giúp Homo Sapiens hợp tác quy mô lớn." }])],
  [11, "Tâm Lý Học Về Tiền", "Morgan Housel", "19 câu chuyện sâu sắc cho thấy thành công tài chính phụ thuộc vào hành vi và cảm xúc.", 145000, 0, "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=700&q=85", 2, "Ebook", 0, "E-BOOK", "NXB Dân Trí", 384, 2025, 472, JSON.stringify([{ title: "Chương 1: Biết đủ", content: "Cổ tức cao nhất của tiền bạc chính là quyền tự do kiểm soát thời gian." }])],
  [12, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài", "Kiệt tác văn học thiếu nhi Việt Nam về hành trình trưởng thành và tình bạn.", 75000, 22, "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=700&q=85", 1, "Physical", 0, "", "NXB Kim Đồng", 144, 2024, 640, JSON.stringify([{ title: "Chương 1: Bài học đường đời đầu tiên", content: "Tuổi trẻ nông nổi dễ mắc sai lầm, nhưng điều quan trọng là biết sửa mình và trưởng thành." }])],
  [13, "Thiết Kế Hệ Thống Thực Chiến", "Alex Xu (Bản tiếng Việt)", "Hướng dẫn trực quan cách thiết kế hệ thống phân tán, caching, CDN và cơ sở dữ liệu chịu tải cao.", 299000, 0, "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=700&q=85", 3, "Ebook", 0, "E-BOOK", "BookHub Press", 368, 2026, 258, JSON.stringify([{ title: "Chương 1: Mở rộng hệ thống", content: "Bắt đầu đơn giản, đo lường nút thắt cổ chai rồi mới tối ưu đúng chỗ." }])],
  [14, "Cây Cam Ngọt Của Tôi", "José Mauro de Vasconcelos", "Câu chuyện đầy xúc động về cậu bé Zezé hồn nhiên và khao khát được yêu thương.", 108000, 2, "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=85&sat=-20", 1, "Physical", 0, "SẮP HẾT", "NXB Hội Nhà Văn", 244, 2024, 530, JSON.stringify([{ title: "Chương 1: Cây cam ngọt", content: "Ở cái tuổi lên năm, Zezé đã biết đọc và thích tâm sự cùng cây cam ngọt sau nhà." }])]
];

let initialized = false;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

async function ensureDb(db) {
  if (initialized) return;

  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS categories (category_id INTEGER PRIMARY KEY AUTOINCREMENT, category_name TEXT NOT NULL, description TEXT)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS books (book_id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, author TEXT NOT NULL, description TEXT, price REAL NOT NULL DEFAULT 0, stock INTEGER NOT NULL DEFAULT 0, image_url TEXT, category_id INTEGER NOT NULL, book_type TEXT NOT NULL DEFAULT 'Physical', featured INTEGER NOT NULL DEFAULT 0, badge TEXT, publisher TEXT, pages INTEGER, publish_year INTEGER, sold_count INTEGER NOT NULL DEFAULT 0, sample_chapters_json TEXT, created_at TEXT NOT NULL DEFAULT (datetime('now')))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS users (user_id INTEGER PRIMARY KEY AUTOINCREMENT, full_name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, password TEXT NOT NULL, phone TEXT DEFAULT '', address TEXT DEFAULT '', role TEXT NOT NULL DEFAULT 'Member', created_at TEXT NOT NULL DEFAULT (datetime('now')))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS carts (user_id INTEGER NOT NULL, book_id INTEGER NOT NULL, quantity INTEGER NOT NULL DEFAULT 1, PRIMARY KEY (user_id, book_id))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS favorites (user_id INTEGER NOT NULL, book_id INTEGER NOT NULL, PRIMARY KEY (user_id, book_id))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS orders (order_id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, order_date TEXT NOT NULL DEFAULT (datetime('now')), subtotal REAL NOT NULL DEFAULT 0, discount_amount REAL NOT NULL DEFAULT 0, shipping_fee REAL NOT NULL DEFAULT 0, total_amount REAL NOT NULL DEFAULT 0, voucher_code TEXT DEFAULT '', payment_method TEXT NOT NULL DEFAULT 'COD', status TEXT NOT NULL DEFAULT 'Chờ xác nhận', shipping_address TEXT NOT NULL)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS order_items (order_item_id INTEGER PRIMARY KEY AUTOINCREMENT, order_id INTEGER NOT NULL, book_id INTEGER NOT NULL, quantity INTEGER NOT NULL, unit_price REAL NOT NULL)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS reviews (review_id INTEGER PRIMARY KEY AUTOINCREMENT, book_id INTEGER NOT NULL, user_id INTEGER, user_name TEXT NOT NULL, rating INTEGER NOT NULL, comment TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT (datetime('now')))`)
  ]);

  const countRow = await db.prepare("SELECT COUNT(*) AS cnt FROM categories").first();
  if (!countRow || Number(countRow.cnt) === 0) {
    const stmts = [];
    for (const c of SEED_CATEGORIES) {
      stmts.push(db.prepare("INSERT OR IGNORE INTO categories (category_id, category_name, description) VALUES (?, ?, ?)").bind(...c));
    }
    for (const b of SEED_BOOKS) {
      stmts.push(db.prepare("INSERT OR IGNORE INTO books (book_id, title, author, description, price, stock, image_url, category_id, book_type, featured, badge, publisher, pages, publish_year, sold_count, sample_chapters_json) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(...b));
    }
    stmts.push(db.prepare("INSERT OR IGNORE INTO users (user_id, full_name, email, password, phone, address, role) VALUES (1, 'BookHub Admin', 'admin@bookhub.vn', '123456', '', '', 'Admin')"));
    stmts.push(db.prepare("INSERT OR IGNORE INTO users (user_id, full_name, email, password, phone, address, role) VALUES (2, 'Nguyễn Văn A', 'nva@gmail.com', '123456', '0912345678', 'Hà Nội, Hà Đông', 'Member')"));
    stmts.push(db.prepare("INSERT OR IGNORE INTO orders (order_id, user_id, subtotal, discount_amount, shipping_fee, total_amount, voucher_code, payment_method, status, shipping_address) VALUES (1, 2, 799000, 0, 0, 799000, '', 'COD', 'Chờ xác nhận', 'Hà Nội, Hà Đông')"));
    stmts.push(db.prepare("INSERT OR IGNORE INTO order_items (order_item_id, order_id, book_id, quantity, unit_price) VALUES (1, 1, 2, 1, 799000)"));
    stmts.push(db.prepare("INSERT OR IGNORE INTO reviews (review_id, book_id, user_id, user_name, rating, comment) VALUES (1, 3, 2, 'Nguyễn Văn A', 5, 'Sách cực kỳ thực tế, áp dụng quy tắc 2 phút thấy tiến bộ rõ rệt!')"));
    stmts.push(db.prepare("INSERT OR IGNORE INTO reviews (review_id, book_id, user_id, user_name, rating, comment) VALUES (2, 3, NULL, 'Minh Anh', 5, 'Bản dịch mượt, giấy đẹp, giao hàng rất nhanh.')"));
    stmts.push(db.prepare("INSERT OR IGNORE INTO reviews (review_id, book_id, user_id, user_name, rating, comment) VALUES (3, 4, NULL, 'Hoàng Nam', 4, 'Nội dung sâu sắc, hơi dày nhưng rất đáng đọc.')"));
    stmts.push(db.prepare("INSERT OR IGNORE INTO reviews (review_id, book_id, user_id, user_name, rating, comment) VALUES (4, 5, 2, 'Nguyễn Văn A', 5, 'Trình đọc thử E-book rất tiện, kiến thức dễ hiểu cho sinh viên.')"));
    stmts.push(db.prepare("INSERT OR IGNORE INTO reviews (review_id, book_id, user_id, user_name, rating, comment) VALUES (5, 9, NULL, 'Quang Anh', 5, 'Cuốn gối đầu giường cho mọi lập trình viên!')"));
    stmts.push(db.prepare("INSERT OR IGNORE INTO reviews (review_id, book_id, user_id, user_name, rating, comment) VALUES (6, 7, NULL, 'Thu Hà', 5, 'Đọc nhẹ nhàng mà lắng đọng rất lâu.')"));
    await db.batch(stmts);
  }

  initialized = true;
}

async function isAdmin(db, adminUserId) {
  if (!adminUserId) return false;
  const row = await db.prepare("SELECT role FROM users WHERE user_id = ?").bind(Number(adminUserId)).first();
  return Boolean(row && row.role === "Admin");
}

function mapBook(r) {
  let sampleChapters = [];
  try {
    sampleChapters = r.sample_chapters_json ? JSON.parse(r.sample_chapters_json) : [];
  } catch {
    sampleChapters = [];
  }
  return {
    bookId: r.book_id,
    title: r.title,
    author: r.author,
    description: r.description || "",
    price: Number(r.price),
    stock: Number(r.stock),
    imageUrl: r.image_url || "",
    categoryId: r.category_id,
    bookType: r.book_type,
    featured: Boolean(r.featured),
    badge: r.badge || "",
    publisher: r.publisher || "",
    pages: r.pages || null,
    publishYear: r.publish_year || null,
    soldCount: Number(r.sold_count || 0),
    sampleChapters,
    createdAt: r.created_at
  };
}

function calcTotals(items, rawVoucher) {
  const subtotal = items.reduce((s, i) => s + Number(i.price) * Number(i.quantity), 0);
  const hasPhysical = items.some(i => String(i.bookType || "").toLowerCase() === "physical");
  const code = (rawVoucher || "").trim().toUpperCase();
  const rule = VOUCHERS[code] || null;
  let discountAmount = 0;
  let shippingFee = (!hasPhysical || subtotal >= 500000 || subtotal === 0) ? 0 : 30000;
  let appliedVoucher = "";
  let voucherError = "";

  if (code) {
    if (!rule) {
      voucherError = "Mã giảm giá không hợp lệ.";
    } else if (subtotal < rule.minSubtotal) {
      voucherError = `Mã ${code} yêu cầu đơn tối thiểu ${rule.minSubtotal.toLocaleString("vi-VN")} đ.`;
    } else {
      appliedVoucher = code;
      if (rule.type === "percent") discountAmount = Math.min(Math.round((subtotal * rule.value) / 100), rule.maxDiscount);
      else if (rule.type === "fixed") discountAmount = Math.min(rule.value, subtotal);
      else if (rule.type === "freeship") shippingFee = 0;
    }
  }
  return { subtotal, discountAmount, shippingFee, totalAmount: Math.max(0, subtotal - discountAmount + shippingFee), appliedVoucher, voucherError };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (!path.startsWith("/api/")) {
      return env.ASSETS.fetch(request);
    }

    if (path === "/api/status" && request.method === "GET") {
      return json({ mode: env.DB ? "d1" : "local", d1Connected: Boolean(env.DB) });
    }

    if (!env.DB) {
      return json({ error: "Cơ sở dữ liệu D1 chưa được gắn Binding 'DB'.", mode: "local" }, 503);
    }

    const db = env.DB;

    try {
      await ensureDb(db);

      // GET /api/bootstrap?userId=...
      if (path === "/api/bootstrap" && request.method === "GET") {
        const userId = url.searchParams.get("userId");
        const [cats, books, revs, users, orders, orderItems] = await db.batch([
          db.prepare("SELECT category_id, category_name, description FROM categories ORDER BY category_id ASC"),
          db.prepare("SELECT * FROM books ORDER BY book_id DESC"),
          db.prepare("SELECT * FROM reviews ORDER BY review_id DESC"),
          db.prepare("SELECT user_id, full_name, email, phone, address, role, created_at FROM users ORDER BY user_id ASC"),
          db.prepare("SELECT * FROM orders ORDER BY order_id DESC"),
          db.prepare("SELECT * FROM order_items ORDER BY order_item_id ASC")
        ]);

        let cart = [];
        let favorites = [];
        if (userId) {
          const [cartRes, favRes] = await db.batch([
            db.prepare("SELECT book_id, quantity FROM carts WHERE user_id = ?").bind(Number(userId)),
            db.prepare("SELECT book_id FROM favorites WHERE user_id = ?").bind(Number(userId))
          ]);
          cart = (cartRes.results || []).map(r => ({ bookId: r.book_id, quantity: Number(r.quantity) }));
          favorites = (favRes.results || []).map(r => r.book_id);
        }

        const itemMap = new Map();
        for (const oi of orderItems.results || []) {
          if (!itemMap.has(oi.order_id)) itemMap.set(oi.order_id, []);
          itemMap.get(oi.order_id).push({ bookId: oi.book_id, quantity: Number(oi.quantity), unitPrice: Number(oi.unit_price) });
        }

        return json({
          mode: "d1",
          categories: (cats.results || []).map(r => ({ categoryId: r.category_id, categoryName: r.category_name, description: r.description || "" })),
          books: (books.results || []).map(mapBook),
          reviews: (revs.results || []).map(r => ({ reviewId: r.review_id, bookId: r.book_id, userId: r.user_id, userName: r.user_name, rating: Number(r.rating), comment: r.comment, createdAt: r.created_at })),
          users: (users.results || []).map(r => ({ userId: r.user_id, fullName: r.full_name, email: r.email, phone: r.phone || "", address: r.address || "", role: r.role, createdAt: r.created_at })),
          orders: (orders.results || []).map(r => ({
            orderId: r.order_id,
            userId: r.user_id,
            orderDate: r.order_date,
            subtotal: Number(r.subtotal),
            discountAmount: Number(r.discount_amount),
            shippingFee: Number(r.shipping_fee),
            totalAmount: Number(r.total_amount),
            voucherCode: r.voucher_code || "",
            paymentMethod: r.payment_method || "COD",
            status: r.status,
            shippingAddress: r.shipping_address,
            items: itemMap.get(r.order_id) || []
          })),
          cart,
          favorites
        });
      }

      // POST /api/auth/login
      if (path === "/api/auth/login" && request.method === "POST") {
        const body = await request.json();
        const email = String(body.email || "").trim().toLowerCase();
        const password = String(body.password || "");
        const row = await db.prepare("SELECT user_id, full_name, email, phone, address, role, created_at FROM users WHERE lower(email) = ? AND password = ?").bind(email, password).first();
        if (!row) return json({ error: "Email hoặc mật khẩu không đúng." }, 401);
        return json({ user: { userId: row.user_id, fullName: row.full_name, email: row.email, phone: row.phone || "", address: row.address || "", role: row.role, createdAt: row.created_at } });
      }

      // POST /api/auth/register
      if (path === "/api/auth/register" && request.method === "POST") {
        const body = await request.json();
        const fullName = String(body.fullName || "").trim();
        const email = String(body.email || "").trim().toLowerCase();
        const password = String(body.password || "");
        if (!fullName || !email || password.length < 6) return json({ error: "Thông tin đăng ký chưa hợp lệ." }, 400);
        const dup = await db.prepare("SELECT user_id FROM users WHERE lower(email) = ?").bind(email).first();
        if (dup) return json({ error: "Email này đã được đăng ký." }, 409);
        const res = await db.prepare("INSERT INTO users (full_name, email, password, phone, address, role) VALUES (?, ?, ?, ?, ?, 'Member')")
          .bind(fullName, email, password, String(body.phone || "").trim(), String(body.address || "").trim()).run();
        const userId = res.meta.last_row_id;
        return json({ user: { userId, fullName, email, phone: String(body.phone || ""), address: String(body.address || ""), role: "Member" } }, 201);
      }

      // PUT /api/auth/profile
      if (path === "/api/auth/profile" && request.method === "PUT") {
        const body = await request.json();
        await db.prepare("UPDATE users SET full_name = ?, phone = ?, address = ? WHERE user_id = ?")
          .bind(String(body.fullName || "").trim(), String(body.phone || "").trim(), String(body.address || "").trim(), Number(body.userId)).run();
        return json({ ok: true });
      }

      // POST /api/cart/add
      if (path === "/api/cart/add" && request.method === "POST") {
        const body = await request.json();
        const userId = Number(body.userId);
        const bookId = Number(body.bookId);
        const qty = Math.max(1, Number(body.quantity) || 1);
        const book = await db.prepare("SELECT stock, book_type FROM books WHERE book_id = ?").bind(bookId).first();
        if (!book) return json({ error: "Không tìm thấy sách." }, 404);
        const existing = await db.prepare("SELECT quantity FROM carts WHERE user_id = ? AND book_id = ?").bind(userId, bookId).first();
        const nextQty = (existing ? Number(existing.quantity) : 0) + qty;
        if (String(book.book_type).toLowerCase() === "physical" && nextQty > Number(book.stock)) {
          return json({ error: `Số lượng vượt quá tồn kho hiện có (còn ${book.stock} cuốn).` }, 400);
        }
        await db.prepare("INSERT INTO carts (user_id, book_id, quantity) VALUES (?, ?, ?) ON CONFLICT(user_id, book_id) DO UPDATE SET quantity = ?")
          .bind(userId, bookId, nextQty, nextQty).run();
        return json({ ok: true });
      }

      // PUT /api/cart/update
      if (path === "/api/cart/update" && request.method === "PUT") {
        const body = await request.json();
        const userId = Number(body.userId);
        const bookId = Number(body.bookId);
        const qty = Number(body.quantity);
        if (isNaN(qty) || qty <= 0) {
          await db.prepare("DELETE FROM carts WHERE user_id = ? AND book_id = ?").bind(userId, bookId).run();
          return json({ ok: true });
        }
        const book = await db.prepare("SELECT stock, book_type FROM books WHERE book_id = ?").bind(bookId).first();
        if (book && String(book.book_type).toLowerCase() === "physical" && qty > Number(book.stock)) {
          return json({ error: `Số lượng vượt quá tồn kho hiện có (còn ${book.stock} cuốn).` }, 400);
        }
        await db.prepare("UPDATE carts SET quantity = ? WHERE user_id = ? AND book_id = ?").bind(qty, userId, bookId).run();
        return json({ ok: true });
      }

      // DELETE /api/cart/:userId/:bookId
      const cartDel = path.match(/^\/api\/cart\/(\d+)\/(\d+)$/);
      if (cartDel && request.method === "DELETE") {
        await db.prepare("DELETE FROM carts WHERE user_id = ? AND book_id = ?").bind(Number(cartDel[1]), Number(cartDel[2])).run();
        return json({ ok: true });
      }

      // POST /api/favorites/toggle
      if (path === "/api/favorites/toggle" && request.method === "POST") {
        const body = await request.json();
        const userId = Number(body.userId);
        const bookId = Number(body.bookId);
        const ex = await db.prepare("SELECT book_id FROM favorites WHERE user_id = ? AND book_id = ?").bind(userId, bookId).first();
        if (ex) {
          await db.prepare("DELETE FROM favorites WHERE user_id = ? AND book_id = ?").bind(userId, bookId).run();
          return json({ favorited: false });
        }
        await db.prepare("INSERT INTO favorites (user_id, book_id) VALUES (?, ?)").bind(userId, bookId).run();
        return json({ favorited: true });
      }

      // POST /api/reviews
      if (path === "/api/reviews" && request.method === "POST") {
        const body = await request.json();
        const rating = Math.min(5, Math.max(1, Number(body.rating) || 5));
        const comment = String(body.comment || "").trim();
        if (!comment) return json({ error: "Vui lòng nhập nội dung đánh giá." }, 400);
        await db.prepare("INSERT INTO reviews (book_id, user_id, user_name, rating, comment) VALUES (?, ?, ?, ?, ?)")
          .bind(Number(body.bookId), body.userId ? Number(body.userId) : null, String(body.userName || "Độc giả"), rating, comment).run();
        return json({ ok: true }, 201);
      }

      // POST /api/orders/checkout
      if (path === "/api/orders/checkout" && request.method === "POST") {
        const body = await request.json();
        const userId = Number(body.userId);
        const shippingAddress = String(body.shippingAddress || "").trim();
        if (!shippingAddress) return json({ error: "Vui lòng nhập địa chỉ nhận hàng." }, 400);

        const cartRows = await db.prepare("SELECT c.book_id, c.quantity, b.title, b.price, b.stock, b.book_type FROM carts c JOIN books b ON c.book_id = b.book_id WHERE c.user_id = ?").bind(userId).all();
        const items = (cartRows.results || []).map(r => ({ bookId: r.book_id, title: r.title, quantity: Number(r.quantity), price: Number(r.price), stock: Number(r.stock), bookType: r.book_type }));
        if (!items.length) return json({ error: "Giỏ hàng đang trống." }, 400);

        for (const it of items) {
          if (String(it.bookType).toLowerCase() === "physical" && it.quantity > it.stock) {
            return json({ error: `Sách "${it.title}" không đủ tồn kho (còn ${it.stock} cuốn).` }, 400);
          }
        }

        const totals = calcTotals(items, body.voucherCode);
        if (totals.voucherError) return json({ error: totals.voucherError }, 400);

        const ins = await db.prepare("INSERT INTO orders (user_id, subtotal, discount_amount, shipping_fee, total_amount, voucher_code, payment_method, status, shipping_address) VALUES (?, ?, ?, ?, ?, ?, ?, 'Chờ xác nhận', ?)")
          .bind(userId, totals.subtotal, totals.discountAmount, totals.shippingFee, totals.totalAmount, totals.appliedVoucher, String(body.paymentMethod || "COD"), shippingAddress).run();
        const orderId = ins.meta.last_row_id;

        const batch = [];
        for (const it of items) {
          batch.push(db.prepare("INSERT INTO order_items (order_id, book_id, quantity, unit_price) VALUES (?, ?, ?, ?)").bind(orderId, it.bookId, it.quantity, it.price));
          if (String(it.bookType).toLowerCase() === "physical") {
            batch.push(db.prepare("UPDATE books SET stock = MAX(0, stock - ?), sold_count = sold_count + ? WHERE book_id = ?").bind(it.quantity, it.quantity, it.bookId));
          } else {
            batch.push(db.prepare("UPDATE books SET sold_count = sold_count + ? WHERE book_id = ?").bind(it.quantity, it.bookId));
          }
        }
        batch.push(db.prepare("DELETE FROM carts WHERE user_id = ?").bind(userId));
        await db.batch(batch);

        return json({ ok: true, orderId }, 201);
      }

      // Admin Books CRUD
      if (path === "/api/admin/books" && request.method === "POST") {
        const b = await request.json();
        if (!(await isAdmin(db, b.adminUserId))) return json({ error: "Không có quyền Admin." }, 403);
        const sample = JSON.stringify([{ title: "Chương 1: Giới thiệu", content: String(b.description || "Nội dung đọc thử đang được cập nhật.") }]);
        await db.prepare("INSERT INTO books (title, author, description, price, stock, image_url, category_id, book_type, featured, badge, publisher, pages, publish_year, sample_chapters_json) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
          .bind(b.title, b.author, b.description || "", Number(b.price), b.bookType === "Physical" ? Number(b.stock || 0) : 0, b.imageUrl || "", Number(b.categoryId), b.bookType || "Physical", b.featured ? 1 : 0, b.badge || "", b.publisher || "", b.pages ? Number(b.pages) : null, b.publishYear ? Number(b.publishYear) : null, sample).run();
        return json({ ok: true }, 201);
      }

      const admBook = path.match(/^\/api\/admin\/books\/(\d+)$/);
      if (admBook && request.method === "PUT") {
        const b = await request.json();
        if (!(await isAdmin(db, b.adminUserId))) return json({ error: "Không có quyền Admin." }, 403);
        await db.prepare("UPDATE books SET title=?, author=?, description=?, price=?, stock=?, image_url=?, category_id=?, book_type=?, featured=?, badge=?, publisher=?, pages=?, publish_year=? WHERE book_id=?")
          .bind(b.title, b.author, b.description || "", Number(b.price), b.bookType === "Physical" ? Number(b.stock || 0) : 0, b.imageUrl || "", Number(b.categoryId), b.bookType || "Physical", b.featured ? 1 : 0, b.badge || "", b.publisher || "", b.pages ? Number(b.pages) : null, b.publishYear ? Number(b.publishYear) : null, Number(admBook[1])).run();
        return json({ ok: true });
      }
      if (admBook && request.method === "DELETE") {
        if (!(await isAdmin(db, url.searchParams.get("adminUserId")))) return json({ error: "Không có quyền Admin." }, 403);
        const used = await db.prepare("SELECT order_item_id FROM order_items WHERE book_id = ? LIMIT 1").bind(Number(admBook[1])).first();
        if (used) return json({ error: "Không thể xóa sách đang nằm trong đơn hàng." }, 400);
        await db.prepare("DELETE FROM books WHERE book_id = ?").bind(Number(admBook[1])).run();
        return json({ ok: true });
      }

      // Admin Categories CRUD
      if (path === "/api/admin/categories" && request.method === "POST") {
        const c = await request.json();
        if (!(await isAdmin(db, c.adminUserId))) return json({ error: "Không có quyền Admin." }, 403);
        await db.prepare("INSERT INTO categories (category_name, description) VALUES (?, ?)").bind(c.categoryName, c.description || "").run();
        return json({ ok: true }, 201);
      }

      const admCat = path.match(/^\/api\/admin\/categories\/(\d+)$/);
      if (admCat && request.method === "PUT") {
        const c = await request.json();
        if (!(await isAdmin(db, c.adminUserId))) return json({ error: "Không có quyền Admin." }, 403);
        await db.prepare("UPDATE categories SET category_name=?, description=? WHERE category_id=?").bind(c.categoryName, c.description || "", Number(admCat[1])).run();
        return json({ ok: true });
      }
      if (admCat && request.method === "DELETE") {
        if (!(await isAdmin(db, url.searchParams.get("adminUserId")))) return json({ error: "Không có quyền Admin." }, 403);
        const used = await db.prepare("SELECT book_id FROM books WHERE category_id = ? LIMIT 1").bind(Number(admCat[1])).first();
        if (used) return json({ error: "Không thể xóa danh mục đang có sách." }, 400);
        await db.prepare("DELETE FROM categories WHERE category_id = ?").bind(Number(admCat[1])).run();
        return json({ ok: true });
      }

      // Admin Order Status Update (+ hoàn tồn khi hủy)
      const admOrd = path.match(/^\/api\/admin\/orders\/(\d+)\/status$/);
      if (admOrd && request.method === "PUT") {
        const body = await request.json();
        if (!(await isAdmin(db, body.adminUserId))) return json({ error: "Không có quyền Admin." }, 403);
        const orderId = Number(admOrd[1]);
        const nextStatus = String(body.status || "");
        const existing = await db.prepare("SELECT status FROM orders WHERE order_id = ?").bind(orderId).first();
        if (!existing) return json({ error: "Không tìm thấy đơn hàng." }, 404);

        const batch = [db.prepare("UPDATE orders SET status = ? WHERE order_id = ?").bind(nextStatus, orderId)];
        let restoredCount = 0;
        if (existing.status !== "Đã hủy" && nextStatus === "Đã hủy") {
          const items = await db.prepare("SELECT oi.book_id, oi.quantity, b.book_type FROM order_items oi JOIN books b ON oi.book_id = b.book_id WHERE oi.order_id = ?").bind(orderId).all();
          for (const it of items.results || []) {
            if (String(it.book_type).toLowerCase() === "physical") {
              batch.push(db.prepare("UPDATE books SET stock = stock + ? WHERE book_id = ?").bind(Number(it.quantity), it.book_id));
              restoredCount += Number(it.quantity);
            }
          }
        }
        await db.batch(batch);
        return json({ ok: true, restoredCount });
      }

      return json({ error: "API không tồn tại." }, 404);
    } catch (err) {
      return json({ error: err && err.message ? err.message : "Lỗi máy chủ Cloudflare Worker" }, 500);
    }
  }
};
