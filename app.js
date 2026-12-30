(function () {
    const appEl = document.getElementById("app");
    const authHeaderSlot = document.getElementById("authHeaderSlot");
    const cartCountBadge = document.getElementById("cartCountBadge");
    const favCountBadge = document.getElementById("favCountBadge");
    const storageModeBadge = document.getElementById("storageModeBadge");
    const headerSearchForm = document.getElementById("headerSearchForm");
    const headerSearchInput = document.getElementById("headerSearchInput");
    const resetDemoBtn = document.getElementById("resetDemoBtn");

    // Toast
    const toastContainer = document.getElementById("toastContainer");

    // Cart Drawer
    const openCartDrawerBtn = document.getElementById("openCartDrawerBtn");
    const closeCartDrawerBtn = document.getElementById("closeCartDrawerBtn");
    const cartDrawerBackdrop = document.getElementById("cartDrawerBackdrop");
    const cartDrawer = document.getElementById("cartDrawer");
    const cartDrawerSubtitle = document.getElementById("cartDrawerSubtitle");
    const cartDrawerBody = document.getElementById("cartDrawerBody");
    const cartDrawerFooter = document.getElementById("cartDrawerFooter");

    // E-book Reader Modal
    const readerModalBackdrop = document.getElementById("readerModalBackdrop");
    const readerModal = document.getElementById("readerModal");
    const readerBookTitle = document.getElementById("readerBookTitle");
    const readerBookAuthor = document.getElementById("readerBookAuthor");
    const readerChaptersNav = document.getElementById("readerChaptersNav");
    const readerContent = document.getElementById("readerContent");
    const readerProgressBar = document.getElementById("readerProgressBar");
    const readerFontLabel = document.getElementById("readerFontLabel");
    const readerFontMinus = document.getElementById("readerFontMinus");
    const readerFontPlus = document.getElementById("readerFontPlus");
    const readerFontFamilyBtn = document.getElementById("readerFontFamilyBtn");
    const closeReaderBtn = document.getElementById("closeReaderBtn");

    const PLACEHOLDER_SM = "https://placehold.co/400x520/F1EBDD/315247?text=BookHub";
    const PLACEHOLDER_LG = "https://placehold.co/500x650/F1EBDD/315247?text=BookHub";
    const ORDER_STATUSES = ["Chờ xác nhận", "Đang giao", "Hoàn thành", "Đã hủy"];

    let flash = null;
    let readerState = { book: null, chapterIdx: 0, fontSize: 17, theme: "light", font: "serif" };

    function setFlash(type, message) {
        flash = { type, message };
    }

    function consumeFlashHtml() {
        if (!flash) return "";
        const f = flash;
        flash = null;
        return `<div class="alert alert-${escapeHtml(f.type)} mb-4">${escapeHtml(f.message)}</div>`;
    }

    function showToast(type, message) {
        const icon = type === "success" ? "✓" : type === "danger" ? "!" : "ℹ";
        const el = document.createElement("div");
        el.className = `bh-toast ${type || "info"}`;
        el.innerHTML = `<span>${icon}</span><span>${escapeHtml(message)}</span>`;
        toastContainer.appendChild(el);
        setTimeout(() => {
            el.style.transition = "opacity .25s, transform .25s";
            el.style.opacity = "0";
            el.style.transform = "translateY(8px)";
            setTimeout(() => el.remove(), 260);
        }, 2900);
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
        if (raw.startsWith("https://") || raw.startsWith("http://") || raw.startsWith("./")) return raw;
        return fallback;
    }

    function formatMoney(amount) {
        return (Number(amount) || 0).toLocaleString("vi-VN") + " đ";
    }

    function formatMoneyShort(amount) {
        return (Number(amount) || 0).toLocaleString("vi-VN") + "đ";
    }

    function formatDateTime(iso) {
        if (!iso) return "N/A";
        const d = new Date(iso);
        if (isNaN(d.getTime())) return String(iso);
        const pad = n => String(n).padStart(2, "0");
        return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }

    function formatDateOnly(iso) {
        if (!iso) return "N/A";
        const d = new Date(iso);
        if (isNaN(d.getTime())) return String(iso);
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

    function renderStars(avg) {
        const rounded = Math.round(avg || 0);
        let out = "";
        for (let i = 1; i <= 5; i++) {
            out += i <= rounded ? "★" : "☆";
        }
        return `<span class="bh-stars" aria-label="${avg} sao">${out}</span>`;
    }

    function parseHash() {
        const raw = window.location.hash || "#/";
        const stripped = raw.startsWith("#") ? raw.slice(1) : raw;
        const [pathPart, queryPart] = stripped.split("?");
        const path = pathPart && pathPart.startsWith("/") ? pathPart : "/" + (pathPart || "");
        return { path, params: new URLSearchParams(queryPart || "") };
    }

    function navigate(hash) {
        if (window.location.hash === hash) {
            render();
        } else {
            window.location.hash = hash;
        }
    }

    function setTitle(pageTitle) {
        document.title = pageTitle ? `${pageTitle} - BookHub` : "BookHub";
    }

    function closeAccountMenus() {
        document.querySelectorAll("details.account-menu[open]").forEach(el => el.removeAttribute("open"));
    }

    function updateHeader(currentPath) {
        const state = BookHubAPI.state;
        const user = BookHubAPI.getCurrentUser();
        cartCountBadge.textContent = String(BookHubAPI.getCartCount());
        favCountBadge.textContent = String(BookHubAPI.getFavoriteCount());

        if (storageModeBadge) {
            if (BookHubAPI.mode === "d1") {
                storageModeBadge.textContent = "☁️ Cloud D1";
                storageModeBadge.classList.add("is-d1");
                storageModeBadge.title = "Đang đồng bộ trực tiếp với cơ sở dữ liệu thật Cloudflare D1";
            } else {
                storageModeBadge.textContent = "💾 Demo cục bộ";
                storageModeBadge.classList.remove("is-d1");
                storageModeBadge.title = "Đang lưu trên trình duyệt (localStorage). Gắn D1 binding 'DB' trên Cloudflare để dùng chung online.";
            }
        }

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
                        <a href="#/library"><span>📖</span> Tủ E-book của tôi</a>
                        <a href="#/favorites"><span>♡</span> Sách yêu thích</a>
                        <a href="#/orders"><span>▤</span> Đơn hàng của tôi</a>

                        ${isAdmin ? `
                            <div class="dropdown-divider"></div>
                            <div class="dropdown-label">QUẢN TRỊ</div>
                            <a href="#/admin/dashboard"><span>◩</span> Dashboard thống kê</a>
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
            document.getElementById("logoutBtn").addEventListener("click", async () => {
                await BookHubAPI.logout();
                closeAccountMenus();
                showToast("info", "Bạn đã đăng xuất.");
                navigate("#/");
            });
        } else {
            authHeaderSlot.innerHTML = `
                <div class="guest-actions">
                    <a href="#/login" class="login-button">Đăng nhập</a>
                    <a href="#/register" class="register-button">Đăng ký</a>
                </div>
            `;
        }

        document.querySelectorAll(".category-nav a[data-nav]").forEach(a => a.classList.remove("nav-active"));
        if (currentPath === "/" || currentPath === "") {
            document.querySelector('.category-nav a[data-nav="home"]')?.classList.add("nav-active");
        } else if (currentPath.startsWith("/library")) {
            document.querySelector('.category-nav a[data-nav="library"]')?.classList.add("nav-active");
        } else if (currentPath.startsWith("/favorites")) {
            document.querySelector('.category-nav a[data-nav="favorites"]')?.classList.add("nav-active");
        } else if (currentPath.startsWith("/book")) {
            document.querySelector('.category-nav a[data-nav="books"]')?.classList.add("nav-active");
        }

        return state;
    }

    // =========================================================================
    // CART DRAWER (GIỎ HÀNG TRƯỢT)
    // =========================================================================
    function renderCartDrawer() {
        const state = BookHubAPI.state;
        const user = BookHubAPI.getCurrentUser();
        if (!user) {
            cartDrawerSubtitle.textContent = "Chưa đăng nhập";
            cartDrawerBody.innerHTML = `
                <div class="text-center py-5">
                    <p class="text-muted mb-3">Đăng nhập để lưu và đồng bộ giỏ hàng của bạn.</p>
                    <a href="#/login" class="btn btn-success" id="drawerLoginLink">Đăng nhập ngay</a>
                </div>
            `;
            cartDrawerFooter.innerHTML = "";
            document.getElementById("drawerLoginLink")?.addEventListener("click", closeCartDrawer);
            return;
        }

        const items = (state.cartItems || [])
            .map(ci => {
                const book = state.books.find(b => b.bookId === ci.bookId);
                return book ? { ...ci, book } : null;
            })
            .filter(Boolean);

        const totalQty = items.reduce((s, i) => s + Number(i.quantity || 0), 0);
        const subtotal = items.reduce((s, i) => s + Number(i.book.price) * Number(i.quantity || 0), 0);
        cartDrawerSubtitle.textContent = `${totalQty} sản phẩm`;

        if (!items.length) {
            cartDrawerBody.innerHTML = `
                <div class="text-center py-5">
                    <p class="text-muted mb-3">Giỏ hàng của bạn đang trống.</p>
                    <a href="#/books" class="btn btn-success" id="drawerShopLink">Khám phá sách</a>
                </div>
            `;
            cartDrawerFooter.innerHTML = "";
            document.getElementById("drawerShopLink")?.addEventListener("click", closeCartDrawer);
            return;
        }

        cartDrawerBody.innerHTML = items.map(it => `
            <div class="drawer-item">
                <img src="${escapeHtml(safeImageUrl(it.book.imageUrl, PLACEHOLDER_SM))}"
                     alt="${escapeHtml(it.book.title)}"
                     onerror="this.onerror=null;this.src='${PLACEHOLDER_SM}';" />
                <div>
                    <a href="#/book/${it.book.bookId}" class="drawer-item-title drawer-nav-link">${escapeHtml(it.book.title)}</a>
                    <div class="drawer-item-price">${formatMoney(it.book.price)}</div>
                    ${isPhysicalBook(it.book) ? `
                        <div class="drawer-qty">
                            <button type="button" class="drawer-qty-btn" data-book-id="${it.book.bookId}" data-next="${it.quantity - 1}">−</button>
                            <span>${it.quantity}</span>
                            <button type="button" class="drawer-qty-btn" data-book-id="${it.book.bookId}" data-next="${it.quantity + 1}">+</button>
                        </div>
                    ` : `<span class="badge bg-light text-dark border mt-1">1 bản (E-book)</span>`}
                </div>
                <button type="button" class="drawer-remove-btn" data-book-id="${it.book.bookId}" title="Xóa">✕</button>
            </div>
        `).join("");

        cartDrawerFooter.innerHTML = `
            <div class="d-flex justify-content-between align-items-center mb-3">
                <span class="text-muted">Tạm tính</span>
                <strong class="fs-5 text-success">${formatMoney(subtotal)}</strong>
            </div>
            <div class="d-grid gap-2">
                <a href="#/checkout" class="btn btn-success btn-lg drawer-nav-link">Thanh toán ngay →</a>
                <a href="#/cart" class="btn btn-outline-secondary drawer-nav-link">Xem giỏ hàng đầy đủ</a>
            </div>
        `;

        cartDrawerBody.querySelectorAll(".drawer-qty-btn").forEach(btn => {
            btn.addEventListener("click", async () => {
                const bookId = Number(btn.getAttribute("data-book-id"));
                const nextQty = Number(btn.getAttribute("data-next"));
                try {
                    await BookHubAPI.updateCartItem(bookId, nextQty);
                    updateHeader(parseHash().path);
                    renderCartDrawer();
                    if (parseHash().path === "/cart") render();
                } catch (err) {
                    showToast("danger", err.message);
                }
            });
        });

        cartDrawerBody.querySelectorAll(".drawer-remove-btn").forEach(btn => {
            btn.addEventListener("click", async () => {
                const bookId = Number(btn.getAttribute("data-book-id"));
                try {
                    await BookHubAPI.updateCartItem(bookId, 0);
                    showToast("info", "Đã xóa sách khỏi giỏ hàng.");
                    updateHeader(parseHash().path);
                    renderCartDrawer();
                    if (parseHash().path === "/cart") render();
                } catch (err) {
                    showToast("danger", err.message);
                }
            });
        });

        document.querySelectorAll(".drawer-nav-link").forEach(a => a.addEventListener("click", closeCartDrawer));
    }

    function openCartDrawer() {
        renderCartDrawer();
        cartDrawerBackdrop.hidden = false;
        cartDrawer.classList.add("open");
        cartDrawer.setAttribute("aria-hidden", "false");
    }

    function closeCartDrawer() {
        cartDrawerBackdrop.hidden = true;
        cartDrawer.classList.remove("open");
        cartDrawer.setAttribute("aria-hidden", "true");
    }

    // =========================================================================
    // E-BOOK PREVIEW READER MODAL
    // =========================================================================
    async function buyAndUnlockEbook(bookId) {
        const user = BookHubAPI.getCurrentUser();
        if (!user) {
            closeReader();
            setFlash("info", "Vui lòng đăng nhập để mua và mở khóa toàn bộ các chương E-book.");
            navigate("#/login");
            return;
        }
        try {
            const existing = (BookHubAPI.state.cartItems || []).find(i => i.bookId === bookId);
            if (!existing) {
                await BookHubAPI.addToCart(bookId, 1);
            }
            updateHeader(parseHash().path);
            closeReader();
            showToast("info", "Đã chọn thanh toán VietQR — xác nhận để mở khóa đọc ngay!");
            navigate("#/checkout?pay=VietQR");
        } catch (err) {
            showToast("danger", err.message);
        }
    }

    function renderReaderBody() {
        const b = readerState.book;
        if (!b) return;
        const chapters = Array.isArray(b.sampleChapters) && b.sampleChapters.length
            ? b.sampleChapters
            : [{ title: "Chương 1: Giới thiệu", content: b.description || "Nội dung đọc thử đang được cập nhật.", locked: false }];

        const isUnlocked = BookHubAPI.hasUnlockedBook(b.bookId);
        const idx = Math.min(Math.max(0, readerState.chapterIdx), chapters.length - 1);
        readerState.chapterIdx = idx;
        const ch = chapters[idx];
        const isLockedChapter = Boolean(ch.locked && !isUnlocked && idx > 0);

        readerBookTitle.textContent = b.title;
        readerBookAuthor.innerHTML = escapeHtml(b.author) + (isUnlocked
            ? `<span class="reader-unlocked-pill">🔓 Đã mở khóa trọn bộ (${chapters.length} chương)</span>`
            : `<span style="margin-left:8px;opacity:.75;">· Miễn phí Chương 1/${chapters.length}</span>`);
        readerFontLabel.textContent = `${readerState.fontSize}px`;
        readerFontFamilyBtn.textContent = readerState.font === "serif" ? "Serif" : "Sans";

        readerModal.classList.remove("theme-light", "theme-sepia", "theme-dark", "font-serif", "font-sans");
        readerModal.classList.add(`theme-${readerState.theme}`, `font-${readerState.font}`);
        readerModal.querySelectorAll(".reader-theme-btn").forEach(btn => {
            btn.classList.toggle("active", btn.getAttribute("data-theme") === readerState.theme);
        });

        readerChaptersNav.innerHTML = chapters.map((c, i) => {
            const locked = Boolean(c.locked && !isUnlocked && i > 0);
            const prefix = locked ? "🔒 " : (isUnlocked ? "✓ " : (i === 0 ? "★ " : ""));
            const suffix = (!isUnlocked && i === 0) ? " (Miễn phí)" : "";
            return `
                <button type="button" class="reader-chapter-tab ${i === idx ? "active" : ""} ${locked ? "is-locked" : ""}" data-ch="${i}">
                    ${prefix}${escapeHtml(c.title)}${suffix}
                </button>
            `;
        }).join("");

        readerChaptersNav.querySelectorAll(".reader-chapter-tab").forEach(btn => {
            btn.addEventListener("click", () => {
                readerState.chapterIdx = Number(btn.getAttribute("data-ch"));
                renderReaderBody();
            });
        });

        const pct = Math.round(((idx + 1) / chapters.length) * 100);
        readerProgressBar.style.width = `${pct}%`;

        readerContent.style.fontSize = `${readerState.fontSize}px`;

        if (isLockedChapter) {
            const previewText = ch.preview || "Nội dung chương này chỉ dành cho độc giả đã sở hữu bản E-book...";
            readerContent.innerHTML = `
                <h2>🔒 ${escapeHtml(ch.title)}</h2>
                <div class="reader-paywall-preview-wrap">
                    <div class="reader-paywall-preview">
                        <p>${escapeHtml(previewText)}</p>
                    </div>
                    <div class="reader-paywall-fade"></div>
                </div>

                <div class="reader-paywall-card">
                    <div class="reader-paywall-icon">🔒</div>
                    <h3>Mở khóa để đọc tiếp chương này</h3>
                    <p>Bạn đang xem phần giới thiệu miễn phí Chương 1. Mua cuốn <strong>"${escapeHtml(b.title)}"</strong> (${formatMoney(b.price)}) để mở khóa toàn bộ <strong>${chapters.length} chương</strong> và lưu vĩnh viễn trong Tủ E-book của bạn.</p>
                    <div class="reader-paywall-highlight">⚡ Chọn thanh toán VietQR — mở khóa đọc ngay lập tức!</div>
                    <div class="reader-paywall-actions">
                        <button type="button" class="reader-unlock-btn" id="readerBuyUnlockBtn">
                            ⚡ Mua &amp; mở khóa ngay (${formatMoney(b.price)})
                        </button>
                        <button type="button" class="reader-chip-btn" id="readerBackFreeBtn">← Về Chương 1 miễn phí</button>
                    </div>
                </div>
            `;
            document.getElementById("readerBuyUnlockBtn")?.addEventListener("click", () => buyAndUnlockEbook(b.bookId));
            document.getElementById("readerBackFreeBtn")?.addEventListener("click", () => {
                readerState.chapterIdx = 0;
                renderReaderBody();
            });
        } else {
            const paragraphs = String(ch.content || "").split(/\n+/).filter(Boolean);
            const freeEndBanner = (!isUnlocked && idx === 0 && chapters.length > 1) ? `
                <div class="reader-free-end-banner">
                    <div>
                        <strong>Bạn đã đọc hết Chương 1 miễn phí!</strong><br />
                        <span style="color:var(--r-muted);">Còn ${chapters.length - 1} chương tiếp theo đang bị khóa — mở khóa đọc ngay qua VietQR.</span>
                    </div>
                    <button type="button" class="reader-unlock-btn" id="readerUnlockFromCh1Btn" style="padding:9px 18px;font-size:13px;">
                        🔒 Mở khóa (${formatMoney(b.price)})
                    </button>
                </div>
            ` : "";

            readerContent.innerHTML = `
                <h2>${escapeHtml(ch.title)}</h2>
                ${paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join("")}
                ${freeEndBanner}
                <div class="mt-4 pt-3 d-flex justify-content-between align-items-center" style="border-top:1px solid var(--r-border);font-size:12px;">
                    <button type="button" class="reader-chip-btn" id="readerPrevBtn" ${idx === 0 ? "disabled" : ""}>← Chương trước</button>
                    <span style="color:var(--r-muted);">Chương ${idx + 1}/${chapters.length}${isUnlocked ? " · Đã mở khóa" : (idx === 0 ? " · Miễn phí" : "")}</span>
                    <button type="button" class="reader-chip-btn" id="readerNextBtn" ${idx >= chapters.length - 1 ? "disabled" : ""}>Chương tiếp →</button>
                </div>
            `;

            document.getElementById("readerUnlockFromCh1Btn")?.addEventListener("click", () => buyAndUnlockEbook(b.bookId));
            document.getElementById("readerPrevBtn")?.addEventListener("click", () => {
                if (readerState.chapterIdx > 0) {
                    readerState.chapterIdx--;
                    renderReaderBody();
                }
            });
            document.getElementById("readerNextBtn")?.addEventListener("click", () => {
                if (readerState.chapterIdx < chapters.length - 1) {
                    readerState.chapterIdx++;
                    renderReaderBody();
                }
            });
        }
        readerContent.scrollTop = 0;
    }

    function openReader(bookId) {
        const book = BookHubAPI.state.books.find(b => b.bookId === bookId);
        if (!book) return;
        readerState.book = book;
        readerState.chapterIdx = 0;
        renderReaderBody();
        readerModalBackdrop.hidden = false;
        readerModal.classList.add("open");
        readerModal.setAttribute("aria-hidden", "false");
    }

    function closeReader() {
        readerModalBackdrop.hidden = true;
        readerModal.classList.remove("open");
        readerModal.setAttribute("aria-hidden", "true");
    }

    // =========================================================================
    // ACTIONS (ADD CART / FAVORITE)
    // =========================================================================
    async function handleAddToCart(bookId, qty, openDrawerAfter) {
        try {
            await BookHubAPI.addToCart(bookId, qty || 1);
            updateHeader(parseHash().path);
            showToast("success", "Đã thêm sách vào giỏ hàng!");
            if (openDrawerAfter) openCartDrawer();
        } catch (err) {
            if (err.message === "REQUIRE_LOGIN") {
                setFlash("info", "Vui lòng đăng nhập để thêm sách vào giỏ hàng.");
                navigate("#/login");
            } else {
                showToast("danger", err.message);
            }
        }
    }

    async function handleToggleFavorite(bookId, rerender) {
        try {
            const fav = await BookHubAPI.toggleFavorite(bookId);
            updateHeader(parseHash().path);
            showToast(fav ? "success" : "info", fav ? "Đã thêm vào danh sách Yêu thích." : "Đã bỏ khỏi Yêu thích.");
            if (rerender) render();
        } catch (err) {
            if (err.message === "REQUIRE_LOGIN") {
                setFlash("info", "Vui lòng đăng nhập để lưu sách yêu thích lên Cloud D1.");
                navigate("#/login");
            } else {
                showToast("danger", err.message);
            }
        }
    }

    function renderBookCard(book, catMap, favoriteSet) {
        const isPhysical = isPhysicalBook(book);
        const stock = Number(book.stock) || 0;
        const img = safeImageUrl(book.imageUrl, PLACEHOLDER_SM);
        const catName = catMap.get(book.categoryId) || "Chưa phân loại";
        const isFav = favoriteSet.has(book.bookId);
        const rating = BookHubAPI.getBookRating(book.bookId);
        const outOfStock = isPhysical && stock <= 0;

        return `
            <article class="book-card">
                <div class="book-cover-wrap">
                    <a href="#/book/${book.bookId}" class="book-cover">
                        <img src="${escapeHtml(img)}"
                             alt="${escapeHtml(book.title)}"
                             loading="lazy"
                             onerror="this.onerror=null;this.src='${PLACEHOLDER_SM}';" />
                        <span class="book-type ${isPhysical ? "physical" : "ebook"}">
                            ${isPhysical ? "SÁCH GIẤY" : "E-BOOK"}
                        </span>
                    </a>
                    <button type="button" class="card-fav-btn ${isFav ? "is-fav" : ""}" data-fav-id="${book.bookId}" title="Yêu thích">
                        ${isFav ? "♥" : "♡"}
                    </button>
                    ${!isPhysical ? `
                        <button type="button" class="ebook-preview-chip" data-read-id="${book.bookId}">
                            📖 Đọc thử
                        </button>
                    ` : ""}
                </div>

                <div class="book-card-content">
                    <span class="book-category">${escapeHtml(catName)}</span>

                    <h3><a href="#/book/${book.bookId}">${escapeHtml(book.title)}</a></h3>

                    <p class="book-author">${escapeHtml(book.author)}</p>

                    <div class="bh-rating-line">
                        ${renderStars(rating.count ? rating.avg : 5)}
                        <span>${rating.count ? `${rating.avg} (${rating.count})` : "Chưa có đánh giá"}</span>
                    </div>

                    <div class="book-stock">
                        ${isPhysical
                            ? (stock > 0
                                ? `<span class="stock-available">Còn ${stock} cuốn · Đã bán ${book.soldCount || 0}</span>`
                                : `<span class="stock-unavailable">Hết hàng</span>`)
                            : `<span class="stock-available">E-book · Đã bán ${book.soldCount || 0}</span>`
                        }
                    </div>

                    <div class="book-card-bottom">
                        <strong>${formatMoney(book.price)}</strong>
                        <div class="book-card-actions">
                            <button type="button" class="quick-add-btn" data-add-id="${book.bookId}" ${outOfStock ? "disabled" : ""}>
                                ${outOfStock ? "Hết" : "+ Giỏ"}
                            </button>
                        </div>
                    </div>
                </div>
            </article>
        `;
    }

    function bindBookCardEvents() {
        appEl.querySelectorAll("[data-fav-id]").forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                const id = Number(btn.getAttribute("data-fav-id"));
                handleToggleFavorite(id, parseHash().path === "/favorites").then(() => {
                    if (parseHash().path !== "/favorites") {
                        const isNowFav = (BookHubAPI.state.favoriteIds || []).includes(id);
                        btn.classList.toggle("is-fav", isNowFav);
                        btn.textContent = isNowFav ? "♥" : "♡";
                    }
                });
            });
        });

        appEl.querySelectorAll("[data-read-id]").forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                openReader(Number(btn.getAttribute("data-read-id")));
            });
        });

        appEl.querySelectorAll("[data-add-id]").forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                handleAddToCart(Number(btn.getAttribute("data-add-id")), 1, true);
            });
        });
    }

    // =========================================================================
    // 1. TRANG CHỦ (#/)
    // =========================================================================
    function renderHome(state) {
        setTitle("Nhà sách trực tuyến");
        const flashHtml = consumeFlashHtml();
        const catMap = new Map(state.categories.map(c => [c.categoryId, c.categoryName]));
        const favSet = new Set(state.favoriteIds || []);

        const featuredBooks = state.books.filter(b => b.featured).slice(0, 4);
        const homeCards = featuredBooks.length ? featuredBooks : state.books.slice(0, 4);

        const categoryShowcase = [
            { code: "01 / STORIES", display: "Văn học", desc: "Tiểu thuyết, truyện và tác phẩm kinh điển", categoryId: 1, img: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=600&q=80" },
            { code: "02 / DISCOVERY", display: "Kỹ năng & Tư duy", desc: "Khám phá tri thức và phát triển bản thân", categoryId: 4, img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80" },
            { code: "03 / TECHNOLOGY", display: "Công nghệ", desc: "Lập trình, máy tính và trí tuệ nhân tạo", categoryId: 3, img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80" },
            { code: "04 / BUSINESS", display: "Kinh doanh", desc: "Tài chính, quản trị và kinh tế học", categoryId: 2, img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80" }
        ];

        appEl.innerHTML = `
            ${flashHtml ? `<div class="container mt-4">${flashHtml}</div>` : ""}

            <section class="hero-wrap">
                <div class="hero-copy">
                    <span class="eyebrow"><span class="eyebrow-line"></span> NHÀ SÁCH TRỰC TUYẾN BOOKHUB</span>
                    <h1>Thế giới rộng lớn<br />bắt đầu từ <em>một cuốn sách.</em></h1>
                    <p>Khám phá ${state.books.length} đầu sách chọn lọc thuộc nhiều lĩnh vực — hỗ trợ đọc thử E-book ngay trên web, mã giảm giá và đồng bộ giỏ hàng tức thì.</p>
                    <div class="hero-buttons">
                        <a href="#/books" class="button-dark">Xem danh mục sách <span>↗</span></a>
                        <a href="#/books?type=Ebook" class="button-text">Đọc thử E-book →</a>
                    </div>
                    <div class="hero-proof">
                        <div class="proof-avatars"><span>Đ</span><span>M</span><span>A</span><span>+</span></div>
                        <div><strong>Không gian của người yêu sách</strong><small>Mã giảm giá: <strong>BOOKHUB10</strong> · <strong>FREESHIP</strong></small></div>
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
                <div><span class="trust-icon">▣</span><span><strong>${state.books.length} đầu sách chọn lọc</strong><small>Sách giấy &amp; E-book đa dạng</small></span></div>
                <div><span class="trust-icon">📖</span><span><strong>Đọc thử E-book ngay</strong><small>Nền Sáng / Sepia / Tối</small></span></div>
                <div><span class="trust-icon">♡</span><span><strong>Lưu sách yêu thích</strong><small>Theo dõi mọi lúc mọi nơi</small></span></div>
                <div><span class="trust-icon">↗</span><span><strong>Ưu đãi &amp; VietQR</strong><small>Miễn phí ship từ 500.000đ</small></span></div>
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
                        const href = state.categories.some(x => x.categoryId === c.categoryId) ? `#/books?categoryId=${c.categoryId}` : "#/books";
                        return `
                            <a href="${href}" class="category-item">
                                <div class="category-image">
                                    <img src="${c.img}" alt="${escapeHtml(c.display)}" loading="lazy"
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
                        <a href="#/books" class="view-all">Xem tất cả ${state.books.length} sách <span>↗</span></a>
                    </div>

                    <div class="product-grid">
                        ${homeCards.map(book => {
                            const isFav = favSet.has(book.bookId);
                            const catName = (catMap.get(book.categoryId) || "Sách").toUpperCase();
                            const img = safeImageUrl(book.imageUrl, PLACEHOLDER_SM);
                            return `
                                <article class="product-card">
                                    <div class="product-image">
                                        ${book.badge ? `<span class="product-badge">${escapeHtml(book.badge)}</span>` : ""}
                                        <a href="#/book/${book.bookId}" style="display:block;width:100%;height:100%;">
                                            <img src="${escapeHtml(img)}" alt="${escapeHtml(book.title)}" loading="lazy"
                                                 onerror="this.onerror=null;this.src='${PLACEHOLDER_SM}';" />
                                        </a>
                                        <button type="button" class="favorite-button" data-fav-id="${book.bookId}" aria-label="Yêu thích"
                                                style="${isFav ? "color:#b65d53;" : ""}">
                                            ${isFav ? "♥" : "♡"}
                                        </button>
                                        ${!isPhysicalBook(book) ? `<button type="button" class="ebook-preview-chip" data-read-id="${book.bookId}">📖 Đọc thử</button>` : ""}
                                    </div>
                                    <div class="product-info">
                                        <span class="product-category">${escapeHtml(catName)}</span>
                                        <h3><a href="#/book/${book.bookId}">${escapeHtml(book.title)}</a></h3>
                                        <p>${escapeHtml(book.author)}</p>
                                        <div class="product-price"><strong>${formatMoneyShort(book.price)}</strong><span>★★★★★</span></div>
                                        <div class="home-card-actions">
                                            <a href="#/book/${book.bookId}" class="add-cart">Xem sách <span>↗</span></a>
                                            <button type="button" class="quick-add-btn" data-add-id="${book.bookId}">+ Giỏ</button>
                                        </div>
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
                    <p>Trải nghiệm trình đọc thử E-book ngay trên trình duyệt với 3 chế độ ánh sáng bảo vệ mắt và thanh tiến độ trực quan.</p>
                    <a href="#/books?sort=bestseller" class="button-dark">Xem sách bán chạy <span>↗</span></a>
                </div>
                <div class="new-books-image">
                    <img src="https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=1100&q=85"
                         alt="Người đọc sách trong không gian yên tĩnh" loading="lazy"
                         onerror="this.onerror=null;this.src='${PLACEHOLDER_LG}';" />
                    <span class="image-note">A GOOD BOOK IS A GOOD FRIEND.</span>
                </div>
            </section>

            <section class="newsletter">
                <div>
                    <span class="eyebrow">BOOKHUB READING CLUB</span>
                    <h2>Nuôi dưỡng thói quen đọc sách.</h2>
                    <p>Dùng mã <strong>BOOKHUB10</strong> giảm ngay 10% hoặc <strong>FREESHIP</strong> cho đơn đầu tiên của bạn.</p>
                </div>
                <a href="#/books" class="newsletter-link">Bắt đầu khám phá <span>↗</span></a>
            </section>
        `;

        bindBookCardEvents();
    }

    // =========================================================================
    // 2. DANH MỤC SÁCH (#/books) + BỘ LỌC & SẮP XẾP NÂNG CAO
    // =========================================================================
    function renderBooks(state, params) {
        setTitle("Danh mục sách");
        const q = (params.get("q") || "").trim();
        const categoryId = params.get("categoryId") ? Number(params.get("categoryId")) : null;
        const typeFilter = (params.get("type") || "").trim();
        const priceFilter = (params.get("price") || "").trim();
        const sort = (params.get("sort") || "newest").trim();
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
        if (categoryId) filtered = filtered.filter(b => b.categoryId === categoryId);
        if (typeFilter) filtered = filtered.filter(b => String(b.bookType).toLowerCase() === typeFilter.toLowerCase());
        if (featuredOnly) {
            const f = filtered.filter(b => b.featured);
            if (f.length) filtered = f;
        }
        if (priceFilter === "under100") filtered = filtered.filter(b => b.price < 100000);
        else if (priceFilter === "100to200") filtered = filtered.filter(b => b.price >= 100000 && b.price <= 200000);
        else if (priceFilter === "over200") filtered = filtered.filter(b => b.price > 200000);

        if (sort === "bestseller") filtered.sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0));
        else if (sort === "price_asc") filtered.sort((a, b) => a.price - b.price);
        else if (sort === "price_desc") filtered.sort((a, b) => b.price - a.price);
        else if (sort === "rating_desc") filtered.sort((a, b) => BookHubAPI.getBookRating(b.bookId).avg - BookHubAPI.getBookRating(a.bookId).avg);
        else filtered.sort((a, b) => b.bookId - a.bookId);

        const catMap = new Map(state.categories.map(c => [c.categoryId, c.categoryName]));
        const favSet = new Set(state.favoriteIds || []);

        appEl.innerHTML = `
            <section class="book-catalog">
                ${consumeFlashHtml()}

                <div class="catalog-heading">
                    <div>
                        <span class="catalog-eyebrow">BOOKHUB COLLECTION</span>
                        <h1>Khám phá <em>thế giới sách</em></h1>
                        <p>Tìm kiếm, lọc theo loại sách, khoảng giá và sắp xếp theo nhu cầu của bạn.</p>
                    </div>
                    <div class="catalog-count">
                        <strong>${filtered.length}</strong>
                        <span>đầu sách</span>
                    </div>
                </div>

                <form id="catalogFilterForm" class="book-filter catalog-filter-v2">
                    <div class="filter-search">
                        <span>⌕</span>
                        <input type="text" name="q" value="${escapeHtml(q)}" placeholder="Tên sách hoặc tác giả..." />
                    </div>

                    <select name="categoryId">
                        <option value="">Tất cả danh mục</option>
                        ${state.categories.map(c => `
                            <option value="${c.categoryId}" ${categoryId === c.categoryId ? "selected" : ""}>${escapeHtml(c.categoryName)}</option>
                        `).join("")}
                    </select>

                    <select name="type">
                        <option value="">Mọi loại sách</option>
                        <option value="Physical" ${typeFilter === "Physical" ? "selected" : ""}>Sách giấy</option>
                        <option value="Ebook" ${typeFilter === "Ebook" ? "selected" : ""}>E-book</option>
                    </select>

                    <select name="price">
                        <option value="">Mọi mức giá</option>
                        <option value="under100" ${priceFilter === "under100" ? "selected" : ""}>Dưới 100.000đ</option>
                        <option value="100to200" ${priceFilter === "100to200" ? "selected" : ""}>100.000đ – 200.000đ</option>
                        <option value="over200" ${priceFilter === "over200" ? "selected" : ""}>Trên 200.000đ</option>
                    </select>

                    <select name="sort">
                        <option value="newest" ${sort === "newest" ? "selected" : ""}>Mới nhất</option>
                        <option value="bestseller" ${sort === "bestseller" ? "selected" : ""}>Bán chạy nhất</option>
                        <option value="price_asc" ${sort === "price_asc" ? "selected" : ""}>Giá tăng dần</option>
                        <option value="price_desc" ${sort === "price_desc" ? "selected" : ""}>Giá giảm dần</option>
                        <option value="rating_desc" ${sort === "rating_desc" ? "selected" : ""}>Đánh giá cao</option>
                    </select>

                    <button type="submit">Lọc ↗</button>
                    <a href="#/books" class="filter-reset">Đặt lại</a>
                </form>

                ${filtered.length === 0 ? `
                    <div class="catalog-empty">
                        <div class="empty-icon">⌕</div>
                        <h3>Chưa tìm thấy cuốn sách phù hợp</h3>
                        <p>Hãy thử từ khóa khác hoặc bấm Đặt lại bộ lọc nhé.</p>
                        <a href="#/books">Xem tất cả sách</a>
                    </div>
                ` : `
                    <div class="catalog-results">
                        <span>${featuredOnly ? "SÁCH NỔI BẬT" : "KẾT QUẢ TÌM KIẾM"}</span>
                        <strong>${filtered.length} cuốn sách</strong>
                    </div>

                    <div class="book-grid">
                        ${filtered.map(b => renderBookCard(b, catMap, favSet)).join("")}
                    </div>
                `}
            </section>
        `;

        document.getElementById("catalogFilterForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const qs = new URLSearchParams();
            ["q", "categoryId", "type", "price", "sort"].forEach(k => {
                const v = (fd.get(k) || "").toString().trim();
                if (v && !(k === "sort" && v === "newest")) qs.set(k, v);
            });
            navigate("#/books" + (qs.toString() ? "?" + qs.toString() : ""));
        });

        bindBookCardEvents();
    }

    // =========================================================================
    // 3. YÊU THÍCH (#/favorites)
    // =========================================================================
    function renderFavorites(state) {
        setTitle("Sách yêu thích");
        const catMap = new Map(state.categories.map(c => [c.categoryId, c.categoryName]));
        const favSet = new Set(state.favoriteIds || []);
        const books = state.books.filter(b => favSet.has(b.bookId));

        appEl.innerHTML = `
            <section class="book-catalog">
                ${consumeFlashHtml()}
                <div class="catalog-heading">
                    <div>
                        <span class="catalog-eyebrow">WISHLIST</span>
                        <h1>Sách <em>yêu thích</em></h1>
                        <p>Những cuốn sách bạn đã thả tim lưu lại để đọc và mua sau.</p>
                    </div>
                    <div class="catalog-count">
                        <strong>${books.length}</strong>
                        <span>cuốn</span>
                    </div>
                </div>

                ${books.length === 0 ? `
                    <div class="catalog-empty">
                        <div class="empty-icon">♡</div>
                        <h3>Danh sách yêu thích đang trống</h3>
                        <p>Hãy bấm biểu tượng trái tim ở các cuốn sách bạn thích nhé.</p>
                        <a href="#/books">Khám phá sách ngay</a>
                    </div>
                ` : `
                    <div class="book-grid">
                        ${books.map(b => renderBookCard(b, catMap, favSet)).join("")}
                    </div>
                `}
            </section>
        `;

        bindBookCardEvents();
    }


    // =========================================================================
    // 3b. TỦ E-BOOK CỦA TÔI (#/library)
    // =========================================================================
    function renderLibrary(state) {
        setTitle("Tủ E-book của tôi");
        const user = BookHubAPI.getCurrentUser();
        if (!user) {
            appEl.innerHTML = `
                <section class="book-catalog">
                    <div class="catalog-empty">
                        <div class="empty-icon">📖</div>
                        <h3>Đăng nhập để mở Tủ E-book của bạn</h3>
                        <p>Mọi cuốn sách bạn đã mở khóa qua VietQR sẽ được lưu đồng bộ vĩnh viễn trên Cloud D1.</p>
                        <a href="#/login" class="btn btn-success px-4">Đăng nhập ngay</a>
                    </div>
                </section>
            `;
            return;
        }

        const isAdmin = user.role === "Admin";
        const ownedSet = new Set(state.ownedBookIds || []);
        const libraryBooks = isAdmin
            ? state.books
            : state.books.filter(b => ownedSet.has(b.bookId));
        const catMap = new Map(state.categories.map(c => [c.categoryId, c.categoryName]));

        appEl.innerHTML = `
            <section class="book-catalog">
                ${consumeFlashHtml()}
                <div class="catalog-heading">
                    <div>
                        <span class="catalog-eyebrow">MY E-BOOK LIBRARY</span>
                        <h1>Tủ <em>E-book của tôi</em></h1>
                        <p>${isAdmin ? "Tài khoản Admin có quyền đọc trọn bộ toàn bộ sách để kiểm duyệt nội dung." : "Toàn bộ sách điện tử bạn đã mua & mở khóa thành công."}</p>
                    </div>
                    <div class="catalog-count">
                        <strong>${libraryBooks.length}</strong>
                        <span>cuốn đã mở</span>
                    </div>
                </div>

                ${libraryBooks.length === 0 ? `
                    <div class="catalog-empty">
                        <div class="empty-icon">📚</div>
                        <h3>Tủ E-book của bạn đang trống</h3>
                        <p>Hãy đọc thử miễn phí Chương 1 của bất kỳ cuốn sách nào, sau đó thanh toán VietQR để mở khóa trọn bộ đọc ngay!</p>
                        <a href="#/books?type=Ebook" class="btn btn-success">Khám phá kho E-book</a>
                    </div>
                ` : `
                    <div class="book-grid">
                        ${libraryBooks.map(book => {
                            const img = safeImageUrl(book.imageUrl, PLACEHOLDER_SM);
                            const catName = catMap.get(book.categoryId) || "Sách";
                            const totalCh = book.totalChapters || (book.sampleChapters || []).length || 1;
                            return `
                                <article class="book-card">
                                    <div class="book-cover-wrap">
                                        <a href="#/book/${book.bookId}" class="book-cover">
                                            <img src="${escapeHtml(img)}" alt="${escapeHtml(book.title)}" loading="lazy"
                                                 onerror="this.onerror=null;this.src='${PLACEHOLDER_SM}';" />
                                        </a>
                                    </div>
                                    <div class="book-card-content">
                                        <span class="library-card-badge">🔓 TRỌN BỘ ${totalCh} CHƯƠNG</span>
                                        <span class="book-category">${escapeHtml(catName)}</span>
                                        <h3><a href="#/book/${book.bookId}">${escapeHtml(book.title)}</a></h3>
                                        <p class="book-author">${escapeHtml(book.author)}</p>
                                        <div class="d-grid gap-2 mt-3">
                                            <button type="button" class="btn btn-success btn-sm" data-read-id="${book.bookId}">📖 Đọc ngay trọn bộ</button>
                                            <a href="#/book/${book.bookId}" class="btn btn-outline-secondary btn-sm">Xem chi tiết</a>
                                        </div>
                                    </div>
                                </article>
                            `;
                        }).join("")}
                    </div>
                `}
            </section>
        `;

        bindBookCardEvents();
    }

    // =========================================================================
    // 4. CHI TIẾT SÁCH (#/book/:id) + ĐỌC THỬ + ĐÁNH GIÁ & BÌNH LUẬN
    // =========================================================================
    function renderBookDetail(state, bookId) {
        const book = state.books.find(b => b.bookId === bookId);
        if (!book) {
            setTitle("Không tìm thấy sách");
            appEl.innerHTML = `<div class="container mt-5 mb-5"><div class="alert alert-danger">Không tìm thấy cuốn sách này. <a href="#/books" class="alert-link">Quay lại</a></div></div>`;
            return;
        }

        setTitle(book.title);
        const cat = state.categories.find(c => c.categoryId === book.categoryId);
        const isPhysical = isPhysicalBook(book);
        const stock = Number(book.stock) || 0;
        const img = safeImageUrl(book.imageUrl, PLACEHOLDER_LG);
        const isFav = (state.favoriteIds || []).includes(book.bookId);
        const rating = BookHubAPI.getBookRating(book.bookId);
        const reviews = (state.reviews || []).filter(r => r.bookId === book.bookId);
        const user = BookHubAPI.getCurrentUser();
        const isUnlocked = BookHubAPI.hasUnlockedBook(book.bookId);
        const totalChapters = book.totalChapters || (book.sampleChapters || []).length || 1;

        appEl.innerHTML = `
            <section class="book-detail-page">
                ${consumeFlashHtml()}

                <div class="detail-breadcrumb">
                    <a href="#/">Trang chủ</a><span>/</span>
                    <a href="#/books">Danh mục sách</a><span>/</span>
                    <span>${escapeHtml(book.title)}</span>
                </div>

                <div class="book-detail-layout">
                    <div class="detail-cover">
                        <div class="detail-cover-frame">
                            <img src="${escapeHtml(img)}" alt="${escapeHtml(book.title)}"
                                 onerror="this.onerror=null;this.src='${PLACEHOLDER_LG}';" />
                        </div>
                        <span class="detail-cover-note">BOOKHUB COLLECTION</span>
                    </div>

                    <div class="detail-information">
                        <span class="detail-eyebrow">THÔNG TIN SẢN PHẨM</span>
                        <h1>${escapeHtml(book.title)}</h1>
                        <p class="detail-author">Tác giả: <strong>${escapeHtml(book.author)}</strong></p>

                        <div class="bh-rating-line mb-3">
                            ${renderStars(rating.count ? rating.avg : 5)}
                            <strong>${rating.count ? `${rating.avg}/5` : "Chưa có đánh giá"}</strong>
                            <span>(${rating.count} nhận xét · Đã bán ${book.soldCount || 0})</span>
                        </div>

                        <div class="detail-category">
                            <span>Danh mục</span>
                            <strong>${escapeHtml(cat ? cat.categoryName : "Chưa phân loại")}</strong>
                        </div>

                        <div class="detail-type">
                            <span>Loại sách</span>
                            <span class="book-type ${isPhysical ? "physical" : "ebook"}">${isPhysical ? "SÁCH GIẤY" : "E-BOOK"}</span>
                            ${!isPhysical ? (isUnlocked ? `<span class="unlocked-ebook-badge ms-2">🔓 Đã mở khóa trọn bộ (${totalChapters} chương)</span>` : `<span class="badge bg-light text-dark border ms-2">Miễn phí Chương 1/${totalChapters}</span>`) : ""}
                        </div>

                        <div class="detail-availability">
                            <span>Tình trạng</span>
                            ${isPhysical
                                ? (stock > 0 ? `<strong class="stock-available">● Còn ${stock} cuốn</strong>` : `<strong class="stock-unavailable">● Hết hàng</strong>`)
                                : `<strong class="stock-available">● Có thể đặt mua</strong>`
                            }
                        </div>

                        <div class="detail-meta-grid">
                            <div class="detail-meta-box"><small>Nhà xuất bản</small><strong>${escapeHtml(book.publisher || "BookHub")}</strong></div>
                            <div class="detail-meta-box"><small>Số trang</small><strong>${book.pages ? `${book.pages} trang` : "Đang cập nhật"}</strong></div>
                            <div class="detail-meta-box"><small>Năm xuất bản</small><strong>${book.publishYear || "2026"}</strong></div>
                            <div class="detail-meta-box"><small>Đã bán</small><strong>${book.soldCount || 0} cuốn</strong></div>
                        </div>

                        <div class="detail-price">
                            <span>Giá bán</span>
                            <strong>${formatMoney(book.price)}</strong>
                        </div>

                        <div class="detail-description">
                            <h3>Giới thiệu sách</h3>
                            <p>${escapeHtml(book.description || "Thông tin giới thiệu đang được cập nhật.")}</p>
                        </div>

                        <div class="detail-actions d-flex flex-wrap gap-2">
                            ${!isPhysical ? (isUnlocked ? `
                                <button type="button" class="detail-add-button" id="openReaderBtn">📖 Đọc trọn bộ E-book (${totalChapters} chương)</button>
                            ` : `
                                <button type="button" class="detail-secondary-btn" id="openReaderBtn">📖 Đọc thử Chương 1 miễn phí</button>
                            `) : ""}

                            ${(!isUnlocked && !isPhysical) ? `
                                <button type="button" class="detail-instant-btn" id="buyUnlockDetailBtn">⚡ Mua mở khóa ngay</button>
                            ` : ""}

                            ${(!isPhysical || stock > 0) ? `
                                <button type="button" class="${!isPhysical && isUnlocked ? "detail-secondary-btn" : "detail-add-button"}" id="addToCartBtn"><span>＋</span> Thêm vào giỏ</button>
                            ` : `
                                <button type="button" class="detail-add-button" disabled>Sản phẩm đã hết hàng</button>
                            `}

                            <button type="button" class="detail-secondary-btn ${isFav ? "is-fav" : ""}" id="detailFavBtn">
                                ${isFav ? "♥ Đã thích" : "♡ Yêu thích"}
                            </button>
                            <a href="#/books" class="detail-back-button">← Quay lại</a>
                        </div>
                    </div>
                </div>

                <div class="reviews-section">
                    <h3 style="font-family:'Playfair Display',serif;">Đánh giá &amp; Bình luận (${reviews.length})</h3>

                    <div class="reviews-grid">
                        <div class="checkout-card">
                            <h5 class="mb-3">Viết nhận xét của bạn</h5>
                            ${user ? `
                                <form id="reviewForm">
                                    <div class="mb-3">
                                        <label class="form-label d-block">Chọn số sao</label>
                                        <div class="review-star-picker" id="starPicker">
                                            ${[1, 2, 3, 4, 5].map(n => `<button type="button" data-star="${n}" class="active">★</button>`).join("")}
                                        </div>
                                        <input type="hidden" id="reviewRatingInput" value="5" />
                                    </div>
                                    <div class="mb-3">
                                        <label class="form-label" for="reviewComment">Nội dung nhận xét</label>
                                        <textarea id="reviewComment" class="form-control" rows="3" placeholder="Chia sẻ cảm nhận về cuốn sách này..." required></textarea>
                                    </div>
                                    <button type="submit" class="btn btn-success">Gửi đánh giá</button>
                                </form>
                            ` : `
                                <p class="text-muted mb-3">Bạn cần đăng nhập để gửi đánh giá và bình luận.</p>
                                <a href="#/login" class="btn btn-success btn-sm">Đăng nhập ngay</a>
                            `}
                        </div>

                        <div>
                            ${reviews.length === 0 ? `
                                <div class="review-card text-muted">Chưa có đánh giá nào cho cuốn sách này. Hãy là người đầu tiên chia sẻ cảm nhận!</div>
                            ` : reviews.map(r => `
                                <div class="review-card">
                                    <div class="review-card-head">
                                        <strong>${escapeHtml(r.userName)}</strong>
                                        <small class="text-muted">${formatDateTime(r.createdAt)}</small>
                                    </div>
                                    <div class="mb-2">${renderStars(r.rating)}</div>
                                    <p class="mb-0">${escapeHtml(r.comment)}</p>
                                </div>
                            `).join("")}
                        </div>
                    </div>
                </div>
            </section>
        `;

        document.getElementById("addToCartBtn")?.addEventListener("click", () => handleAddToCart(book.bookId, 1, true));
        document.getElementById("openReaderBtn")?.addEventListener("click", () => openReader(book.bookId));
        document.getElementById("buyUnlockDetailBtn")?.addEventListener("click", () => buyAndUnlockEbook(book.bookId));
        document.getElementById("detailFavBtn")?.addEventListener("click", () => handleToggleFavorite(book.bookId, true));

        const picker = document.getElementById("starPicker");
        const ratingInput = document.getElementById("reviewRatingInput");
        if (picker && ratingInput) {
            picker.querySelectorAll("button").forEach(btn => {
                btn.addEventListener("click", () => {
                    const val = Number(btn.getAttribute("data-star"));
                    ratingInput.value = String(val);
                    picker.querySelectorAll("button").forEach(b => {
                        b.classList.toggle("active", Number(b.getAttribute("data-star")) <= val);
                    });
                });
            });
        }

        document.getElementById("reviewForm")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const comment = document.getElementById("reviewComment").value.trim();
            const ratingVal = Number(document.getElementById("reviewRatingInput").value) || 5;
            try {
                await BookHubAPI.addReview(book.bookId, ratingVal, comment);
                showToast("success", "Cảm ơn bạn đã gửi đánh giá!");
                render();
            } catch (err) {
                showToast("danger", err.message);
            }
        });
    }

    // =========================================================================
    // 5. GIỎ HÀNG (#/cart)
    // =========================================================================
    function renderCart(state) {
        setTitle("Giỏ hàng");
        const user = BookHubAPI.getCurrentUser();
        if (!user) {
            setFlash("info", "Vui lòng đăng nhập để xem giỏ hàng.");
            navigate("#/login");
            return;
        }

        const items = (state.cartItems || [])
            .map(ci => {
                const book = state.books.find(b => b.bookId === ci.bookId);
                return book ? { ...ci, book } : null;
            })
            .filter(Boolean);

        const total = items.reduce((sum, i) => sum + Number(i.book.price) * Number(i.quantity), 0);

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
                                                    <div class="text-muted small">${isPhysicalBook(item.book) ? `Còn ${item.book.stock} cuốn` : "E-book (không phí ship)"}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>${formatMoney(item.book.price)}</td>
                                        <td>
                                            ${isPhysicalBook(item.book) ? `
                                                <form class="d-flex gap-1 cart-update-form" data-book-id="${item.book.bookId}">
                                                    <input type="number" name="quantity" value="${item.quantity}" min="0" class="form-control form-control-sm" />
                                                    <button type="submit" class="btn btn-outline-primary btn-sm">Lưu</button>
                                                </form>
                                            ` : `<span class="badge bg-light text-dark border">1 bản (E-book)</span>`}
                                        </td>
                                        <td class="fw-bold">${formatMoney(item.book.price * item.quantity)}</td>
                                        <td><button type="button" class="btn btn-danger btn-sm cart-remove-btn" data-book-id="${item.book.bookId}">Xóa</button></td>
                                    </tr>
                                `).join("")}
                            </tbody>
                        </table>
                    </div>

                    <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-4">
                        <a href="#/books" class="btn btn-outline-secondary">Tiếp tục mua sắm</a>
                        <div class="text-end">
                            <h4>Tạm tính: <span class="text-success">${formatMoney(total)}</span></h4>
                            <small class="text-muted d-block mb-2">Dùng mã <strong>BOOKHUB10</strong>, <strong>BOOKHUB50K</strong> hoặc <strong>FREESHIP</strong> ở bước thanh toán</small>
                            <a href="#/checkout" class="btn btn-success btn-lg">Tiến hành đặt hàng →</a>
                        </div>
                    </div>
                `}
            </div>
        `;

        appEl.querySelectorAll(".cart-update-form").forEach(form => {
            form.addEventListener("submit", async (e) => {
                e.preventDefault();
                const bookId = Number(form.getAttribute("data-book-id"));
                const qty = Number(new FormData(form).get("quantity"));
                try {
                    await BookHubAPI.updateCartItem(bookId, qty);
                    showToast("success", qty <= 0 ? "Đã xóa sản phẩm khỏi giỏ." : "Đã cập nhật số lượng.");
                    render();
                } catch (err) {
                    showToast("danger", err.message);
                }
            });
        });

        appEl.querySelectorAll(".cart-remove-btn").forEach(btn => {
            btn.addEventListener("click", async () => {
                if (!confirm("Xóa sách này khỏi giỏ hàng?")) return;
                const bookId = Number(btn.getAttribute("data-book-id"));
                try {
                    await BookHubAPI.updateCartItem(bookId, 0);
                    showToast("info", "Đã xóa sách khỏi giỏ hàng.");
                    render();
                } catch (err) {
                    showToast("danger", err.message);
                }
            });
        });
    }

    // =========================================================================
    // 6. THANH TOÁN (#/checkout) — VOUCHER + COD / VIETQR
    // =========================================================================
    function renderInlineQrSvg() {
        return `
            <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="Mã VietQR minh họa">
                <rect width="120" height="120" fill="#ffffff"/>
                <rect x="8" y="8" width="32" height="32" fill="#26332b"/>
                <rect x="14" y="14" width="20" height="20" fill="#ffffff"/>
                <rect x="18" y="18" width="12" height="12" fill="#26332b"/>
                <rect x="80" y="8" width="32" height="32" fill="#26332b"/>
                <rect x="86" y="14" width="20" height="20" fill="#ffffff"/>
                <rect x="90" y="18" width="12" height="12" fill="#26332b"/>
                <rect x="8" y="80" width="32" height="32" fill="#26332b"/>
                <rect x="14" y="86" width="20" height="20" fill="#ffffff"/>
                <rect x="18" y="90" width="12" height="12" fill="#26332b"/>
                <rect x="48" y="12" width="6" height="6" fill="#26332b"/>
                <rect x="60" y="12" width="6" height="12" fill="#26332b"/>
                <rect x="48" y="28" width="12" height="6" fill="#26332b"/>
                <rect x="12" y="48" width="12" height="6" fill="#26332b"/>
                <rect x="30" y="54" width="12" height="6" fill="#26332b"/>
                <rect x="48" y="48" width="24" height="24" fill="#bd7655"/>
                <text x="60" y="64" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">B.</text>
                <rect x="80" y="48" width="12" height="6" fill="#26332b"/>
                <rect x="98" y="54" width="12" height="12" fill="#26332b"/>
                <rect x="48" y="82" width="12" height="6" fill="#26332b"/>
                <rect x="66" y="88" width="12" height="12" fill="#26332b"/>
                <rect x="86" y="82" width="12" height="6" fill="#26332b"/>
                <rect x="84" y="98" width="24" height="10" fill="#26332b"/>
            </svg>
        `;
    }

    function getVietQrUrl(amount, userId) {
        const cleanAmt = Math.max(0, Math.round(Number(amount) || 0));
        return `https://img.vietqr.io/image/MB-099988886868-compact2.png?amount=${cleanAmt}&addInfo=${encodeURIComponent("BOOKHUB " + userId)}&accountName=BOOKHUB%20STORE`;
    }

    function renderCheckout(state, params) {
        setTitle("Xác nhận đặt hàng");
        const user = BookHubAPI.getCurrentUser();
        if (!user) {
            setFlash("info", "Vui lòng đăng nhập để đặt hàng.");
            navigate("#/login");
            return;
        }

        const items = (state.cartItems || [])
            .map(ci => {
                const book = state.books.find(b => b.bookId === ci.bookId);
                return book ? { bookId: book.bookId, title: book.title, price: Number(book.price), quantity: Number(ci.quantity), bookType: book.bookType } : null;
            })
            .filter(Boolean);

        if (items.length === 0) {
            setFlash("info", "Giỏ hàng đang trống. Hãy chọn sách trước khi đặt hàng.");
            navigate("#/cart");
            return;
        }

        let selectedVoucher = "";
        const isEbookOnly = items.every(i => String(i.bookType || "").toLowerCase() === "ebook");
        const hasEbook = items.some(i => String(i.bookType || "").toLowerCase() === "ebook");
        const preferVietQR = (params && String(params.get("pay") || "").toLowerCase() === "vietqr") || isEbookOnly;
        let paymentMethod = preferVietQR ? "VietQR" : "COD";
        const defaultAddress = isEbookOnly ? "Giao bản E-book trực tuyến qua tài khoản BookHub" : (user.address || "");

        appEl.innerHTML = `
            <div class="container mt-5 mb-5" style="max-width:860px;">
                <h2 class="mb-4">Xác nhận đặt hàng</h2>
                ${consumeFlashHtml()}

                <div class="row g-4">
                    <div class="col-lg-7">
                        <form id="checkoutForm" class="checkout-card">
                            <div id="checkoutError" class="text-danger mb-3"></div>

                            <div class="mb-3">
                                <label class="form-label" for="shippingAddress">${isEbookOnly ? "Ghi chú nhận E-book (giao trực tuyến)" : "Địa chỉ nhận hàng"}</label>
                                <textarea id="shippingAddress" name="shippingAddress" class="form-control" rows="2" ${isEbookOnly ? "" : "required"}
                                          placeholder="${isEbookOnly ? "Giao bản E-book trực tuyến qua tài khoản BookHub" : "Nhập địa chỉ nhận hàng"}">${escapeHtml(defaultAddress)}</textarea>
                            </div>

                            <div class="mb-3">
                                <label class="form-label" for="voucherInput">Mã giảm giá</label>
                                <div class="input-group">
                                    <input id="voucherInput" type="text" class="form-control" placeholder="Nhập mã (vd: BOOKHUB10)" />
                                    <button type="button" class="btn btn-outline-success" id="applyVoucherBtn">Áp dụng</button>
                                </div>
                                <div id="voucherMsg" class="small mt-1"></div>
                                <div class="voucher-pills">
                                    ${Object.values(window.BOOKHUB_VOUCHERS).map(v => `
                                        <button type="button" class="voucher-pill" data-code="${v.code}" title="${escapeHtml(v.label)}">${v.code}</button>
                                    `).join("")}
                                </div>
                            </div>

                            <div class="mb-4">
                                <label class="form-label d-block">Phương thức thanh toán</label>
                                <div class="d-flex flex-wrap gap-2">
                                    ${!isEbookOnly ? `
                                        <label class="btn btn-outline-secondary flex-fill text-start">
                                            <input type="radio" name="paymentMethod" value="COD" ${paymentMethod === "COD" ? "checked" : ""} class="form-check-input me-2" />
                                            💵 Thanh toán khi nhận hàng (COD)
                                        </label>
                                    ` : ""}
                                    <label class="btn btn-outline-secondary flex-fill text-start">
                                        <input type="radio" name="paymentMethod" value="VietQR" ${paymentMethod === "VietQR" ? "checked" : ""} class="form-check-input me-2" />
                                        🏦 Chuyển khoản VietQR ${hasEbook ? "(Mở khóa ngay!)" : ""}
                                    </label>
                                </div>

                                <div id="vietqrSection" class="vietqr-box" style="display:${paymentMethod === "VietQR" ? "flex" : "none"};">
                                    <div id="vietqrImgWrap">
                                        <img id="vietqrImage" src="${getVietQrUrl(0, user.userId)}" alt="Mã VietQR chuyển khoản" />
                                        <div id="vietqrFallback" style="display:none;">${renderInlineQrSvg()}</div>
                                    </div>
                                    <div style="font-size:12px;">
                                        <div class="fw-bold mb-1">Quét mã VietQR chuyển khoản nhanh</div>
                                        <div>Ngân hàng: <strong>MB Bank</strong></div>
                                        <div>Số tài khoản: <strong>0999 8888 6868</strong></div>
                                        <div>Chủ TK: <strong>BOOKHUB STORE</strong></div>
                                        <div>Số tiền: <strong id="qrAmountText" class="text-success"></strong></div>
                                        <div>Nội dung: <strong>BOOKHUB ${escapeHtml(user.userId)}</strong></div>
                                        ${hasEbook ? `<div class="mt-2 p-2 rounded" style="background:#dff2e6;color:#1f5c3e;font-weight:700;">⚡ Thanh toán VietQR sẽ MỞ KHÓA ĐỌC TRỌN BỘ E-BOOK NGAY LẬP TỨC!</div>` : ""}
                                    </div>
                                </div>
                            </div>

                            <button type="submit" class="btn btn-success btn-lg">Xác nhận đặt hàng</button>
                            <a href="#/cart" class="btn btn-secondary btn-lg ms-2">Quay lại</a>
                        </form>
                    </div>

                    <div class="col-lg-5">
                        <div class="checkout-card">
                            <h5 class="mb-3">Tóm tắt đơn hàng</h5>
                            <div class="table-responsive mb-3">
                                <table class="table table-sm mb-0">
                                    <tbody>
                                        ${items.map(i => `
                                            <tr>
                                                <td>${escapeHtml(i.title)} <span class="text-muted">×${i.quantity}</span></td>
                                                <td class="text-end">${formatMoney(i.price * i.quantity)}</td>
                                            </tr>
                                        `).join("")}
                                    </tbody>
                                </table>
                            </div>
                            <div id="checkoutTotalsBox"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const totalsBox = document.getElementById("checkoutTotalsBox");
        const voucherInput = document.getElementById("voucherInput");
        const voucherMsg = document.getElementById("voucherMsg");
        const qrSection = document.getElementById("vietqrSection");
        const qrAmountText = document.getElementById("qrAmountText");
        const qrImage = document.getElementById("vietqrImage");
        const qrFallback = document.getElementById("vietqrFallback");

        if (qrImage && qrFallback) {
            qrImage.addEventListener("error", () => {
                qrImage.style.display = "none";
                qrFallback.style.display = "block";
            });
        }

        function updateTotalsUI() {
            const t = window.calculateBookHubTotals(items, selectedVoucher);
            if (selectedVoucher && t.voucherError) {
                voucherMsg.innerHTML = `<span class="text-danger">${escapeHtml(t.voucherError)}</span>`;
            } else if (t.appliedVoucher) {
                voucherMsg.innerHTML = `<span class="text-success">✓ Đã áp dụng mã <strong>${escapeHtml(t.appliedVoucher)}</strong></span>`;
            } else {
                voucherMsg.innerHTML = "";
            }
            totalsBox.innerHTML = `
                <div class="d-flex justify-content-between mb-2"><span>Tạm tính</span><strong>${formatMoney(t.subtotal)}</strong></div>
                <div class="d-flex justify-content-between mb-2"><span>Giảm giá</span><strong class="text-danger">-${formatMoney(t.discountAmount)}</strong></div>
                <div class="d-flex justify-content-between mb-2"><span>Phí vận chuyển</span><strong>${t.shippingFee === 0 ? "Miễn phí" : formatMoney(t.shippingFee)}</strong></div>
                <hr />
                <div class="d-flex justify-content-between align-items-center">
                    <strong>Tổng thanh toán</strong>
                    <strong class="text-success fs-5">${formatMoney(t.totalAmount)}</strong>
                </div>
            `;
            qrAmountText.textContent = formatMoney(t.totalAmount);
            if (qrImage) {
                qrImage.style.display = "block";
                if (qrFallback) qrFallback.style.display = "none";
                qrImage.src = getVietQrUrl(t.totalAmount, user.userId);
            }
            appEl.querySelectorAll(".voucher-pill").forEach(p => {
                p.classList.toggle("active", p.getAttribute("data-code") === t.appliedVoucher);
            });
        }

        updateTotalsUI();

        document.getElementById("applyVoucherBtn").addEventListener("click", () => {
            selectedVoucher = voucherInput.value.trim().toUpperCase();
            updateTotalsUI();
        });

        appEl.querySelectorAll(".voucher-pill").forEach(pill => {
            pill.addEventListener("click", () => {
                selectedVoucher = pill.getAttribute("data-code");
                voucherInput.value = selectedVoucher;
                updateTotalsUI();
                showToast("info", `Đã thử áp dụng mã ${selectedVoucher}`);
            });
        });

        appEl.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
            radio.addEventListener("change", () => {
                paymentMethod = radio.value;
                qrSection.style.display = paymentMethod === "VietQR" ? "flex" : "none";
            });
        });

        document.getElementById("checkoutForm").addEventListener("submit", async (e) => {
            e.preventDefault();
            const errEl = document.getElementById("checkoutError");
            const rawAddr = document.getElementById("shippingAddress").value.trim();
            const address = rawAddr || (isEbookOnly ? "Giao bản E-book trực tuyến qua tài khoản BookHub" : "");
            if (!address) {
                errEl.textContent = "Vui lòng nhập địa chỉ nhận hàng.";
                return;
            }
            try {
                const result = await BookHubAPI.checkout({
                    shippingAddress: address,
                    voucherCode: selectedVoucher,
                    paymentMethod
                });
                if (result.instantUnlocked) {
                    showToast("success", `🎉 Đã mở khóa trọn bộ E-book (Đơn #${result.orderId})!`);
                    setFlash("success", `Thanh toán VietQR thành công (#${result.orderId})! Toàn bộ các chương E-book đã được mở khóa — bấm "Đọc ngay trọn bộ" bên dưới!`);
                } else {
                    showToast("success", `Đặt hàng thành công (#${result.orderId})!`);
                    setFlash("success", `Đặt hàng thành công! Mã đơn hàng #${result.orderId}.`);
                }
                navigate(`#/order/${result.orderId}`);
            } catch (err) {
                errEl.textContent = err.message;
                showToast("danger", err.message);
            }
        });
    }

    // =========================================================================
    // 7. LỊCH SỬ & CHI TIẾT ĐƠN HÀNG (#/orders, #/order/:id)
    // =========================================================================
    function renderMyOrders(state) {
        setTitle("Lịch sử đơn hàng");
        const user = BookHubAPI.getCurrentUser();
        if (!user) {
            setFlash("info", "Vui lòng đăng nhập để xem lịch sử đơn hàng.");
            navigate("#/login");
            return;
        }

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
                                    <th>Mã đơn</th><th>Ngày đặt</th><th>Thanh toán</th><th>Địa chỉ nhận hàng</th><th>Tổng tiền</th><th>Trạng thái</th><th>Chi tiết</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${orders.map(o => `
                                    <tr>
                                        <td>#${o.orderId}</td>
                                        <td>${formatDateTime(o.orderDate)}</td>
                                        <td>${escapeHtml(o.paymentMethod || "COD")}</td>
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
        const user = BookHubAPI.getCurrentUser();
        if (!user) {
            setFlash("info", "Vui lòng đăng nhập để xem chi tiết đơn hàng.");
            navigate("#/login");
            return;
        }
        const order = state.orders.find(o => o.orderId === orderId);
        if (!order || (order.userId !== user.userId && user.role !== "Admin")) {
            setTitle("Không tìm thấy đơn hàng");
            appEl.innerHTML = `<div class="container mt-5 mb-5"><div class="alert alert-danger">Không tìm thấy đơn hàng.</div><a href="#/orders" class="btn btn-secondary">Quay lại</a></div>`;
            return;
        }
        setTitle(`Đơn hàng #${order.orderId}`);
        appEl.innerHTML = `
            <div class="container mt-5 mb-5">
                <h2 class="mb-4">Chi tiết đơn hàng #${order.orderId}</h2>
                ${consumeFlashHtml()}
                <div class="order-card mb-4">
                    <p><strong>Ngày đặt:</strong> ${formatDateTime(order.orderDate)}</p>
                    <p><strong>Phương thức thanh toán:</strong> ${escapeHtml(order.paymentMethod || "COD")}</p>
                    <p><strong>Địa chỉ nhận hàng:</strong> ${escapeHtml(order.shippingAddress)}</p>
                    <p><strong>Trạng thái:</strong> <span class="badge ${getStatusBadgeClass(order.status)}">${escapeHtml(order.status)}</span></p>
                    ${order.voucherCode ? `<p><strong>Mã giảm giá:</strong> <code>${escapeHtml(order.voucherCode)}</code> (-${formatMoney(order.discountAmount || 0)})</p>` : ""}
                    <p><strong>Phí vận chuyển:</strong> ${(order.shippingFee || 0) === 0 ? "Miễn phí" : formatMoney(order.shippingFee)}</p>
                    <p class="mb-0"><strong>Tổng thanh toán:</strong> <span class="fw-bold text-success fs-5">${formatMoney(order.totalAmount)}</span></p>
                </div>

                <h4 class="mb-3">Sản phẩm trong đơn hàng</h4>
                <div class="table-responsive mb-4">
                    <table class="table table-bordered align-middle">
                        <thead class="table-light"><tr><th>Sách</th><th>Đơn giá</th><th>SL</th><th>Thành tiền</th></tr></thead>
                        <tbody>
                            ${order.items.map(it => {
                                const b = state.books.find(x => x.bookId === it.bookId);
                                const unlocked = BookHubAPI.hasUnlockedBook(it.bookId);
                                return `<tr><td><strong>${escapeHtml(b ? b.title : `Sách #${it.bookId}`)}</strong><div class="text-muted small">${escapeHtml(b ? b.author : "")}</div>${unlocked ? `<button type="button" class="btn btn-success btn-sm mt-2 order-read-btn" data-read-id="${it.bookId}">📖 Đọc ngay trọn bộ</button>` : ""}</td><td>${formatMoney(it.unitPrice)}</td><td>${it.quantity}</td><td class="fw-bold">${formatMoney(it.unitPrice * it.quantity)}</td></tr>`;
                            }).join("")}
                        </tbody>
                    </table>
                </div>
                <div class="d-flex flex-wrap gap-2">
                    <a href="#/library" class="btn btn-success">📚 Mở Tủ E-book của tôi</a>
                    <a href="#/orders" class="btn btn-secondary">← Quay lại lịch sử đơn hàng</a>
                </div>
            </div>
        `;
        appEl.querySelectorAll(".order-read-btn").forEach(btn => {
            btn.addEventListener("click", () => openReader(Number(btn.getAttribute("data-read-id"))));
        });
    }

    // =========================================================================
    // 8. ĐĂNG NHẬP / ĐĂNG KÝ / HỒ SƠ
    // =========================================================================
    function renderLogin() {
        const existingUser = BookHubAPI.getCurrentUser();
        if (existingUser) {
            showToast("info", `Bạn đã đăng nhập tài khoản ${existingUser.fullName}.`);
            navigate("#/profile");
            return;
        }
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
                                        <input id="loginEmail" type="email" class="form-control" placeholder="Nhập email" required />
                                    </div>
                                    <div class="mb-4">
                                        <label for="loginPassword" class="form-label fw-semibold">Mật khẩu</label>
                                        <input id="loginPassword" type="password" class="form-control" placeholder="Nhập mật khẩu" required />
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

                                <p class="text-center mt-4 mb-0">Chưa có tài khoản? <a href="#/register" class="fw-semibold">Đăng ký ngay</a></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const emailEl = document.getElementById("loginEmail");
        const passEl = document.getElementById("loginPassword");
        document.getElementById("fillAdminBtn").addEventListener("click", () => { emailEl.value = "admin@bookhub.vn"; passEl.value = "123456"; });
        document.getElementById("fillMemberBtn").addEventListener("click", () => { emailEl.value = "nva@gmail.com"; passEl.value = "123456"; });

        document.getElementById("loginForm").addEventListener("submit", async (e) => {
            e.preventDefault();
            try {
                const user = await BookHubAPI.login(emailEl.value, passEl.value);
                showToast("success", `Chào mừng ${user.fullName}!`);
                navigate(user.role === "Admin" ? "#/admin/dashboard" : "#/");
            } catch (err) {
                document.getElementById("loginError").textContent = err.message;
            }
        });
    }

    function renderRegister() {
        const existingUser = BookHubAPI.getCurrentUser();
        if (existingUser) {
            showToast("info", `Bạn đã đăng nhập tài khoản ${existingUser.fullName}.`);
            navigate("#/profile");
            return;
        }
        setTitle("Đăng ký tài khoản");
        appEl.innerHTML = `
            <div class="container py-5">
                <div class="row justify-content-center">
                    <div class="col-md-7 col-lg-6">
                        <div class="card border-0 shadow-sm">
                            <div class="card-body p-4 p-md-5">
                                <h2 class="fw-bold text-center mb-2">Tạo tài khoản</h2>
                                <p class="text-muted text-center mb-4">Tham gia BookHub để khám phá thế giới sách</p>

                                <form id="registerForm">
                                    <div id="registerError" class="text-danger mb-3"></div>
                                    <div class="mb-3"><label class="form-label" for="rName">Họ và tên</label><input id="rName" class="form-control" required /></div>
                                    <div class="mb-3"><label class="form-label" for="rEmail">Email</label><input id="rEmail" type="email" class="form-control" required /></div>
                                    <div class="mb-3"><label class="form-label" for="rPass">Mật khẩu</label><input id="rPass" type="password" class="form-control" placeholder="Ít nhất 6 ký tự" required /></div>
                                    <div class="mb-3"><label class="form-label" for="rConfirm">Xác nhận mật khẩu</label><input id="rConfirm" type="password" class="form-control" required /></div>
                                    <div class="mb-3"><label class="form-label" for="rPhone">Số điện thoại</label><input id="rPhone" class="form-control" /></div>
                                    <div class="mb-4"><label class="form-label" for="rAddr">Địa chỉ</label><input id="rAddr" class="form-control" /></div>
                                    <button type="submit" class="btn btn-success w-100 py-2">Đăng ký</button>
                                </form>

                                <p class="text-center mt-4 mb-0">Đã có tài khoản? <a href="#/login" class="fw-semibold">Đăng nhập</a></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.getElementById("registerForm").addEventListener("submit", async (e) => {
            e.preventDefault();
            const errEl = document.getElementById("registerError");
            const password = document.getElementById("rPass").value;
            const confirmPass = document.getElementById("rConfirm").value;
            if (password.length < 6) { errEl.textContent = "Mật khẩu phải ít nhất 6 ký tự."; return; }
            if (password !== confirmPass) { errEl.textContent = "Mật khẩu xác nhận không khớp."; return; }
            try {
                await BookHubAPI.register({
                    fullName: document.getElementById("rName").value,
                    email: document.getElementById("rEmail").value,
                    password,
                    phone: document.getElementById("rPhone").value,
                    address: document.getElementById("rAddr").value
                });
                showToast("success", "Đăng ký tài khoản thành công!");
                navigate("#/");
            } catch (err) {
                errEl.textContent = err.message;
            }
        });
    }

    function renderProfile() {
        setTitle("Hồ sơ cá nhân");
        const user = BookHubAPI.getCurrentUser();
        if (!user) {
            setFlash("info", "Vui lòng đăng nhập để xem hồ sơ.");
            navigate("#/login");
            return;
        }
        appEl.innerHTML = `
            <div class="container mt-5 mb-5" style="max-width:650px;">
                <h2 class="mb-4">Hồ sơ cá nhân</h2>
                <form id="profileForm" class="checkout-card">
                    <div class="mb-3"><label class="form-label" for="pName">Họ tên</label><input id="pName" class="form-control" value="${escapeHtml(user.fullName)}" required /></div>
                    <div class="mb-3"><label class="form-label">Email</label><input class="form-control" value="${escapeHtml(user.email)}" readonly /></div>
                    <div class="mb-3"><label class="form-label" for="pPhone">Số điện thoại</label><input id="pPhone" class="form-control" value="${escapeHtml(user.phone || "")}" /></div>
                    <div class="mb-3"><label class="form-label" for="pAddr">Địa chỉ</label><textarea id="pAddr" class="form-control" rows="3">${escapeHtml(user.address || "")}</textarea></div>
                    <button type="submit" class="btn btn-primary">Lưu thay đổi</button>
                    <a href="#/" class="btn btn-secondary ms-2">Quay lại</a>
                </form>
            </div>
        `;
        document.getElementById("profileForm").addEventListener("submit", async (e) => {
            e.preventDefault();
            try {
                await BookHubAPI.updateProfile({
                    fullName: document.getElementById("pName").value,
                    phone: document.getElementById("pPhone").value,
                    address: document.getElementById("pAddr").value
                });
                showToast("success", "Đã cập nhật hồ sơ cá nhân!");
                render();
            } catch (err) {
                showToast("danger", err.message);
            }
        });
    }

    // =========================================================================
    // 9. ADMIN DASHBOARD & CRUD
    // =========================================================================
    function renderAdminNav(active) {
        const links = [
            { id: "dashboard", href: "#/admin/dashboard", label: "Dashboard" },
            { id: "books", href: "#/admin/books", label: "Quản lý sách" },
            { id: "categories", href: "#/admin/categories", label: "Quản lý danh mục" },
            { id: "orders", href: "#/admin/orders", label: "Quản lý đơn hàng" },
            { id: "users", href: "#/admin/users", label: "Quản lý khách hàng" }
        ];
        return `<div class="d-flex flex-wrap gap-2 mb-4">${links.map(l => `<a href="${l.href}" class="btn ${active === l.id ? "btn-success" : "btn-outline-secondary"} btn-sm">${l.label}</a>`).join("")}</div>`;
    }

    function checkAdmin() {
        const user = BookHubAPI.getCurrentUser();
        if (!user || user.role !== "Admin") {
            setTitle("Không có quyền truy cập");
            appEl.innerHTML = `
                <div class="container mt-5 mb-5" style="max-width:650px;">
                    <div class="alert alert-danger">
                        <h4 class="mb-2">Không có quyền truy cập</h4>
                        <p class="mb-3">Vui lòng đăng nhập tài khoản Quản trị viên (<code>admin@bookhub.vn</code> / <code>123456</code>).</p>
                        <a href="#/login" class="btn btn-success me-2">Đăng nhập Admin</a>
                        <a href="#/" class="btn btn-outline-secondary">Về trang chủ</a>
                    </div>
                </div>
            `;
            return false;
        }
        return true;
    }

    function renderAdminDashboard(state) {
        if (!checkAdmin()) return;
        setTitle("Admin Dashboard");

        const validOrders = state.orders.filter(o => o.status !== "Đã hủy");
        const revenue = validOrders.reduce((s, o) => s + Number(o.totalAmount || 0), 0);
        const lowStockBooks = state.books.filter(b => isPhysicalBook(b) && Number(b.stock || 0) <= 5);
        const totalStock = state.books.filter(isPhysicalBook).reduce((s, b) => s + Number(b.stock || 0), 0);

        const maxStatusCount = Math.max(1, ...ORDER_STATUSES.map(st => state.orders.filter(o => o.status === st).length));
        const maxCatCount = Math.max(1, ...state.categories.map(c => state.books.filter(b => b.categoryId === c.categoryId).length));
        const userMap = new Map(state.users.map(u => [u.userId, u]));
        const recentOrders = state.orders.slice().sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate)).slice(0, 5);

        appEl.innerHTML = `
            <div class="container mt-5 mb-5">
                <div class="d-flex flex-wrap justify-content-between align-items-center mb-2">
                    <h2>Dashboard quản trị BookHub</h2>
                    <span class="storage-mode-badge ${BookHubAPI.mode === "d1" ? "is-d1" : ""}">
                        ${BookHubAPI.mode === "d1" ? "☁️ Đang dùng Cloudflare D1 thật" : "💾 Đang dùng Demo cục bộ"}
                    </span>
                </div>
                ${renderAdminNav("dashboard")}
                ${consumeFlashHtml()}

                <div class="kpi-grid">
                    <div class="kpi-card">
                        <small>Tổng doanh thu</small>
                        <strong>${formatMoneyShort(revenue)}</strong>
                        <div class="kpi-sub">Từ ${validOrders.length} đơn hợp lệ</div>
                    </div>
                    <div class="kpi-card">
                        <small>Tổng đơn hàng</small>
                        <strong>${state.orders.length}</strong>
                        <div class="kpi-sub">${state.orders.filter(o => o.status === "Chờ xác nhận").length} đơn chờ xác nhận</div>
                    </div>
                    <div class="kpi-card">
                        <small>Đầu sách &amp; Tồn kho</small>
                        <strong>${state.books.length}</strong>
                        <div class="kpi-sub">${totalStock} cuốn sách giấy trong kho</div>
                    </div>
                    <div class="kpi-card">
                        <small>Khách hàng</small>
                        <strong>${state.users.length}</strong>
                        <div class="kpi-sub">${state.reviews.length} đánh giá độc giả</div>
                    </div>
                </div>

                <div class="charts-grid">
                    <div class="chart-card">
                        <h5>Đơn hàng theo trạng thái</h5>
                        ${ORDER_STATUSES.map(st => {
                            const cnt = state.orders.filter(o => o.status === st).length;
                            const pct = Math.round((cnt / maxStatusCount) * 100);
                            const color = st === "Hoàn thành" ? "#2d6a4f" : st === "Đang giao" ? "#3b6e8c" : st === "Đã hủy" ? "#b65d53" : "#d99b26";
                            return `
                                <div class="chart-row">
                                    <span>${escapeHtml(st)}</span>
                                    <div class="chart-bar-track"><div class="chart-bar-fill" style="width:${pct}%;background:${color};"></div></div>
                                    <strong class="text-end">${cnt}</strong>
                                </div>
                            `;
                        }).join("")}
                    </div>

                    <div class="chart-card">
                        <h5>Phân bố sách theo danh mục</h5>
                        ${state.categories.map(c => {
                            const cnt = state.books.filter(b => b.categoryId === c.categoryId).length;
                            const pct = Math.round((cnt / maxCatCount) * 100);
                            return `
                                <div class="chart-row">
                                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(c.categoryName)}</span>
                                    <div class="chart-bar-track"><div class="chart-bar-fill" style="width:${pct}%;"></div></div>
                                    <strong class="text-end">${cnt}</strong>
                                </div>
                            `;
                        }).join("")}
                    </div>
                </div>

                ${lowStockBooks.length ? `
                    <div class="alert alert-danger mb-4">
                        <strong>⚠ Cảnh báo sắp hết kho (${lowStockBooks.length} sách giấy ≤ 5 cuốn):</strong>
                        ${lowStockBooks.map(b => `<a href="#/admin/books/edit/${b.bookId}" class="ms-2 fw-bold alert-link">${escapeHtml(b.title)} (còn ${b.stock})</a>`).join(" · ")}
                    </div>
                ` : ""}

                <div class="chart-card">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <h5 class="mb-0">Đơn hàng gần đây</h5>
                        <a href="#/admin/orders" class="btn btn-outline-secondary btn-sm">Xem tất cả</a>
                    </div>
                    <div class="table-responsive">
                        <table class="table table-sm mb-0">
                            <thead><tr><th>Mã đơn</th><th>Khách</th><th>Ngày</th><th>Tổng</th><th>Trạng thái</th><th></th></tr></thead>
                            <tbody>
                                ${recentOrders.map(o => `
                                    <tr>
                                        <td>#${o.orderId}</td>
                                        <td>${escapeHtml(userMap.get(o.userId)?.fullName || `User #${o.userId}`)}</td>
                                        <td>${formatDateTime(o.orderDate)}</td>
                                        <td class="fw-bold text-success">${formatMoney(o.totalAmount)}</td>
                                        <td><span class="badge ${getStatusBadgeClass(o.status)}">${escapeHtml(o.status)}</span></td>
                                        <td><a href="#/admin/orders/${o.orderId}" class="btn btn-primary btn-sm">Chi tiết</a></td>
                                    </tr>
                                `).join("")}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
    }

    function renderAdminBooks(state) {
        if (!checkAdmin()) return;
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
                        <thead class="table-dark"><tr><th>ID</th><th>Tên sách</th><th>Tác giả</th><th>Danh mục</th><th>Loại</th><th>Giá</th><th>Tồn kho</th><th>Thao tác</th></tr></thead>
                        <tbody>
                            ${state.books.map(b => `
                                <tr>
                                    <td>${b.bookId}</td>
                                    <td>${escapeHtml(b.title)}</td>
                                    <td>${escapeHtml(b.author)}</td>
                                    <td>${escapeHtml(catMap.get(b.categoryId) || "—")}</td>
                                    <td>${isPhysicalBook(b) ? "Sách giấy" : "E-book"}</td>
                                    <td>${formatMoney(b.price)}</td>
                                    <td>${isPhysicalBook(b) ? b.stock : "—"}</td>
                                    <td class="text-nowrap">
                                        <a href="#/admin/books/edit/${b.bookId}" class="btn btn-warning btn-sm">Sửa</a>
                                        <button type="button" class="btn btn-danger btn-sm admin-del-book" data-id="${b.bookId}">Xóa</button>
                                    </td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
        appEl.querySelectorAll(".admin-del-book").forEach(btn => {
            btn.addEventListener("click", async () => {
                if (!confirm("Xóa sách này?")) return;
                try {
                    await BookHubAPI.deleteBook(Number(btn.getAttribute("data-id")));
                    showToast("success", "Đã xóa sách.");
                    render();
                } catch (err) {
                    showToast("danger", err.message);
                }
            });
        });
    }

    function renderAdminBookForm(state, editBookId) {
        if (!checkAdmin()) return;
        const editing = editBookId != null ? state.books.find(b => b.bookId === editBookId) : null;
        setTitle(editing ? "Sửa sách" : "Thêm sách mới");
        const book = editing || { title: "", author: "", description: "", price: 100000, bookType: "Physical", stock: 10, imageUrl: "", categoryId: state.categories[0]?.categoryId || 1, publisher: "", pages: "", publishYear: 2026, featured: false, badge: "", sampleChapters: [{ title: "Chương 1: Giới thiệu (Miễn phí)", content: "" }, { title: "Chương 2: Nội dung chính", content: "" }] };
        const initialChapters = Array.isArray(book.sampleChapters) && book.sampleChapters.length
            ? book.sampleChapters.map(c => ({ title: c.title || "", content: c.content || c.preview || "" }))
            : [{ title: "Chương 1: Giới thiệu", content: "" }];

        appEl.innerHTML = `
            <div class="container py-5" style="max-width:780px;">
                <h2 class="mb-4">${editing ? "Chỉnh sửa sách" : "Thêm sách mới"}</h2>
                <form id="adminBookForm" class="checkout-card">
                    <div class="mb-3"><label class="form-label">Tên sách</label><input name="title" class="form-control" value="${escapeHtml(book.title)}" required /></div>
                    <div class="mb-3"><label class="form-label">Tác giả</label><input name="author" class="form-control" value="${escapeHtml(book.author)}" required /></div>
                    <div class="mb-3"><label class="form-label">Mô tả</label><textarea name="description" class="form-control" rows="3">${escapeHtml(book.description || "")}</textarea></div>
                    <div class="row">
                        <div class="col-md-6 mb-3"><label class="form-label">Giá bán (VNĐ)</label><input name="price" type="number" min="0" step="1000" class="form-control" value="${Number(book.price) || 0}" required /></div>
                        <div class="col-md-6 mb-3"><label class="form-label">Loại sách</label><select id="bookType" name="bookType" class="form-select"><option value="Physical" ${isPhysicalBook(book) ? "selected" : ""}>Sách giấy</option><option value="Ebook" ${!isPhysicalBook(book) ? "selected" : ""}>E-book</option></select></div>
                    </div>
                    <div class="mb-3" id="stockGroup"><label class="form-label">Số lượng tồn kho</label><input id="stockInput" name="stock" type="number" min="0" class="form-control" value="${Number(book.stock) || 0}" /></div>
                    <div class="row">
                        <div class="col-md-4 mb-3"><label class="form-label">NXB</label><input name="publisher" class="form-control" value="${escapeHtml(book.publisher || "")}" /></div>
                        <div class="col-md-4 mb-3"><label class="form-label">Số trang</label><input name="pages" type="number" min="1" class="form-control" value="${escapeHtml(book.pages || "")}" /></div>
                        <div class="col-md-4 mb-3"><label class="form-label">Năm XB</label><input name="publishYear" type="number" class="form-control" value="${escapeHtml(book.publishYear || "")}" /></div>
                    </div>
                    <div class="mb-3"><label class="form-label">Link ảnh bìa</label><input name="imageUrl" class="form-control" value="${escapeHtml(book.imageUrl || "")}" /></div>
                    <div class="row">
                        <div class="col-md-6 mb-3"><label class="form-label">Danh mục</label><select name="categoryId" class="form-select" required>${state.categories.map(c => `<option value="${c.categoryId}" ${Number(book.categoryId) === c.categoryId ? "selected" : ""}>${escapeHtml(c.categoryName)}</option>`).join("")}</select></div>
                        <div class="col-md-6 mb-3"><label class="form-label">Nhãn nổi bật</label><input name="badge" class="form-control" placeholder="BÁN CHẠY, MỚI..." value="${escapeHtml(book.badge || "")}" /></div>
                    </div>
                    <div class="form-check mb-3"><input type="checkbox" id="bfFeatured" name="featured" class="form-check-input" ${book.featured ? "checked" : ""} /><label class="form-check-label" for="bfFeatured">Hiển thị ở mục Sách nổi bật trang chủ</label></div>

                    <div class="chapter-editor-wrap mb-4">
                        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                            <div>
                                <h5 class="mb-0" style="font-family:'Playfair Display',serif;">Nội dung các chương E-book</h5>
                                <small class="text-muted">Chương 1 luôn mở miễn phí để đọc thử · Từ Chương 2 trở đi tự động khóa Paywall (mở khóa ngay khi mua qua VietQR).</small>
                            </div>
                            <button type="button" class="btn btn-outline-success btn-sm" id="addChapterEditorBtn">+ Thêm chương</button>
                        </div>
                        <div id="chapterEditorList"></div>
                    </div>

                    <button type="submit" class="btn btn-success px-4">Lưu sách &amp; chương E-book</button>
                    <a href="#/admin/books" class="btn btn-outline-secondary px-4 ms-2">Quay lại</a>
                </form>
            </div>
        `;

        const bt = document.getElementById("bookType"), sg = document.getElementById("stockGroup"), si = document.getElementById("stockInput");
        const sync = () => { const p = bt.value === "Physical"; sg.style.display = p ? "block" : "none"; si.disabled = !p; if (!p) si.value = ""; };
        bt.addEventListener("change", sync);
        sync();

        const chapterListEl = document.getElementById("chapterEditorList");
        let editorChapters = initialChapters.map(c => ({ ...c }));

        function renderChapterEditor() {
            chapterListEl.innerHTML = editorChapters.map((ch, idx) => `
                <div class="chapter-editor-item" data-idx="${idx}">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <strong class="small">${idx === 0 ? "★ Chương 1 (Miễn phí đọc thử)" : `🔒 Chương ${idx + 1} (Khóa Paywall)`}</strong>
                        ${editorChapters.length > 1 ? `<button type="button" class="btn btn-outline-danger btn-sm py-0 px-2 remove-ch-btn" data-idx="${idx}">Xóa</button>` : ""}
                    </div>
                    <input type="text" class="form-control form-control-sm mb-2 ch-title-input" data-idx="${idx}" value="${escapeHtml(ch.title)}" placeholder="Tiêu đề chương" />
                    <textarea class="form-control form-control-sm ch-content-input" data-idx="${idx}" rows="4" placeholder="Nhập nội dung chương (có thể cách đoạn bằng dòng trống)...">${escapeHtml(ch.content)}</textarea>
                </div>
            `).join("");

            chapterListEl.querySelectorAll(".ch-title-input").forEach(inp => {
                inp.addEventListener("input", () => { editorChapters[Number(inp.dataset.idx)].title = inp.value; });
            });
            chapterListEl.querySelectorAll(".ch-content-input").forEach(ta => {
                ta.addEventListener("input", () => { editorChapters[Number(ta.dataset.idx)].content = ta.value; });
            });
            chapterListEl.querySelectorAll(".remove-ch-btn").forEach(btn => {
                btn.addEventListener("click", () => {
                    editorChapters.splice(Number(btn.dataset.idx), 1);
                    renderChapterEditor();
                });
            });
        }
        renderChapterEditor();

        document.getElementById("addChapterEditorBtn").addEventListener("click", () => {
            editorChapters.push({ title: `Chương ${editorChapters.length + 1}: Tiêu đề mới`, content: "" });
            renderChapterEditor();
        });

        document.getElementById("adminBookForm").addEventListener("submit", async (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const bookType = fd.get("bookType").toString();
            const cleanedChapters = editorChapters
                .map((c, i) => ({ title: String(c.title || `Chương ${i + 1}`).trim(), content: String(c.content || "").trim() }))
                .filter(c => c.title || c.content);
            try {
                await BookHubAPI.saveBook({
                    title: fd.get("title").toString().trim(),
                    author: fd.get("author").toString().trim(),
                    description: fd.get("description").toString().trim(),
                    price: Number(fd.get("price")),
                    bookType,
                    stock: bookType === "Physical" ? Math.max(0, Number(fd.get("stock")) || 0) : 0,
                    publisher: fd.get("publisher").toString().trim(),
                    pages: fd.get("pages") ? Number(fd.get("pages")) : null,
                    publishYear: fd.get("publishYear") ? Number(fd.get("publishYear")) : null,
                    imageUrl: fd.get("imageUrl").toString().trim(),
                    categoryId: Number(fd.get("categoryId")),
                    badge: fd.get("badge").toString().trim(),
                    featured: document.getElementById("bfFeatured").checked,
                    sampleChapters: cleanedChapters
                }, editBookId);
                showToast("success", editing ? "Đã cập nhật sách!" : "Đã thêm sách mới!");
                navigate("#/admin/books");
            } catch (err) {
                showToast("danger", err.message);
            }
        });
    }

    function renderAdminCategories(state) {
        if (!checkAdmin()) return;
        setTitle("Quản lý danh mục");
        appEl.innerHTML = `
            <div class="container mt-5 mb-5">
                <h2>Quản lý danh mục sách</h2>
                ${renderAdminNav("categories")}
                <a href="#/admin/categories/create" class="btn btn-primary mb-3">+ Thêm danh mục</a>
                <div class="table-responsive">
                    <table class="table table-bordered table-striped">
                        <thead><tr><th>Mã</th><th>Tên danh mục</th><th>Mô tả</th><th>Số sách</th><th>Thao tác</th></tr></thead>
                        <tbody>
                            ${state.categories.map(c => `
                                <tr>
                                    <td>${c.categoryId}</td>
                                    <td>${escapeHtml(c.categoryName)}</td>
                                    <td>${escapeHtml(c.description || "")}</td>
                                    <td>${state.books.filter(b => b.categoryId === c.categoryId).length}</td>
                                    <td class="text-nowrap">
                                        <a href="#/admin/categories/edit/${c.categoryId}" class="btn btn-warning btn-sm">Sửa</a>
                                        <button type="button" class="btn btn-danger btn-sm admin-del-cat" data-id="${c.categoryId}">Xóa</button>
                                    </td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
        appEl.querySelectorAll(".admin-del-cat").forEach(btn => {
            btn.addEventListener("click", async () => {
                if (!confirm("Bạn có chắc muốn xóa danh mục này?")) return;
                try {
                    await BookHubAPI.deleteCategory(Number(btn.getAttribute("data-id")));
                    showToast("success", "Đã xóa danh mục.");
                    render();
                } catch (err) {
                    showToast("danger", err.message);
                }
            });
        });
    }

    function renderAdminCategoryForm(state, editCatId) {
        if (!checkAdmin()) return;
        const editing = editCatId != null ? state.categories.find(c => c.categoryId === editCatId) : null;
        setTitle(editing ? "Sửa danh mục" : "Thêm danh mục");
        const cat = editing || { categoryName: "", description: "" };
        appEl.innerHTML = `
            <div class="container mt-5 mb-5" style="max-width:650px;">
                <h2 class="mb-4">${editing ? "Chỉnh sửa danh mục" : "Thêm danh mục mới"}</h2>
                <form id="adminCatForm" class="checkout-card">
                    <div class="mb-3"><label class="form-label">Tên danh mục</label><input name="categoryName" class="form-control" value="${escapeHtml(cat.categoryName)}" required /></div>
                    <div class="mb-3"><label class="form-label">Mô tả</label><textarea name="description" class="form-control" rows="3">${escapeHtml(cat.description || "")}</textarea></div>
                    <button type="submit" class="btn btn-success">Lưu danh mục</button>
                    <a href="#/admin/categories" class="btn btn-secondary ms-2">Quay lại</a>
                </form>
            </div>
        `;
        document.getElementById("adminCatForm").addEventListener("submit", async (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            try {
                await BookHubAPI.saveCategory({ categoryName: fd.get("categoryName").toString().trim(), description: fd.get("description").toString().trim() }, editCatId);
                showToast("success", "Đã lưu danh mục!");
                navigate("#/admin/categories");
            } catch (err) {
                showToast("danger", err.message);
            }
        });
    }

    function renderAdminOrders(state) {
        if (!checkAdmin()) return;
        setTitle("Quản lý đơn hàng");
        const userMap = new Map(state.users.map(u => [u.userId, u]));
        const orders = state.orders.slice().sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
        appEl.innerHTML = `
            <div class="container mt-5 mb-5">
                <h2>Quản lý đơn hàng</h2>
                ${renderAdminNav("orders")}
                <div class="table-responsive">
                    <table class="table table-bordered table-hover align-middle">
                        <thead class="table-light"><tr><th>Mã đơn</th><th>Khách hàng</th><th>Ngày đặt</th><th>Thanh toán</th><th>Tổng tiền</th><th>Trạng thái</th><th>Chi tiết</th></tr></thead>
                        <tbody>
                            ${orders.map(o => `
                                <tr>
                                    <td>#${o.orderId}</td>
                                    <td>${escapeHtml(userMap.get(o.userId)?.fullName || `User #${o.userId}`)}</td>
                                    <td>${formatDateTime(o.orderDate)}</td>
                                    <td>${escapeHtml(o.paymentMethod || "COD")}</td>
                                    <td class="fw-bold text-success">${formatMoney(o.totalAmount)}</td>
                                    <td><span class="badge ${getStatusBadgeClass(o.status)}">${escapeHtml(o.status)}</span></td>
                                    <td><a href="#/admin/orders/${o.orderId}" class="btn btn-primary btn-sm">Xem chi tiết</a></td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

    function renderAdminOrderDetail(state, orderId) {
        if (!checkAdmin()) return;
        const order = state.orders.find(o => o.orderId === orderId);
        if (!order) { navigate("#/admin/orders"); return; }
        const buyer = state.users.find(u => u.userId === order.userId);
        setTitle(`Chi tiết đơn #${order.orderId}`);
        appEl.innerHTML = `
            <div class="container mt-5 mb-5">
                <h2>Chi tiết đơn hàng #${order.orderId}</h2>
                ${renderAdminNav("orders")}
                <div class="card mb-4">
                    <div class="card-header fw-bold">Thông tin khách hàng</div>
                    <div class="card-body">
                        <p><strong>Họ tên:</strong> ${escapeHtml(buyer?.fullName || "N/A")}</p>
                        <p><strong>Email:</strong> ${escapeHtml(buyer?.email || "N/A")}</p>
                        <p><strong>Địa chỉ nhận hàng:</strong> ${escapeHtml(order.shippingAddress)}</p>
                        <p><strong>Thanh toán:</strong> ${escapeHtml(order.paymentMethod || "COD")}</p>
                        <p><strong>Tổng tiền:</strong> ${formatMoney(order.totalAmount)}</p>
                        <p class="mb-0"><strong>Trạng thái hiện tại:</strong> <span class="badge ${getStatusBadgeClass(order.status)}">${escapeHtml(order.status)}</span></p>
                    </div>
                </div>
                <div class="table-responsive mb-4">
                    <table class="table table-bordered align-middle">
                        <thead class="table-light"><tr><th>Sách</th><th>Đơn giá</th><th>SL</th><th>Thành tiền</th></tr></thead>
                        <tbody>
                            ${order.items.map(it => {
                                const b = state.books.find(x => x.bookId === it.bookId);
                                return `<tr><td>${escapeHtml(b?.title || `Sách #${it.bookId}`)}</td><td>${formatMoney(it.unitPrice)}</td><td>${it.quantity}</td><td class="fw-bold">${formatMoney(it.unitPrice * it.quantity)}</td></tr>`;
                            }).join("")}
                        </tbody>
                    </table>
                </div>
                <div class="card">
                    <div class="card-header fw-bold">Cập nhật trạng thái đơn hàng</div>
                    <div class="card-body">
                        <form id="orderStatusForm">
                            <div class="mb-3">
                                <select name="status" class="form-select">${ORDER_STATUSES.map(st => `<option value="${st}" ${order.status === st ? "selected" : ""}>${st}</option>`).join("")}</select>
                            </div>
                            <button type="submit" class="btn btn-success">Lưu trạng thái</button>
                            <a href="#/admin/orders" class="btn btn-secondary ms-2">Quay lại</a>
                        </form>
                    </div>
                </div>
            </div>
        `;
        document.getElementById("orderStatusForm").addEventListener("submit", async (e) => {
            e.preventDefault();
            const st = new FormData(e.target).get("status").toString();
            try {
                const restored = await BookHubAPI.updateOrderStatus(orderId, st);
                showToast("success", `Đã cập nhật sang "${st}".${restored > 0 ? ` Hoàn ${restored} cuốn về kho.` : ""}`);
                render();
            } catch (err) {
                showToast("danger", err.message);
            }
        });
    }

    function renderAdminUsers(state, params) {
        if (!checkAdmin()) return;
        setTitle("Quản lý khách hàng");
        const q = (params.get("q") || "").trim();
        let users = state.users.slice();
        if (q) {
            const ql = q.toLowerCase();
            users = users.filter(u => (u.fullName || "").toLowerCase().includes(ql) || (u.email || "").toLowerCase().includes(ql) || (u.phone || "").toLowerCase().includes(ql));
        }
        appEl.innerHTML = `
            <div class="container mt-5 mb-5">
                <h2>Quản lý khách hàng</h2>
                ${renderAdminNav("users")}
                <form id="adminUserSearchForm" class="mb-4">
                    <div class="input-group">
                        <input name="q" value="${escapeHtml(q)}" class="form-control" placeholder="Tìm theo tên, email hoặc số điện thoại" />
                        <button type="submit" class="btn btn-primary">Tìm kiếm</button>
                        <a href="#/admin/users" class="btn btn-secondary">Làm mới</a>
                    </div>
                </form>
                <div class="table-responsive">
                    <table class="table table-bordered table-striped align-middle">
                        <thead class="table-dark"><tr><th>Mã</th><th>Họ tên</th><th>Email</th><th>Vai trò</th><th>SĐT</th><th>Địa chỉ</th><th>Số đơn</th><th>Ngày ĐK</th></tr></thead>
                        <tbody>
                            ${users.map(u => `
                                <tr>
                                    <td>${u.userId}</td>
                                    <td>${escapeHtml(u.fullName)}</td>
                                    <td>${escapeHtml(u.email)}</td>
                                    <td><span class="badge ${u.role === "Admin" ? "bg-success" : "bg-secondary"}">${escapeHtml(u.role)}</span></td>
                                    <td>${escapeHtml(u.phone || "—")}</td>
                                    <td>${escapeHtml(u.address || "—")}</td>
                                    <td>${state.orders.filter(o => o.userId === u.userId).length}</td>
                                    <td>${formatDateOnly(u.createdAt)}</td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
        document.getElementById("adminUserSearchForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const v = (new FormData(e.target).get("q") || "").toString().trim();
            navigate("#/admin/users" + (v ? `?q=${encodeURIComponent(v)}` : ""));
        });
    }

    // =========================================================================
    // ROUTER & BOOTSTRAP
    // =========================================================================
    function render() {
        const { path, params } = parseHash();
        closeAccountMenus();
        closeCartDrawer();
        closeReader();
        const state = updateHeader(path);
        if (!state) return;

        let m;
        if (path === "/" || path === "") renderHome(state);
        else if (path === "/books") renderBooks(state, params);
        else if (path === "/favorites") renderFavorites(state);
        else if (path === "/library") renderLibrary(state);
        else if ((m = path.match(/^\/book\/(\d+)$/))) renderBookDetail(state, Number(m[1]));
        else if (path === "/cart") renderCart(state);
        else if (path === "/checkout") renderCheckout(state, params);
        else if (path === "/orders") renderMyOrders(state);
        else if ((m = path.match(/^\/order\/(\d+)$/))) renderOrderDetail(state, Number(m[1]));
        else if (path === "/login") renderLogin();
        else if (path === "/register") renderRegister();
        else if (path === "/profile") renderProfile();
        else if (path === "/admin/dashboard" || path === "/admin") renderAdminDashboard(state);
        else if (path === "/admin/books") renderAdminBooks(state);
        else if (path === "/admin/books/create") renderAdminBookForm(state, null);
        else if ((m = path.match(/^\/admin\/books\/edit\/(\d+)$/))) renderAdminBookForm(state, Number(m[1]));
        else if (path === "/admin/categories") renderAdminCategories(state);
        else if (path === "/admin/categories/create") renderAdminCategoryForm(state, null);
        else if ((m = path.match(/^\/admin\/categories\/edit\/(\d+)$/))) renderAdminCategoryForm(state, Number(m[1]));
        else if (path === "/admin/orders") renderAdminOrders(state);
        else if ((m = path.match(/^\/admin\/orders\/(\d+)$/))) renderAdminOrderDetail(state, Number(m[1]));
        else if (path === "/admin/users") renderAdminUsers(state, params);
        else renderHome(state);

        window.scrollTo({ top: 0, behavior: "instant" });
    }

    // Bind global UI events
    headerSearchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = (headerSearchInput.value || "").trim();
        navigate("#/books" + (q ? `?q=${encodeURIComponent(q)}` : ""));
    });

    openCartDrawerBtn.addEventListener("click", openCartDrawer);
    closeCartDrawerBtn.addEventListener("click", closeCartDrawer);
    cartDrawerBackdrop.addEventListener("click", closeCartDrawer);

    closeReaderBtn.addEventListener("click", closeReader);
    readerModalBackdrop.addEventListener("click", closeReader);
    readerFontMinus.addEventListener("click", () => { readerState.fontSize = Math.max(14, readerState.fontSize - 1); renderReaderBody(); });
    readerFontPlus.addEventListener("click", () => { readerState.fontSize = Math.min(24, readerState.fontSize + 1); renderReaderBody(); });
    readerFontFamilyBtn.addEventListener("click", () => { readerState.font = readerState.font === "serif" ? "sans" : "serif"; renderReaderBody(); });
    readerModal.querySelectorAll(".reader-theme-btn").forEach(btn => {
        btn.addEventListener("click", () => { readerState.theme = btn.getAttribute("data-theme"); renderReaderBody(); });
    });

    resetDemoBtn?.addEventListener("click", async (e) => {
        e.preventDefault();
        if (!confirm("Khôi phục dữ liệu mẫu cục bộ về ban đầu?")) return;
        try {
            await BookHubAPI.resetDemo();
            showToast("success", "Đã khôi phục dữ liệu mẫu BookHub.");
            navigate("#/");
        } catch (err) {
            showToast("info", err.message);
        }
    });

    document.addEventListener("click", (e) => {
        document.querySelectorAll("details.account-menu[open]").forEach(menu => {
            if (!menu.contains(e.target)) menu.removeAttribute("open");
        });
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeCartDrawer();
            closeReader();
        }
    });

    window.addEventListener("hashchange", render);

    (async () => {
        await BookHubAPI.init();
        render();
    })();
})();
