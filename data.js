(function () {
    const STORAGE_KEY = "bookhub_static_v2";

    const VOUCHERS = {
        BOOKHUB10: {
            code: "BOOKHUB10",
            label: "Giảm 10% (tối đa 150.000đ)",
            type: "percent",
            value: 10,
            maxDiscount: 150000,
            minSubtotal: 0
        },
        BOOKHUB50K: {
            code: "BOOKHUB50K",
            label: "Giảm 50.000đ cho đơn từ 300.000đ",
            type: "fixed",
            value: 50000,
            minSubtotal: 300000
        },
        FREESHIP: {
            code: "FREESHIP",
            label: "Miễn phí vận chuyển",
            type: "freeship",
            value: 0,
            minSubtotal: 0
        }
    };

    const BOOKHUB_SEED = {
        categories: [
            { categoryId: 1, categoryName: "Tiểu Thuyết", description: "Những cuốn truyện và tiểu thuyết văn học kinh điển & hiện đại" },
            { categoryId: 2, categoryName: "Kinh Tế", description: "Kinh doanh, tài chính cá nhân, quản trị và kinh tế học" },
            { categoryId: 3, categoryName: "Công Nghệ", description: "Lập trình, kiến trúc hệ thống, dữ liệu và trí tuệ nhân tạo" },
            { categoryId: 4, categoryName: "Phát Triển Bản Thân", description: "Kỹ năng sống, tư duy phản biện, tâm lý học và thói quen" }
        ],
        books: [
            {
                bookId: 1,
                title: "Thép Đã Tôi Thế Đấy",
                author: "Nikolai Alekseyevich Ostrovsky",
                description: "Tác phẩm kể về cuộc đời gian khổ nhưng kiên cường của Pavel Korchagin (Pavka) — từ một cậu bé làm thuê trở thành chiến sĩ Hồng quân quả cảm, luôn sẵn sàng hi sinh tình yêu cá nhân vì lý tưởng cách mạng và hết lòng phụng sự Tổ quốc; dù về sau bị bại liệt, mù lòa do thương tật và bệnh tật, anh vẫn vượt lên số phận bằng nghị lực phi thường để trở thành một nhà văn.",
                price: 1000000,
                stock: 0,
                imageUrl: "https://cdn.thichdocsach.net/2026/04/05102043/review-thep-da-toi-the-day-body-2.jpg",
                categoryId: 1,
                bookType: "Ebook",
                featured: false,
                badge: "KINH ĐIỂN",
                publisher: "NXB Văn Học",
                pages: 640,
                publishYear: 2022,
                soldCount: 184,
                createdAt: "2026-11-28T01:12:58",
                sampleChapters: [
                    { title: "Chương 1: Tuổi thơ dữ dội", content: "Trước khi bị đuổi khỏi trường, Pavka đã trải qua những năm tháng tuổi thơ nghèo khó nhưng đầy nhiệt huyết tại thị trấn nhỏ Shepetovka.\n\nCái giá quý nhất của con người là sự sống. Đời người chỉ sống có một lần. Phải sống sao cho khỏi xót xa, ân hận vì những năm tháng đã sống hoài, sống phí." },
                    { title: "Chương 2: Lửa thử vàng", content: "Trong những đêm đông giá rét ở công trường đường sắt, ý chí sắt đá của tuổi trẻ được tôi luyện qua từng thanh tà vẹt và từng cơn gió buốt.\n\nKhi con người có một lý tưởng đủ lớn, những khó khăn nhỏ bé không còn khả năng đánh gục họ nữa." },
                    { title: "Chương 3: Vượt lên số phận", content: "Dù thân thể không còn lành lặn, Pavka vẫn cầm bút — chọn văn chương làm mặt trận cuối cùng để tiếp tục cống hiến cho cuộc đời." }
                ]
            },
            {
                bookId: 2,
                title: "Kinh Tế Học",
                author: "Paul A. Samuelson & William D. Nordhaus",
                description: "Giới thiệu toàn diện về nguyên lý kinh tế học vi mô và vĩ mô, nền tảng vững chắc cho sinh viên, nhà nghiên cứu và người làm kinh doanh.",
                price: 799000,
                stock: 9,
                imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwKpXBQVdhJgj_uZXwOZYOIYNp9mcl9w_BWSpdAJT0Yg2kFO_4ozk6aIU&s=10",
                categoryId: 2,
                bookType: "Physical",
                featured: false,
                badge: "",
                publisher: "NXB Chính Trị Quốc Gia",
                pages: 812,
                publishYear: 2024,
                soldCount: 132,
                createdAt: "2026-11-28T01:15:14",
                sampleChapters: [
                    { title: "Chương 1: Nền tảng kinh tế học", content: "Kinh tế học là môn khoa học nghiên cứu cách xã hội sử dụng các nguồn lực khan hiếm để sản xuất những hàng hóa có giá trị và phân phối chúng giữa các cá nhân.\n\nHai tư tưởng lớn nhất xuyên suốt lịch sử kinh tế học là sự khan hiếm và tính hiệu quả." },
                    { title: "Chương 2: Thị trường & cung cầu", content: "Giá cả thị trường là tín hiệu trung tâm điều phối hành vi của người mua và người bán. Khi cầu vượt cung, giá tăng khuyến khích sản xuất thêm; khi cung vượt cầu, giá giảm giúp giải phóng tồn kho." },
                    { title: "Chương 3: Kinh tế vĩ mô hiện đại", content: "Tăng trưởng GDP, lạm phát và thất nghiệp là ba chỉ số then chốt giúp chính phủ đánh giá sức khỏe của một nền kinh tế và điều hành chính sách tài khóa, tiền tệ." }
                ]
            },
            {
                bookId: 3,
                title: "Atomic Habits",
                author: "James Clear",
                description: "Thay đổi tí hon, hiệu quả bất ngờ. Cuốn sách thực tiễn giúp bạn xây dựng thói quen tốt và loại bỏ thói quen xấu bằng hệ thống 4 quy luật đơn giản.",
                price: 129000,
                stock: 25,
                imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=85",
                categoryId: 4,
                bookType: "Physical",
                featured: true,
                badge: "BÁN CHẠY",
                publisher: "NXB Thế Giới",
                pages: 320,
                publishYear: 2024,
                soldCount: 540,
                createdAt: "2026-11-28T08:00:00",
                sampleChapters: [
                    { title: "Chương 1: Sức mạnh của 1% mỗi ngày", content: "Nếu bạn tiến bộ thêm 1% mỗi ngày trong suốt một năm, cuối năm bạn sẽ giỏi hơn gần 38 lần. Ngược lại, tệ đi 1% mỗi ngày sẽ đưa bạn xuống gần bằng 0.\n\nThói quen chính là lãi kép của sự phát triển bản thân." },
                    { title: "Chương 2: Đừng đặt mục tiêu, hãy xây hệ thống", content: "Người chiến thắng và người thua cuộc đều có chung mục tiêu. Điều tạo nên khác biệt là hệ thống những thói quen nhỏ lặp đi lặp lại mỗi ngày." },
                    { title: "Chương 3: 4 quy luật thay đổi hành vi", content: "Để hình thành thói quen tốt: (1) Làm cho nó rõ ràng, (2) Làm cho nó hấp dẫn, (3) Làm cho nó dễ dàng, (4) Làm cho nó thỏa mãn." }
                ]
            },
            {
                bookId: 4,
                title: "Tư duy nhanh và chậm",
                author: "Daniel Kahneman",
                description: "Công trình kinh điển về tâm lý học hành vi của chủ nhân giải Nobel Kinh tế, giải thích hai hệ thống tư duy chi phối mọi quyết định trong cuộc sống.",
                price: 159000,
                stock: 18,
                imageUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=85",
                categoryId: 4,
                bookType: "Physical",
                featured: true,
                badge: "NOBEL",
                publisher: "NXB Lao Động",
                pages: 612,
                publishYear: 2023,
                soldCount: 410,
                createdAt: "2026-11-28T08:10:00",
                sampleChapters: [
                    { title: "Chương 1: Hai hệ thống tư duy", content: "Hệ thống 1 vận hành tự động và nhanh chóng, hầu như không cần nỗ lực. Hệ thống 2 tập trung sự chú ý vào những hoạt động trí óc đòi hỏi sự tính toán phức tạp." },
                    { title: "Chương 2: Thiên kiến neo giữ", content: "Con số đầu tiên bạn nghe thấy trước khi đưa ra quyết định thường kéo ước lượng của bạn lệch về phía nó, ngay cả khi con số đó hoàn toàn ngẫu nhiên." },
                    { title: "Chương 3: Ác cảm mất mát", content: "Nỗi đau khi mất 100.000đ luôn lớn hơn niềm vui khi nhặt được 100.000đ — đó là lý do con người thường sợ rủi ro hơn ta tưởng." }
                ]
            },
            {
                bookId: 5,
                title: "Thế giới lập trình",
                author: "BookHub Collection",
                description: "Tuyển tập kiến thức nền tảng về thuật toán, cấu trúc dữ liệu, phát triển web hiện đại và trí tuệ nhân tạo cho sinh viên CNTT.",
                price: 189000,
                stock: 0,
                imageUrl: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=700&q=85",
                categoryId: 3,
                bookType: "Ebook",
                featured: true,
                badge: "MỚI",
                publisher: "BookHub Press",
                pages: 420,
                publishYear: 2026,
                soldCount: 295,
                createdAt: "2026-11-28T08:20:00",
                sampleChapters: [
                    { title: "Chương 1: Tư duy giải quyết vấn đề", content: "Trước khi viết dòng code đầu tiên, lập trình viên giỏi luôn chia bài toán lớn thành những mảnh nhỏ độc lập, dễ kiểm chứng và tái sử dụng." },
                    { title: "Chương 2: Kiến trúc Client - Server", content: "Một ứng dụng web hiện đại tách biệt rõ giao diện người dùng (Frontend), tầng xử lý nghiệp vụ (Backend API) và cơ sở dữ liệu (Database)." },
                    { title: "Chương 3: Đưa sản phẩm lên Edge", content: "Với Cloudflare Workers và D1, ứng dụng web có thể chạy gần người dùng trên toàn cầu với độ trễ cực thấp và chi phí tối ưu." }
                ]
            },
            {
                bookId: 6,
                title: "Cha giàu cha nghèo",
                author: "Robert T. Kiyosaki",
                description: "Bài học nền tảng về tư duy tài chính cá nhân, sự khác biệt giữa tài sản và tiêu sản giúp bạn làm chủ đồng tiền bền vững.",
                price: 119000,
                stock: 15,
                imageUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=700&q=85",
                categoryId: 2,
                bookType: "Physical",
                featured: true,
                badge: "",
                publisher: "NXB Trẻ",
                pages: 336,
                publishYear: 2023,
                soldCount: 620,
                createdAt: "2026-11-28T08:30:00",
                sampleChapters: [
                    { title: "Chương 1: Người giàu không làm việc vì tiền", content: "Đa số mọi người dành cả đời để làm việc vì tiền, trong khi người giàu học cách khiến đồng tiền làm việc ngược lại cho mình." },
                    { title: "Chương 2: Tài sản và tiêu sản", content: "Tài sản bỏ tiền vào túi bạn. Tiêu sản lấy tiền ra khỏi túi bạn. Hãy tập trung tích lũy tài sản ngay từ những khoản thu nhập đầu tiên." },
                    { title: "Chương 3: Tự do tài chính", content: "Khi thu nhập thụ động từ tài sản vượt qua chi phí sinh hoạt hàng tháng, bạn bắt đầu chạm tới ngưỡng tự do tài chính." }
                ]
            },
            {
                bookId: 7,
                title: "Nhà Giả Kim",
                author: "Paulo Coelho",
                description: "Hành trình theo đuổi vận mệnh và lắng nghe trái tim của cậu bé chăn cừu Santiago từ Tây Ban Nha tới kim tự tháp Ai Cập.",
                price: 89000,
                stock: 4,
                imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=700&q=85",
                categoryId: 1,
                bookType: "Physical",
                featured: false,
                badge: "SẮP HẾT",
                publisher: "NXB Hội Nhà Văn",
                pages: 228,
                publishYear: 2024,
                soldCount: 780,
                createdAt: "2026-12-01T09:00:00",
                sampleChapters: [
                    { title: "Chương 1: Giấc mơ lặp lại", content: "Khi bạn thực sự khao khát một điều gì, cả vũ trụ sẽ hợp lực giúp bạn đạt được điều đó." },
                    { title: "Chương 2: Lắng nghe trái tim", content: "Kho báu thực sự không chỉ nằm ở cuối con đường, mà nằm trong những trải nghiệm và sự trưởng thành suốt hành trình đi tìm nó." },
                    { title: "Chương 3: Trở về điểm bắt đầu", content: "Đôi khi chúng ta phải đi rất xa mới nhận ra điều quý giá nhất luôn hiện hữu ngay bên cạnh mình." }
                ]
            },
            {
                bookId: 8,
                title: "Đắc Nhân Tâm",
                author: "Dale Carnegie",
                description: "Nghệ thuật thu phục lòng người, giao tiếp tinh tế và xây dựng mối quan hệ bền vững trong công việc lẫn đời sống.",
                price: 96000,
                stock: 30,
                imageUrl: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=700&q=85",
                categoryId: 4,
                bookType: "Physical",
                featured: false,
                badge: "BÁN CHẠY",
                publisher: "NXB Tổng Hợp TP.HCM",
                pages: 320,
                publishYear: 2025,
                soldCount: 890,
                createdAt: "2026-12-02T10:00:00",
                sampleChapters: [
                    { title: "Chương 1: Đừng chỉ trích, oán trách", content: "Chỉ trích thường chỉ khiến đối phương tự vệ và biện minh. Thấu hiểu và tha thứ luôn mở ra cánh cửa hợp tác bền vững hơn." },
                    { title: "Chương 2: Quan tâm chân thành", content: "Bạn có thể kết thêm nhiều bạn trong hai tháng bằng cách quan tâm chân thành đến người khác hơn là cố khiến họ quan tâm đến mình trong hai năm." },
                    { title: "Chương 3: Lắng nghe chủ động", content: "Một người biết lắng nghe luôn được yêu mến và tin tưởng hơn bất kỳ diễn giả hùng biện nào." }
                ]
            },
            {
                bookId: 9,
                title: "Clean Code",
                author: "Robert C. Martin",
                description: "Cẩm nang kinh điển giúp lập trình viên viết mã nguồn sạch, dễ đọc, dễ bảo trì và chuẩn mực như kỹ sư chuyên nghiệp.",
                price: 265000,
                stock: 12,
                imageUrl: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=700&q=85",
                categoryId: 3,
                bookType: "Physical",
                featured: false,
                badge: "HOT IT",
                publisher: "NXB Khoa Học & Kỹ Thuật",
                pages: 464,
                publishYear: 2024,
                soldCount: 365,
                createdAt: "2026-12-03T10:00:00",
                sampleChapters: [
                    { title: "Chương 1: Đặt tên có ý nghĩa", content: "Một tên biến hay tên hàm tốt phải tự giải thích được nó làm gì, tại sao tồn tại và được dùng như thế nào mà không cần comment dư thừa." },
                    { title: "Chương 2: Hàm ngắn và một việc", content: "Mỗi hàm nên nhỏ gọn và chỉ thực hiện đúng một trách nhiệm duy nhất ở một mức trừu tượng." },
                    { title: "Chương 3: Quy tắc hướng đạo sinh", content: "Luôn để lại đoạn code sạch hơn một chút so với lúc bạn vừa mở nó ra." }
                ]
            },
            {
                bookId: 10,
                title: "Sapiens: Lược Sử Loài Người",
                author: "Yuval Noah Harari",
                description: "Góc nhìn đột phá về hành trình phát triển của loài người từ Cách mạng Nhận thức, Nông nghiệp đến Khoa học hiện đại.",
                price: 198000,
                stock: 3,
                imageUrl: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=700&q=85",
                categoryId: 1,
                bookType: "Physical",
                featured: false,
                badge: "SẮP HẾT",
                publisher: "NXB Tri Thức",
                pages: 560,
                publishYear: 2024,
                soldCount: 510,
                createdAt: "2026-12-04T09:30:00",
                sampleChapters: [
                    { title: "Chương 1: Cách mạng Nhận thức", content: "Khả năng kể những câu chuyện chung giúp Homo Sapiens hợp tác linh hoạt với hàng triệu cá thể lạ mặt — điều không loài nào khác làm được." },
                    { title: "Chương 2: Cách mạng Nông nghiệp", content: "Con người tưởng rằng mình thuần hóa lúa mì, nhưng ở góc nhìn tiến hóa, chính lúa mì đã định hình lại lối sống của con người." },
                    { title: "Chương 3: Cách mạng Khoa học", content: "Sức mạnh của khoa học hiện đại bắt đầu từ một câu nói khiêm tốn: Chúng ta không biết, và chúng ta sẵn sàng đi tìm câu trả lời." }
                ]
            },
            {
                bookId: 11,
                title: "Tâm Lý Học Về Tiền",
                author: "Morgan Housel",
                description: "19 câu chuyện ngắn sâu sắc cho thấy thành công tài chính phụ thuộc vào hành vi và cảm xúc nhiều hơn là công thức toán học.",
                price: 145000,
                stock: 0,
                imageUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=700&q=85",
                categoryId: 2,
                bookType: "Ebook",
                featured: false,
                badge: "E-BOOK",
                publisher: "NXB Dân Trí",
                pages: 384,
                publishYear: 2025,
                soldCount: 472,
                createdAt: "2026-12-05T11:00:00",
                sampleChapters: [
                    { title: "Chương 1: Không ai điên cả", content: "Mỗi người lớn lên trong một hoàn cảnh kinh tế khác nhau, nên cách họ nhìn nhận rủi ro và tiền bạc luôn xuất phát từ trải nghiệm thật của chính họ." },
                    { title: "Chương 2: Biết đủ", content: "Kỹ năng tài chính khó nhất là giữ cho cột mốc kỳ vọng của bạn ngừng dịch chuyển." },
                    { title: "Chương 3: Sức mạnh của tự do", content: "Cổ tức cao nhất mà tiền bạc mang lại chính là quyền chủ động kiểm soát thời gian của bạn." }
                ]
            },
            {
                bookId: 12,
                title: "Dế Mèn Phiêu Lưu Ký",
                author: "Tô Hoài",
                description: "Kiệt tác văn học thiếu nhi Việt Nam về hành trình trưởng thành, tình bạn và khát vọng hòa bình của chú Dế Mèn.",
                price: 75000,
                stock: 22,
                imageUrl: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=700&q=85",
                categoryId: 1,
                bookType: "Physical",
                featured: false,
                badge: "",
                publisher: "NXB Kim Đồng",
                pages: 144,
                publishYear: 2024,
                soldCount: 640,
                createdAt: "2026-12-06T08:00:00",
                sampleChapters: [
                    { title: "Chương 1: Bài học đường đời đầu tiên", content: "Bởi tôi ăn uống điều độ và làm việc có chừng mực nên tôi chóng lớn lắm. Nhưng tính xốc nổi đã khiến tôi phải trả một bài học nhớ đời." },
                    { title: "Chương 2: Kết nghĩa anh em", content: "Cùng Dế Trũi lên đường ngao du thiên hạ, tôi dần học được ý nghĩa thật sự của lòng dũng cảm và tình bạn." },
                    { title: "Chương 3: Thế giới rộng lớn", content: "Đi càng xa, tôi càng hiểu muôn loài đều khao khát sống hòa bình và giúp đỡ lẫn nhau." }
                ]
            },
            {
                bookId: 13,
                title: "Thiết Kế Hệ Thống Thực Chiến",
                author: "Alex Xu (Bản tiếng Việt)",
                description: "Hướng dẫn trực quan cách thiết kế hệ thống phân tán, caching, CDN, load balancing và cơ sở dữ liệu chịu tải cao.",
                price: 299000,
                stock: 0,
                imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=700&q=85",
                categoryId: 3,
                bookType: "Ebook",
                featured: false,
                badge: "E-BOOK",
                publisher: "BookHub Press",
                pages: 368,
                publishYear: 2026,
                soldCount: 258,
                createdAt: "2026-12-07T14:00:00",
                sampleChapters: [
                    { title: "Chương 1: Mở rộng từ 1 lên hàng triệu user", content: "Mọi hệ thống lớn đều bắt đầu đơn giản với một server duy nhất, sau đó mới tách cơ sở dữ liệu, bổ sung bộ nhớ đệm và CDN." },
                    { title: "Chương 2: Edge Computing & Serverless", content: "Đưa logic API và dữ liệu tới gần người dùng giúp giảm thời gian phản hồi đáng kể và không cần lo vận hành máy chủ thủ công." },
                    { title: "Chương 3: Bảo mật & Quan sát hệ thống", content: "Log có cấu trúc, rate limiting và kiểm soát đầu vào là ba lớp phòng thủ tối thiểu cho mọi API công khai." }
                ]
            },
            {
                bookId: 14,
                title: "Cây Cam Ngọt Của Tôi",
                author: "José Mauro de Vasconcelos",
                description: "Câu chuyện đầy xúc động về cậu bé Zezé giàu trí tưởng tượng, hồn nhiên và khao khát được yêu thương tại Brazil.",
                price: 108000,
                stock: 2,
                imageUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=85&sat=-20",
                categoryId: 1,
                bookType: "Physical",
                featured: false,
                badge: "SẮP HẾT",
                publisher: "NXB Hội Nhà Văn",
                pages: 244,
                publishYear: 2024,
                soldCount: 530,
                createdAt: "2026-12-08T15:00:00",
                sampleChapters: [
                    { title: "Chương 1: Cậu bé 5 tuổi thông minh", content: "Ở cái tuổi lên năm, Zezé đã biết đọc và thích trò chuyện cùng cây cam ngọt nhỏ bé nơi góc vườn sau nhà." },
                    { title: "Chương 2: Tình bạn đặc biệt", content: "Người bạn lớn tuổi mang đến cho cậu những ngày tháng ấm áp và dịu dàng nhất của tuổi thơ." },
                    { title: "Chương 3: Dịu dàng với cuộc đời", content: "Nỗi đau sớm khiến trái tim nhỏ bé học cách trưởng thành và yêu thương nhiều hơn." }
                ]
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
                subtotal: 799000,
                discountAmount: 0,
                shippingFee: 0,
                totalAmount: 799000,
                voucherCode: "",
                paymentMethod: "COD",
                status: "Chờ xác nhận",
                shippingAddress: "Hà Nội, Hà Đông",
                items: [{ bookId: 2, quantity: 1, unitPrice: 799000 }]
            }
        ],
        reviews: [
            { reviewId: 1, bookId: 3, userId: 2, userName: "Nguyễn Văn A", rating: 5, comment: "Sách cực kỳ thực tế, áp dụng quy tắc 2 phút thấy tiến bộ rõ rệt!", createdAt: "2026-12-01T10:15:00" },
            { reviewId: 2, bookId: 3, userId: null, userName: "Minh Anh", rating: 5, comment: "Bản dịch mượt, giấy đẹp, giao hàng rất nhanh.", createdAt: "2026-12-03T14:20:00" },
            { reviewId: 3, bookId: 4, userId: null, userName: "Hoàng Nam", rating: 4, comment: "Nội dung sâu sắc, hơi dày nhưng rất đáng đọc.", createdAt: "2026-12-04T09:05:00" },
            { reviewId: 4, bookId: 5, userId: 2, userName: "Nguyễn Văn A", rating: 5, comment: "Trình đọc thử E-book rất tiện, kiến thức dễ hiểu cho sinh viên.", createdAt: "2026-12-06T19:40:00" },
            { reviewId: 5, bookId: 9, userId: null, userName: "Quang Anh", rating: 5, comment: "Cuốn gối đầu giường cho mọi lập trình viên!", createdAt: "2026-12-07T08:30:00" },
            { reviewId: 6, bookId: 7, userId: null, userName: "Thu Hà", rating: 5, comment: "Đọc nhẹ nhàng mà lắng đọng rất lâu.", createdAt: "2026-12-09T21:10:00" }
        ],
        carts: {},
        favorites: {},
        currentUserId: null
    };

    function clone(v) {
        return JSON.parse(JSON.stringify(v));
    }

    function calculateTotals(items, rawVoucher) {
        const subtotal = items.reduce((sum, i) => sum + (Number(i.price) || 0) * (Number(i.quantity) || 0), 0);
        const hasPhysical = items.some(i => String(i.bookType || "").toLowerCase() === "physical");
        const code = (rawVoucher || "").trim().toUpperCase();
        const rule = VOUCHERS[code] || null;
        let discountAmount = 0;
        let shippingFee = (!hasPhysical || subtotal >= 500000 || subtotal === 0) ? 0 : 30000;
        let voucherError = "";
        let appliedVoucher = "";

        if (code) {
            if (!rule) {
                voucherError = "Mã giảm giá không hợp lệ.";
            } else if (subtotal < rule.minSubtotal) {
                voucherError = `Mã ${code} yêu cầu đơn tối thiểu ${rule.minSubtotal.toLocaleString("vi-VN")} đ.`;
            } else {
                appliedVoucher = code;
                if (rule.type === "percent") {
                    discountAmount = Math.min(Math.round((subtotal * rule.value) / 100), rule.maxDiscount);
                } else if (rule.type === "fixed") {
                    discountAmount = Math.min(rule.value, subtotal);
                } else if (rule.type === "freeship") {
                    shippingFee = 0;
                }
            }
        }

        const totalAmount = Math.max(0, subtotal - discountAmount + shippingFee);
        return { subtotal, discountAmount, shippingFee, totalAmount, appliedVoucher, voucherError };
    }

    function readLocal() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                const fresh = clone(BOOKHUB_SEED);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
                return fresh;
            }
            const parsed = JSON.parse(raw);
            if (!parsed || !Array.isArray(parsed.books) || !Array.isArray(parsed.categories)) {
                const fresh = clone(BOOKHUB_SEED);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
                return fresh;
            }
            if (!Array.isArray(parsed.reviews)) parsed.reviews = clone(BOOKHUB_SEED.reviews);
            if (!Array.isArray(parsed.orders)) parsed.orders = clone(BOOKHUB_SEED.orders);
            if (!Array.isArray(parsed.users)) parsed.users = clone(BOOKHUB_SEED.users);
            if (!parsed.carts || typeof parsed.carts !== "object") parsed.carts = {};
            if (!parsed.favorites || typeof parsed.favorites !== "object" || Array.isArray(parsed.favorites)) parsed.favorites = {};
            return parsed;
        } catch {
            return clone(BOOKHUB_SEED);
        }
    }

    function writeLocal(state) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch {
            // Bỏ qua lỗi khi localStorage bị chặn
        }
    }

    function readSessionUserId() {
        try {
            const v = localStorage.getItem("bookhub_session_uid");
            return v ? Number(v) : null;
        } catch {
            return null;
        }
    }

    function writeSessionUserId(uid) {
        try {
            if (uid == null) localStorage.removeItem("bookhub_session_uid");
            else localStorage.setItem("bookhub_session_uid", String(uid));
        } catch {
            // Bỏ qua
        }
    }

    async function fetchJson(url, options, timeoutMs) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeoutMs || 5000);
        try {
            const res = await fetch(url, {
                ...options,
                headers: {
                    "Content-Type": "application/json",
                    ...(options && options.headers ? options.headers : {})
                },
                signal: controller.signal
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                throw new Error(data.error || `Lỗi HTTP ${res.status}`);
            }
            return data;
        } finally {
            clearTimeout(timer);
        }
    }

    const BookHubAPI = {
        mode: "local",
        state: null,

        async init() {
            // Tự kiểm tra xem Worker đã gắn Cloudflare D1 chưa
            try {
                const status = await fetchJson("/api/status", { method: "GET" }, 2500);
                if (status && status.d1Connected) {
                    this.mode = "d1";
                } else {
                    this.mode = "local";
                }
            } catch {
                this.mode = "local";
            }
            return this.refresh();
        },

        async refresh() {
            const uid = readSessionUserId();
            if (this.mode === "d1") {
                try {
                    const q = uid ? `?userId=${encodeURIComponent(uid)}` : "";
                    const data = await fetchJson(`/api/bootstrap${q}`, { method: "GET" }, 8000);
                    this.state = {
                        categories: data.categories || [],
                        books: data.books || [],
                        reviews: data.reviews || [],
                        users: data.users || [],
                        orders: data.orders || [],
                        cartItems: data.cart || [],
                        favoriteIds: data.favorites || [],
                        currentUserId: uid && (data.users || []).some(u => u.userId === uid) ? uid : null
                    };
                    if (!this.state.currentUserId && uid) writeSessionUserId(null);
                    return this.state;
                } catch {
                    this.mode = "local";
                }
            }

            const local = readLocal();
            const curUid = local.currentUserId || null;
            const cartKey = curUid != null ? String(curUid) : "guest";
            const favKey = curUid != null ? String(curUid) : "guest";
            this.state = {
                categories: local.categories,
                books: local.books,
                reviews: local.reviews,
                users: local.users,
                orders: local.orders,
                cartItems: Array.isArray(local.carts[cartKey]) ? local.carts[cartKey] : [],
                favoriteIds: Array.isArray(local.favorites[favKey]) ? local.favorites[favKey] : [],
                currentUserId: curUid
            };
            return this.state;
        },

        getCurrentUser() {
            if (!this.state || this.state.currentUserId == null) return null;
            return this.state.users.find(u => u.userId === this.state.currentUserId) || null;
        },

        getCartCount() {
            if (!this.state) return 0;
            return (this.state.cartItems || []).reduce((sum, i) => sum + (Number(i.quantity) || 0), 0);
        },

        getFavoriteCount() {
            if (!this.state) return 0;
            return (this.state.favoriteIds || []).length;
        },

        getBookRating(bookId) {
            const revs = (this.state?.reviews || []).filter(r => r.bookId === bookId);
            if (!revs.length) return { avg: 0, count: 0 };
            const avg = revs.reduce((s, r) => s + Number(r.rating || 0), 0) / revs.length;
            return { avg: Math.round(avg * 10) / 10, count: revs.length };
        },

        async login(email, password) {
            const cleanEmail = email.trim().toLowerCase();
            if (this.mode === "d1") {
                const res = await fetchJson("/api/auth/login", {
                    method: "POST",
                    body: JSON.stringify({ email: cleanEmail, password })
                });
                writeSessionUserId(res.user.userId);
                await this.refresh();
                return res.user;
            }
            const local = readLocal();
            const found = local.users.find(u => u.email.toLowerCase() === cleanEmail && u.password === password);
            if (!found) throw new Error("Email hoặc mật khẩu không đúng.");
            local.currentUserId = found.userId;
            writeLocal(local);
            writeSessionUserId(found.userId);
            await this.refresh();
            return found;
        },

        async register(payload) {
            const cleanEmail = payload.email.trim().toLowerCase();
            if (this.mode === "d1") {
                const res = await fetchJson("/api/auth/register", {
                    method: "POST",
                    body: JSON.stringify({ ...payload, email: cleanEmail })
                });
                writeSessionUserId(res.user.userId);
                await this.refresh();
                return res.user;
            }
            const local = readLocal();
            if (local.users.some(u => u.email.toLowerCase() === cleanEmail)) {
                throw new Error("Email này đã được đăng ký.");
            }
            const newId = local.users.length ? Math.max(...local.users.map(u => u.userId)) + 1 : 1;
            const user = {
                userId: newId,
                fullName: payload.fullName.trim(),
                email: cleanEmail,
                password: payload.password,
                phone: (payload.phone || "").trim(),
                address: (payload.address || "").trim(),
                role: "Member",
                createdAt: new Date().toISOString()
            };
            local.users.push(user);
            local.currentUserId = user.userId;
            writeLocal(local);
            writeSessionUserId(user.userId);
            await this.refresh();
            return user;
        },

        async logout() {
            writeSessionUserId(null);
            if (this.mode !== "d1") {
                const local = readLocal();
                local.currentUserId = null;
                writeLocal(local);
            }
            await this.refresh();
        },

        async updateProfile(payload) {
            const user = this.getCurrentUser();
            if (!user) throw new Error("Vui lòng đăng nhập.");
            if (this.mode === "d1") {
                await fetchJson("/api/auth/profile", {
                    method: "PUT",
                    body: JSON.stringify({ userId: user.userId, ...payload })
                });
                return this.refresh();
            }
            const local = readLocal();
            const target = local.users.find(u => u.userId === user.userId);
            if (target) {
                target.fullName = payload.fullName.trim() || target.fullName;
                target.phone = (payload.phone || "").trim();
                target.address = (payload.address || "").trim();
            }
            writeLocal(local);
            return this.refresh();
        },

        async addToCart(bookId, quantity) {
            const user = this.getCurrentUser();
            if (!user) throw new Error("REQUIRE_LOGIN");
            const qty = Math.max(1, Number(quantity) || 1);

            if (this.mode === "d1") {
                await fetchJson("/api/cart/add", {
                    method: "POST",
                    body: JSON.stringify({ userId: user.userId, bookId, quantity: qty })
                });
                return this.refresh();
            }

            const local = readLocal();
            const book = local.books.find(b => b.bookId === bookId);
            if (!book) throw new Error("Không tìm thấy sách.");
            const key = String(user.userId);
            if (!Array.isArray(local.carts[key])) local.carts[key] = [];
            const ex = local.carts[key].find(i => i.bookId === bookId);
            const targetQty = (ex ? Number(ex.quantity) : 0) + qty;
            if (String(book.bookType).toLowerCase() === "physical" && targetQty > Number(book.stock || 0)) {
                throw new Error(`Số lượng vượt quá tồn kho hiện có (còn ${book.stock} cuốn).`);
            }
            if (ex) ex.quantity = targetQty;
            else local.carts[key].push({ bookId, quantity: qty });
            writeLocal(local);
            return this.refresh();
        },

        async updateCartItem(bookId, quantity) {
            const user = this.getCurrentUser();
            if (!user) throw new Error("REQUIRE_LOGIN");
            const qty = Number(quantity);

            if (this.mode === "d1") {
                if (isNaN(qty) || qty <= 0) {
                    await fetchJson(`/api/cart/${user.userId}/${bookId}`, { method: "DELETE" });
                } else {
                    await fetchJson("/api/cart/update", {
                        method: "PUT",
                        body: JSON.stringify({ userId: user.userId, bookId, quantity: qty })
                    });
                }
                return this.refresh();
            }

            const local = readLocal();
            const key = String(user.userId);
            const list = Array.isArray(local.carts[key]) ? local.carts[key] : [];
            const idx = list.findIndex(i => i.bookId === bookId);
            if (idx === -1) return this.state;

            if (isNaN(qty) || qty <= 0) {
                list.splice(idx, 1);
            } else {
                const book = local.books.find(b => b.bookId === bookId);
                if (book && String(book.bookType).toLowerCase() === "physical" && qty > Number(book.stock || 0)) {
                    throw new Error(`Số lượng vượt quá tồn kho hiện có (còn ${book.stock} cuốn).`);
                }
                list[idx].quantity = qty;
            }
            local.carts[key] = list;
            writeLocal(local);
            return this.refresh();
        },

        async toggleFavorite(bookId) {
            const user = this.getCurrentUser();
            const uid = user ? user.userId : null;
            if (this.mode === "d1") {
                if (!user) throw new Error("REQUIRE_LOGIN");
                const res = await fetchJson("/api/favorites/toggle", {
                    method: "POST",
                    body: JSON.stringify({ userId: user.userId, bookId })
                });
                await this.refresh();
                return res.favorited;
            }
            const local = readLocal();
            const key = uid != null ? String(uid) : "guest";
            if (!Array.isArray(local.favorites[key])) local.favorites[key] = [];
            const idx = local.favorites[key].indexOf(bookId);
            let favorited;
            if (idx >= 0) {
                local.favorites[key].splice(idx, 1);
                favorited = false;
            } else {
                local.favorites[key].push(bookId);
                favorited = true;
            }
            writeLocal(local);
            await this.refresh();
            return favorited;
        },

        async addReview(bookId, rating, comment) {
            const user = this.getCurrentUser();
            if (!user) throw new Error("REQUIRE_LOGIN");
            if (this.mode === "d1") {
                await fetchJson("/api/reviews", {
                    method: "POST",
                    body: JSON.stringify({
                        bookId,
                        userId: user.userId,
                        userName: user.fullName,
                        rating: Number(rating),
                        comment: comment.trim()
                    })
                });
                return this.refresh();
            }
            const local = readLocal();
            const newId = local.reviews.length ? Math.max(...local.reviews.map(r => r.reviewId)) + 1 : 1;
            local.reviews.unshift({
                reviewId: newId,
                bookId,
                userId: user.userId,
                userName: user.fullName,
                rating: Number(rating),
                comment: comment.trim(),
                createdAt: new Date().toISOString()
            });
            writeLocal(local);
            return this.refresh();
        },

        async checkout(payload) {
            const user = this.getCurrentUser();
            if (!user) throw new Error("REQUIRE_LOGIN");

            if (this.mode === "d1") {
                const res = await fetchJson("/api/orders/checkout", {
                    method: "POST",
                    body: JSON.stringify({ userId: user.userId, ...payload })
                });
                await this.refresh();
                return res.orderId;
            }

            const local = readLocal();
            const key = String(user.userId);
            const cartItems = Array.isArray(local.carts[key]) ? local.carts[key] : [];
            if (!cartItems.length) throw new Error("Giỏ hàng đang trống.");

            const detailed = [];
            for (const ci of cartItems) {
                const book = local.books.find(b => b.bookId === ci.bookId);
                if (!book) throw new Error("Có sách trong giỏ hàng không còn tồn tại.");
                const qty = Number(ci.quantity) || 0;
                if (qty <= 0) continue;
                if (String(book.bookType).toLowerCase() === "physical" && qty > Number(book.stock || 0)) {
                    throw new Error(`Sách "${book.title}" không đủ tồn kho (còn ${book.stock} cuốn).`);
                }
                detailed.push({ bookId: book.bookId, quantity: qty, price: Number(book.price), bookType: book.bookType });
            }

            const totals = calculateTotals(detailed, payload.voucherCode);
            if (totals.voucherError) throw new Error(totals.voucherError);

            for (const d of detailed) {
                const book = local.books.find(b => b.bookId === d.bookId);
                if (book) {
                    if (String(book.bookType).toLowerCase() === "physical") {
                        book.stock = Math.max(0, Number(book.stock || 0) - d.quantity);
                    }
                    book.soldCount = (Number(book.soldCount) || 0) + d.quantity;
                }
            }

            const newId = local.orders.length ? Math.max(...local.orders.map(o => o.orderId)) + 1 : 1;
            local.orders.push({
                orderId: newId,
                userId: user.userId,
                orderDate: new Date().toISOString(),
                subtotal: totals.subtotal,
                discountAmount: totals.discountAmount,
                shippingFee: totals.shippingFee,
                totalAmount: totals.totalAmount,
                voucherCode: totals.appliedVoucher,
                paymentMethod: payload.paymentMethod || "COD",
                status: "Chờ xác nhận",
                shippingAddress: payload.shippingAddress.trim(),
                items: detailed.map(d => ({ bookId: d.bookId, quantity: d.quantity, unitPrice: d.price }))
            });
            local.carts[key] = [];
            writeLocal(local);
            await this.refresh();
            return newId;
        },

        async saveBook(bookData, editBookId) {
            const user = this.getCurrentUser();
            if (!user || user.role !== "Admin") throw new Error("Không có quyền Admin.");

            if (this.mode === "d1") {
                if (editBookId != null) {
                    await fetchJson(`/api/admin/books/${editBookId}`, {
                        method: "PUT",
                        body: JSON.stringify({ adminUserId: user.userId, ...bookData })
                    });
                } else {
                    await fetchJson("/api/admin/books", {
                        method: "POST",
                        body: JSON.stringify({ adminUserId: user.userId, ...bookData })
                    });
                }
                return this.refresh();
            }

            const local = readLocal();
            if (editBookId != null) {
                const target = local.books.find(b => b.bookId === editBookId);
                if (target) Object.assign(target, bookData);
            } else {
                const newId = local.books.length ? Math.max(...local.books.map(b => b.bookId)) + 1 : 1;
                local.books.push({
                    bookId: newId,
                    ...bookData,
                    featured: Boolean(bookData.featured),
                    soldCount: 0,
                    sampleChapters: [
                        { title: "Chương 1: Giới thiệu", content: bookData.description || "Nội dung đọc thử đang được cập nhật." }
                    ],
                    createdAt: new Date().toISOString()
                });
            }
            writeLocal(local);
            return this.refresh();
        },

        async deleteBook(bookId) {
            const user = this.getCurrentUser();
            if (!user || user.role !== "Admin") throw new Error("Không có quyền Admin.");

            if (this.mode === "d1") {
                await fetchJson(`/api/admin/books/${bookId}?adminUserId=${user.userId}`, { method: "DELETE" });
                return this.refresh();
            }
            const local = readLocal();
            if (local.orders.some(o => o.items.some(i => i.bookId === bookId))) {
                throw new Error("Không thể xóa sách đang nằm trong đơn hàng.");
            }
            local.books = local.books.filter(b => b.bookId !== bookId);
            Object.keys(local.carts).forEach(k => {
                local.carts[k] = (local.carts[k] || []).filter(i => i.bookId !== bookId);
            });
            writeLocal(local);
            return this.refresh();
        },

        async saveCategory(catData, editCatId) {
            const user = this.getCurrentUser();
            if (!user || user.role !== "Admin") throw new Error("Không có quyền Admin.");

            if (this.mode === "d1") {
                if (editCatId != null) {
                    await fetchJson(`/api/admin/categories/${editCatId}`, {
                        method: "PUT",
                        body: JSON.stringify({ adminUserId: user.userId, ...catData })
                    });
                } else {
                    await fetchJson("/api/admin/categories", {
                        method: "POST",
                        body: JSON.stringify({ adminUserId: user.userId, ...catData })
                    });
                }
                return this.refresh();
            }
            const local = readLocal();
            if (editCatId != null) {
                const target = local.categories.find(c => c.categoryId === editCatId);
                if (target) Object.assign(target, catData);
            } else {
                const newId = local.categories.length ? Math.max(...local.categories.map(c => c.categoryId)) + 1 : 1;
                local.categories.push({ categoryId: newId, ...catData });
            }
            writeLocal(local);
            return this.refresh();
        },

        async deleteCategory(categoryId) {
            const user = this.getCurrentUser();
            if (!user || user.role !== "Admin") throw new Error("Không có quyền Admin.");

            if (this.mode === "d1") {
                await fetchJson(`/api/admin/categories/${categoryId}?adminUserId=${user.userId}`, { method: "DELETE" });
                return this.refresh();
            }
            const local = readLocal();
            if (local.books.some(b => b.categoryId === categoryId)) {
                throw new Error("Không thể xóa danh mục đang có sách.");
            }
            local.categories = local.categories.filter(c => c.categoryId !== categoryId);
            writeLocal(local);
            return this.refresh();
        },

        async updateOrderStatus(orderId, status) {
            const user = this.getCurrentUser();
            if (!user || user.role !== "Admin") throw new Error("Không có quyền Admin.");

            if (this.mode === "d1") {
                const res = await fetchJson(`/api/admin/orders/${orderId}/status`, {
                    method: "PUT",
                    body: JSON.stringify({ adminUserId: user.userId, status })
                });
                await this.refresh();
                return res.restoredCount || 0;
            }
            const local = readLocal();
            const order = local.orders.find(o => o.orderId === orderId);
            if (!order) throw new Error("Không tìm thấy đơn hàng.");
            const prev = order.status;
            order.status = status;
            let restored = 0;
            if (prev !== "Đã hủy" && status === "Đã hủy") {
                for (const item of order.items) {
                    const book = local.books.find(b => b.bookId === item.bookId);
                    if (book && String(book.bookType).toLowerCase() === "physical") {
                        book.stock = Number(book.stock || 0) + Number(item.quantity || 0);
                        restored += Number(item.quantity || 0);
                    }
                }
            }
            writeLocal(local);
            await this.refresh();
            return restored;
        },

        async resetDemo() {
            if (this.mode === "d1") {
                throw new Error("Trang đang dùng cơ sở dữ liệu thật Cloudflare D1, không thể đặt lại toàn bộ từ giao diện.");
            }
            const fresh = clone(BOOKHUB_SEED);
            writeLocal(fresh);
            writeSessionUserId(null);
            await this.refresh();
        }
    };

    window.BOOKHUB_SEED = BOOKHUB_SEED;
    window.BOOKHUB_VOUCHERS = VOUCHERS;
    window.calculateBookHubTotals = calculateTotals;
    window.BookHubAPI = BookHubAPI;
})();
