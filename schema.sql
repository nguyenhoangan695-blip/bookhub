-- ============================================================================
-- BookHub v2 - Schema SQLite cho Cloudflare D1
-- Worker (worker.js) sẽ tự động tạo bảng và nạp dữ liệu mẫu ở lần gọi đầu tiên.
-- Bạn cũng có thể chạy file này trực tiếp trong mục D1 Console nếu muốn.
-- ============================================================================

CREATE TABLE IF NOT EXISTS categories (
  category_id INTEGER PRIMARY KEY AUTOINCREMENT,
  category_name TEXT NOT NULL,
  description TEXT
);

CREATE TABLE IF NOT EXISTS books (
  book_id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  description TEXT,
  price REAL NOT NULL DEFAULT 0,
  stock INTEGER NOT NULL DEFAULT 0,
  image_url TEXT,
  category_id INTEGER NOT NULL,
  book_type TEXT NOT NULL DEFAULT 'Physical',
  featured INTEGER NOT NULL DEFAULT 0,
  badge TEXT,
  publisher TEXT,
  pages INTEGER,
  publish_year INTEGER,
  sold_count INTEGER NOT NULL DEFAULT 0,
  sample_chapters_json TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (category_id) REFERENCES categories(category_id)
);

CREATE TABLE IF NOT EXISTS users (
  user_id INTEGER PRIMARY KEY AUTOINCREMENT,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  phone TEXT DEFAULT '',
  address TEXT DEFAULT '',
  role TEXT NOT NULL DEFAULT 'Member',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS carts (
  user_id INTEGER NOT NULL,
  book_id INTEGER NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (user_id, book_id),
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
  FOREIGN KEY (book_id) REFERENCES books(book_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS favorites (
  user_id INTEGER NOT NULL,
  book_id INTEGER NOT NULL,
  PRIMARY KEY (user_id, book_id),
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
  FOREIGN KEY (book_id) REFERENCES books(book_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS orders (
  order_id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  order_date TEXT NOT NULL DEFAULT (datetime('now')),
  subtotal REAL NOT NULL DEFAULT 0,
  discount_amount REAL NOT NULL DEFAULT 0,
  shipping_fee REAL NOT NULL DEFAULT 0,
  total_amount REAL NOT NULL DEFAULT 0,
  voucher_code TEXT DEFAULT '',
  payment_method TEXT NOT NULL DEFAULT 'COD',
  status TEXT NOT NULL DEFAULT 'Chờ xác nhận',
  shipping_address TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(user_id)
);

CREATE TABLE IF NOT EXISTS order_items (
  order_item_id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL,
  book_id INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  unit_price REAL NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
  FOREIGN KEY (book_id) REFERENCES books(book_id)
);

CREATE TABLE IF NOT EXISTS reviews (
  review_id INTEGER PRIMARY KEY AUTOINCREMENT,
  book_id INTEGER NOT NULL,
  user_id INTEGER,
  user_name TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (book_id) REFERENCES books(book_id) ON DELETE CASCADE
);


CREATE TABLE IF NOT EXISTS user_ebooks (
  user_id INTEGER NOT NULL,
  book_id INTEGER NOT NULL,
  order_id INTEGER,
  unlocked_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, book_id),
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
  FOREIGN KEY (book_id) REFERENCES books(book_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS app_meta (
  meta_key TEXT PRIMARY KEY,
  meta_value TEXT NOT NULL
);

-- ============================================================================
-- Performance Indexes (tăng tốc SELECT / JOIN / ORDER BY trên Cloudflare D1)
-- ============================================================================
CREATE INDEX IF NOT EXISTS idx_books_category_id ON books(category_id, book_id DESC);
CREATE INDEX IF NOT EXISTS idx_books_type_id ON books(book_type, book_id DESC);
CREATE INDEX IF NOT EXISTS idx_books_price ON books(price, book_id DESC);
CREATE INDEX IF NOT EXISTS idx_books_sold_count ON books(sold_count DESC, book_id DESC);
CREATE INDEX IF NOT EXISTS idx_reviews_book_id ON reviews(book_id, review_id DESC);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id, order_id DESC);
CREATE INDEX IF NOT EXISTS idx_orders_user_status ON orders(user_id, status);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_book_order ON order_items(book_id, order_id);
CREATE INDEX IF NOT EXISTS idx_user_ebooks_order_id ON user_ebooks(order_id);
CREATE INDEX IF NOT EXISTS idx_users_lower_email ON users(lower(email));
