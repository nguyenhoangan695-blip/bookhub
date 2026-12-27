(function () {
    const appEl = document.getElementById("app");
    const authHeaderSlot = document.getElementById("authHeaderSlot");
    const cartCountBadge = document.getElementById("cartCountBadge");
    const headerSearchForm = document.getElementById("headerSearchForm");
    const headerSearchInput = document.getElementById("headerSearchInput");
    const resetDemoBtn = document.getElementById("resetDemoBtn");

    const PLACEHOLDER_SM = "https://placehold.co/400x520/F1EBDD/315247?text=BookHub";
    const PLACEHOLDER_LG = "https://placehold.co/500x650/F1EBDD/315247?text=BookHub";

    const ORDER_STATUSES = [
        "Chờ xác nhận",
        "Đang giao",
        "Hoàn thành",
        "Đã hủy"
    ];

    let flash = null; // { type: 'success' | 'danger' | 'info', message: string }

    function setFlash(type, message) {
        flash = { type, message };
    }

    function consumeFlashHtml() {
        if (!flash) return "";
        const f = flash;
        flash = null;
        return `<div class="alert alert-${escapeHtml(f.type)} mb-4">${escapeHtml(f.message)}</div>`;
    }

    function escapeHtml(value) {
        if (value === null || value === undefined) return "";
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function safeImageUrl(url, fallback) {
        const raw = (url || "").trim();
        if (!raw) return fallback;
        if (raw.startsWith("https://") || raw.startsWith("http://") || raw.startsWith("./")) {
            return raw;
        }
        return fallback;
    }

    function formatMoney(amount) {
        const num = Number(amount) || 0;
        return num.toLocaleString("vi-VN") + " đ";
    }

    function formatMoneyShort(amount) {
        const num = Number(amount) || 0;
        return num.toLocaleString("vi-VN") + "đ";
    }

    function formatDateTime(iso) {
        if (!iso) return "N/A";
        const d = new Date(iso);
        if (isNaN(d.getTime())) return "N/A";
        const pad = n => String(n).padStart(2, "0");
        return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }

    function formatDateOnly(iso) {
        if (!iso) return "N/A";
        const d = new Date(iso);
        if (isNaN(d.getTime())) return "N/A";
        const pad = n => String(n).padStart(2, "0");
        return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
    }

    function isPhysicalBook(book) {
        return String(book.bookType || "").toLowerCase() === "physical";
    }

    function getStatusBadgeClass(status) {
        if (status === "Hoàn thành") return "bg-success";
        if (status === "Đang giao") return "bg-primary";
        if (status === "Đã hủy") return "bg-danger";
        return "bg-warning text-dark";
    }

    function nextId(list, key) {
        if (!list.length) return 1;
        return Math.max(...list.map(x => Number(x[key]) || 0)) + 1;
    }

    function parseHash() {
        const raw = window.location.hash || "#/";
        const stripped = raw.startsWith("#") ? raw.slice(1) : raw;
        const [pathPart, queryPart] = stripped.split("?");
        const path = pathPart && pathPart.startsWith("/") ? pathPart : "/" + (pathPart || "");
        const params = new URLSearchParams(queryPart || "");
        return { path, params };
    }

    function navigate(hash) {
        if (window.location.hash === hash) {
            render();
        } else {
            window.location.hash = hash;
        }
    }

    function closeAccountMenus() {
        document.querySelectorAll("details.account-menu[open]").forEach(el => {
            el.removeAttribute("open");
        });
    }

    function updateHeader(state, currentPath) {
        const user = BookHubStore.getCurrentUser(state);
        const count = user ? BookHubStore.getCartCount(user.userId, state) : 0;
        cartCountBadge.textContent = String(count);

        if (user) {
            const initial = (user.fullName || "U").trim().charAt(0).toUpperCase() || "U";
            const isAdmin = user.role === "Admin";
            authHeaderSlot.innerHTML = `
                <details class="account-menu">
                    <summary>
                        <span class="account-avatar">${escapeHtml(initial)}</span>
                        <span class="account-name">
                            <small>Xin chào</small>
                            <strong>${escapeHtml(user.fullName)}</strong>
                        </span>
                        <span class="account-arrow">⌄</span>
                    </summary>

                    <div class="account-dropdown">
                        <div class="dropdown-heading">
                            <strong>${escapeHtml(user.fullName)}</strong>
                            <small>${isAdmin ? "Quản trị viên" : "Thành viên BookHub"}</small>
                        </div>

                        <a href="#/profile"><span>♙</span> Hồ sơ cá nhân</a>
                        <a href="#/orders"><span>▤</span> Đơn hàng của tôi</a>

                        ${isAdmin ? `
                            <div class="dropdown-divider"></div>
                            <div class="dropdown-label">QUẢN TRỊ</div>
                            <a href="#/admin/books"><span>▣</span> Quản lý sách</a>
                            <a href="#/admin/categories"><span>▦</span> Quản lý danh mục</a>
                            <a href="#/admin/orders"><span>▤</span> Quản lý đơn hàng</a>
                            <a href="#/admin/users"><span>♙</span> Quản lý khách hàng</a>
                        ` : ""}

                        <div class="dropdown-divider"></div>

                        <button type="button" class="logout-button" id="logoutBtn">
                            ↪ Đăng xuất
                        </button>
                    </div>
                </details>
            `;

            const logoutBtn = document.getElementById("logoutBtn");
            if (logoutBtn) {
                logoutBtn.addEventListener("click", () => {
                    const s = BookHubStore.load();
                    s.currentUserId = null;
                    BookHubStore.save(s);
                    closeAccountMenus();
                    setFlash("info", "Bạn đã đăng xuất.");
                    navigate("#/");
                });
            }
        } else {
            authHeaderSlot.innerHTML = `
                <div class="guest-actions">
                    <a href="#/login" class="login-button">Đăng nhập</a>
                    <a href="#/register" class="register-button">Đăng ký</a>
                </div>
            `;
        }

        // Highlight nhẹ mục điều hướng hiện tại
        document.querySelectorAll(".category-nav a[data-nav]").forEach(a => {
            a.classList.remove("nav-active");
        });
        if (currentPath === "/" || currentPath === "") {
            const el = document.querySelector('.category-nav a[data-nav="home"]');
            if (el) el.classList.add("nav-active");
        } else if (currentPath.startsWith("/book")) {
            const el = document.querySelector('.category-nav a[data-nav="books"]');
            if (el) el.classList.add("nav-active");
        }
    }

    function setTitle(pageTitle) {
        document.title = pageTitle ? `${pageTitle} - BookHub` : "BookHub";
    }

    function renderAccessDenied(message) {
        setTitle("Không có quyền truy cập");
        appEl.innerHTML = `
            <div class="container mt-5 mb-5" style="max-width:650px;">
                <div class="alert alert-danger">
                    <h4 class="mb-2">Không có quyền truy cập</h4>
                    <p class="mb-3">${escapeHtml(message || "Chức năng này chỉ dành cho Quản trị viên (Admin).")}</p>
                    <a href="#/login" class="btn btn-success me-2">Đăng nhập Admin</a>
                    <a href="#/" class="btn btn-outline-secondary">Về trang chủ</a>
                </div>
            </div>
        `;
    }

    function requireLogin(user, message) {
        if (!user) {
            setFlash("info", message || "Vui lòng đăng nhập để tiếp tục.");
            navigate("#/login");
            return false;
        }
        return true;
    }

    function requireAdmin(user) {
        if (!user || user.role !== "Admin") {
            renderAccessDenied("Vui lòng đăng nhập tài khoản Quản trị viên (admin@bookhub.vn / 123456) để truy cập khu vực này.");
            return false;
        }
        return true;
    }

    function addToCart(bookId, quantity) {
        const state = BookHubStore.load();
        const user = BookHubStore.getCurrentUser(state);
        if (!requireLogin(user, "Vui lòng đăng nhập để thêm sách vào giỏ hàng.")) return;

        const book = state.books.find(b => b.bookId === bookId);
        if (!book) {
            setFlash("danger", "Không tìm thấy sách.");
            navigate("#/books");
            return;
        }

        const qty = Math.max(1, Number(quantity) || 1);
        const key = String(user.userId);
        if (!Array.isArray(state.carts[key])) state.carts[key] = [];
        const existing = state.carts[key].find(i => i.bookId === bookId);
        const currentQty = existing ? Number(existing.quantity) || 0 : 0;
        const targetQty = currentQty + qty;

        if (isPhysicalBook(book) && targetQty > (Number(book.stock) || 0)) {
            setFlash("danger", `Số lượng vượt quá tồn kho hiện có (còn ${Number(book.stock) || 0} cuốn).`);
            render();
            return;
        }

        if (existing) {
            existing.quantity = targetQty;
        } else {
            state.carts[key].push({ bookId: book.bookId, quantity: qty });
        }

        BookHubStore.save(state);
        setFlash("success", "Đã thêm sách vào giỏ hàng.");
        navigate("#/cart");
    }

    // =========================================================================
    // 1. TRANG CHỦ (#/)
    // =========================================================================
    function renderHome(state) {
        setTitle("Nhà sách trực tuyến");
        const flashHtml = consumeFlashHtml();

        const featuredBooks = state.books.filter(b => b.featured).slice(0, 4);
        const homeCards = (featuredBooks.length ? featuredBooks : state.books.slice(0, 4));
        const catMap = new Map(state.categories.map(c => [c.categoryId, c.categoryName]));

        const categoryShowcase = [
            {
                code: "01 / STORIES",
                name: "Tiểu Thuyết",
                display: "Văn học",
                desc: "Tiểu thuyết, truyện và tác phẩm kinh điển",
                categoryId: 1,
                img: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=600&q=80"
            },
            {
                code: "02 / DISCOVERY",
                name: "Phát Triển Bản Thân",
                display: "Kỹ năng & Tư duy",
                desc: "Khám phá tri thức và phát triển bản thân",
                categoryId: 4,
                img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80"
            },
            {
                code: "03 / TECHNOLOGY",
                name: "Công Nghệ",
                display: "Công nghệ",
                desc: "Lập trình, máy tính và trí tuệ nhân tạo",
                categoryId: 3,
                img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80"
            },
            {
                code: "04 / BUSINESS",
                name: "Kinh Tế",
                display: "Kinh doanh",
                desc: "Tài chính, quản trị và kinh tế học",
                categoryId: 2,
                img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80"
            }
        ];

        appEl.innerHTML = `
            ${flashHtml ? `<div class="container mt-4">${flashHtml}</div>` : ""}

            <section class="hero-wrap">
                <div class="hero-copy">
                    <span class="eyebrow"><span class="eyebrow-line"></span> NHÀ SÁCH TRỰC TUYẾN BOOKHUB</span>
                    <h1>Thế giới rộng lớn<br />bắt đầu từ <em>một cuốn sách.</em></h1>
                    <p>Khám phá hàng ngàn đầu sách thuộc nhiều lĩnh vực. Tìm cảm hứng mới, tích lũy tri thức và chọn cuốn sách tiếp theo cho hành trình của bạn.</p>
                    <div class="hero-buttons">
                        <a href="#/books" class="button-dark">Xem danh mục sách <span>↗</span></a>
                    </div>
                    <div class="hero-proof">
                        <div class="proof-avatars"><span>Đ</span><span>M</span><span>A</span><span>+</span></div>
                        <div><strong>Không gian của người yêu sách</strong><small>Đọc thêm mỗi ngày, hiểu thêm một điều mới</small></div>
                    </div>
                </div>

                <div class="hero-photo">
                    <img src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=85"
                         alt="Không gian thư viện với những kệ sách"
                         onerror="this.onerror=null;this.src='${PLACEHOLDER_LG}';" />
                    <div class="hero-photo-shade"></div>
                    <div class="hero-photo-caption">
                        <span>THE JOY OF READING</span>
                        <strong>Mỗi trang sách,<br />một chân trời mới.</strong>
                    </div>
                    <div class="hero-floating-card">
                        <span class="floating-icon">✦</span>
                        <div><strong>Đọc. Khám phá. Trưởng thành.</strong><small>Hành trình bắt đầu tại BookHub</small></div>
                    </div>
                </div>
            </section>

            <section class="trust-row">
                <div><span class="trust-icon">▣</span><span><strong>Đa dạng đầu sách</strong><small>Nhiều lĩnh vực và thể loại</small></span></div>
                <div><span class="trust-icon">⌕</span><span><strong>Tìm kiếm dễ dàng</strong><small>Nhanh chóng, tiện lợi</small></span></div>
                <div><span class="trust-icon">♡</span><span><strong>Góc đọc của riêng bạn</strong><small>Lưu lại sách yêu thích</small></span></div>
                <div><span class="trust-icon">↗</span><span><strong>Mua sắm trực tuyến</strong><small>Đặt sách mọi lúc, mọi nơi</small></span></div>
            </section>

            <section class="page-section category-section" id="category-section">
                <div class="section-topline">
                    <div>
                        <span class="eyebrow">TÌM ĐIỀU BẠN QUAN TÂM</span>
                        <h2>Khám phá <em>thế giới sách</em></h2>
                        <p>Mỗi chủ đề là một cánh cửa dẫn đến những ý tưởng mới.</p>
                    </div>
                    <a href="#/books" class="view-all">Tất cả danh mục <span>↗</span></a>
                </div>

                <div class="category-list">
                    ${categoryShowcase.map(c => {
                        const catExists = state.categories.some(x => x.categoryId === c.categoryId);
                        const href = catExists ? `#/books?categoryId=${c.categoryId}` : "#/books";
                        return `
                            <a href="${href}" class="category-item">
                                <div class="category-image">
                                    <img src="${c.img}" alt="${escapeHtml(c.display)}"
                                         loading="lazy"
                                         onerror="this.onerror=null;this.src='${PLACEHOLDER_SM}';" />
                                </div>
                                <div class="category-meta"><span>${escapeHtml(c.code)}</span><span>↗</span></div>
                                <h3>${escapeHtml(c.display)}</h3>
                                <p>${escapeHtml(c.desc)}</p>
                            </a>
                        `;
                    }).join("")}
                </div>
            </section>

            <section class="featured-area" id="featured-books">
                <div class="page-section">
                    <div class="section-topline">
                        <div>
                            <span class="eyebrow">ĐƯỢC ĐỌC VÀ YÊU THÍCH</span>
                            <h2>Sách <em>nổi bật</em></h2>
                            <p>Những lựa chọn đáng để có mặt trên kệ sách của bạn.</p>
                        </div>
                        <a href="#/books" class="view-all">Xem tất cả sách <span>↗</span></a>
                    </div>

                    <div class="product-grid">
                        ${homeCards.map(book => {
                            const isFav = state.favorites.includes(book.bookId);
                            const catName = (catMap.get(book.categoryId) || "Sách").toUpperCase();
                            const img = safeImageUrl(book.imageUrl, PLACEHOLDER_SM);
                            return `
                                <article class="product-card">
                                    <div class="product-image">
                                        ${book.badge ? `<span class="product-badge">${escapeHtml(book.badge)}</span>` : ""}
                                        <a href="#/book/${book.bookId}" style="display:block;width:100%;height:100%;">
                                            <img src="${escapeHtml(img)}" alt="${escapeHtml(book.title)}"
                                                 loading="lazy"
                                                 onerror="this.onerror=null;this.src='${PLACEHOLDER_SM}';" />
                                        </a>
                                        <button type="button"
                                                class="favorite-button"
                                                data-fav-id="${book.bookId}"
                                                aria-label="Yêu thích"
                                                style="${isFav ? "color:#b65d53;" : ""}">
                                            ${isFav ? "♥" : "♡"}
                                        </button>
                                    </div>
                                    <div class="product-info">
                                        <span class="product-category">${escapeHtml(catName)}</span>
                                        <h3><a href="#/book/${book.bookId}">${escapeHtml(book.title)}</a></h3>
                                        <p>${escapeHtml(book.author)}</p>
                                        <div class="product-price"><strong>${formatMoneyShort(book.price)}</strong><span>★★★★★</span></div>
                                        <a href="#/book/${book.bookId}" class="add-cart">Xem sách <span>↗</span></a>
                                    </div>
                                </article>
                            `;
                        }).join("")}
                    </div>
                </div>
            </section>

            <section class="new-books page-section" id="new-books">
                <div class="new-books-copy">
                    <span class="eyebrow">A LITTLE MORE KNOWLEDGE</span>
                    <h2>Cuốn sách tiếp theo<br />đang <em>chờ bạn.</em></h2>
                    <p>Đừng bỏ lỡ những ý tưởng mới. Dành một chút thời gian mỗi ngày cho việc đọc và khám phá.</p>
                    <a href="#/books" class="button-dark">Tìm sách dành cho bạn <span>↗</span></a>
                </div>
                <div class="new-books-image">
                    <img src="https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=1100&q=85"
                         alt="Người đọc sách trong không gian yên tĩnh"
                         loading="lazy"
                         onerror="this.onerror=null;this.src='${PLACEHOLDER_LG}';" />
                    <span class="image-note">A GOOD BOOK IS A GOOD FRIEND.</span>
                </div>
            </section>

            <section class="newsletter">
                <div>
                    <span class="eyebrow">BOOKHUB READING CLUB</span>
                    <h2>Nuôi dưỡng thói quen đọc sách.</h2>
                    <p>Hãy để mỗi ngày trôi qua cùng một điều mới mẻ.</p>
                </div>
                <a href="#/books" class="newsletter-link">Bắt đầu khám phá <span>↗</span></a>
            </section>
        `;

        appEl.querySelectorAll(".favorite-button[data-fav-id]").forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                const id = Number(btn.getAttribute("data-fav-id"));
                const s = BookHubStore.load();
                const idx = s.favorites.indexOf(id);
                if (idx >= 0) {
                    s.favorites.splice(idx, 1);
                    btn.textContent = "♡";
                    btn.style.color = "";
                } else {
                    s.favorites.push(id);
                    btn.textContent = "♥";
                    btn.style.color = "#b65d53";
                }
                BookHubStore.save(s);
            });
        });
    }

    // =========================================================================
    // 2. DANH MỤC SÁCH (#/books?q=...&categoryId=...&featured=1)
    // =========================================================================
    function renderBooks(state, params) {
        setTitle("Danh mục sách");
        const q = (params.get("q") || "").trim();
        const categoryIdRaw = params.get("categoryId") || "";
        const categoryId = categoryIdRaw ? Number(categoryIdRaw) : null;
        const featuredOnly = params.get("featured") === "1";

        headerSearchInput.value = q;

        let filtered = state.books.slice();
        if (q) {
            const ql = q.toLowerCase();
            filtered = filtered.filter(b =>
                (b.title || "").toLowerCase().includes(ql) ||
                (b.author || "").toLowerCase().includes(ql)
            );
        }
        if (categoryId) {
            filtered = filtered.filter(b => b.categoryId === categoryId);
        }
        if (featuredOnly) {
            const feat = filtered.filter(b => b.featured);
            if (feat.length) filtered = feat;
        }

        const catMap = new Map(state.categories.map(c => [c.categoryId, c.categoryName]));

        appEl.innerHTML = `
            <section class="book-catalog">
                ${consumeFlashHtml()}

                <div class="catalog-heading">
                    <div>
                        <span class="catalog-eyebrow">BOOKHUB COLLECTION</span>
                        <h1>Khám phá <em>thế giới sách</em></h1>
                        <p>Tìm kiếm cuốn sách phù hợp cho hành trình khám phá tri thức của bạn.</p>
                    </div>
                    <div class="catalog-count">
                        <strong>${filtered.length}</strong>
                        <span>đầu sách</span>
                    </div>
                </div>

                <form id="catalogFilterForm" class="catalog-filter">
                    <div class="filter-search">
                        <span>⌕</span>
                        <input type="text" name="q" value="${escapeHtml(q)}"
                               placeholder="Tìm theo tên sách hoặc tác giả..." />
                    </div>

                    <select name="categoryId">
                        <option value="">Tất cả danh mục</option>
                        ${state.categories.map(c => `
                            <option value="${c.categoryId}" ${categoryId === c.categoryId ? "selected" : ""}>
                                ${escapeHtml(c.categoryName)}
                            </option>
                        `).join("")}
                    </select>

                    <button type="submit">Tìm kiếm <span>↗</span></button>
                    <a href="#/books" class="filter-reset">Đặt lại</a>
                </form>

                ${filtered.length === 0 ? `
                    <div class="catalog-empty">
                        <div class="empty-icon">⌕</div>
                        <h3>Chưa tìm thấy cuốn sách phù hợp</h3>
                        <p>Hãy thử một từ khóa khác hoặc chọn danh mục khác nhé.</p>
                        <a href="#/books">Xem tất cả sách</a>
                    </div>
                ` : `
                    <div class="catalog-results">
                        <span>${featuredOnly ? "SÁCH NỔI BẬT DÀNH CHO BẠN" : "GỢI Ý DÀNH CHO BẠN"}</span>
                        <strong>${filtered.length} cuốn sách</strong>
                    </div>

                    <div class="book-grid">
                        ${filtered.map(book => {
                            const isPhysical = isPhysicalBook(book);
                            const stock = Number(book.stock) || 0;
                            const img = safeImageUrl(book.imageUrl, PLACEHOLDER_SM);
                            const catName = catMap.get(book.categoryId) || "Chưa phân loại";
                            return `
                                <article class="book-card">
                                    <a href="#/book/${book.bookId}" class="book-cover">
                                        <img src="${escapeHtml(img)}"
                                             alt="${escapeHtml(book.title)}"
                                             loading="lazy"
                                             onerror="this.onerror=null;this.src='${PLACEHOLDER_SM}';" />
                                        <span class="book-type ${isPhysical ? "physical" : "ebook"}">
                                            ${isPhysical ? "SÁCH GIẤY" : "E-BOOK"}
                                        </span>
                                    </a>

                                    <div class="book-card-content">
                                        <span class="book-category">${escapeHtml(catName)}</span>

                                        <h3>
                                            <a href="#/book/${book.bookId}">${escapeHtml(book.title)}</a>
                                        </h3>

                                        <p class="book-author">${escapeHtml(book.author)}</p>

                                        <div class="book-stock">
                                            ${isPhysical
                                                ? (stock > 0
                                                    ? `<span class="stock-available">Còn ${stock} cuốn</span>`
                                                    : `<span class="stock-unavailable">Hết hàng</span>`)
                                                : `<span class="stock-available">Có thể đặt mua</span>`
                                            }
                                        </div>

                                        <div class="book-card-bottom">
                                            <strong>${formatMoney(book.price)}</strong>
                                            <a href="#/book/${book.bookId}" aria-label="Xem chi tiết">↗</a>
                                        </div>
                                    </div>
                                </article>
                            `;
                        }).join("")}
                    </div>
                `}
            </section>
        `;

        document.getElementById("catalogFilterForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const nextQ = (fd.get("q") || "").toString().trim();
            const nextCat = (fd.get("categoryId") || "").toString().trim();
            const qs = new URLSearchParams();
            if (nextQ) qs.set("q", nextQ);
            if (nextCat) qs.set("categoryId", nextCat);
            navigate("#/books" + (qs.toString() ? "?" + qs.toString() : ""));
        });
    }

    // =========================================================================
    // 3. CHI TIẾT SÁCH (#/book/:id)
    // =========================================================================
    function renderBookDetail(state, bookId) {
        const book = state.books.find(b => b.bookId === bookId);
        if (!book) {
            setTitle("Không tìm thấy sách");
            appEl.innerHTML = `
                <div class="container mt-5 mb-5">
                    <div class="alert alert-danger">
                        Không tìm thấy cuốn sách này.
                        <a href="#/books" class="alert-link">Quay lại danh sách sách</a>
                    </div>
                </div>
            `;
            return;
        }

        setTitle(book.title);
        const cat = state.categories.find(c => c.categoryId === book.categoryId);
        const isPhysical = isPhysicalBook(book);
        const stock = Number(book.stock) || 0;
        const img = safeImageUrl(book.imageUrl, PLACEHOLDER_LG);

        appEl.innerHTML = `
            <section class="book-detail-page">
                ${consumeFlashHtml()}

                <div class="detail-breadcrumb">
                    <a href="#/">Trang chủ</a>
                    <span>/</span>
                    <a href="#/books">Danh mục sách</a>
                    <span>/</span>
                    <span>${escapeHtml(book.title)}</span>
                </div>

                <div class="book-detail-layout">
                    <div class="detail-cover">
                        <div class="detail-cover-frame">
                            <img src="${escapeHtml(img)}"
                                 alt="${escapeHtml(book.title)}"
                                 onerror="this.onerror=null;this.src='${PLACEHOLDER_LG}';" />
                        </div>
                        <span class="detail-cover-note">BOOKHUB COLLECTION</span>
                    </div>

                    <div class="detail-information">
                        <span class="detail-eyebrow">THÔNG TIN SẢN PHẨM</span>

                        <h1>${escapeHtml(book.title)}</h1>

                        <p class="detail-author">Tác giả: <strong>${escapeHtml(book.author)}</strong></p>

                        <div class="detail-category">
                            <span>Danh mục</span>
                            <strong>${escapeHtml(cat ? cat.categoryName : "Chưa phân loại")}</strong>
                        </div>

                        <div class="detail-type">
                            <span>Loại sách</span>
                            <span class="book-type ${isPhysical ? "physical" : "ebook"}">
                                ${isPhysical ? "SÁCH GIẤY" : "E-BOOK"}
                            </span>
                        </div>

                        <div class="detail-availability">
                            <span>Tình trạng</span>
                            ${isPhysical
                                ? (stock > 0
                                    ? `<strong class="stock-available">● Còn ${stock} cuốn</strong>`
                                    : `<strong class="stock-unavailable">● Hết hàng</strong>`)
                                : `<strong class="stock-available">● Có thể đặt mua</strong>`
                            }
                        </div>

                        <div class="detail-price">
                            <span>Giá bán</span>
                            <strong>${formatMoney(book.price)}</strong>
                        </div>

                        <div class="detail-description">
                            <h3>Giới thiệu sách</h3>
                            <p>${escapeHtml(book.description || "Thông tin giới thiệu cho cuốn sách này đang được cập nhật.")}</p>
                        </div>

                        <div class="detail-actions">
                            ${(!isPhysical || stock > 0) ? `
                                <button type="button" class="detail-add-button" id="addToCartBtn">
                                    <span>＋</span> Thêm vào giỏ hàng
                                </button>
                            ` : `
                                <button type="button" class="detail-add-button" disabled>
                                    Sản phẩm đã hết hàng
                                </button>
                            `}

                            <a href="#/books" class="detail-back-button">← Quay lại danh sách</a>
                        </div>
                    </div>
                </div>
            </section>
        `;

        const addBtn = document.getElementById("addToCartBtn");
        if (addBtn) {
            addBtn.addEventListener("click", () => addToCart(book.bookId, 1));
        }
    }

    // =========================================================================
    // 4. GIỎ HÀNG (#/cart)
    // =========================================================================
    function renderCart(state) {
        setTitle("Giỏ hàng");
        const user = BookHubStore.getCurrentUser(state);
        if (!requireLogin(user, "Vui lòng đăng nhập để xem giỏ hàng.")) return;

        const rawItems = BookHubStore.getCartItems(user.userId, state);
        const items = rawItems
            .map(ci => {
                const book = state.books.find(b => b.bookId === ci.bookId);
                return book ? { ...ci, book } : null;
            })
            .filter(Boolean);

        const total = items.reduce((sum, i) => sum + (Number(i.book.price) * Number(i.quantity)), 0);

        appEl.innerHTML = `
            <div class="container mt-5 mb-5">
                <h2 class="mb-4">Giỏ hàng của bạn</h2>
                ${consumeFlashHtml()}

                ${items.length === 0 ? `
                    <div class="text-center py-5 checkout-card">
                        <h4>Giỏ hàng đang trống</h4>
                        <p class="text-muted">Hãy khám phá và chọn những cuốn sách yêu thích.</p>
                        <a href="#/books" class="btn btn-success">Tiếp tục mua sắm</a>
                    </div>
                ` : `
                    <div class="table-responsive">
                        <table class="table table-bordered align-middle">
                            <thead class="table-light">
                                <tr>
                                    <th>Sách</th>
                                    <th>Đơn giá</th>
                                    <th style="width:170px;">Số lượng</th>
                                    <th>Thành tiền</th>
                                    <th>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${items.map(item => `
                                    <tr>
                                        <td>
                                            <div class="d-flex align-items-center gap-3">
                                                <img src="${escapeHtml(safeImageUrl(item.book.imageUrl, PLACEHOLDER_SM))}"
                                                     style="width:70px;height:90px;object-fit:cover;"
                                                     alt="${escapeHtml(item.book.title)}"
                                                     onerror="this.onerror=null;this.src='${PLACEHOLDER_SM}';" />
                                                <div>
                                                    <strong><a href="#/book/${item.book.bookId}">${escapeHtml(item.book.title)}</a></strong>
                                                    <div class="text-muted small">${escapeHtml(item.book.author)}</div>
                                                    ${isPhysicalBook(item.book) ? `<div class="text-muted small">Còn ${Number(item.book.stock) || 0} cuốn</div>` : `<div class="text-muted small">E-book</div>`}
                                                </div>
                                            </div>
                                        </td>
                                        <td>${formatMoney(item.book.price)}</td>
                                        <td>
                                            <form class="d-flex gap-1 cart-update-form" data-book-id="${item.book.bookId}">
                                                <input type="number" name="quantity" value="${item.quantity}" min="0"
                                                       class="form-control form-control-sm" />
                                                <button type="submit" class="btn btn-outline-primary btn-sm">Lưu</button>
                                            </form>
                                        </td>
                                        <td class="fw-bold">${formatMoney(item.book.price * item.quantity)}</td>
                                        <td>
                                            <button type="button" class="btn btn-danger btn-sm cart-remove-btn"
                                                    data-book-id="${item.book.bookId}">
                                                Xóa
                                            </button>
                                        </td>
                                    </tr>
                                `).join("")}
                            </tbody>
                        </table>
                    </div>

                    <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-4">
                        <a href="#/books" class="btn btn-outline-secondary">Tiếp tục mua sắm</a>

                        <div class="text-end">
                            <h4>Tổng tiền: <span class="text-success">${formatMoney(total)}</span></h4>
                            <a href="#/checkout" class="btn btn-success btn-lg mt-2">Tiến hành đặt hàng</a>
                        </div>
                    </div>
                `}
            </div>
        `;

        appEl.querySelectorAll(".cart-update-form").forEach(form => {
            form.addEventListener("submit", (e) => {
                e.preventDefault();
                const bookId = Number(form.getAttribute("data-book-id"));
                const qty = Number(new FormData(form).get("quantity"));
                const s = BookHubStore.load();
                const u = BookHubStore.getCurrentUser(s);
                if (!u) return;
                const key = String(u.userId);
                const list = Array.isArray(s.carts[key]) ? s.carts[key] : [];
                const idx = list.findIndex(i => i.bookId === bookId);
                if (idx === -1) return;

                if (isNaN(qty) || qty <= 0) {
                    list.splice(idx, 1);
                    setFlash("success", "Đã xóa sản phẩm khỏi giỏ hàng.");
                } else {
                    const book = s.books.find(b => b.bookId === bookId);
                    if (book && isPhysicalBook(book) && qty > (Number(book.stock) || 0)) {
                        setFlash("danger", `Số lượng vượt quá tồn kho hiện có (còn ${Number(book.stock) || 0} cuốn).`);
                        render();
                        return;
                    }
                    list[idx].quantity = qty;
                    setFlash("success", "Đã cập nhật số lượng trong giỏ hàng.");
                }

                s.carts[key] = list;
                BookHubStore.save(s);
                render();
            });
        });

        appEl.querySelectorAll(".cart-remove-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                if (!confirm("Xóa sách này khỏi giỏ hàng?")) return;
                const bookId = Number(btn.getAttribute("data-book-id"));
                const s = BookHubStore.load();
                const u = BookHubStore.getCurrentUser(s);
                if (!u) return;
                const key = String(u.userId);
                s.carts[key] = (s.carts[key] || []).filter(i => i.bookId !== bookId);
                BookHubStore.save(s);
                setFlash("success", "Đã xóa sách khỏi giỏ hàng.");
                render();
            });
        });
    }

    // =========================================================================
    // 5. ĐẶT HÀNG (#/checkout)
    // =========================================================================
    function renderCheckout(state) {
        setTitle("Xác nhận đặt hàng");
        const user = BookHubStore.getCurrentUser(state);
        if (!requireLogin(user, "Vui lòng đăng nhập để đặt hàng.")) return;

        const rawItems = BookHubStore.getCartItems(user.userId, state);
        const items = rawItems
            .map(ci => {
                const book = state.books.find(b => b.bookId === ci.bookId);
                return book ? { ...ci, book } : null;
            })
            .filter(Boolean);

        if (items.length === 0) {
            setFlash("info", "Giỏ hàng đang trống. Hãy chọn sách trước khi đặt hàng.");
            navigate("#/cart");
            return;
        }

        const total = items.reduce((sum, i) => sum + (Number(i.book.price) * Number(i.quantity)), 0);

        appEl.innerHTML = `
            <div class="container mt-5 mb-5" style="max-width:780px;">
                <h2 class="mb-4">Xác nhận đặt hàng</h2>
                ${consumeFlashHtml()}

                <div class="checkout-card mb-4">
                    <h5 class="mb-3">Tóm tắt đơn hàng</h5>
                    <div class="table-responsive">
                        <table class="table table-sm">
                            <thead>
                                <tr>
                                    <th>Sách</th>
                                    <th>SL</th>
                                    <th class="text-end">Thành tiền</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${items.map(i => `
                                    <tr>
                                        <td>${escapeHtml(i.book.title)}</td>
                                        <td>${i.quantity}</td>
                                        <td class="text-end">${formatMoney(i.book.price * i.quantity)}</td>
                                    </tr>
                                `).join("")}
                            </tbody>
                        </table>
                    </div>
                    <div class="text-end mt-3">
                        <strong>Tổng thanh toán: <span class="text-success fs-5">${formatMoney(total)}</span></strong>
                    </div>
                </div>

                <form id="checkoutForm" class="checkout-card">
                    <div id="checkoutError" class="text-danger mb-3"></div>

                    <div class="mb-3">
                        <label class="form-label" for="shippingAddress">Địa chỉ nhận hàng</label>
                        <textarea id="shippingAddress" name="shippingAddress"
                                  class="form-control" rows="3" required
                                  placeholder="Nhập địa chỉ nhận hàng">${escapeHtml(user.address || "")}</textarea>
                    </div>

                    <button type="submit" class="btn btn-success btn-lg">Xác nhận đặt hàng</button>
                    <a href="#/cart" class="btn btn-secondary btn-lg ms-2">Quay lại giỏ hàng</a>
                </form>
            </div>
        `;

        document.getElementById("checkoutForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const errEl = document.getElementById("checkoutError");
            const address = (new FormData(e.target).get("shippingAddress") || "").toString().trim();
            if (!address) {
                errEl.textContent = "Vui lòng nhập địa chỉ nhận hàng.";
                return;
            }

            const s = BookHubStore.load();
            const u = BookHubStore.getCurrentUser(s);
            if (!u) return;
            const key = String(u.userId);
            const cartItems = Array.isArray(s.carts[key]) ? s.carts[key] : [];
            if (cartItems.length === 0) {
                setFlash("danger", "Giỏ hàng trống.");
                navigate("#/cart");
                return;
            }

            let totalAmount = 0;
            const orderItems = [];
            for (const ci of cartItems) {
                const book = s.books.find(b => b.bookId === ci.bookId);
                if (!book) {
                    errEl.textContent = "Có sách trong giỏ hàng không còn tồn tại.";
                    return;
                }
                const qty = Number(ci.quantity) || 0;
                if (qty <= 0) continue;
                if (isPhysicalBook(book) && qty > (Number(book.stock) || 0)) {
                    errEl.textContent = `Sách "${book.title}" không đủ tồn kho (còn ${Number(book.stock) || 0} cuốn).`;
                    return;
                }
                orderItems.push({ bookId: book.bookId, quantity: qty, unitPrice: Number(book.price) });
                totalAmount += Number(book.price) * qty;
            }

            if (orderItems.length === 0) {
                errEl.textContent = "Giỏ hàng không có sản phẩm hợp lệ.";
                return;
            }

            // Trừ tồn kho cho sách giấy
            for (const oi of orderItems) {
                const book = s.books.find(b => b.bookId === oi.bookId);
                if (book && isPhysicalBook(book)) {
                    book.stock = Math.max(0, (Number(book.stock) || 0) - oi.quantity);
                }
            }

            const newOrder = {
                orderId: nextId(s.orders, "orderId"),
                userId: u.userId,
                orderDate: new Date().toISOString(),
                totalAmount,
                status: "Chờ xác nhận",
                shippingAddress: address,
                items: orderItems
            };

            s.orders.push(newOrder);
            s.carts[key] = [];
            BookHubStore.save(s);

            setFlash("success", `Đặt hàng thành công! Mã đơn hàng #${newOrder.orderId}.`);
            navigate(`#/order/${newOrder.orderId}`);
        });
    }

    // =========================================================================
    // 6. ĐƠN HÀNG CỦA TÔI (#/orders & #/order/:id)
    // =========================================================================
    function renderMyOrders(state) {
        setTitle("Lịch sử đơn hàng");
        const user = BookHubStore.getCurrentUser(state);
        if (!requireLogin(user, "Vui lòng đăng nhập để xem lịch sử đơn hàng.")) return;

        const orders = state.orders
            .filter(o => o.userId === user.userId)
            .sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));

        appEl.innerHTML = `
            <div class="container mt-5 mb-5">
                <h2 class="mb-4">Lịch sử đơn hàng</h2>
                ${consumeFlashHtml()}

                ${orders.length === 0 ? `
                    <div class="text-center py-5 checkout-card">
                        <h4>Bạn chưa có đơn hàng nào</h4>
                        <p class="text-muted">Hãy khám phá BookHub và chọn những cuốn sách yêu thích.</p>
                        <a href="#/books" class="btn btn-success">Khám phá sách</a>
                    </div>
                ` : `
                    <div class="table-responsive">
                        <table class="table table-bordered table-hover align-middle">
                            <thead class="table-light">
                                <tr>
                                    <th>Mã đơn</th>
                                    <th>Ngày đặt</th>
                                    <th>Địa chỉ nhận hàng</th>
                                    <th>Tổng tiền</th>
                                    <th>Trạng thái</th>
                                    <th>Chi tiết</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${orders.map(o => `
                                    <tr>
                                        <td>#${o.orderId}</td>
                                        <td>${formatDateTime(o.orderDate)}</td>
                                        <td>${escapeHtml(o.shippingAddress)}</td>
                                        <td class="fw-bold text-success">${formatMoney(o.totalAmount)}</td>
                                        <td><span class="badge ${getStatusBadgeClass(o.status)}">${escapeHtml(o.status)}</span></td>
                                        <td><a href="#/order/${o.orderId}" class="btn btn-primary btn-sm">Xem</a></td>
                                    </tr>
                                `).join("")}
                            </tbody>
                        </table>
                    </div>
                `}
            </div>
        `;
    }

    function renderOrderDetail(state, orderId) {
        const user = BookHubStore.getCurrentUser(state);
        if (!requireLogin(user, "Vui lòng đăng nhập để xem chi tiết đơn hàng.")) return;

        const order = state.orders.find(o => o.orderId === orderId);
        if (!order || (order.userId !== user.userId && user.role !== "Admin")) {
            setTitle("Không tìm thấy đơn hàng");
            appEl.innerHTML = `
                <div class="container mt-5 mb-5">
                    <div class="alert alert-danger">Không tìm thấy đơn hàng hoặc bạn không có quyền xem đơn hàng này.</div>
                    <a href="#/orders" class="btn btn-secondary">Quay lại lịch sử đơn hàng</a>
                </div>
            `;
            return;
        }

        setTitle(`Đơn hàng #${order.orderId}`);
        appEl.innerHTML = `
            <div class="container mt-5 mb-5">
                <h2 class="mb-4">Chi tiết đơn hàng #${order.orderId}</h2>
                ${consumeFlashHtml()}

                <div class="order-card mb-4">
                    <p><strong>Ngày đặt:</strong> ${formatDateTime(order.orderDate)}</p>
                    <p><strong>Địa chỉ nhận hàng:</strong> ${escapeHtml(order.shippingAddress)}</p>
                    <p><strong>Trạng thái:</strong> <span class="badge ${getStatusBadgeClass(order.status)}">${escapeHtml(order.status)}</span></p>
                    <p class="mb-0"><strong>Tổng tiền:</strong> <span class="fw-bold text-success">${formatMoney(order.totalAmount)}</span></p>
                </div>

                <h4 class="mb-3">Sản phẩm trong đơn hàng</h4>
                <div class="table-responsive mb-4">
                    <table class="table table-bordered align-middle">
                        <thead class="table-light">
                            <tr>
                                <th>Sách</th>
                                <th>Đơn giá</th>
                                <th>Số lượng</th>
                                <th>Thành tiền</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${order.items.map(item => {
                                const book = state.books.find(b => b.bookId === item.bookId);
                                return `
                                    <tr>
                                        <td>
                                            ${escapeHtml(book ? book.title : `Sách #${item.bookId}`)}
                                            <div class="text-muted small">${escapeHtml(book ? book.author : "")}</div>
                                        </td>
                                        <td>${formatMoney(item.unitPrice)}</td>
                                        <td>${item.quantity}</td>
                                        <td class="fw-bold">${formatMoney(item.unitPrice * item.quantity)}</td>
                                    </tr>
                                `;
                            }).join("")}
                        </tbody>
                    </table>
                </div>

                <a href="#/orders" class="btn btn-secondary">← Quay lại lịch sử đơn hàng</a>
            </div>
        `;
    }

    // =========================================================================
    // 7. ĐĂNG NHẬP / ĐĂNG KÝ / HỒ SƠ (#/login, #/register, #/profile)
    // =========================================================================
    function renderLogin() {
        setTitle("Đăng nhập");
        appEl.innerHTML = `
            <div class="container py-5">
                <div class="row justify-content-center">
                    <div class="col-md-7 col-lg-5">
                        <div class="card border-0 shadow-sm">
                            <div class="card-body p-4 p-md-5">
                                <h2 class="fw-bold text-center mb-2">Đăng nhập</h2>
                                <p class="text-muted text-center mb-4">Chào mừng bạn quay trở lại BookHub</p>

                                ${consumeFlashHtml()}

                                <form id="loginForm">
                                    <div id="loginError" class="text-danger mb-3"></div>

                                    <div class="mb-3">
                                        <label for="loginEmail" class="form-label fw-semibold">Email</label>
                                        <input id="loginEmail" name="email" type="email" class="form-control"
                                               placeholder="Nhập email của bạn" required />
                                    </div>

                                    <div class="mb-4">
                                        <label for="loginPassword" class="form-label fw-semibold">Mật khẩu</label>
                                        <input id="loginPassword" name="password" type="password" class="form-control"
                                               placeholder="Nhập mật khẩu" required />
                                    </div>

                                    <button type="submit" class="btn btn-success w-100 py-2">Đăng nhập</button>
                                </form>

                                <div class="alert alert-info mt-4 mb-0" style="font-size:12px;">
                                    <strong>Tài khoản demo có sẵn:</strong>
                                    <div class="mt-2 d-flex flex-column gap-2">
                                        <button type="button" class="btn btn-outline-success btn-sm text-start" id="fillAdminBtn">
                                            Admin: <strong>admin@bookhub.vn</strong> / 123456
                                        </button>
                                        <button type="button" class="btn btn-outline-primary btn-sm text-start" id="fillMemberBtn">
                                            Member: <strong>nva@gmail.com</strong> / 123456
                                        </button>
                                    </div>
                                </div>

                                <p class="text-center mt-4 mb-0">
                                    Chưa có tài khoản?
                                    <a href="#/register" class="text-decoration-none fw-semibold">Đăng ký ngay</a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const emailEl = document.getElementById("loginEmail");
        const passEl = document.getElementById("loginPassword");
        document.getElementById("fillAdminBtn").addEventListener("click", () => {
            emailEl.value = "admin@bookhub.vn";
            passEl.value = "123456";
        });
        document.getElementById("fillMemberBtn").addEventListener("click", () => {
            emailEl.value = "nva@gmail.com";
            passEl.value = "123456";
        });

        document.getElementById("loginForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const email = (fd.get("email") || "").toString().trim().toLowerCase();
            const password = (fd.get("password") || "").toString();
            const s = BookHubStore.load();
            const found = s.users.find(u => u.email.toLowerCase() === email && u.password === password);
            if (!found) {
                document.getElementById("loginError").textContent = "Email hoặc mật khẩu không đúng.";
                return;
            }
            s.currentUserId = found.userId;
            BookHubStore.save(s);
            setFlash("success", `Chào mừng ${found.fullName} quay trở lại BookHub!`);
            navigate(found.role === "Admin" ? "#/admin/books" : "#/");
        });
    }

    function renderRegister() {
        setTitle("Đăng ký tài khoản");
        appEl.innerHTML = `
            <div class="container py-5">
                <div class="row justify-content-center">
                    <div class="col-md-7 col-lg-6">
                        <div class="card border-0 shadow-sm">
                            <div class="card-body p-4 p-md-5">
                                <h2 class="fw-bold text-center mb-2">Tạo tài khoản</h2>
                                <p class="text-muted text-center mb-4">Tham gia BookHub để khám phá thế giới sách</p>

                                ${consumeFlashHtml()}

                                <form id="registerForm">
                                    <div id="registerError" class="text-danger mb-3"></div>

                                    <div class="mb-3">
                                        <label class="form-label fw-semibold" for="regFullName">Họ và tên</label>
                                        <input id="regFullName" name="fullName" class="form-control"
                                               placeholder="Nhập họ và tên" required />
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label fw-semibold" for="regEmail">Email</label>
                                        <input id="regEmail" name="email" type="email" class="form-control"
                                               placeholder="example@email.com" required />
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label fw-semibold" for="regPassword">Mật khẩu</label>
                                        <input id="regPassword" name="password" type="password" class="form-control"
                                               placeholder="Ít nhất 6 ký tự" required />
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label fw-semibold" for="regConfirm">Xác nhận mật khẩu</label>
                                        <input id="regConfirm" name="confirmPassword" type="password" class="form-control"
                                               placeholder="Nhập lại mật khẩu" required />
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label fw-semibold" for="regPhone">Số điện thoại</label>
                                        <input id="regPhone" name="phone" class="form-control" placeholder="Nhập số điện thoại" />
                                    </div>

                                    <div class="mb-4">
                                        <label class="form-label fw-semibold" for="regAddress">Địa chỉ</label>
                                        <input id="regAddress" name="address" class="form-control" placeholder="Nhập địa chỉ" />
                                    </div>

                                    <button type="submit" class="btn btn-success w-100 py-2">Đăng ký</button>
                                </form>

                                <p class="text-center mt-4 mb-0">
                                    Đã có tài khoản?
                                    <a href="#/login" class="text-decoration-none fw-semibold">Đăng nhập</a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.getElementById("registerForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const errEl = document.getElementById("registerError");
            const fd = new FormData(e.target);
            const fullName = (fd.get("fullName") || "").toString().trim();
            const email = (fd.get("email") || "").toString().trim().toLowerCase();
            const password = (fd.get("password") || "").toString();
            const confirmPassword = (fd.get("confirmPassword") || "").toString();
            const phone = (fd.get("phone") || "").toString().trim();
            const address = (fd.get("address") || "").toString().trim();

            if (!fullName || !email) {
                errEl.textContent = "Vui lòng nhập đầy đủ họ tên và email.";
                return;
            }
            if (password.length < 6) {
                errEl.textContent = "Mật khẩu phải có ít nhất 6 ký tự.";
                return;
            }
            if (password !== confirmPassword) {
                errEl.textContent = "Mật khẩu xác nhận không khớp.";
                return;
            }

            const s = BookHubStore.load();
            if (s.users.some(u => u.email.toLowerCase() === email)) {
                errEl.textContent = "Email này đã được đăng ký.";
                return;
            }

            const newUser = {
                userId: nextId(s.users, "userId"),
                fullName,
                email,
                password,
                phone,
                address,
                role: "Member",
                createdAt: new Date().toISOString()
            };
            s.users.push(newUser);
            s.currentUserId = newUser.userId;
            BookHubStore.save(s);

            setFlash("success", "Đăng ký tài khoản thành công!");
            navigate("#/");
        });
    }

    function renderProfile(state) {
        setTitle("Hồ sơ cá nhân");
        const user = BookHubStore.getCurrentUser(state);
        if (!requireLogin(user, "Vui lòng đăng nhập để xem hồ sơ.")) return;

        appEl.innerHTML = `
            <div class="container mt-5 mb-5" style="max-width:650px;">
                <h2 class="mb-4">Hồ sơ cá nhân</h2>
                ${consumeFlashHtml()}

                <form id="profileForm" class="checkout-card">
                    <div class="mb-3">
                        <label class="form-label" for="profFullName">Họ tên</label>
                        <input id="profFullName" name="fullName" class="form-control" value="${escapeHtml(user.fullName)}" required />
                    </div>

                    <div class="mb-3">
                        <label class="form-label" for="profEmail">Email</label>
                        <input id="profEmail" class="form-control" value="${escapeHtml(user.email)}" readonly />
                    </div>

                    <div class="mb-3">
                        <label class="form-label" for="profPhone">Số điện thoại</label>
                        <input id="profPhone" name="phone" class="form-control" value="${escapeHtml(user.phone || "")}" />
                    </div>

                    <div class="mb-3">
                        <label class="form-label" for="profAddress">Địa chỉ</label>
                        <textarea id="profAddress" name="address" class="form-control" rows="3">${escapeHtml(user.address || "")}</textarea>
                    </div>

                    <button type="submit" class="btn btn-primary">Lưu thay đổi</button>
                    <a href="#/" class="btn btn-secondary ms-2">Quay lại</a>
                </form>
            </div>
        `;

        document.getElementById("profileForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const s = BookHubStore.load();
            const u = BookHubStore.getCurrentUser(s);
            if (!u) return;
            u.fullName = (fd.get("fullName") || "").toString().trim() || u.fullName;
            u.phone = (fd.get("phone") || "").toString().trim();
            u.address = (fd.get("address") || "").toString().trim();
            BookHubStore.save(s);
            setFlash("success", "Đã cập nhật hồ sơ cá nhân.");
            render();
        });
    }

    // =========================================================================
    // 8. QUẢN TRỊ (ADMIN)
    // =========================================================================
    function renderAdminNav(active) {
        const links = [
            { id: "books", href: "#/admin/books", label: "Quản lý sách" },
            { id: "categories", href: "#/admin/categories", label: "Quản lý danh mục" },
            { id: "orders", href: "#/admin/orders", label: "Quản lý đơn hàng" },
            { id: "users", href: "#/admin/users", label: "Quản lý khách hàng" }
        ];
        return `
            <div class="d-flex flex-wrap gap-2 mb-4">
                ${links.map(l => `
                    <a href="${l.href}" class="btn ${active === l.id ? "btn-success" : "btn-outline-secondary"} btn-sm">
                        ${l.label}
                    </a>
                `).join("")}
            </div>
        `;
    }

    function renderAdminBooks(state) {
        const user = BookHubStore.getCurrentUser(state);
        if (!requireAdmin(user)) return;
        setTitle("Quản lý sách");

        const catMap = new Map(state.categories.map(c => [c.categoryId, c.categoryName]));

        appEl.innerHTML = `
            <div class="container mt-5 mb-5">
                <h2>Quản lý sách</h2>
                ${renderAdminNav("books")}
                ${consumeFlashHtml()}

                <a href="#/admin/books/create" class="btn btn-success mb-3">+ Thêm sách mới</a>

                <div class="table-responsive">
                    <table class="table table-bordered table-striped">
                        <thead class="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Tên sách</th>
                                <th>Tác giả</th>
                                <th>Danh mục</th>
                                <th>Loại</th>
                                <th>Giá</th>
                                <th>Tồn kho</th>
                                <th>Thao tác</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${state.books.map(book => `
                                <tr>
                                    <td>${book.bookId}</td>
                                    <td>${escapeHtml(book.title)}</td>
                                    <td>${escapeHtml(book.author)}</td>
                                    <td>${escapeHtml(catMap.get(book.categoryId) || "Chưa phân loại")}</td>
                                    <td>${isPhysicalBook(book) ? "Sách giấy" : "E-book"}</td>
                                    <td>${formatMoney(book.price)}</td>
                                    <td>${isPhysicalBook(book) ? (Number(book.stock) || 0) : "—"}</td>
                                    <td class="text-nowrap">
                                        <a href="#/admin/books/edit/${book.bookId}" class="btn btn-warning btn-sm">Sửa</a>
                                        <button type="button" class="btn btn-danger btn-sm admin-delete-book" data-id="${book.bookId}">Xóa</button>
                                    </td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        `;

        appEl.querySelectorAll(".admin-delete-book").forEach(btn => {
            btn.addEventListener("click", () => {
                const id = Number(btn.getAttribute("data-id"));
                if (!confirm("Xóa sách này?")) return;
                const s = BookHubStore.load();
                const inOrder = s.orders.some(o => o.items.some(i => i.bookId === id));
                if (inOrder) {
                    setFlash("danger", "Không thể xóa sách đang tồn tại trong đơn hàng.");
                    render();
                    return;
                }
                s.books = s.books.filter(b => b.bookId !== id);
                Object.keys(s.carts).forEach(k => {
                    s.carts[k] = (s.carts[k] || []).filter(i => i.bookId !== id);
                });
                BookHubStore.save(s);
                setFlash("success", "Đã xóa sách.");
                render();
            });
        });
    }

    function renderAdminBookForm(state, editBookId) {
        const user = BookHubStore.getCurrentUser(state);
        if (!requireAdmin(user)) return;

        const editing = editBookId != null ? state.books.find(b => b.bookId === editBookId) : null;
        if (editBookId != null && !editing) {
            setFlash("danger", "Không tìm thấy sách cần sửa.");
            navigate("#/admin/books");
            return;
        }

        setTitle(editing ? "Sửa sách" : "Thêm sách mới");
        const book = editing || {
            title: "",
            author: "",
            description: "",
            price: 100000,
            bookType: "Physical",
            stock: 10,
            imageUrl: "",
            categoryId: state.categories[0] ? state.categories[0].categoryId : ""
        };

        appEl.innerHTML = `
            <div class="container py-5">
                <div class="row justify-content-center">
                    <div class="col-lg-8 col-md-10">
                        <div class="card border-0 shadow-sm">
                            <div class="card-body p-4 p-md-5">
                                <div class="mb-4">
                                    <h2 class="fw-bold mb-2">${editing ? "Chỉnh sửa sách" : "Thêm sách mới"}</h2>
                                    <p class="text-muted">Điền thông tin để ${editing ? "cập nhật" : "thêm"} sách vào cửa hàng BookHub.</p>
                                </div>

                                <form id="adminBookForm">
                                    <div id="bookFormError" class="text-danger mb-3"></div>

                                    <div class="mb-3">
                                        <label class="form-label fw-semibold" for="bfTitle">Tên sách</label>
                                        <input id="bfTitle" name="title" class="form-control"
                                               value="${escapeHtml(book.title)}" placeholder="Nhập tên sách..." required />
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label fw-semibold" for="bfAuthor">Tác giả</label>
                                        <input id="bfAuthor" name="author" class="form-control"
                                               value="${escapeHtml(book.author)}" placeholder="Nhập tên tác giả..." required />
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label fw-semibold" for="bfDesc">Mô tả</label>
                                        <textarea id="bfDesc" name="description" class="form-control" rows="4"
                                                  placeholder="Nhập nội dung giới thiệu sách...">${escapeHtml(book.description || "")}</textarea>
                                    </div>

                                    <div class="row">
                                        <div class="col-md-6 mb-3">
                                            <label class="form-label fw-semibold" for="bfPrice">Giá bán (VNĐ)</label>
                                            <input id="bfPrice" name="price" type="number" min="0" step="1000"
                                                   class="form-control" value="${Number(book.price) || 0}" required />
                                        </div>

                                        <div class="col-md-6 mb-3">
                                            <label class="form-label fw-semibold" for="bookType">Loại sách</label>
                                            <select id="bookType" name="bookType" class="form-select">
                                                <option value="Physical" ${isPhysicalBook(book) ? "selected" : ""}>Sách giấy</option>
                                                <option value="Ebook" ${!isPhysicalBook(book) ? "selected" : ""}>E-book</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div class="mb-3" id="stockGroup">
                                        <label class="form-label fw-semibold" for="stockInput">Số lượng tồn kho</label>
                                        <input id="stockInput" name="stock" type="number" min="0"
                                               class="form-control" value="${Number(book.stock) || 0}" />
                                        <small class="text-muted">Chỉ áp dụng cho sách giấy.</small>
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label fw-semibold" for="bfImage">Link ảnh bìa</label>
                                        <input id="bfImage" name="imageUrl" class="form-control"
                                               value="${escapeHtml(book.imageUrl || "")}" placeholder="https://example.com/book.jpg" />
                                    </div>

                                    <div class="mb-3">
                                        <label class="form-label fw-semibold" for="bfCategory">Danh mục</label>
                                        <select id="bfCategory" name="categoryId" class="form-select" required>
                                            <option value="">-- Chọn danh mục --</option>
                                            ${state.categories.map(c => `
                                                <option value="${c.categoryId}" ${Number(book.categoryId) === c.categoryId ? "selected" : ""}>
                                                    ${escapeHtml(c.categoryName)}
                                                </option>
                                            `).join("")}
                                        </select>
                                    </div>

                                    <hr class="my-4" />

                                    <div class="d-flex gap-2">
                                        <button type="submit" class="btn btn-success px-4">Lưu sách</button>
                                        <a href="#/admin/books" class="btn btn-outline-secondary px-4">Quay lại</a>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const bookTypeEl = document.getElementById("bookType");
        const stockGroupEl = document.getElementById("stockGroup");
        const stockInputEl = document.getElementById("stockInput");

        function updateStockField() {
            const isPhysical = bookTypeEl.value === "Physical";
            stockGroupEl.style.display = isPhysical ? "block" : "none";
            stockInputEl.disabled = !isPhysical;
            if (!isPhysical) stockInputEl.value = "";
        }
        bookTypeEl.addEventListener("change", updateStockField);
        updateStockField();

        document.getElementById("adminBookForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const title = (fd.get("title") || "").toString().trim();
            const author = (fd.get("author") || "").toString().trim();
            const description = (fd.get("description") || "").toString().trim();
            const price = Number(fd.get("price"));
            const bookType = (fd.get("bookType") || "Physical").toString();
            const stock = bookType === "Physical" ? Math.max(0, Number(fd.get("stock")) || 0) : 0;
            const imageUrl = (fd.get("imageUrl") || "").toString().trim();
            const categoryId = Number(fd.get("categoryId"));

            if (!title || !author || !categoryId || isNaN(price) || price < 0) {
                document.getElementById("bookFormError").textContent = "Vui lòng kiểm tra lại các thông tin bắt buộc.";
                return;
            }

            const s = BookHubStore.load();
            if (editing) {
                const target = s.books.find(b => b.bookId === editBookId);
                if (target) {
                    Object.assign(target, { title, author, description, price, bookType, stock, imageUrl, categoryId });
                }
                setFlash("success", "Đã cập nhật thông tin sách.");
            } else {
                s.books.push({
                    bookId: nextId(s.books, "bookId"),
                    title,
                    author,
                    description,
                    price,
                    bookType,
                    stock,
                    imageUrl,
                    categoryId,
                    featured: false,
                    createdAt: new Date().toISOString()
                });
                setFlash("success", "Đã thêm sách mới.");
            }
            BookHubStore.save(s);
            navigate("#/admin/books");
        });
    }

    function renderAdminCategories(state) {
        const user = BookHubStore.getCurrentUser(state);
        if (!requireAdmin(user)) return;
        setTitle("Quản lý danh mục");

        appEl.innerHTML = `
            <div class="container mt-5 mb-5">
                <h2>Quản lý danh mục sách</h2>
                ${renderAdminNav("categories")}
                ${consumeFlashHtml()}

                <a href="#/admin/categories/create" class="btn btn-primary mb-3">+ Thêm danh mục</a>

                <div class="table-responsive">
                    <table class="table table-bordered table-striped">
                        <thead>
                            <tr>
                                <th>Mã</th>
                                <th>Tên danh mục</th>
                                <th>Mô tả</th>
                                <th>Số sách</th>
                                <th>Thao tác</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${state.categories.map(c => {
                                const bookCount = state.books.filter(b => b.categoryId === c.categoryId).length;
                                return `
                                    <tr>
                                        <td>${c.categoryId}</td>
                                        <td>${escapeHtml(c.categoryName)}</td>
                                        <td>${escapeHtml(c.description || "")}</td>
                                        <td>${bookCount}</td>
                                        <td class="text-nowrap">
                                            <a href="#/admin/categories/edit/${c.categoryId}" class="btn btn-warning btn-sm">Sửa</a>
                                            <button type="button" class="btn btn-danger btn-sm admin-delete-cat" data-id="${c.categoryId}">Xóa</button>
                                        </td>
                                    </tr>
                                `;
                            }).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        `;

        appEl.querySelectorAll(".admin-delete-cat").forEach(btn => {
            btn.addEventListener("click", () => {
                const id = Number(btn.getAttribute("data-id"));
                if (!confirm("Bạn có chắc muốn xóa danh mục này?")) return;
                const s = BookHubStore.load();
                const count = s.books.filter(b => b.categoryId === id).length;
                if (count > 0) {
                    setFlash("danger", "Không thể xóa danh mục đang có sách.");
                    render();
                    return;
                }
                s.categories = s.categories.filter(c => c.categoryId !== id);
                BookHubStore.save(s);
                setFlash("success", "Đã xóa danh mục.");
                render();
            });
        });
    }

    function renderAdminCategoryForm(state, editCatId) {
        const user = BookHubStore.getCurrentUser(state);
        if (!requireAdmin(user)) return;

        const editing = editCatId != null ? state.categories.find(c => c.categoryId === editCatId) : null;
        if (editCatId != null && !editing) {
            setFlash("danger", "Không tìm thấy danh mục cần sửa.");
            navigate("#/admin/categories");
            return;
        }

        setTitle(editing ? "Sửa danh mục" : "Thêm danh mục");
        const cat = editing || { categoryName: "", description: "" };

        appEl.innerHTML = `
            <div class="container mt-5 mb-5" style="max-width:650px;">
                <h2 class="mb-4">${editing ? "Chỉnh sửa danh mục" : "Thêm danh mục mới"}</h2>

                <form id="adminCatForm" class="checkout-card">
                    <div class="mb-3">
                        <label class="form-label" for="cfName">Tên danh mục</label>
                        <input id="cfName" name="categoryName" class="form-control" value="${escapeHtml(cat.categoryName)}" required />
                    </div>

                    <div class="mb-3">
                        <label class="form-label" for="cfDesc">Mô tả</label>
                        <textarea id="cfDesc" name="description" class="form-control" rows="3">${escapeHtml(cat.description || "")}</textarea>
                    </div>

                    <button type="submit" class="btn btn-success">Lưu danh mục</button>
                    <a href="#/admin/categories" class="btn btn-secondary ms-2">Quay lại</a>
                </form>
            </div>
        `;

        document.getElementById("adminCatForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const categoryName = (fd.get("categoryName") || "").toString().trim();
            const description = (fd.get("description") || "").toString().trim();
            if (!categoryName) return;

            const s = BookHubStore.load();
            if (editing) {
                const target = s.categories.find(c => c.categoryId === editCatId);
                if (target) {
                    target.categoryName = categoryName;
                    target.description = description;
                }
                setFlash("success", "Đã cập nhật danh mục.");
            } else {
                s.categories.push({
                    categoryId: nextId(s.categories, "categoryId"),
                    categoryName,
                    description
                });
                setFlash("success", "Đã thêm danh mục mới.");
            }
            BookHubStore.save(s);
            navigate("#/admin/categories");
        });
    }

    function renderAdminOrders(state) {
        const user = BookHubStore.getCurrentUser(state);
        if (!requireAdmin(user)) return;
        setTitle("Quản lý đơn hàng");

        const userMap = new Map(state.users.map(u => [u.userId, u]));
        const orders = state.orders.slice().sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));

        appEl.innerHTML = `
            <div class="container mt-5 mb-5">
                <h2>Quản lý đơn hàng</h2>
                ${renderAdminNav("orders")}
                ${consumeFlashHtml()}

                <div class="table-responsive">
                    <table class="table table-bordered table-hover align-middle">
                        <thead class="table-light">
                            <tr>
                                <th>Mã đơn</th>
                                <th>Khách hàng</th>
                                <th>Ngày đặt</th>
                                <th>Tổng tiền</th>
                                <th>Trạng thái</th>
                                <th>Chi tiết</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${orders.length === 0 ? `
                                <tr><td colspan="6" class="text-center">Chưa có đơn hàng nào.</td></tr>
                            ` : orders.map(o => {
                                const buyer = userMap.get(o.userId);
                                return `
                                    <tr>
                                        <td>#${o.orderId}</td>
                                        <td>${escapeHtml(buyer ? buyer.fullName : `User #${o.userId}`)}</td>
                                        <td>${formatDateTime(o.orderDate)}</td>
                                        <td class="fw-bold text-success">${formatMoney(o.totalAmount)}</td>
                                        <td><span class="badge ${getStatusBadgeClass(o.status)}">${escapeHtml(o.status)}</span></td>
                                        <td><a href="#/admin/orders/${o.orderId}" class="btn btn-primary btn-sm">Xem chi tiết</a></td>
                                    </tr>
                                `;
                            }).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

    function renderAdminOrderDetail(state, orderId) {
        const user = BookHubStore.getCurrentUser(state);
        if (!requireAdmin(user)) return;

        const order = state.orders.find(o => o.orderId === orderId);
        if (!order) {
            setFlash("danger", "Không tìm thấy đơn hàng.");
            navigate("#/admin/orders");
            return;
        }

        const buyer = state.users.find(u => u.userId === order.userId);
        setTitle(`Chi tiết đơn #${order.orderId}`);

        appEl.innerHTML = `
            <div class="container mt-5 mb-5">
                <h2>Chi tiết đơn hàng #${order.orderId}</h2>
                ${renderAdminNav("orders")}
                ${consumeFlashHtml()}

                <div class="card mb-4">
                    <div class="card-header fw-bold">Thông tin khách hàng</div>
                    <div class="card-body">
                        <p><strong>Họ tên:</strong> ${escapeHtml(buyer ? buyer.fullName : "N/A")}</p>
                        <p><strong>Email:</strong> ${escapeHtml(buyer ? buyer.email : "N/A")}</p>
                        <p><strong>Số điện thoại:</strong> ${escapeHtml(buyer && buyer.phone ? buyer.phone : "N/A")}</p>
                        <p><strong>Địa chỉ nhận hàng:</strong> ${escapeHtml(order.shippingAddress)}</p>
                        <p><strong>Ngày đặt:</strong> ${formatDateTime(order.orderDate)}</p>
                        <p><strong>Tổng tiền:</strong> ${formatMoney(order.totalAmount)}</p>
                        <p class="mb-0"><strong>Trạng thái hiện tại:</strong> <span class="badge ${getStatusBadgeClass(order.status)}">${escapeHtml(order.status)}</span></p>
                    </div>
                </div>

                <h4 class="mb-3">Sản phẩm trong đơn hàng</h4>
                <div class="table-responsive mb-4">
                    <table class="table table-bordered align-middle">
                        <thead class="table-light">
                            <tr>
                                <th>Sách</th>
                                <th>Đơn giá</th>
                                <th>Số lượng</th>
                                <th>Thành tiền</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${order.items.map(item => {
                                const book = state.books.find(b => b.bookId === item.bookId);
                                return `
                                    <tr>
                                        <td>
                                            ${escapeHtml(book ? book.title : `Sách #${item.bookId}`)}
                                            <div class="text-muted small">${escapeHtml(book ? book.author : "")}</div>
                                        </td>
                                        <td>${formatMoney(item.unitPrice)}</td>
                                        <td>${item.quantity}</td>
                                        <td class="fw-bold">${formatMoney(item.unitPrice * item.quantity)}</td>
                                    </tr>
                                `;
                            }).join("")}
                        </tbody>
                    </table>
                </div>

                <div class="card">
                    <div class="card-header fw-bold">Cập nhật trạng thái đơn hàng</div>
                    <div class="card-body">
                        <form id="orderStatusForm">
                            <div class="mb-3">
                                <label class="form-label" for="osSelect">Trạng thái</label>
                                <select id="osSelect" name="status" class="form-select">
                                    ${ORDER_STATUSES.map(st => `
                                        <option value="${st}" ${order.status === st ? "selected" : ""}>${st}</option>
                                    `).join("")}
                                </select>
                            </div>
                            <button type="submit" class="btn btn-success">Lưu trạng thái</button>
                            <a href="#/admin/orders" class="btn btn-secondary ms-2">Quay lại danh sách</a>
                        </form>
                    </div>
                </div>
            </div>
        `;

        document.getElementById("orderStatusForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const nextStatus = (new FormData(e.target).get("status") || "").toString();
            const s = BookHubStore.load();
            const target = s.orders.find(o => o.orderId === orderId);
            if (!target) return;

            const prevStatus = target.status;
            target.status = nextStatus;

            let restoredMsg = "";
            if (prevStatus !== "Đã hủy" && nextStatus === "Đã hủy") {
                let restoredCount = 0;
                for (const item of target.items) {
                    const book = s.books.find(b => b.bookId === item.bookId);
                    if (book && isPhysicalBook(book)) {
                        book.stock = (Number(book.stock) || 0) + Number(item.quantity);
                        restoredCount += Number(item.quantity);
                    }
                }
                if (restoredCount > 0) {
                    restoredMsg = ` Đã hoàn ${restoredCount} cuốn sách giấy về kho.`;
                }
            }

            BookHubStore.save(s);
            setFlash("success", `Đã cập nhật trạng thái đơn hàng sang "${nextStatus}".${restoredMsg}`);
            render();
        });
    }

    function renderAdminUsers(state, params) {
        const user = BookHubStore.getCurrentUser(state);
        if (!requireAdmin(user)) return;
        setTitle("Quản lý khách hàng");

        const q = (params.get("q") || "").trim();
        let users = state.users.slice();
        if (q) {
            const ql = q.toLowerCase();
            users = users.filter(u =>
                (u.fullName || "").toLowerCase().includes(ql) ||
                (u.email || "").toLowerCase().includes(ql) ||
                (u.phone || "").toLowerCase().includes(ql)
            );
        }

        appEl.innerHTML = `
            <div class="container mt-5 mb-5">
                <h2>Quản lý khách hàng</h2>
                ${renderAdminNav("users")}

                <form id="adminUserSearchForm" class="mb-4">
                    <div class="input-group">
                        <input type="text" name="q" value="${escapeHtml(q)}"
                               class="form-control"
                               placeholder="Tìm theo tên, email hoặc số điện thoại" />
                        <button type="submit" class="btn btn-primary">Tìm kiếm</button>
                        <a href="#/admin/users" class="btn btn-secondary">Làm mới</a>
                    </div>
                </form>

                <div class="table-responsive">
                    <table class="table table-bordered table-striped align-middle">
                        <thead class="table-dark">
                            <tr>
                                <th>Mã KH</th>
                                <th>Họ tên</th>
                                <th>Email</th>
                                <th>Vai trò</th>
                                <th>Số điện thoại</th>
                                <th>Địa chỉ</th>
                                <th>Số đơn hàng</th>
                                <th>Ngày đăng ký</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${users.map(u => {
                                const orderCount = state.orders.filter(o => o.userId === u.userId).length;
                                return `
                                    <tr>
                                        <td>${u.userId}</td>
                                        <td>${escapeHtml(u.fullName)}</td>
                                        <td>${escapeHtml(u.email)}</td>
                                        <td><span class="badge ${u.role === "Admin" ? "bg-success" : "bg-secondary"}">${escapeHtml(u.role)}</span></td>
                                        <td>${escapeHtml(u.phone || "—")}</td>
                                        <td>${escapeHtml(u.address || "—")}</td>
                                        <td>${orderCount}</td>
                                        <td>${formatDateOnly(u.createdAt)}</td>
                                    </tr>
                                `;
                            }).join("")}
                        </tbody>
                    </table>
                </div>

                ${users.length === 0 ? `<div class="alert alert-info mt-3">Không tìm thấy khách hàng.</div>` : ""}

                <p class="text-muted mt-3">Tổng số tài khoản: ${users.length}</p>
            </div>
        `;

        document.getElementById("adminUserSearchForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const nextQ = (new FormData(e.target).get("q") || "").toString().trim();
            navigate("#/admin/users" + (nextQ ? `?q=${encodeURIComponent(nextQ)}` : ""));
        });
    }

    // =========================================================================
    // ROUTER
    // =========================================================================
    function render() {
        const state = BookHubStore.load();
        const { path, params } = parseHash();
        closeAccountMenus();
        updateHeader(state, path);

        let m;
        if (path === "/" || path === "") {
            renderHome(state);
        } else if (path === "/books") {
            renderBooks(state, params);
        } else if ((m = path.match(/^\/book\/(\d+)$/))) {
            renderBookDetail(state, Number(m[1]));
        } else if (path === "/cart") {
            renderCart(state);
        } else if (path === "/checkout") {
            renderCheckout(state);
        } else if (path === "/orders") {
            renderMyOrders(state);
        } else if ((m = path.match(/^\/order\/(\d+)$/))) {
            renderOrderDetail(state, Number(m[1]));
        } else if (path === "/login") {
            renderLogin();
        } else if (path === "/register") {
            renderRegister();
        } else if (path === "/profile") {
            renderProfile(state);
        } else if (path === "/admin/books") {
            renderAdminBooks(state);
        } else if (path === "/admin/books/create") {
            renderAdminBookForm(state, null);
        } else if ((m = path.match(/^\/admin\/books\/edit\/(\d+)$/))) {
            renderAdminBookForm(state, Number(m[1]));
        } else if (path === "/admin/categories") {
            renderAdminCategories(state);
        } else if (path === "/admin/categories/create") {
            renderAdminCategoryForm(state, null);
        } else if ((m = path.match(/^\/admin\/categories\/edit\/(\d+)$/))) {
            renderAdminCategoryForm(state, Number(m[1]));
        } else if (path === "/admin/orders") {
            renderAdminOrders(state);
        } else if ((m = path.match(/^\/admin\/orders\/(\d+)$/))) {
            renderAdminOrderDetail(state, Number(m[1]));
        } else if (path === "/admin/users") {
            renderAdminUsers(state, params);
        } else {
            renderHome(state);
        }

        window.scrollTo({ top: 0, behavior: "instant" });
    }

    // Global events
    headerSearchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = (headerSearchInput.value || "").trim();
        navigate("#/books" + (q ? `?q=${encodeURIComponent(q)}` : ""));
    });

    if (resetDemoBtn) {
        resetDemoBtn.addEventListener("click", (e) => {
            e.preventDefault();
            if (confirm("Khôi phục toàn bộ dữ liệu mẫu (sách, tài khoản, giỏ hàng, đơn hàng) về ban đầu?")) {
                BookHubStore.reset();
                setFlash("success", "Đã khôi phục dữ liệu mẫu BookHub.");
                navigate("#/");
            }
        });
    }

    document.addEventListener("click", (e) => {
        document.querySelectorAll("details.account-menu[open]").forEach(menu => {
            if (!menu.contains(e.target)) {
                menu.removeAttribute("open");
            }
        });
    });

    window.addEventListener("hashchange", render);
    render();
})();
