(function () {
    const STORAGE_KEY = "bookhub_static_v1";

    const BOOKHUB_SEED = {
        categories: [
            {
                categoryId: 1,
                categoryName: "Tiểu Thuyết",
                description: "Những cuốn truyện và tiểu thuyết văn học"
            },
            {
                categoryId: 2,
                categoryName: "Kinh Tế",
                description: "Những cuốn sách về kinh doanh, tài chính và kinh tế"
            },
            {
                categoryId: 3,
                categoryName: "Công Nghệ",
                description: "Lập trình, máy tính và trí tuệ nhân tạo"
            },
            {
                categoryId: 4,
                categoryName: "Phát Triển Bản Thân",
                description: "Kỹ năng, tư duy và phát triển bản thân"
            }
        ],
        books: [
            {
                bookId: 1,
                title: "Thép Đã Tôi Thế Đấy",
                author: "Nikolai Alekseyevich Ostrovsky",
                description: "Tác phẩm kể về cuộc đời gian khổ nhưng kiên cường của Pavel Korchagin (Pavka) — từ một cậu bé làm thuê trở thành chiến sĩ Hồng quân quả cảm, luôn sẵn sàng hi sinh tình yêu cá nhân vì lý tưởng cách mạng và hết lòng phụng sự Tổ quốc; dù về sau bị bại liệt, mù lòa do thương tật và bệnh tật, anh vẫn vượt lên số phận bằng nghị lực phi thường để trở thành một nhà văn, tiếp tục cống hiến trọn đời cho nhân dân.",
                price: 1000000,
                stock: 0,
                imageUrl: "https://cdn.thichdocsach.net/2026/04/05102043/review-thep-da-toi-the-day-body-2.jpg",
                categoryId: 1,
                bookType: "Ebook",
                featured: false,
                createdAt: "2026-11-28T01:12:58"
            },
            {
                bookId: 2,
                title: "Kinh Tế Học",
                author: "Paul A. Samuelson & William D. Nordhaus",
                description: "Giới thiệu toàn diện về nguyên lý kinh tế học vi mô và vĩ mô, nền tảng vững chắc cho sinh viên và người làm kinh doanh.",
                price: 799000,
                stock: 9,
                imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwKpXBQVdhJgj_uZXwOZYOIYNp9mcl9w_BWSpdAJT0Yg2kFO_4ozk6aIU&s=10",
                categoryId: 2,
                bookType: "Physical",
                featured: false,
                createdAt: "2026-11-28T01:15:14"
            },
            {
                bookId: 3,
                title: "Atomic Habits",
                author: "James Clear",
                description: "Thay đổi tí hon, hiệu quả bất ngờ. Cuốn sách thực tiễn giúp bạn xây dựng thói quen tốt và loại bỏ thói quen xấu mỗi ngày.",
                price: 129000,
                stock: 25,
                imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=85",
                categoryId: 4,
                bookType: "Physical",
                featured: true,
                badge: "BÁN CHẠY",
                createdAt: "2026-11-28T08:00:00"
            },
            {
                bookId: 4,
                title: "Tư duy nhanh và chậm",
                author: "Daniel Kahneman",
                description: "Công trình kinh điển về tâm lý học hành vi, giải thích hai hệ thống tư duy chi phối mọi quyết định trong cuộc sống.",
                price: 159000,
                stock: 18,
                imageUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=85",
                categoryId: 4,
                bookType: "Physical",
                featured: true,
                createdAt: "2026-11-28T08:10:00"
            },
            {
                bookId: 5,
                title: "Thế giới lập trình",
                author: "BookHub Collection",
                description: "Tuyển tập kiến thức nền tảng về thuật toán, cấu trúc dữ liệu, phát triển web và trí tuệ nhân tạo cho người mới bắt đầu.",
                price: 189000,
                stock: 0,
                imageUrl: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=700&q=85",
                categoryId: 3,
                bookType: "Ebook",
                featured: true,
                createdAt: "2026-11-28T08:20:00"
            },
            {
                bookId: 6,
                title: "Cha giàu cha nghèo",
                author: "Robert T. Kiyosaki",
                description: "Bài học về tư duy tài chính cá nhân, sự khác biệt giữa tài sản và tiêu sản giúp bạn làm chủ đồng tiền bền vững.",
                price: 119000,
                stock: 15,
                imageUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=700&q=85",
                categoryId: 2,
                bookType: "Physical",
                featured: true,
                createdAt: "2026-11-28T08:30:00"
            }
        ],
        users: [
            {
                userId: 1,
                fullName: "BookHub Admin",
                email: "admin@bookhub.vn",
                password: "123456",
                phone: "",
                address: "",
                role: "Admin",
                createdAt: "2026-11-27T19:59:17"
            },
            {
                userId: 2,
                fullName: "Nguyễn Văn A",
                email: "nva@gmail.com",
                password: "123456",
                phone: "0912345678",
                address: "Hà Nội, Hà Đông",
                role: "Member",
                createdAt: "2026-11-28T01:16:13"
            }
        ],
        orders: [
            {
                orderId: 1,
                userId: 2,
                orderDate: "2026-11-28T01:23:17",
                totalAmount: 799000,
                status: "Chờ xác nhận",
                shippingAddress: "Hà Nội, Hà Đông",
                items: [
                    {
                        bookId: 2,
                        quantity: 1,
                        unitPrice: 799000
                    }
                ]
            }
        ],
        carts: {},
        favorites: [],
        currentUserId: null
    };

    function clone(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    const BookHubStore = {
        key: STORAGE_KEY,

        load() {
            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                if (!raw) {
                    const fresh = clone(BOOKHUB_SEED);
                    this.save(fresh);
                    return fresh;
                }
                const parsed = JSON.parse(raw);
                if (!parsed || !Array.isArray(parsed.books) || !Array.isArray(parsed.categories) || !Array.isArray(parsed.users) || !Array.isArray(parsed.orders)) {
                    const fresh = clone(BOOKHUB_SEED);
                    this.save(fresh);
                    return fresh;
                }
                if (!parsed.carts || typeof parsed.carts !== "object") parsed.carts = {};
                if (!Array.isArray(parsed.favorites)) parsed.favorites = [];
                return parsed;
            } catch {
                return clone(BOOKHUB_SEED);
            }
        },

        save(state) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            } catch {
                // Bỏ qua lỗi khi trình duyệt chặn localStorage
            }
        },

        reset() {
            const fresh = clone(BOOKHUB_SEED);
            this.save(fresh);
            return fresh;
        },

        getCurrentUser(state) {
            const s = state || this.load();
            if (s.currentUserId == null) return null;
            return s.users.find(u => u.userId === s.currentUserId) || null;
        },

        getCartItems(userId, state) {
            if (userId == null) return [];
            const s = state || this.load();
            const key = String(userId);
            const items = s.carts[key];
            return Array.isArray(items) ? items : [];
        },

        getCartCount(userId, state) {
            const items = this.getCartItems(userId, state);
            return items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
        }
    };

    window.BOOKHUB_SEED = BOOKHUB_SEED;
    window.BookHubStore = BookHubStore;
})();
