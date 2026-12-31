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
  [1, "Thép Đã Tôi Thế Đấy", "Nikolai Alekseyevich Ostrovsky", "Tác phẩm kể về cuộc đời gian khổ nhưng kiên cường của Pavel Korchagin (Pavka) — vượt lên số phận bằng nghị lực phi thường.", 135000, 0, "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=700&q=85", 1, "Ebook", 0, "KINH ĐIỂN", "NXB Văn Học", 640, 2022, 184, JSON.stringify([{"title":"Chương 1: Tuổi thơ dữ dội và khát vọng tự do","content":"Mở đầu hành trình của Pavel Korchagin (Pavka) là bức tranh hiện thực khắc nghiệt của một thị trấn nhỏ đầu thế kỷ hai mươi, nơi những đứa trẻ nghèo phải lớn lên sớm hơn tuổi. Hoàn cảnh thiếu thốn không làm tắt đi sự bướng bỉnh và lòng tự trọng của Pavka; ngược lại, từng va vấp đầu đời sớm rèn cho cậu tinh thần phản kháng trước bất công và thói quen không chịu khuất phục.\n\nĐiểm cuốn hút của phần mở đầu nằm ở cách tác giả dựng lên bầu không khí ngột ngạt của thời cuộc thông qua những chi tiết rất đời thường: căn bếp nóng nực ở ga tàu, những đêm làm việc kiệt sức và ánh mắt khao khát được học hỏi của một cậu bé bình thường. Pavka không phải kiểu anh hùng hoàn hảo ngay từ trang đầu tiên; cậu nóng nảy, đôi khi bồng bột, nhưng luôn chân thành và sẵn sàng bảo vệ bạn bè yếu thế.\n\nChính những biến cố tuổi mới lớn ấy đã đặt câu hỏi lớn xuyên suốt toàn bộ tác phẩm: một con người bình thường cần điều gì để đứng vững khi cuộc đời liên tiếp thử thách? Khi đọc trọn phần mở đầu này, người đọc sẽ cảm nhận được nguồn năng lượng tuổi trẻ mãnh liệt đang âm ỉ hình thành trước khi những cơn bão thật sự ập đến ở các chương tiếp theo."},{"title":"Chương 2: Lửa thử vàng nơi chiến trường và công trường","content":"Bước vào giai đoạn trưởng thành, Pavka phải đối diện với những thử thách còn cam go gấp bội so với thời niên thiếu. Không chỉ là hiểm nguy cận kề, điều khiến nhân vật trở nên đáng nhớ chính là khả năng biến gian khó thành môi trường tôi luyện ý chí — giống như thanh thép chỉ thật sự cứng cáp sau khi trải qua lửa đỏ và những nhát búa liên hồi.\n\nTrong những tháng ngày lao động xây dựng tuyến đường sắt giữa mùa đông rét buốt, tác giả khắc họa sâu sắc tinh thần đồng đội, sự sẻ chia miếng bánh khô và ý thức trách nhiệm với tập thể. Càng rơi vào cảnh đói lạnh, bệnh tật và thiếu thốn, người đọc càng thấy rõ sự chuyển hóa bên trong Pavka: từ một thanh niên hành động theo cảm tính trở thành người có kỷ luật, biết suy nghĩ cho đại cục.\n\nChương này đặt trọng tâm vào cái giá của lý tưởng. Mọi bước tiến đều đòi hỏi sự đánh đổi bằng sức khỏe, tuổi trẻ và những niềm vui riêng tư. Qua đó, tác phẩm mở ra một suy ngẫm vượt thời gian về sức chịu đựng phi thường của con người khi tìm thấy mục đích sống đủ lớn."},{"title":"Chương 3: Bi kịch thể xác và cuộc chiến trong tâm trí","content":"Một trong những đoạn xúc động nhất của tác phẩm diễn ra khi bệnh tật và vết thương cũ đồng loạt quật ngã nhân vật chính. Từ một người quen sống bằng hành động và chạy nhảy không biết mệt mỏi, Pavka bỗng bị buộc phải nằm bất động trong căn phòng lặng lẽ, mất dần khả năng vận động và đối mặt với bóng tối bao trùm đôi mắt.\n\nTrận chiến khó khăn nhất đời người đôi khi không diễn ra ở bên ngoài mà nằm ngay trong chính suy nghĩ của mình. Cậu từng rơi xuống đáy tuyệt vọng, từng tự hỏi liệu cuộc sống còn ý nghĩa gì khi bản thân không thể đóng góp theo cách cũ. Tác giả miêu tả rất chân thực sự giằng xé ấy mà không tô hồng, khiến độc giả đồng cảm sâu sắc với nỗi cô đơn tột độ của nhân vật.\n\nThế nhưng chính tại khoảnh khắc tưởng chừng mọi cánh cửa đã khép lại, sức mạnh tinh thần được tích lũy suốt những năm tháng gian khổ bắt đầu lên tiếng. Nếu đôi chân không thể bước tiếp và đôi mắt không còn nhìn thấy ánh sáng, liệu có con đường nào khác để tiếp tục sống có ích? Câu trả lời mở ra chương cuối đầy truyền cảm hứng."},{"title":"Chương 4: Cầm bút viết tiếp số phận","content":"Quyết định học viết văn trong hoàn cảnh gần như không còn nhìn thấy gì là minh chứng trọn vẹn nhất cho thông điệp cốt lõi của cuốn sách. Pavka tự tạo một khung giấy bằng bìa cứng để giữ cho từng dòng chữ không bị chồng lên nhau, kiên nhẫn ghi lại ký ức của mình bằng ý chí sắt đá.\n\nMỗi trang bản thảo không chỉ là câu chuyện của riêng nhân vật mà còn là tuyên ngôn về nghị lực con người trước nghịch cảnh. Những thất vọng tạm thời, kể cả lần bản thảo bị thất lạc qua đường bưu điện, vẫn không khiến cậu bỏ cuộc. Nhờ có gia đình, người đồng hành kiên nhẫn và niềm tin không lay chuyển, tác phẩm đầu tay cuối cùng cũng ra đời và chạm tới trái tim hàng triệu độc giả.\n\nKhép lại bốn chương phân tích, bài học lớn nhất còn đọng lại không thuộc về riêng một thời kỳ lịch sử nào. Đó là lời nhắc nhở nhẹ nhàng nhưng sâu sắc: cuộc đời chỉ có một lần duy nhất, hãy chọn sống sao cho khi ngoảnh lại, ta không phải nuối tiếc vì đã để những ngày tháng quý giá trôi qua hoài phí."}])],
  [2, "Kinh Tế Học", "Paul A. Samuelson & William D. Nordhaus", "Giới thiệu toàn diện về nguyên lý kinh tế học vi mô và vĩ mô, nền tảng vững chắc cho sinh viên và người làm kinh doanh.", 799000, 9, "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwKpXBQVdhJgj_uZXwOZYOIYNp9mcl9w_BWSpdAJT0Yg2kFO_4ozk6aIU&s=10", 2, "Physical", 0, "", "NXB Chính Trị Quốc Gia", 812, 2024, 132, JSON.stringify([{ title: "Chương 1: Nền tảng kinh tế học", content: "Hai tư tưởng lớn nhất xuyên suốt lịch sử kinh tế học là sự khan hiếm và tính hiệu quả." }, { title: "Chương 2: Thị trường & cung cầu", content: "Giá cả thị trường là tín hiệu trung tâm điều phối hành vi của người mua và người bán." }, { title: "Chương 3: Kinh tế vĩ mô hiện đại", content: "GDP, lạm phát và thất nghiệp là ba chỉ số then chốt giúp đánh giá sức khỏe nền kinh tế." }])],
  [3, "Atomic Habits", "James Clear", "Thay đổi tí hon, hiệu quả bất ngờ. Cuốn sách thực tiễn giúp bạn xây dựng thói quen tốt bằng hệ thống 4 quy luật đơn giản.", 129000, 25, "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=85", 4, "Physical", 1, "BÁN CHẠY", "NXB Thế Giới", 320, 2024, 540, JSON.stringify([{ title: "Chương 1: Sức mạnh của 1% mỗi ngày", content: "Thói quen chính là lãi kép của sự phát triển bản thân." }, { title: "Chương 2: Xây hệ thống", content: "Điều tạo nên khác biệt là hệ thống những thói quen nhỏ lặp đi lặp lại mỗi ngày." }, { title: "Chương 3: 4 quy luật", content: "Rõ ràng, hấp dẫn, dễ dàng và thỏa mãn." }])],
  [4, "Tư duy nhanh và chậm", "Daniel Kahneman", "Công trình kinh điển về tâm lý học hành vi giải thích hai hệ thống tư duy chi phối mọi quyết định trong cuộc sống.", 159000, 18, "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=85", 4, "Physical", 1, "NOBEL", "NXB Lao Động", 612, 2023, 410, JSON.stringify([{ title: "Chương 1: Hai hệ thống tư duy", content: "Hệ thống 1 nhanh và tự động; Hệ thống 2 chậm rãi và cần nỗ lực tập trung." }, { title: "Chương 2: Thiên kiến neo giữ", content: "Con số đầu tiên bạn nghe thấy thường kéo ước lượng lệch về phía nó." }, { title: "Chương 3: Ác cảm mất mát", content: "Nỗi đau mất tiền luôn lớn hơn niềm vui kiếm được cùng số tiền đó." }])],
  [5, "Thế giới lập trình", "BookHub Collection", "Tuyển tập kiến thức nền tảng về thuật toán, cấu trúc dữ liệu, phát triển web hiện đại và trí tuệ nhân tạo.", 189000, 0, "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=700&q=85", 3, "Ebook", 1, "MỚI", "BookHub Press", 420, 2026, 295, JSON.stringify([{"title":"Chương 1: Tư duy giải quyết vấn đề như một kỹ sư","content":"Học lập trình không bắt đầu từ việc học thuộc lòng cú pháp của thật nhiều ngôn ngữ, mà bắt đầu từ cách bạn phân tích một bài toán rối rắm thành những mảnh nhỏ rõ ràng, kiểm chứng được. Một đoạn code tốt không chỉ chạy đúng ở hiện tại mà còn phải dễ hiểu với chính bạn sau sáu tháng quay lại đọc.\n\nHãy tập thói quen đi qua bốn bước trước khi mở trình soạn thảo: làm rõ đầu vào và đầu ra mong muốn, liệt kê các trường hợp biên dễ gây lỗi, phác thảo luồng xử lý bằng lời thường, rồi mới viết mã nguồn tối giản để kiểm thử nhanh. Tư duy chia nhỏ giúp bạn không bao giờ bị choáng ngợp trước một dự án lớn.\n\nTrên thực tế, khoảng cách giữa người mới học và lập trình viên có kinh nghiệm không nằm ở tốc độ gõ phím, mà nằm ở cách họ đặt câu hỏi, đọc thông báo lỗi bình tĩnh và tìm ra nguyên nhân gốc rễ thay vì sửa mò bằng cách thử và sai.\n\nNgay từ bài tập nhỏ nhất như giỏ hàng hay trang đọc sách điện tử, nếu bạn giữ cấu trúc gọn gàng và tách riêng dữ liệu với giao diện, việc mở rộng tính năng mới ở các chương sau sẽ trở nên nhẹ nhàng hơn rất nhiều."},{"title":"Chương 2: Kiến trúc Client – Server và REST API","content":"Mọi ứng dụng web hiện đại đều dựa trên một cuộc đối thoại nhịp nhàng giữa hai phía: Client (trình duyệt hoặc ứng dụng trên điện thoại của người dùng) và Server (nơi xử lý logic nghiệp vụ, xác thực quyền và giao tiếp với cơ sở dữ liệu). Hai phía trò chuyện với nhau thông qua giao thức HTTP và định dạng dữ liệu JSON gọn nhẹ.\n\nKhi thiết kế REST API, sự nhất quán giúp đội nhóm làm việc nhanh gấp bội. Dùng đúng phương thức HTTP cho đúng mục đích: GET để đọc dữ liệu, POST để tạo mới, PUT hoặc PATCH để cập nhật và DELETE để xóa. Kèm theo đó là mã trạng thái chuẩn xác như 200 khi thành công, 400 khi đầu vào sai, 401 khi chưa đăng nhập và 403 khi không đủ quyền.\n\nMột nguyên tắc bảo mật sống còn là không bao giờ chỉ kiểm tra quyền ở phía giao diện. Dù bạn ẩn nút mua hay làm mờ nội dung bằng CSS, người dùng am hiểu kỹ thuật vẫn có thể mở công cụ trình duyệt xem mã nguồn. Do đó, dữ liệu nhạy cảm hoặc chương sách trả phí bắt buộc phải được lọc và bảo vệ ngay từ tầng Server — giống hệt cơ chế Paywall đang chạy trên chính BookHub này."},{"title":"Chương 3: Edge Computing, Workers và Cloudflare D1","content":"Trong mô hình truyền thống, bạn phải thuê một máy chủ đặt cố định ở một quốc gia, tự cài hệ điều hành, vá lỗi bảo mật và lo lắng mỗi khi lượng người truy cập tăng đột biến. Edge Computing đảo ngược cách làm đó bằng việc đưa mã nguồn chạy phân tán ở hàng trăm trung tâm dữ liệu gần người dùng nhất trên toàn cầu.\n\nCloudflare Workers cho phép bạn triển khai đồng thời cả giao diện tĩnh (Static Assets) lẫn API backend trong một gói duy nhất mà không cần quản lý máy chủ rườm rà. Độ trễ phản hồi giảm xuống mức cực thấp, còn chi phí vận hành ban đầu có thể bắt đầu hoàn toàn miễn phí cho các dự án học tập và sản phẩm khởi nghiệp.\n\nKết hợp cùng Cloudflare D1 — cơ sở dữ liệu quan hệ SQLite chạy ở biên — bạn có đầy đủ sức mạnh của SQL chuẩn (bảng, khóa chính, batch giao dịch, truy vấn nối bảng) ngay cạnh Worker. Chỉ cần cẩn thận thiết kế schema rõ ràng và luôn dùng câu lệnh truy vấn có tham số (prepared statements) để phòng chống SQL Injection, ứng dụng của bạn đã đạt chuẩn thực tế rất vững vàng."},{"title":"Chương 4: Tối ưu trải nghiệm người dùng và bảo mật web","content":"Một sản phẩm kỹ thuật dù mạnh mẽ đến đâu nhưng giao diện khó hiểu, phản hồi chậm hoặc vỡ bố cục trên điện thoại thì người dùng vẫn sẽ rời đi chỉ sau vài giây. Trải nghiệm người dùng tốt đến từ những chi tiết nhỏ: nút bấm phản hồi tức thì, thông báo lỗi nói bằng ngôn ngữ dễ hiểu, trạng thái tải dữ liệu rõ ràng và khả năng đọc thoải mái trên mọi kích thước màn hình.\n\nSong song với trải nghiệm mượt mà là ba lớp phòng thủ tối thiểu bạn nên áp dụng cho mọi trang web công khai. Thứ nhất, luôn thoát ký tự HTML đặc biệt (escape HTML) trước khi hiển thị dữ liệu do người dùng nhập để tránh tấn công XSS. Thứ hai, không trả về mật khẩu hoặc thông tin nội bộ trong các endpoint API công cộng. Thứ ba, giữ tách biệt cấu hình nhạy cảm và tệp hệ thống thông qua tệp bỏ qua như .assetsignore.\n\nKhi bạn kết hợp được tư duy kiến trúc sạch, backend vững chắc ở phía Cloud D1 và giao diện tinh tế hướng tới độc giả, dự án không còn là bài tập trên lớp nữa — nó đã trở thành một sản phẩm web hoàn chỉnh sẵn sàng phục vụ người dùng thật trên internet."}])],
  [6, "Cha giàu cha nghèo", "Robert T. Kiyosaki", "Bài học nền tảng về tư duy tài chính cá nhân, sự khác biệt giữa tài sản và tiêu sản.", 119000, 15, "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=700&q=85", 2, "Physical", 1, "", "NXB Trẻ", 336, 2023, 620, JSON.stringify([{"title":"Chương 1: Đừng làm việc suốt đời chỉ vì tiền","content":"Điểm khác biệt lớn nhất trong tư duy tài chính thường không nằm ở mức lương khởi điểm, mà ở cách mỗi người phản ứng khi nhận được đồng tiền đầu tiên. Phần lớn chúng ta được dạy cách học giỏi để tìm một công việc ổn định, nhưng hiếm khi được hướng dẫn cách quản lý và nhân lên số tiền mình kiếm được.\n\nKhi thu nhập tăng lên, nhiều người lập tức nâng mức chi tiêu tương ứng — mua đồ đắt hơn, đổi xe sớm hơn — và rơi vào vòng lặp làm việc càng chăm chỉ nhưng vẫn thiếu thốn. Thoát khỏi vòng lặp ấy bắt đầu từ việc học cách nhìn tiền bạc như một công cụ tạo giá trị chứ không chỉ là phần thưởng ngắn hạn để tiêu xài.\n\nNgay từ tuổi đôi mươi, rèn thói quen ghi chép dòng tiền, dành ra một tỷ lệ tiết kiệm cố định trước khi chi tiêu và đầu tư vào kỹ năng chuyên môn sẽ tạo ra lợi thế khổng lồ cho mười năm sau."},{"title":"Chương 2: Phân biệt rõ tài sản và tiêu sản","content":"Một định nghĩa cực kỳ ngắn gọn và thực tế giúp bạn đánh giá gần như mọi quyết định mua sắm lớn: tài sản là thứ bỏ tiền vào túi bạn theo thời gian, còn tiêu sản là thứ liên tục lấy tiền ra khỏi túi bạn thông qua chi phí bảo trì, khấu hao hoặc lãi vay.\n\nNhầm lẫn phổ biến nhất là coi mọi món đồ giá trị cao đều là tài sản. Một chiếc điện thoại đời mới mua trả góp hay một căn nhà vượt xa khả năng trả nợ có thể trở thành gánh nặng kéo tụt dòng tiền hàng tháng nếu nó không sinh ra thu nhập hoặc giá trị gia tăng rõ ràng.\n\nNguyên tắc giữ sức khỏe tài chính rất dễ nhớ: ưu tiên tích lũy những thứ tạo ra dòng tiền hoặc nâng cao năng lực kiếm tiền — như kiến thức thực chiến, công cụ làm việc hiệu quả và các khoản đầu tư an toàn dài hạn — trước khi chi tiền cho tiện nghi xa xỉ."},{"title":"Chương 3: Xây dựng lộ trình tự do tài chính thực tế","content":"Tự do tài chính không có nghĩa là trở thành tỷ phú qua một đêm hay ngừng làm việc hoàn toàn. Với phần lớn mọi người, cột mốc đáng mơ ước nhất là khi nguồn thu nhập dự phòng và tài sản sinh lời đủ trang trải chi phí sinh hoạt thiết yếu, giúp bạn có quyền nói không với những lựa chọn mình không mong muốn.\n\nHãy đi từng bước chắc chắn: trước tiên lập quỹ dự phòng từ ba đến sáu tháng chi tiêu, sau đó tránh xa các khoản nợ tiêu dùng lãi suất cao, đồng thời kiên trì trau dồi một kỹ năng có nhu cầu thị trường tốt.\n\nKiên nhẫn và kỷ luật luôn chiến thắng những lời hứa làm giàu nhanh. Khi hiểu rõ quy luật của dòng tiền, đồng tiền dần trở thành người trợ lý thầm lặng phục vụ lại mục tiêu sống của chính bạn."}])],
  [7, "Nhà Giả Kim", "Paulo Coelho", "Hành trình theo đuổi vận mệnh và lắng nghe trái tim của cậu bé chăn cừu Santiago.", 89000, 4, "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=700&q=85", 1, "Physical", 0, "SẮP HẾT", "NXB Hội Nhà Văn", 228, 2024, 780, JSON.stringify([{"title":"Chương 1: Giấc mơ lặp lại của chàng chăn cừu","content":"Santiago là một cậu bé chăn cừu trẻ tuổi sống thong dong dưới bầu trời rộng lớn của xứ Andalusia. Cậu vốn chẳng đòi hỏi gì nhiều ngoài bầy cừu, một cuốn sách dày để vừa đọc vừa làm gối ngủ, và những chuyến đi ngắn ghé thăm các thị trấn quen thuộc.\n\nThế nhưng giấc mơ kỳ lạ lặp đi lặp lại hai lần về một kho báu ẩn giấu dưới chân Kim Tự Tháp Ai Cập đã đánh thức sự tò mò sâu thẳm bên trong cậu. Giữa cuộc sống quen thuộc an toàn và tiếng gọi mơ hồ của hành trình chưa biết trước, ai cũng từng đứng ở ngã rẽ giống như Santiago.\n\nLời khuyên đầu tiên mà cậu nhận được trên đường đi là: đừng để nỗi sợ thất bại hay thói quen ổn định khiến bạn quên mất ước mơ ban đầu của mình. Chuyến phiêu lưu thực sự bắt đầu từ bước chân đầu tiên dám rời khỏi vùng quen thuộc."},{"title":"Chương 2: Học cách đọc những dấu hiệu của cuộc sống","content":"Hành trình vượt sa mạc không hề bằng phẳng. Santiago từng bị lừa mất sạch tiền bạc ở một vùng đất lạ, từng phải làm thuê trong tiệm pha lê nhiều tháng trời để gom góp lại từng đồng bạc lẻ. Chính những cú vấp ấy giúp cậu nhận ra rằng thử thách không phải dấu chấm hết, mà là bài kiểm tra sự kiên định.\n\nTại tiệm pha lê, cậu học cách quan sát nhu cầu thật sự của người xung quanh, biến ý tưởng nhỏ thành giá trị thiết thực và nhận ra nhiều người cả đời chỉ đứng nhìn ước mơ vì sợ rằng nếu thực hiện được rồi họ sẽ không còn gì để theo đuổi nữa.\n\nKhi bạn mở lòng học hỏi từ mỗi người gặp trên đường, cả sa mạc tưởng chừng khô cằn cũng dần hiện ra những bài học quý giá."},{"title":"Chương 3: Lắng nghe trái tim và kho báu thực sự","content":"Càng đi gần đến đích, nỗi do dự càng lớn hơn — đó là thử thách tâm lý cuối cùng mà bất kỳ người theo đuổi mục tiêu nào cũng gặp phải. Giây phút tăm tối nhất của đêm luôn xuất hiện ngay trước khi bình minh ló rạng.\n\nQua câu chuyện giàu chất thơ, độc giả nhận ra rằng giá trị lớn nhất của chuyến đi không chỉ nằm ở rương vàng cuối con đường. Chính sự trưởng thành, lòng can đảm, tình yêu và khả năng hiểu được chính mình trong suốt hành trình mới là kho báu không ai có thể lấy mất.\n\nĐôi khi thứ chúng ta lặn lội đi tìm ở tận chân trời xa xôi lại vốn bắt đầu từ chính nơi mình đứng — nhưng chỉ khi đã dám lên đường, ta mới đủ sáng suốt để nhận ra nó."}])],
  [8, "Đắc Nhân Tâm", "Dale Carnegie", "Nghệ thuật thu phục lòng người, giao tiếp tinh tế và xây dựng mối quan hệ bền vững.", 96000, 30, "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=700&q=85", 4, "Physical", 0, "BÁN CHẠY", "NXB Tổng Hợp TP.HCM", 320, 2025, 890, JSON.stringify([{"title":"Chương 1: Đừng chỉ trích, oán trách hay than phiền","content":"Phản ứng tự nhiên của con người khi gặp sai sót là nhanh chóng đổ lỗi và phê phán gay gắt. Tuy nhiên, lời chỉ trích hiếm khi làm đối phương thay đổi tích cực; ngược lại, nó đặt họ vào thế phòng thủ và nuôi dưỡng sự tự ái.\n\nBản chất con người luôn khao khát được tôn trọng và cảm thấy mình có giá trị. Thay vì vội vàng phán xét hành động bề nổi, hãy thử lùi lại một nhịp và tự hỏi: nếu ở đúng hoàn cảnh, áp lực và vốn kinh nghiệm của họ, liệu mình có chắc sẽ làm tốt hơn không?\n\nSự bao dung đúng lúc không phải là thỏa hiệp với sai lầm, mà là cách khôn ngoan để giữ lại thiện chí hợp tác và giải quyết vấn đề hiệu quả hơn."},{"title":"Chương 2: Quan tâm chân thành đến người khác","content":"Một bí mật giao tiếp đơn giản mà nhiều người thường bỏ quên: bạn sẽ dễ dàng kết nối với hàng chục người hơn khi bạn thật lòng quan tâm đến câu chuyện của họ, thay vì dành cả buổi cố gắng chứng minh mình thú vị.\n\nHãy nhớ và gọi đúng tên người đối diện, lắng nghe trọn vẹn không ngắt lời, và đặt những câu hỏi mở về điều họ yêu thích. Đôi khi một cái gật đầu đồng cảm còn có sức mạnh chữa lành và gắn kết hơn cả trăm lời khuyên thông thái.\n\nLời khen chân thành khác hoàn toàn lời nịnh nọt giả tạo. Nó xuất phát từ sự quan sát tinh tế và lòng trân trọng thật sự dành cho nỗ lực của người bên cạnh."},{"title":"Chương 3: Cách thuyết phục mà không gây tranh cãi","content":"Không ai thật sự chiến thắng trong một cuộc tranh cãi gay gắt. Dù bạn có dồn đối phương vào chân tường bằng lý lẽ sắc bén đến đâu, họ vẫn sẽ giữ nguyên quan điểm trong lòng chỉ vì lòng tự tôn bị tổn thương.\n\nNgười giao tiếp tinh tế luôn bắt đầu bằng điểm chung để tạo bầu không khí thiện cảm, tôn trọng góc nhìn khác biệt và dẫn dắt câu chuyện theo cách giúp đối phương tự thấy lợi ích của giải pháp mới.\n\nGiao tiếp khéo léo không phải thủ thuật thao túng mà là nghệ thuật đối nhân xử thế xuất phát từ sự tử tế và thấu hiểu chân thành."}])],
  [9, "Clean Code", "Robert C. Martin", "Cẩm nang kinh điển giúp lập trình viên viết mã nguồn sạch, dễ đọc và dễ bảo trì.", 265000, 12, "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=700&q=85", 3, "Physical", 0, "HOT IT", "NXB Khoa Học & Kỹ Thuật", 464, 2024, 365, JSON.stringify([{"title":"Chương 1: Đặt tên có ý nghĩa và trung thực","content":"Mã nguồn được đọc nhiều gấp mười lần so với số lần nó được viết ra. Bởi vậy, đầu tư thêm vài giây để chọn một cái tên biến hay tên hàm rõ nghĩa sẽ tiết kiệm cho cả đội nhóm hàng giờ phỏng đoán sau này.\n\nMột cái tên tốt phải trả lời được ngay câu hỏi: biến này chứa gì, vì sao nó tồn tại và hàm này làm nhiệm vụ gì — không cần kèm theo chú thích dài dòng giải thích. Hãy tránh những cái tên chung chung kiểu data, temp, item1 hoặc viết tắt khó hiểu chỉ một mình tác giả nhớ.\n\nKhi bạn đổi cách đặt tên sao cho chính xác hơn, bạn thường phát hiện luôn những chỗ thiết kế còn lẫn lộn trách nhiệm và làm mã nguồn sáng sủa hơn rõ rệt."},{"title":"Chương 2: Hàm ngắn gọn và một trách nhiệm duy nhất","content":"Một quy tắc vàng khi viết mã sạch là mỗi hàm chỉ nên làm tốt một việc duy nhất và đặt ở cùng một mức độ trừu tượng. Khi một hàm dài hàng trăm dòng vừa đọc request, vừa kiểm tra lỗi, vừa tính tiền, vừa gửi email, bất kỳ chỉnh sửa nhỏ nào cũng dễ kéo theo lỗi dây chuyền.\n\nTách nhỏ hàm giúp code dễ đọc như một bài văn mạch lạc từ trên xuống dưới, đồng thời việc viết kiểm thử tự động và tái sử dụng các đoạn logic cũng trở nên đơn giản hơn hẳn.\n\nĐừng ngại đặt nhiều hàm phụ nhỏ gọn có tên mô tả rõ ràng; thời gian máy tính thực thi lời gọi hàm không đáng kể so với chi phí con người bỏ ra để bảo trì một khối mã rối rắm."},{"title":"Chương 3: Nguyên tắc Hướng đạo sinh và dọn dẹp code","content":"Không có hệ thống phần mềm nào hoàn hảo mãi mãi ngay từ bản đầu tiên. Điều tạo nên sự khác biệt giữa dự án bền vững và dự án nhanh chóng xuống cấp là kỷ luật cải tiến nhỏ mỗi ngày: hãy luôn rời khỏi một tệp code trong trạng thái sạch hơn một chút so với lúc bạn mở nó.\n\nĐổi lại một tên biến mờ nghĩa, xóa một đoạn code thừa bị comment bỏ quên, hay tách một câu điều kiện lồng nhau quá sâu — tất cả chỉ mất vài phút nhưng giữ cho cả dự án luôn linh hoạt khi mở rộng tính năng mới.\n\nViết code cho máy chạy được là kỹ năng cơ bản; viết code để đồng đội đọc hiểu và yêu thích mới là dấu ấn của một kỹ sư chuyên nghiệp."}])],
  [10, "Sapiens: Lược Sử Loài Người", "Yuval Noah Harari", "Góc nhìn đột phá về hành trình phát triển của loài người qua các cuộc cách mạng lớn.", 198000, 3, "https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=700&q=85", 1, "Physical", 0, "SẮP HẾT", "NXB Tri Thức", 560, 2024, 510, JSON.stringify([{"title":"Chương 1: Cách mạng Nhận thức và sức mạnh kể chuyện","content":"Cách đây khoảng bảy mươi nghìn năm, tổ tiên Homo Sapiens của chúng ta không hề vượt trội về sức mạnh cơ bắp so với nhiều loài khác. Thế nhưng bước ngoặt mang tên Cách mạng Nhận thức đã thay đổi hoàn toàn lịch sử hành tinh.\n\nVũ khí lợi hại nhất giúp loài người vươn lên đứng đầu không chỉ là ngôn ngữ miêu tả nguy hiểm đơn thuần, mà là khả năng tạo ra và cùng tin vào những câu chuyện tưởng tượng chung: luật pháp, tiền tệ, quốc gia và doanh nghiệp.\n\nNhờ những niềm tin chung ấy, hàng nghìn thậm chí hàng triệu người chưa từng quen biết nhau vẫn có thể hợp tác trật tự và linh hoạt ở quy mô mà không loài sinh vật nào khác đạt được."},{"title":"Chương 2: Cách mạng Nông nghiệp — Tiến bước hay đánh đổi?","content":"Chúng ta thường ca ngợi việc chuyển từ săn bắt hái lượm sang định cư trồng trọt là bước tiến vĩ đại. Tuy nhiên, góc nhìn mới mẻ của tác giả đặt ra câu hỏi ngược lại: liệu con người thuần hóa lúa mì, hay chính lúa mì đã buộc con người phải làm việc vất vả hơn từ sáng đến tối?\n\nNông nghiệp tạo ra lượng lương thực dồi dào giúp dân số bùng nổ nhanh chóng, nhưng đổi lại mỗi cá nhân phải gánh nhiều lao động nặng nhọc hơn, chế độ ăn đơn điệu hơn và dễ tổn thương trước mất mùa hay dịch bệnh.\n\nLịch sử nhắc ta nhớ rằng không phải tiến bộ nào giúp cả tập thể phát triển lớn hơn cũng tự động làm mỗi cá nhân hạnh phúc hơn ngay lập tức."},{"title":"Chương 3: Cách mạng Khoa học và sự khiêm tốn tri thức","content":"Bí mật bùng nổ của Cách mạng Khoa học bắt nguồn từ một câu nói tưởng chừng đơn giản nhưng vô cùng dũng cảm: Chúng ta không biết. Khác với các hệ thống tri thức xưa tin rằng mọi câu trả lời đã được viết sẵn, khoa học hiện đại đặt nền móng trên sự thừa nhận giới hạn của mình.\n\nNhờ sẵn sàng quan sát, đo đạc, thử nghiệm và chấp nhận sửa sai, nhân loại đã đạt được những thành tựu phi thường trong y học, công nghệ và khám phá vũ trụ chỉ trong vài thế kỷ gần đây.\n\nNhưng sức mạnh công nghệ càng lớn thì câu hỏi đạo đức càng quan trọng: khi có thể tạo ra hầu hết mọi thứ, chúng ta thật sự muốn trở thành ai?"}])],
  [11, "Tâm Lý Học Về Tiền", "Morgan Housel", "19 câu chuyện sâu sắc cho thấy thành công tài chính phụ thuộc vào hành vi và cảm xúc.", 145000, 0, "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=700&q=85", 2, "Ebook", 0, "E-BOOK", "NXB Dân Trí", 384, 2025, 472, JSON.stringify([{"title":"Chương 1: Không ai điên cả trong câu chuyện tiền bạc","content":"Một người sinh ra trong giai đoạn lạm phát cao sẽ nhìn nhận rủi ro khác hoàn toàn với một người lớn lên giữa thời kỳ công nghệ bùng nổ. Khi đánh giá quyết định tài chính của người khác, chúng ta thường vội vàng dán nhãn họ tham lam hoặc quá rụt rè mà quên mất trải nghiệm cá nhân mới là thứ chiếm phần lớn lăng kính của mỗi người.\n\nKiến thức tài chính mà bạn đọc trong sách báo chỉ chiếm một phần nhỏ trong cách con người thật sự hành xử. Một người có thể hiểu rõ mọi công thức tính toán lãi suất nhưng vẫn hoảng loạn bán tháo tài sản khi thị trường sụt giảm, hoặc chi tiêu quá tay vì muốn chứng tỏ bản thân trước bạn bè.\n\nVì vậy, muốn quản lý tiền bạc hiệu quả, điều đầu tiên không phải tìm công thức phức tạp nhất, mà là thấu hiểu chính tâm lý, nỗi sợ và lịch sử trải nghiệm của bản thân mình.\n\nBài học mở đầu này giúp bạn bớt khắt khe khi nhìn người khác và tỉnh táo hơn khi lắng nghe lời khuyên đầu tư — bởi mục tiêu và mức chịu đựng rủi ro của mỗi người không bao giờ giống hệt nhau."},{"title":"Chương 2: Kỹ năng khó nhất là biết đủ","content":"Có một câu chuyện ngụ ngôn hiện đại rất đáng suy ngẫm: một nhà văn nói với người bạn rằng ông sở hữu một thứ mà vị tỷ phú giàu có bậc nhất kia không có — đó là cảm giác đã đủ. Trong tài chính cá nhân, kỹ năng khó rèn luyện nhất không phải kiếm thật nhiều tiền, mà là giữ cho cột mốc kỳ vọng của bạn ngừng dịch chuyển lên cao mãi.\n\nSo sánh xã hội là cuộc đua không bao giờ có vạch đích. Khi bạn đạt được thu nhập mục tiêu, bạn lập tức thấy xung quanh có người cao hơn; cứ như thế, sự hài lòng luôn bị đẩy lùi về tương lai. Nhiều bi kịch tài chính nổi tiếng xảy ra không phải vì thiếu tiền sống, mà vì những người đã có rất nhiều vẫn liều lĩnh đánh cược những thứ không thể mất để giành lấy thứ mình không thật sự cần.\n\nDanh tiếng, tự do, gia đình và sự bình yên trong tâm trí là những tài sản vô giá. Không có khoản lợi nhuận nào đáng để đánh đổi những điều ấy chỉ vì không biết điểm dừng hợp lý."},{"title":"Chương 3: Lãi kép và nghệ thuật sống sót dài hạn","content":"Điều làm nên sự kỳ diệu của lãi kép không nằm ở việc đạt mức sinh lời thật sốc trong một năm, mà nằm ở việc duy trì mức tăng trưởng hợp lý trong một khoảng thời gian thật dài mà không bị đứt gãy giữa chừng.\n\nĐa phần mọi người tập trung hết sức vào việc làm sao để giàu nhanh nhất, nhưng người khôn ngoan lại đặt câu hỏi: làm sao để không bao giờ bị loại khỏi cuộc chơi? Luôn giữ một biên độ an toàn — như quỹ tiền mặt dự phòng, không vay mượn quá sức và đa dạng hóa rủi ro — giúp bạn ngủ ngon và vượt qua những giai đoạn bất ngờ của cuộc sống.\n\nHãy nhớ rằng sự giàu có thật sự là phần bạn không nhìn thấy ở bên ngoài: những món đồ xa xỉ không mua, những khoản nợ không gánh và những khoản tích lũy thầm lặng đang làm việc cho tương lai của bạn."},{"title":"Chương 4: Cổ tức cao nhất của tiền bạc là quyền tự do","content":"Nếu hỏi phần lớn mọi người điều gì mang lại hạnh phúc bền vững nhất, câu trả lời rất ít khi là một món đồ đắt tiền cụ thể. Thứ khiến con người thực sự mãn nguyện là khả năng thức dậy mỗi sáng và chủ động nói: hôm nay tôi có thể chọn làm điều mình muốn, cùng người mình yêu quý, vào thời điểm tôi cảm thấy phù hợp.\n\nĐó chính là cổ tức cao nhất mà tiền bạc mang lại — quyền kiểm soát thời gian. Một người kiếm thu nhập vừa phải nhưng chi tiêu có kế hoạch và sở hữu quỹ dự phòng vững vàng thường cảm thấy tự do và thanh thản hơn nhiều so với người thu nhập cao nhưng bị trói chặt bởi áp lực trả nợ.\n\nKhép lại bốn chương sách điện tử này, hãy bắt đầu từ những thói quen nhỏ nhưng bền vững ngay hôm nay: tiết kiệm đều đặn, giữ biên độ an toàn, tránh chạy theo cuộc chơi của người khác và dùng tiền để mua lấy sự bình an lẫn thời gian quý giá cho chính cuộc đời mình."}])],
  [12, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài", "Kiệt tác văn học thiếu nhi Việt Nam về hành trình trưởng thành và tình bạn.", 75000, 22, "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=700&q=85", 1, "Physical", 0, "", "NXB Kim Đồng", 144, 2024, 640, JSON.stringify([{"title":"Chương 1: Bài học đường đời đầu tiên","content":"Mở đầu câu chuyện, chú Dế Mèn hiện lên đầy sinh động với thân hình cường tráng, đôi càng mẫm bóng và dáng đi oai vệ. Bởi chăm chỉ ăn uống điều độ và vận động sớm nên Mèn ta lớn nhanh vượt trội — nhưng cũng chính từ đó mà nảy sinh thói kiêu căng, xem thường những bạn nhỏ yếu ớt quanh mình.\n\nTrò đùa dại dột trêu chị Cốc bên bờ đầm tưởng chỉ để mua vui đã gây ra hậu quả đau lòng cho cậu bạn Dế Choắt gầy gò hàng xóm. Giây phút chứng kiến sự ra đi của bạn và nghe lời khuyên chân thành trước lúc chia ly trở thành bước ngoặt khiến Dế Mèn tỉnh ngộ sâu sắc.\n\nCâu văn dung dị giàu hình ảnh của nhà văn Tô Hoài mang đến bài học gần gũi cho mọi lứa tuổi: tuổi trẻ có thể nông nổi vấp ngã, nhưng điều quyết định giá trị một con người là biết nhận lỗi và sống chín chắn hơn sau mỗi sai lầm."},{"title":"Chương 2: Lên đường phiêu lưu và kết nghĩa anh em","content":"Không muốn chỉ quẩn quanh xó hang chật hẹp, Dế Mèn quyết định lên đường ngao du để mở mang tầm mắt. Trong hành trình gian nan qua nhiều vùng cỏ cây, cậu gặp gỡ Dế Trũi — một người bạn hiền lành, dũng cảm và hết lòng vì nghĩa lớn.\n\nKhi Trũi gặp nạn, Dế Mèn không còn bỏ chạy hèn nhát như trước nữa mà biết dũng cảm đứng ra gánh vác và tìm cách giải cứu bạn. Tình anh em gắn bó ấy giúp cả hai vượt qua biết bao thử thách từ thiên nhiên đến những cuộc đụng độ bất ngờ.\n\nMỗi chặng đường đi qua đều làm phong phú thêm thế giới nội tâm của Mèn: cậu biết lắng nghe hơn, biết đặt mình vào vị trí người khác và trân trọng từng tình bạn chân thành."},{"title":"Chương 3: Khát vọng thế giới đại đồng","content":"Càng đi xa và gặp nhiều loài vật khác nhau — từ bác Xiến Tóc, chị Nhà Trò đến cộng đồng kiến cần cù — Dế Mèn càng hiểu rằng dù khác biệt hình dáng hay tập tính, muôn loài đều mong muốn sống hòa bình và yêu thương lẫn nhau.\n\nNhững trang cuối khép lại trong không khí ấm áp của lý tưởng đoàn kết và khát vọng khám phá chưa bao giờ tắt. Tác phẩm vì thế không chỉ là truyện thiếu nhi thú vị mà còn là hành trang trưởng thành đầy ý nghĩa qua nhiều thế hệ độc giả Việt Nam."}])],
  [13, "Thiết Kế Hệ Thống Thực Chiến", "Alex Xu (Bản tiếng Việt)", "Hướng dẫn trực quan cách thiết kế hệ thống phân tán, caching, CDN và cơ sở dữ liệu chịu tải cao.", 299000, 0, "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=700&q=85", 3, "Ebook", 0, "E-BOOK", "BookHub Press", 368, 2026, 258, JSON.stringify([{"title":"Chương 1: Mở rộng từ một người dùng lên hàng triệu","content":"Khi mới xây dựng sản phẩm đầu tay, điều tốt nhất bạn nên làm là giữ kiến trúc thật đơn giản: một máy chủ web, một cơ sở dữ liệu và luồng triển khai gọn nhẹ. Đừng vội dựng hàng chục microservice phức tạp khi chưa có người dùng thật, vì điều đó chỉ làm chậm tốc độ phát triển.\n\nKhi lượng truy cập bắt đầu tăng lên, những nút thắt cổ chai rõ ràng sẽ xuất hiện theo từng giai đoạn: đầu tiên là tách cơ sở dữ liệu khỏi máy chủ ứng dụng, tiếp theo là bổ sung bộ cân bằng tải (Load Balancer) đứng trước nhiều máy chủ xử lý song song, và cấu hình sao chép dữ liệu (Replication) để giảm tải cho các truy vấn đọc vốn chiếm tỷ trọng áp đảo.\n\nBí quyết của người thiết kế hệ thống giỏi là luôn đo đạc số liệu thực tế trước khi tối ưu. Nâng cấp đúng chỗ đang nghẽn cổ chai sẽ mang lại hiệu quả vượt trội mà vẫn giữ được chi phí vận hành trong tầm kiểm soát.\n\nNền tảng mở rộng từng bước này là kim chỉ nam giúp bạn đọc hiểu dễ dàng các kỹ thuật đệm dữ liệu, phân phối biên và chịu lỗi được phân tích ở các chương tiếp theo."},{"title":"Chương 2: Caching, CDN và chiến lược đọc nhanh","content":"Trong hầu hết ứng dụng web thương mại điện tử hay thư viện sách, tỷ lệ đọc dữ liệu thường cao gấp chục lần so với ghi dữ liệu. Nếu cứ mỗi lần khách mở trang chủ hệ thống lại chạy truy vấn nặng vào cơ sở dữ liệu chính, tốc độ sẽ sớm chững lại vào giờ cao điểm.\n\nBộ nhớ đệm (Cache) giữ lại kết quả của những truy vấn phổ biến trong bộ nhớ truy xuất nhanh để trả lời lập tức cho hàng nghìn lượt khách tiếp theo. Đi kèm với đó là mạng phân phối nội dung (CDN) lưu trữ sẵn ảnh bìa, tệp CSS và JavaScript tại các máy chủ biên nằm sát người dùng địa phương.\n\nTuy nhiên, bộ nhớ đệm luôn đi kèm bài toán khó nhất: khi nào thì làm mới dữ liệu cũ (Cache Invalidation)? Bạn cần kết hợp thời gian hết hạn hợp lý (TTL) và xóa cache có chủ đích mỗi khi Admin chỉnh sửa thông tin sách hoặc giá bán, đảm bảo khách luôn thấy dữ liệu chính xác mà vẫn tải trang mượt mà."},{"title":"Chương 3: Thiết kế cơ sở dữ liệu và độ tin cậy giao dịch","content":"Dữ liệu là tài sản quý giá nhất của mọi sản phẩm phần mềm; giao diện hỏng có thể sửa lại trong năm phút, nhưng dữ liệu đơn hàng bị sai lệch hoặc mất mát sẽ phá vỡ niềm tin của khách hàng. Khi thiết kế schema SQL, hãy đặt rõ khóa chính, khóa ngoại, ràng buộc không trùng lặp (UNIQUE) và chỉ mục (INDEX) cho các cột hay tìm kiếm.\n\nVới những thao tác quan trọng như thanh toán đơn hàng — vừa tạo bản ghi hóa đơn, vừa trừ tồn kho, vừa xóa giỏ hàng và mở khóa quyền đọc E-book — hãy gom chúng vào cùng một giao dịch hoặc batch nguyên tử. Nhờ vậy, hệ thống tránh được tình huống dở dang như khách bị trừ tiền nhưng sách chưa được mở khóa.\n\nĐồng thời, thiết kế các API nhạy cảm theo hướng idempotent (an toàn khi bị gọi lặp lại do mạng chập chờn) giúp giảm thiểu tối đa lỗi tạo đơn trùng lặp khi người dùng bấm nút xác nhận hai lần liên tiếp."},{"title":"Chương 4: Quan sát hệ thống, bảo mật và sẵn sàng mở rộng","content":"Một hệ thống chạy ngoài môi trường thật không bao giờ tránh khỏi sự cố bất ngờ. Điều làm nên sự chuyên nghiệp là khả năng phát hiện lỗi sớm trước khi người dùng kịp phàn nàn nhờ ba trụ cột quan sát: log có cấu trúc (Logs), chỉ số hiệu năng (Metrics) và truy vết luồng request (Traces).\n\nTrên Cloudflare Workers, việc bật observability giúp bạn nhìn rõ endpoint nào phản hồi chậm, truy vấn D1 nào tốn nhiều thời gian hay lỗi nào mới xuất hiện sau bản deploy gần nhất. Khi có đầy đủ bằng chứng số liệu, quá trình sửa lỗi nhanh hơn gấp nhiều lần so với suy đoán.\n\nKhép lại cuốn E-book thực chiến, hãy giữ thói quen suy nghĩ theo sự đánh đổi (trade-offs): không có kiến trúc nào hoàn hảo tuyệt đối cho mọi bài toán. Chọn thiết kế đủ đơn giản để đội ngũ làm chủ được, đủ chắc chắn để bảo vệ dữ liệu và đủ linh hoạt để mở rộng khi sản phẩm lớn mạnh."}])],
  [14, "Cây Cam Ngọt Của Tôi", "José Mauro de Vasconcelos", "Câu chuyện đầy xúc động về cậu bé Zezé hồn nhiên và khao khát được yêu thương.", 108000, 2, "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=700&q=85", 1, "Physical", 0, "SẮP HẾT", "NXB Hội Nhà Văn", 244, 2024, 530, JSON.stringify([{"title":"Chương 1: Cậu bé năm tuổi mang tâm hồn nhạy cảm","content":"Zezé lớn lên trong một gia đình đông con nghèo khó tại Brazil, nơi người lớn luôn quay cuồng với nỗi lo cơm áo nên đôi khi quên mất sự dịu dàng dành cho con trẻ. Nghịch ngợm, lém lỉnh nhưng lại tự biết đọc từ rất sớm, cậu bé năm tuổi ấy mang trong mình trí tưởng tượng phong phú đáng kinh ngạc.\n\nKhi gia đình chuyển nhà, giữa khu vườn nhỏ phía sau, Zezé tìm thấy một cây cam ngọt bé xíu mà cậu đặt tên là Minguinho. Đối với cậu, cây cam không chỉ là cái cây vô tri mà là người bạn bí mật biết lắng nghe mọi ước mơ, niềm vui và cả những vết xước chưa thể kể cùng ai.\n\nTrang sách mở đầu dung dị mà đầy chất thơ khiến người đọc vừa bật cười trước sự hồn nhiên của tuổi nhỏ, vừa khẽ chạnh lòng trước sự cô đơn giấu kín sau ánh mắt tinh nghịch."},{"title":"Chương 2: Tình bạn ấm áp xóa nhòa khoảng cách tuổi tác","content":"Cuộc đời Zezé bước sang một trang thật khác khi cậu gặp ông Portuga — một người đàn ông lớn tuổi sống điềm đạm và nhân hậu. Ban đầu chỉ là một lần trêu đùa nghịch ngợm, nhưng sự bao dung và cách đối xử chân thành của ông đã chạm thẳng vào nơi mềm yếu nhất trong trái tim cậu bé.\n\nBên cạnh ông, Zezé không còn phải tỏ ra mạnh mẽ hay gồng mình chịu đựng những lời trách mắng nữa. Cậu được phép làm một đứa trẻ đúng nghĩa: được hỏi han, được lắng nghe, được yêu thương vô điều kiện.\n\nĐó là khoảng thời gian rực rỡ nhất giúp người đọc tin rằng chỉ cần một tấm lòng dịu dàng xuất hiện đúng lúc cũng đủ soi sáng cả một tuổi thơ nhiều giông bão."},{"title":"Chương 3: Trưởng thành qua nỗi nhớ và lòng bao dung","content":"Khi biến cố bất ngờ ập tới, cậu bé năm tuổi buộc phải sớm học cách hiểu về sự chia ly và nỗi mất mát. Tác phẩm không né tránh nỗi buồn nhưng cũng không dừng lại ở sự tuyệt vọng; qua từng trang hồi ức, tình yêu thương chân thành luôn còn ở lại và nuôi dưỡng tâm hồn cậu suốt những năm tháng sau.\n\nCây Cam Ngọt Của Tôi là cuốn sách mà mỗi lần đọc lại ở một độ tuổi khác nhau, ta đều thấy rung động theo một cách rất riêng — như một lời nhắc nhở nhẹ nhàng hãy luôn đối xử tử tế với những đứa trẻ và cả đứa trẻ vẫn còn ở bên trong chính mình."}])]
];

let initialized = false;
let cachedAuthSecret = null;
const READ_CACHE_TTL_MS = 30000;
const readCache = new Map();

function getReadCache(key) {
  const entry = readCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.ts > READ_CACHE_TTL_MS) {
    readCache.delete(key);
    return null;
  }
  return entry.value;
}

function setReadCache(key, value) {
  if (readCache.size >= 64) {
    const oldest = readCache.keys().next().value;
    if (oldest !== undefined) readCache.delete(oldest);
  }
  readCache.set(key, { value, ts: Date.now() });
}

function invalidateReadCache() {
  readCache.clear();
}

const CSP_MAIN =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://images.unsplash.com https://encrypted-tbn0.gstatic.com https://img.vietqr.io https://placehold.co; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'";

const CSP_EBOOK =
  "default-src 'self'; script-src 'self' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://images.unsplash.com https://encrypted-tbn0.gstatic.com https://img.vietqr.io https://placehold.co; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'";

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "Content-Security-Policy": CSP_MAIN
};

const SEED_ADMIN_HASH = "pbkdf2:100000:a8c5e7bf2b323b490c84793b3c4cb9bf:e9bd80babcc860b58cfefb4442b680cf016c0531f0ec34a9e776a10bdcb20045";
const SEED_MEMBER_HASH = "pbkdf2:100000:0784eda371dde8cd2da1830ae9fcaae8:866c7bfb72f87f598306c062460b0446b756bba0df45a96facbb06ed606362e7";

const SESSION_COOKIE_NAME = "bh_session";
const SESSION_TTL_SEC = 60 * 60 * 24 * 7; // 7 ngày
const MAX_LOGIN_FAILS = 5;
const LOGIN_LOCK_MS = 15 * 60 * 1000; // 15 phút

function json(data, status = 200, extraHeaders = {}) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...SECURITY_HEADERS
  });
  for (const [k, v] of Object.entries(extraHeaders || {})) {
    headers.set(k, v);
  }
  return new Response(JSON.stringify(data), { status, headers });
}

function bytesToHex(bytes) {
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex) {
  const arr = new Uint8Array(hex.length / 2);
  for (let i = 0; i < arr.length; i++) {
    arr[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return arr;
}

function base64UrlEncode(input) {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : new Uint8Array(input);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlDecodeToString(str) {
  const pad = str.length % 4 ? "=".repeat(4 - (str.length % 4)) : "";
  const bin = atob(str.replace(/-/g, "+").replace(/_/g, "/") + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

function timingSafeEqualStr(a, b) {
  const sa = String(a || "");
  const sb = String(b || "");
  if (sa.length !== sb.length) return false;
  let diff = 0;
  for (let i = 0; i < sa.length; i++) diff |= sa.charCodeAt(i) ^ sb.charCodeAt(i);
  return diff === 0;
}

async function hashPasswordPBKDF2(raw, iterations = 100000) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(String(raw)), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations, hash: "SHA-256" }, key, 256);
  return `pbkdf2:${iterations}:${bytesToHex(salt)}:${bytesToHex(bits)}`;
}

async function verifyPBKDF2(raw, stored) {
  const parts = String(stored).split(":");
  if (parts.length !== 4) return false;
  const iterations = Number(parts[1]);
  const saltHex = parts[2];
  const expectedHex = parts[3];
  if (!Number.isFinite(iterations) || iterations < 1000 || !saltHex || !expectedHex) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(String(raw)), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: hexToBytes(saltHex), iterations, hash: "SHA-256" },
    key,
    256
  );
  return timingSafeEqualStr(bytesToHex(bits), expectedHex);
}

function validateStrongPassword(pw, requireSpecial = false) {
  const s = String(pw || "");
  if (s.length < 8) return "Mật khẩu phải có ít nhất 8 ký tự.";
  if (!/[a-z]/.test(s)) return "Mật khẩu phải có ít nhất 1 chữ thường (a-z).";
  if (!/[A-Z]/.test(s)) return "Mật khẩu phải có ít nhất 1 chữ hoa (A-Z).";
  if (!/[0-9]/.test(s)) return "Mật khẩu phải có ít nhất 1 chữ số (0-9).";
  if (requireSpecial && !/[^A-Za-z0-9]/.test(s)) return "Mật khẩu phải có ít nhất 1 ký tự đặc biệt (VD: !@#$%^&*).";
  return "";
}

async function getAuthSecret(db) {
  if (cachedAuthSecret) return cachedAuthSecret;
  const row = await db.prepare("SELECT meta_value FROM app_meta WHERE meta_key = 'auth_secret_v1'").first();
  if (row && row.meta_value) {
    cachedAuthSecret = row.meta_value;
    return cachedAuthSecret;
  }
  const fresh = bytesToHex(crypto.getRandomValues(new Uint8Array(32)));
  await db.prepare("INSERT OR IGNORE INTO app_meta (meta_key, meta_value) VALUES ('auth_secret_v1', ?)").bind(fresh).run();
  const saved = await db.prepare("SELECT meta_value FROM app_meta WHERE meta_key = 'auth_secret_v1'").first();
  cachedAuthSecret = (saved && saved.meta_value) || fresh;
  return cachedAuthSecret;
}

async function signHmac(secret, data) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data));
  return base64UrlEncode(sig);
}

async function createSessionToken(secret, user) {
  const payload = base64UrlEncode(JSON.stringify({
    uid: Number(user.user_id ?? user.userId),
    role: String(user.role || "Member"),
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SEC
  }));
  const sig = await signHmac(secret, payload);
  return `${payload}.${sig}`;
}

function parseCookies(header) {
  const out = {};
  for (const part of String(header || "").split(";")) {
    const idx = part.indexOf("=");
    if (idx > 0) {
      out[part.slice(0, idx).trim()] = part.slice(idx + 1).trim();
    }
  }
  return out;
}

function buildSessionCookie(token) {
  return `${SESSION_COOKIE_NAME}=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${SESSION_TTL_SEC}`;
}

function buildClearSessionCookie() {
  return `${SESSION_COOKIE_NAME}=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`;
}

async function readSessionClaims(request, db) {
  try {
    const cookies = parseCookies(request.headers.get("Cookie"));
    const token = cookies[SESSION_COOKIE_NAME];
    if (!token) return null;
    const dot = token.indexOf(".");
    if (dot <= 0) return null;
    const payloadB64 = token.slice(0, dot);
    const sigB64 = token.slice(dot + 1);
    const secret = await getAuthSecret(db);
    const expectedSig = await signHmac(secret, payloadB64);
    if (!timingSafeEqualStr(sigB64, expectedSig)) return null;
    const payload = JSON.parse(base64UrlDecodeToString(payloadB64));
    if (!payload || !payload.uid || Number(payload.exp) < Math.floor(Date.now() / 1000)) return null;
    return { uid: Number(payload.uid), role: String(payload.role || "Member") };
  } catch {
    return null;
  }
}

async function readSession(request, db) {
  const claims = await readSessionClaims(request, db);
  if (!claims) return null;
  try {
    const userRow = await db.prepare(
      "SELECT user_id, full_name, email, phone, address, role, created_at FROM users WHERE user_id = ?"
    ).bind(claims.uid).first();
    if (!userRow) return null;
    return userRow;
  } catch {
    return null;
  }
}

function getClientIp(request) {
  return String(request.headers.get("CF-Connecting-IP") || request.headers.get("X-Forwarded-For") || "unknown").split(",")[0].trim();
}

async function checkRateLimit(db, email, ip) {
  const now = Date.now();
  const keys = [`email:${email}`, `ip:${ip}`];
  for (const k of keys) {
    const row = await db.prepare("SELECT locked_until FROM login_attempts WHERE attempt_key = ?").bind(k).first();
    if (row && Number(row.locked_until) > now) {
      return Math.ceil((Number(row.locked_until) - now) / 60000);
    }
  }
  return 0;
}

async function recordLoginFailure(db, email, ip) {
  const now = Date.now();
  const keys = [`email:${email}`, `ip:${ip}`];
  for (const k of keys) {
    const row = await db.prepare("SELECT failed_count, locked_until FROM login_attempts WHERE attempt_key = ?").bind(k).first();
    const prevCount = row && Number(row.locked_until) <= now ? Number(row.failed_count || 0) : 0;
    const nextCount = prevCount + 1;
    const lockedUntil = nextCount >= MAX_LOGIN_FAILS ? now + LOGIN_LOCK_MS : 0;
    await db.prepare(
      "INSERT INTO login_attempts (attempt_key, failed_count, locked_until, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(attempt_key) DO UPDATE SET failed_count = excluded.failed_count, locked_until = excluded.locked_until, updated_at = excluded.updated_at"
    ).bind(k, lockedUntil ? 0 : nextCount, lockedUntil, now).run();
  }
}

async function clearLoginFailures(db, email, ip) {
  await db.batch([
    db.prepare("DELETE FROM login_attempts WHERE attempt_key = ?").bind(`email:${email}`),
    db.prepare("DELETE FROM login_attempts WHERE attempt_key = ?").bind(`ip:${ip}`)
  ]);
}

async function checkActionRateLimit(db, rlKey, maxCount, windowMs) {
  const now = Date.now();
  const row = await db.prepare("SELECT count, window_start FROM rate_limits WHERE rl_key = ?").bind(rlKey).first();
  if (!row || now - Number(row.window_start || 0) >= windowMs) {
    await db.prepare(
      "INSERT INTO rate_limits (rl_key, count, window_start) VALUES (?, 1, ?) ON CONFLICT(rl_key) DO UPDATE SET count = 1, window_start = excluded.window_start"
    ).bind(rlKey, now).run();
    return 0;
  }
  const next = Number(row.count || 0) + 1;
  if (next > maxCount) {
    return Math.max(1, Math.ceil((windowMs - (now - Number(row.window_start || 0))) / 1000));
  }
  await db.prepare("UPDATE rate_limits SET count = ? WHERE rl_key = ?").bind(next, rlKey).run();
  return 0;
}

async function acquireCheckoutLock(db, userId) {
  const now = Date.now();
  const lockToken = crypto.randomUUID();
  // Dọn khóa treo quá 30 giây (nếu request trước bị crash giữa chừng)
  await db.prepare("DELETE FROM checkout_locks WHERE user_id = ? AND locked_at < ?").bind(userId, now - 30000).run();
  const res = await db.prepare(
    "INSERT OR IGNORE INTO checkout_locks (user_id, lock_token, locked_at) VALUES (?, ?, ?)"
  ).bind(userId, lockToken, now).run();
  if (Number(res.meta?.changes || 0) === 1) return lockToken;
  return null;
}

async function releaseCheckoutLock(db, userId, lockToken) {
  if (!lockToken) return;
  await db.prepare("DELETE FROM checkout_locks WHERE user_id = ? AND lock_token = ?").bind(userId, lockToken).run();
}

async function findOrderByIdempotency(db, userId, idempotencyKey) {
  if (!idempotencyKey) return null;
  return db.prepare(
    "SELECT order_id, status, total_amount FROM orders WHERE user_id = ? AND idempotency_key = ? LIMIT 1"
  ).bind(userId, idempotencyKey).first();
}

async function ensureDb(db) {
  if (initialized) return;

  // Fast-path: 1 truy vấn duy nhất khi cold start trên DB đã khởi tạo
  try {
    const metaRes = await db.prepare(
      "SELECT meta_key, meta_value FROM app_meta WHERE meta_key IN ('schema_ready_v5', 'auth_secret_v1')"
    ).all();
    const metaMap = new Map((metaRes.results || []).map((r) => [r.meta_key, r.meta_value]));
    if (metaMap.get("auth_secret_v1")) cachedAuthSecret = metaMap.get("auth_secret_v1");
    if (metaMap.get("schema_ready_v5") === "1") {
      initialized = true;
      return;
    }
  } catch {
    // DB mới chưa có bảng app_meta -> chạy khởi tạo đầy đủ bên dưới
  }

  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS categories (category_id INTEGER PRIMARY KEY AUTOINCREMENT, category_name TEXT NOT NULL, description TEXT)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS books (book_id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, author TEXT NOT NULL, description TEXT, price REAL NOT NULL DEFAULT 0, stock INTEGER NOT NULL DEFAULT 0, image_url TEXT, category_id INTEGER NOT NULL, book_type TEXT NOT NULL DEFAULT 'Physical', featured INTEGER NOT NULL DEFAULT 0, badge TEXT, publisher TEXT, pages INTEGER, publish_year INTEGER, sold_count INTEGER NOT NULL DEFAULT 0, sample_chapters_json TEXT, created_at TEXT NOT NULL DEFAULT (datetime('now')))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS users (user_id INTEGER PRIMARY KEY AUTOINCREMENT, full_name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, password TEXT NOT NULL, phone TEXT DEFAULT '', address TEXT DEFAULT '', role TEXT NOT NULL DEFAULT 'Member', created_at TEXT NOT NULL DEFAULT (datetime('now')))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS carts (user_id INTEGER NOT NULL, book_id INTEGER NOT NULL, quantity INTEGER NOT NULL DEFAULT 1, PRIMARY KEY (user_id, book_id))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS favorites (user_id INTEGER NOT NULL, book_id INTEGER NOT NULL, PRIMARY KEY (user_id, book_id))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS orders (order_id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, order_date TEXT NOT NULL DEFAULT (datetime('now')), subtotal REAL NOT NULL DEFAULT 0, discount_amount REAL NOT NULL DEFAULT 0, shipping_fee REAL NOT NULL DEFAULT 0, total_amount REAL NOT NULL DEFAULT 0, voucher_code TEXT DEFAULT '', payment_method TEXT NOT NULL DEFAULT 'COD', status TEXT NOT NULL DEFAULT 'Chờ xác nhận', shipping_address TEXT NOT NULL)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS order_items (order_item_id INTEGER PRIMARY KEY AUTOINCREMENT, order_id INTEGER NOT NULL, book_id INTEGER NOT NULL, quantity INTEGER NOT NULL, unit_price REAL NOT NULL)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS reviews (review_id INTEGER PRIMARY KEY AUTOINCREMENT, book_id INTEGER NOT NULL, user_id INTEGER, user_name TEXT NOT NULL, rating INTEGER NOT NULL, comment TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT (datetime('now')))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS user_ebooks (user_id INTEGER NOT NULL, book_id INTEGER NOT NULL, order_id INTEGER, unlocked_at TEXT NOT NULL DEFAULT (datetime('now')), PRIMARY KEY (user_id, book_id))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS app_meta (meta_key TEXT PRIMARY KEY, meta_value TEXT NOT NULL)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS login_attempts (attempt_key TEXT PRIMARY KEY, failed_count INTEGER NOT NULL DEFAULT 0, locked_until INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS checkout_locks (user_id INTEGER PRIMARY KEY, lock_token TEXT NOT NULL, locked_at INTEGER NOT NULL)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS rate_limits (rl_key TEXT PRIMARY KEY, count INTEGER NOT NULL, window_start INTEGER NOT NULL)`)
  ]);

  // Đảm bảo cột idempotency_key + UNIQUE index trên bảng orders
  const ordCols = await db.prepare("PRAGMA table_info(orders)").all();
  const hasIdemCol = (ordCols.results || []).some((c) => c.name === "idempotency_key");
  if (!hasIdemCol) {
    await db.prepare("ALTER TABLE orders ADD COLUMN idempotency_key TEXT").run();
  }
  await db.prepare(
    "CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_user_idem ON orders(user_id, idempotency_key) WHERE idempotency_key IS NOT NULL AND idempotency_key != ''"
  ).run();

  const countRow = await db.prepare("SELECT COUNT(*) AS cnt FROM categories").first();
  if (!countRow || Number(countRow.cnt) === 0) {
    const stmts = [];
    for (const c of SEED_CATEGORIES) {
      stmts.push(db.prepare("INSERT OR IGNORE INTO categories (category_id, category_name, description) VALUES (?, ?, ?)").bind(...c));
    }
    for (const b of SEED_BOOKS) {
      stmts.push(db.prepare("INSERT OR IGNORE INTO books (book_id, title, author, description, price, stock, image_url, category_id, book_type, featured, badge, publisher, pages, publish_year, sold_count, sample_chapters_json) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(...b));
    }
    stmts.push(db.prepare("INSERT OR IGNORE INTO users (user_id, full_name, email, password, phone, address, role) VALUES (1, 'BookHub Admin', 'admin@bookhub.vn', ?, '', '', 'Admin')").bind(SEED_ADMIN_HASH));
    stmts.push(db.prepare("INSERT OR IGNORE INTO users (user_id, full_name, email, password, phone, address, role) VALUES (2, 'Nguyễn Văn A', 'nva@gmail.com', ?, '0912345678', 'Hà Nội, Hà Đông', 'Member')").bind(SEED_MEMBER_HASH));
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

  const migRow = await db.prepare("SELECT meta_value FROM app_meta WHERE meta_key = 'ebook_rich_content_v1'").first();
  if (!migRow) {
    const migStmts = [];
    for (const b of SEED_BOOKS) {
      migStmts.push(
        db.prepare("UPDATE books SET sample_chapters_json = ? WHERE book_id = ? AND (sample_chapters_json IS NULL OR length(sample_chapters_json) < 1200)")
          .bind(b[15], b[0])
      );
    }
    migStmts.push(db.prepare("INSERT OR REPLACE INTO app_meta (meta_key, meta_value) VALUES ('ebook_rich_content_v1', '1')"));
    await db.batch(migStmts);
  }

  const fixV2Row = await db.prepare("SELECT meta_value FROM app_meta WHERE meta_key = 'bookhub_fix_v2'").first();
  if (!fixV2Row) {
    await db.batch([
      db.prepare("UPDATE books SET price = 135000, image_url = ?, sample_chapters_json = ? WHERE book_id = 1").bind(SEED_BOOKS[0][6], SEED_BOOKS[0][15]),
      db.prepare("UPDATE books SET image_url = ? WHERE book_id = 14").bind(SEED_BOOKS[13][6]),
      db.prepare("INSERT OR REPLACE INTO app_meta (meta_key, meta_value) VALUES ('bookhub_fix_v2', '1')")
    ]);
  }

  // Migration bảo mật v3: đổi toàn bộ mật khẩu yếu mặc định sang PBKDF2-SHA256 mạnh
  const secV3Row = await db.prepare("SELECT meta_value FROM app_meta WHERE meta_key = 'security_hardening_v3'").first();
  if (!secV3Row) {
    await db.batch([
      db.prepare("UPDATE users SET password = ? WHERE lower(email) = 'admin@bookhub.vn'").bind(SEED_ADMIN_HASH),
      db.prepare("UPDATE users SET password = ? WHERE lower(email) = 'nva@gmail.com'").bind(SEED_MEMBER_HASH),
      db.prepare("INSERT OR REPLACE INTO app_meta (meta_key, meta_value) VALUES ('security_hardening_v3', '1')")
    ]);
  }

  // Migration v4: dọn sạch tài khoản/đơn test pentest & khôi phục tồn kho sách #14
  const cleanV4Row = await db.prepare("SELECT meta_value FROM app_meta WHERE meta_key = 'cleanup_pentest_v4'").first();
  if (!cleanV4Row) {
    const testUsers = await db.prepare(
      "SELECT user_id FROM users WHERE role != 'Admin' AND lower(email) LIKE 'qa.pentest.%@example.com'"
    ).all();
    const stmts = [];
    for (const u of testUsers.results || []) {
      const uid = Number(u.user_id);
      stmts.push(db.prepare("DELETE FROM order_items WHERE order_id IN (SELECT order_id FROM orders WHERE user_id = ?)").bind(uid));
      stmts.push(db.prepare("DELETE FROM orders WHERE user_id = ?").bind(uid));
      stmts.push(db.prepare("DELETE FROM carts WHERE user_id = ?").bind(uid));
      stmts.push(db.prepare("DELETE FROM favorites WHERE user_id = ?").bind(uid));
      stmts.push(db.prepare("DELETE FROM user_ebooks WHERE user_id = ?").bind(uid));
      stmts.push(db.prepare("DELETE FROM reviews WHERE user_id = ?").bind(uid));
      stmts.push(db.prepare("DELETE FROM users WHERE user_id = ?").bind(uid));
    }
    stmts.push(db.prepare("UPDATE books SET stock = 12 WHERE book_id = 14 AND stock <= 0"));
    stmts.push(db.prepare("INSERT OR REPLACE INTO app_meta (meta_key, meta_value) VALUES ('cleanup_pentest_v4', '1')"));
    await db.batch(stmts);
  }

  // Migration v5: bổ sung đầy đủ Secondary Indexes cho tăng tốc SELECT/JOIN/ORDER BY
  const idxV5Row = await db.prepare("SELECT meta_value FROM app_meta WHERE meta_key = 'schema_ready_v5'").first();
  if (!idxV5Row || idxV5Row.meta_value !== "1") {
    await db.batch([
      db.prepare("CREATE INDEX IF NOT EXISTS idx_books_category_id ON books(category_id, book_id DESC)"),
      db.prepare("CREATE INDEX IF NOT EXISTS idx_books_type_id ON books(book_type, book_id DESC)"),
      db.prepare("CREATE INDEX IF NOT EXISTS idx_books_price ON books(price, book_id DESC)"),
      db.prepare("CREATE INDEX IF NOT EXISTS idx_books_sold_count ON books(sold_count DESC, book_id DESC)"),
      db.prepare("CREATE INDEX IF NOT EXISTS idx_reviews_book_id ON reviews(book_id, review_id DESC)"),
      db.prepare("CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id, order_id DESC)"),
      db.prepare("CREATE INDEX IF NOT EXISTS idx_orders_user_status ON orders(user_id, status)"),
      db.prepare("CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id)"),
      db.prepare("CREATE INDEX IF NOT EXISTS idx_order_items_book_order ON order_items(book_id, order_id)"),
      db.prepare("CREATE INDEX IF NOT EXISTS idx_user_ebooks_order_id ON user_ebooks(order_id)"),
      db.prepare("CREATE INDEX IF NOT EXISTS idx_users_lower_email ON users(lower(email))"),
      db.prepare("INSERT OR REPLACE INTO app_meta (meta_key, meta_value) VALUES ('schema_ready_v5', '1')")
    ]);
  }

  initialized = true;
}

async function isAdmin(db, adminUserId) {
  if (!adminUserId) return false;
  const row = await db.prepare("SELECT role FROM users WHERE user_id = ?").bind(Number(adminUserId)).first();
  return Boolean(row && row.role === "Admin");
}

function makePreview(text, maxLen = 190) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(" ");
  return (lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trim() + "...";
}

function normalizeChapters(input) {
  if (!Array.isArray(input)) return [];
  return input
    .map((c, idx) => ({
      title: String(c && c.title ? c.title : `Chương ${idx + 1}`).trim(),
      content: String(c && c.content ? c.content : "").trim()
    }))
    .filter(c => c.title || c.content);
}

function mapBook(r, isUnlocked = false) {
  let rawChapters = [];
  try {
    rawChapters = r.sample_chapters_json ? JSON.parse(r.sample_chapters_json) : [];
  } catch {
    rawChapters = [];
  }
  const unlocked = Boolean(isUnlocked);
  const sampleChapters = rawChapters.map((ch, idx) => {
    const title = String(ch && ch.title ? ch.title : `Chương ${idx + 1}`);
    const content = String(ch && ch.content ? ch.content : "");
    if (idx === 0 || unlocked) {
      return { title, content, locked: false };
    }
    return { title, preview: makePreview(content, 190), locked: true };
  });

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
    totalChapters: rawChapters.length,
    isUnlocked: unlocked,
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

    if (path === "/react" || path === "/react/") {
      return Response.redirect(new URL("/", url.origin).toString(), 302);
    }

    if (!path.startsWith("/api/") && !path.startsWith("/rest/")) {
      const assetRes = await env.ASSETS.fetch(request);
      const headers = new Headers(assetRes.headers);
      const ct = headers.get("content-type") || "";
      if (ct.includes("text/html") || path === "/" || path.endsWith("/") || path.endsWith(".html")) {
        headers.set("Cache-Control", "no-cache, no-store, must-revalidate");
        headers.set("Pragma", "no-cache");
        headers.set("Expires", "0");
      } else if (path.startsWith("/assets/")) {
        headers.set("Cache-Control", "public, max-age=31536000, immutable");
      }
      for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
        headers.set(k, v);
      }
      if (path.startsWith("/ebook")) {
        headers.set("Content-Security-Policy", CSP_EBOOK);
      }
      return new Response(assetRes.body, {
        status: assetRes.status,
        statusText: assetRes.statusText,
        headers
      });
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

      if (path.startsWith("/rest/")) {
        return await handleRestApi(request, db, url, path.slice(5));
      }

      // GET /api/bootstrap (bảo mật: không rò rỉ dữ liệu người khác cho khách chưa đăng nhập)
      if (path === "/api/bootstrap" && request.method === "GET") {
        const sessionUser = await readSession(request, db);
        const isAdminUser = Boolean(sessionUser && sessionUser.role === "Admin");
        const uidNum = sessionUser ? Number(sessionUser.user_id) : null;

        const [cats, books, revs] = await db.batch([
          db.prepare("SELECT category_id, category_name, description FROM categories ORDER BY category_id ASC"),
          db.prepare("SELECT * FROM books ORDER BY book_id DESC"),
          db.prepare("SELECT * FROM reviews ORDER BY review_id DESC")
        ]);

        let cart = [];
        let favorites = [];
        let usersList = [];
        let ordersList = [];
        let orderItemsList = [];
        const ownedSet = new Set();

        if (uidNum) {
          const [cartRes, favRes, ueRes, ordOwnRes] = await db.batch([
            db.prepare("SELECT book_id, quantity FROM carts WHERE user_id = ?").bind(uidNum),
            db.prepare("SELECT book_id FROM favorites WHERE user_id = ?").bind(uidNum),
            db.prepare("SELECT book_id FROM user_ebooks WHERE user_id = ?").bind(uidNum),
            db.prepare("SELECT DISTINCT oi.book_id FROM order_items oi JOIN orders o ON oi.order_id = o.order_id WHERE o.user_id = ? AND o.status != 'Đã hủy' AND (o.status = 'Hoàn thành' OR lower(o.payment_method) = 'vietqr')").bind(uidNum)
          ]);
          cart = (cartRes.results || []).map(r => ({ bookId: r.book_id, quantity: Number(r.quantity) }));
          favorites = (favRes.results || []).map(r => r.book_id);
          for (const row of ueRes.results || []) ownedSet.add(Number(row.book_id));
          for (const row of ordOwnRes.results || []) ownedSet.add(Number(row.book_id));

          if (isAdminUser) {
            const [uRes, oRes, oiRes] = await db.batch([
              db.prepare("SELECT user_id, full_name, email, phone, address, role, created_at FROM users ORDER BY user_id ASC"),
              db.prepare("SELECT * FROM orders ORDER BY order_id DESC"),
              db.prepare("SELECT * FROM order_items ORDER BY order_item_id ASC")
            ]);
            usersList = uRes.results || [];
            ordersList = oRes.results || [];
            orderItemsList = oiRes.results || [];
          } else {
            usersList = [sessionUser];
            const [oRes, oiRes] = await db.batch([
              db.prepare("SELECT * FROM orders WHERE user_id = ? ORDER BY order_id DESC").bind(uidNum),
              db.prepare("SELECT oi.* FROM order_items oi JOIN orders o ON oi.order_id = o.order_id WHERE o.user_id = ? ORDER BY oi.order_item_id ASC").bind(uidNum)
            ]);
            ordersList = oRes.results || [];
            orderItemsList = oiRes.results || [];
          }
        }

        const itemMap = new Map();
        for (const oi of orderItemsList) {
          if (!itemMap.has(oi.order_id)) itemMap.set(oi.order_id, []);
          itemMap.get(oi.order_id).push({ bookId: oi.book_id, quantity: Number(oi.quantity), unitPrice: Number(oi.unit_price) });
        }

        return json({
          mode: "d1",
          categories: (cats.results || []).map(r => ({ categoryId: r.category_id, categoryName: r.category_name, description: r.description || "" })),
          books: (books.results || []).map(r => mapBook(r, isAdminUser || ownedSet.has(Number(r.book_id)))),
          reviews: (revs.results || []).map(r => ({ reviewId: r.review_id, bookId: r.book_id, userId: r.user_id, userName: r.user_name, rating: Number(r.rating), comment: r.comment, createdAt: r.created_at })),
          users: usersList.map(r => ({ userId: r.user_id, fullName: r.full_name, email: r.email, phone: r.phone || "", address: r.address || "", role: r.role, createdAt: r.created_at })),
          orders: ordersList.map(r => ({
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
          favorites,
          ownedBookIds: Array.from(ownedSet)
        });
      }

      // POST /api/auth/login
      if (path === "/api/auth/login" && request.method === "POST") {
        const body = await request.json().catch(() => ({}));
        const email = String(body.email || "").trim().toLowerCase();
        const password = String(body.password || "");
        const ip = getClientIp(request);
        const waitMin = await checkRateLimit(db, email, ip);
        if (waitMin > 0) {
          return json({ error: `Quá nhiều lần đăng nhập sai. Vui lòng thử lại sau ${waitMin} phút.` }, 429);
        }
        const row = await db.prepare("SELECT user_id, full_name, email, password, phone, address, role, created_at FROM users WHERE lower(email) = ?").bind(email).first();
        if (!row || !(await verifyD1Password(password, row.password))) {
          await recordLoginFailure(db, email, ip);
          return json({ error: "Email hoặc mật khẩu không đúng." }, 401);
        }
        if (!String(row.password).startsWith("pbkdf2:")) {
          const upgraded = await hashPasswordPBKDF2(password);
          await db.prepare("UPDATE users SET password = ? WHERE user_id = ?").bind(upgraded, row.user_id).run();
        }
        await clearLoginFailures(db, email, ip);
        const secret = await getAuthSecret(db);
        const token = await createSessionToken(secret, row);
        return json(
          { user: { userId: row.user_id, fullName: row.full_name, email: row.email, phone: row.phone || "", address: row.address || "", role: row.role, createdAt: row.created_at } },
          200,
          { "Set-Cookie": buildSessionCookie(token) }
        );
      }

      // POST /api/auth/register
      if (path === "/api/auth/register" && request.method === "POST") {
        const body = await request.json().catch(() => ({}));
        const fullName = String(body.fullName || "").trim();
        const email = String(body.email || "").trim().toLowerCase();
        const password = String(body.password || "");
        if (!fullName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Thông tin đăng ký chưa hợp lệ." }, 400);
        const pwErr = validateStrongPassword(password, false);
        if (pwErr) return json({ error: pwErr }, 400);
        const dup = await db.prepare("SELECT user_id FROM users WHERE lower(email) = ?").bind(email).first();
        if (dup) return json({ error: "Email này đã được đăng ký." }, 409);
        const hashed = await hashPasswordPBKDF2(password);
        const res = await db.prepare("INSERT INTO users (full_name, email, password, phone, address, role) VALUES (?, ?, ?, ?, ?, 'Member')")
          .bind(fullName, email, hashed, String(body.phone || "").trim(), String(body.address || "").trim()).run();
        const userId = res.meta.last_row_id;
        const secret = await getAuthSecret(db);
        const token = await createSessionToken(secret, { user_id: userId, role: "Member" });
        return json(
          { user: { userId, fullName, email, phone: String(body.phone || ""), address: String(body.address || ""), role: "Member" } },
          201,
          { "Set-Cookie": buildSessionCookie(token) }
        );
      }

      // PUT /api/auth/profile
      if (path === "/api/auth/profile" && request.method === "PUT") {
        const sessionUser = await readSession(request, db);
        if (!sessionUser) return json({ error: "Vui lòng đăng nhập." }, 401);
        const body = await request.json().catch(() => ({}));
        await db.prepare("UPDATE users SET full_name = ?, phone = ?, address = ? WHERE user_id = ?")
          .bind(String(body.fullName || "").trim(), String(body.phone || "").trim(), String(body.address || "").trim(), Number(sessionUser.user_id)).run();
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
        invalidateReadCache();
        return json({ ok: true }, 201);
      }

      // POST /api/orders/checkout (bắt buộc phiên + khóa nguyên tử chống race condition + idempotency_key)
      if (path === "/api/orders/checkout" && request.method === "POST") {
        const sessionUser = await readSession(request, db);
        if (!sessionUser) return json({ error: "Vui lòng đăng nhập để đặt hàng." }, 401);
        const body = await request.json().catch(() => ({}));
        const userId = Number(sessionUser.user_id);
        if (body.userId !== undefined && Number(body.userId) !== userId) {
          return json({ error: "Không được phép đặt hàng thay người dùng khác." }, 403);
        }
        const idempotencyKey = String(body.idempotencyKey || request.headers.get("Idempotency-Key") || "").trim().slice(0, 128);
        const existingOrd = await findOrderByIdempotency(db, userId, idempotencyKey);
        if (existingOrd) {
          return json({ ok: true, orderId: existingOrd.order_id, idempotent: true }, 200);
        }
        const lockToken = await acquireCheckoutLock(db, userId);
        if (!lockToken) {
          const retryOrd = await findOrderByIdempotency(db, userId, idempotencyKey);
          if (retryOrd) return json({ ok: true, orderId: retryOrd.order_id, idempotent: true }, 200);
          return json({ error: "Đơn hàng đang được xử lý, vui lòng không bấm đặt nhiều lần." }, 409);
        }
        try {
          const retryOrd = await findOrderByIdempotency(db, userId, idempotencyKey);
          if (retryOrd) return json({ ok: true, orderId: retryOrd.order_id, idempotent: true }, 200);

          let shippingAddress = String(body.shippingAddress || "").trim();
          const cartRows = await db.prepare("SELECT c.book_id, c.quantity, b.title, b.price, b.stock, b.book_type FROM carts c JOIN books b ON c.book_id = b.book_id WHERE c.user_id = ?").bind(userId).all();
          const items = (cartRows.results || []).map(r => ({ bookId: r.book_id, title: r.title, quantity: Number(r.quantity), price: Number(r.price), stock: Number(r.stock), bookType: r.book_type }));
          if (!items.length) return json({ error: "Giỏ hàng đang trống." }, 400);

          const isEbookOnly = items.every(i => String(i.bookType).toLowerCase() === "ebook");
          if (!shippingAddress) {
            if (isEbookOnly) shippingAddress = "Giao bản E-book trực tuyến qua tài khoản BookHub";
            else return json({ error: "Vui lòng nhập địa chỉ nhận hàng." }, 400);
          }

          for (const it of items) {
            if (String(it.bookType).toLowerCase() === "physical" && it.quantity > it.stock) {
              return json({ error: `Sách "${it.title}" không đủ tồn kho (còn ${it.stock} cuốn).` }, 400);
            }
          }

          const totals = calcTotals(items, body.voucherCode);
          if (totals.voucherError) return json({ error: totals.voucherError }, 400);

          const paymentMethod = String(body.paymentMethod || "COD");
          const isVietQR = paymentMethod.toLowerCase() === "vietqr";
          const initialStatus = (isVietQR && isEbookOnly) ? "Hoàn thành" : "Chờ xác nhận";

          const ins = await db.prepare("INSERT INTO orders (user_id, subtotal, discount_amount, shipping_fee, total_amount, voucher_code, payment_method, status, shipping_address, idempotency_key) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
            .bind(userId, totals.subtotal, totals.discountAmount, totals.shippingFee, totals.totalAmount, totals.appliedVoucher, paymentMethod, initialStatus, shippingAddress, idempotencyKey || null).run();
          const orderId = ins.meta.last_row_id;

          const batch = [];
          const unlockedBookIds = [];
          for (const it of items) {
            batch.push(db.prepare("INSERT INTO order_items (order_id, book_id, quantity, unit_price) VALUES (?, ?, ?, ?)").bind(orderId, it.bookId, it.quantity, it.price));
            if (String(it.bookType).toLowerCase() === "physical") {
              batch.push(db.prepare("UPDATE books SET stock = MAX(0, stock - ?), sold_count = sold_count + ? WHERE book_id = ?").bind(it.quantity, it.quantity, it.bookId));
            } else {
              batch.push(db.prepare("UPDATE books SET sold_count = sold_count + ? WHERE book_id = ?").bind(it.quantity, it.bookId));
            }
            if (isVietQR) {
              batch.push(db.prepare("INSERT OR IGNORE INTO user_ebooks (user_id, book_id, order_id) VALUES (?, ?, ?)").bind(userId, it.bookId, orderId));
              unlockedBookIds.push(it.bookId);
            }
          }
          batch.push(db.prepare("DELETE FROM carts WHERE user_id = ?").bind(userId));
          await db.batch(batch);
          invalidateReadCache();

          return json({ ok: true, orderId, unlockedBookIds, instantUnlocked: isVietQR }, 201);
        } finally {
          await releaseCheckoutLock(db, userId, lockToken);
        }
      }

      // Admin Books CRUD (bắt buộc cookie bh_session quyền Admin)
      if (path === "/api/admin/books" && request.method === "POST") {
        const sessionUser = await readSession(request, db);
        if (!sessionUser || sessionUser.role !== "Admin") return json({ error: "Không có quyền Admin." }, 403);
        const b = await request.json();
        const normalized = normalizeChapters(b.sampleChapters);
        const sample = JSON.stringify(normalized.length ? normalized : [{ title: "Chương 1: Giới thiệu", content: String(b.description || "Nội dung đọc thử đang được cập nhật.") }]);
        await db.prepare("INSERT INTO books (title, author, description, price, stock, image_url, category_id, book_type, featured, badge, publisher, pages, publish_year, sample_chapters_json) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
          .bind(b.title, b.author, b.description || "", Number(b.price), b.bookType === "Physical" ? Number(b.stock || 0) : 0, b.imageUrl || "", Number(b.categoryId), b.bookType || "Physical", b.featured ? 1 : 0, b.badge || "", b.publisher || "", b.pages ? Number(b.pages) : null, b.publishYear ? Number(b.publishYear) : null, sample).run();
        invalidateReadCache();
        return json({ ok: true }, 201);
      }

      const admBook = path.match(/^\/api\/admin\/books\/(\d+)$/);
      if (admBook && request.method === "PUT") {
        const sessionUser = await readSession(request, db);
        if (!sessionUser || sessionUser.role !== "Admin") return json({ error: "Không có quyền Admin." }, 403);
        const b = await request.json();
        const normalized = normalizeChapters(b.sampleChapters);
        if (normalized.length > 0) {
          await db.prepare("UPDATE books SET title=?, author=?, description=?, price=?, stock=?, image_url=?, category_id=?, book_type=?, featured=?, badge=?, publisher=?, pages=?, publish_year=?, sample_chapters_json=? WHERE book_id=?")
            .bind(b.title, b.author, b.description || "", Number(b.price), b.bookType === "Physical" ? Number(b.stock || 0) : 0, b.imageUrl || "", Number(b.categoryId), b.bookType || "Physical", b.featured ? 1 : 0, b.badge || "", b.publisher || "", b.pages ? Number(b.pages) : null, b.publishYear ? Number(b.publishYear) : null, JSON.stringify(normalized), Number(admBook[1])).run();
        } else {
          await db.prepare("UPDATE books SET title=?, author=?, description=?, price=?, stock=?, image_url=?, category_id=?, book_type=?, featured=?, badge=?, publisher=?, pages=?, publish_year=? WHERE book_id=?")
            .bind(b.title, b.author, b.description || "", Number(b.price), b.bookType === "Physical" ? Number(b.stock || 0) : 0, b.imageUrl || "", Number(b.categoryId), b.bookType || "Physical", b.featured ? 1 : 0, b.badge || "", b.publisher || "", b.pages ? Number(b.pages) : null, b.publishYear ? Number(b.publishYear) : null, Number(admBook[1])).run();
        }
        invalidateReadCache();
        return json({ ok: true });
      }
      if (admBook && request.method === "DELETE") {
        const sessionUser = await readSession(request, db);
        if (!sessionUser || sessionUser.role !== "Admin") return json({ error: "Không có quyền Admin." }, 403);
        const used = await db.prepare("SELECT order_item_id FROM order_items WHERE book_id = ? LIMIT 1").bind(Number(admBook[1])).first();
        if (used) return json({ error: "Không thể xóa sách đang nằm trong đơn hàng." }, 400);
        await db.prepare("DELETE FROM books WHERE book_id = ?").bind(Number(admBook[1])).run();
        invalidateReadCache();
        return json({ ok: true });
      }

      // Admin Categories CRUD
      if (path === "/api/admin/categories" && request.method === "POST") {
        const sessionUser = await readSession(request, db);
        if (!sessionUser || sessionUser.role !== "Admin") return json({ error: "Không có quyền Admin." }, 403);
        const c = await request.json();
        await db.prepare("INSERT INTO categories (category_name, description) VALUES (?, ?)").bind(c.categoryName, c.description || "").run();
        invalidateReadCache();
        return json({ ok: true }, 201);
      }

      const admCat = path.match(/^\/api\/admin\/categories\/(\d+)$/);
      if (admCat && request.method === "PUT") {
        const sessionUser = await readSession(request, db);
        if (!sessionUser || sessionUser.role !== "Admin") return json({ error: "Không có quyền Admin." }, 403);
        const c = await request.json();
        await db.prepare("UPDATE categories SET category_name=?, description=? WHERE category_id=?").bind(c.categoryName, c.description || "", Number(admCat[1])).run();
        invalidateReadCache();
        return json({ ok: true });
      }
      if (admCat && request.method === "DELETE") {
        const sessionUser = await readSession(request, db);
        if (!sessionUser || sessionUser.role !== "Admin") return json({ error: "Không có quyền Admin." }, 403);
        const used = await db.prepare("SELECT book_id FROM books WHERE category_id = ? LIMIT 1").bind(Number(admCat[1])).first();
        if (used) return json({ error: "Không thể xóa danh mục đang có sách." }, 400);
        await db.prepare("DELETE FROM categories WHERE category_id = ?").bind(Number(admCat[1])).run();
        invalidateReadCache();
        return json({ ok: true });
      }

      // Admin Order Status Update (+ hoàn tồn khi hủy)
      const admOrd = path.match(/^\/api\/admin\/orders\/(\d+)\/status$/);
      if (admOrd && request.method === "PUT") {
        const sessionUser = await readSession(request, db);
        if (!sessionUser || sessionUser.role !== "Admin") return json({ error: "Không có quyền Admin." }, 403);
        const body = await request.json();
        const orderId = Number(admOrd[1]);
        const nextStatus = String(body.status || "");
        const existing = await db.prepare("SELECT user_id, status FROM orders WHERE order_id = ?").bind(orderId).first();
        if (!existing) return json({ error: "Không tìm thấy đơn hàng." }, 404);

        const batch = [db.prepare("UPDATE orders SET status = ? WHERE order_id = ?").bind(nextStatus, orderId)];
        let restoredCount = 0;
        if (nextStatus === "Hoàn thành") {
          const items = await db.prepare("SELECT book_id FROM order_items WHERE order_id = ?").bind(orderId).all();
          for (const it of items.results || []) {
            batch.push(db.prepare("INSERT OR IGNORE INTO user_ebooks (user_id, book_id, order_id) VALUES (?, ?, ?)").bind(existing.user_id, it.book_id, orderId));
          }
        }
        if (existing.status !== "Đã hủy" && nextStatus === "Đã hủy") {
          const items = await db.prepare("SELECT oi.book_id, oi.quantity, b.book_type FROM order_items oi JOIN books b ON oi.book_id = b.book_id WHERE oi.order_id = ?").bind(orderId).all();
          for (const it of items.results || []) {
            if (String(it.book_type).toLowerCase() === "physical") {
              batch.push(db.prepare("UPDATE books SET stock = stock + ? WHERE book_id = ?").bind(Number(it.quantity), it.book_id));
              restoredCount += Number(it.quantity);
            }
          }
          batch.push(db.prepare("DELETE FROM user_ebooks WHERE order_id = ?").bind(orderId));
        }
        await db.batch(batch);
        invalidateReadCache();
        return json({ ok: true, restoredCount });
      }

      return json({ error: "API không tồn tại." }, 404);
    } catch (err) {
      return json({ error: err && err.message ? err.message : "Lỗi máy chủ Cloudflare Worker" }, 500);
    }
  }
};


// ============================================================================
// /rest/* — Compatibility Layer cho Bản React + Vite (/react/) dùng chung D1
// ============================================================================
async function sha256Hex(raw) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(raw)));
  return "sha256:" + [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function verifyD1Password(raw, stored) {
  if (!stored) return false;
  const s = String(stored);
  if (s.startsWith("pbkdf2:")) {
    return verifyPBKDF2(raw, s);
  }
  if (s.startsWith("sha256:")) {
    return timingSafeEqualStr(await sha256Hex(raw), s);
  }
  return timingSafeEqualStr(String(raw), s);
}

async function handleRestApi(request, db, url, subPath) {
  const tStart = Date.now();
  const method = request.method;
  let m;
  let sessionLoaded = false;
  let sessionUser = null;
  let isAdminSession = false;

  const getSessionUser = async () => {
    if (!sessionLoaded) {
      sessionUser = await readSession(request, db);
      isAdminSession = Boolean(sessionUser && sessionUser.role === "Admin");
      sessionLoaded = true;
    }
    return sessionUser;
  };
  const requireAuth = async () => {
    const u = await getSessionUser();
    return u ? null : json({ error: "Vui lòng đăng nhập để tiếp tục." }, 401);
  };
  const requireAdmin = async () => {
    const u = await getSessionUser();
    if (!u) return json({ error: "Vui lòng đăng nhập bằng tài khoản Quản trị." }, 401);
    if (!isAdminSession) return json({ error: "Bạn không có quyền truy cập chức năng Quản trị." }, 403);
    return null;
  };
  const requireSelfOrAdmin = async (targetUid) => {
    const u = await getSessionUser();
    if (!u) return json({ error: "Vui lòng đăng nhập để tiếp tục." }, 401);
    if (!isAdminSession && Number(u.user_id) !== Number(targetUid)) {
      return json({ error: "Không có quyền truy cập dữ liệu người dùng khác." }, 403);
    }
    return null;
  };
  const timingHeader = (cacheStatus) => ({
    "Server-Timing": `db;dur=${Date.now() - tStart}, cache;desc="${cacheStatus}"`
  });

  // Health
  if (subPath === "/health" && method === "GET") {
    await db.prepare("SELECT 1 AS ok").first();
    return json({ status: "ok", db: true, mode: "d1" }, 200, timingHeader("BYPASS"));
  }

  // CATEGORIES
  if (subPath === "/categories" && method === "GET") {
    const cached = getReadCache("cats");
    if (cached) return json(cached, 200, timingHeader("HIT"));
    const res = await db.prepare("SELECT category_id, category_name, description FROM categories ORDER BY category_id ASC").all();
    const list = res.results || [];
    setReadCache("cats", list);
    return json(list, 200, timingHeader("MISS"));
  }
  if (subPath === "/categories" && method === "POST") {
    const deny = await requireAdmin();
    if (deny) return deny;
    const body = await request.json().catch(() => ({}));
    const name = String(body.category_name || "").trim();
    if (!name) return json({ error: "Tên danh mục không được để trống." }, 400);
    const out = await db.prepare("INSERT INTO categories (category_name, description) VALUES (?, ?)")
      .bind(name, String(body.description || "").trim()).run();
    invalidateReadCache();
    return json({ message: "Thêm danh mục thành công", category_id: out.meta?.last_row_id }, 201);
  }
  if ((m = subPath.match(/^\/categories\/(\d+)$/)) && method === "PUT") {
    const deny = await requireAdmin();
    if (deny) return deny;
    const body = await request.json().catch(() => ({}));
    const name = String(body.category_name || "").trim();
    if (!name) return json({ error: "Tên danh mục không được để trống." }, 400);
    await db.prepare("UPDATE categories SET category_name = ?, description = ? WHERE category_id = ?")
      .bind(name, String(body.description || "").trim(), Number(m[1])).run();
    invalidateReadCache();
    return json({ message: "Cập nhật danh mục thành công" });
  }
  if ((m = subPath.match(/^\/categories\/(\d+)$/)) && method === "DELETE") {
    const deny = await requireAdmin();
    if (deny) return deny;
    const used = await db.prepare("SELECT COUNT(*) AS cnt FROM books WHERE category_id = ?").bind(Number(m[1])).first();
    if (Number(used?.cnt || 0) > 0) return json({ error: "Không thể xóa danh mục đang có sách." }, 409);
    await db.prepare("DELETE FROM categories WHERE category_id = ?").bind(Number(m[1])).run();
    invalidateReadCache();
    return json({ message: "Xóa danh mục thành công" });
  }

  // BOOKS
  if (subPath === "/books" && method === "GET") {
    const cacheKey = `books:${url.search}`;
    const cached = getReadCache(cacheKey);
    if (cached) return json(cached, 200, timingHeader("HIT"));

    const kw = (url.searchParams.get("keyword") || "").trim();
    const catId = url.searchParams.get("categoryId");
    const bookType = url.searchParams.get("bookType");
    const sort = url.searchParams.get("sort");

    let sql = `SELECT b.book_id, b.title, b.author, b.description, b.price, b.stock, b.image_url, b.category_id, b.book_type,
                      b.featured, b.badge, b.publisher, b.pages, b.publish_year, b.sold_count, b.created_at,
                      c.category_name,
                      COALESCE(r.avg_rating, 0) AS avg_rating,
                      COALESCE(r.review_count, 0) AS review_count
               FROM books b
               LEFT JOIN categories c ON b.category_id = c.category_id
               LEFT JOIN (
                 SELECT book_id, ROUND(AVG(rating), 1) AS avg_rating, COUNT(*) AS review_count
                 FROM reviews GROUP BY book_id
               ) r ON b.book_id = r.book_id
               WHERE 1=1`;
    const binds = [];
    if (kw) {
      sql += " AND (b.title LIKE ? OR b.author LIKE ?)";
      binds.push(`%${kw}%`, `%${kw}%`);
    }
    if (catId) {
      sql += " AND b.category_id = ?";
      binds.push(Number(catId));
    }
    if (bookType === "Physical" || bookType === "Ebook") {
      sql += " AND b.book_type = ?";
      binds.push(bookType);
    }
    if (sort === "price_asc") sql += " ORDER BY b.price ASC, b.book_id DESC";
    else if (sort === "price_desc") sql += " ORDER BY b.price DESC, b.book_id DESC";
    else if (sort === "bestseller") sql += " ORDER BY b.sold_count DESC, b.book_id DESC";
    else sql += " ORDER BY b.book_id DESC";

    const res = await db.prepare(sql).bind(...binds).all();
    const list = res.results || [];
    setReadCache(cacheKey, list);
    return json(list, 200, timingHeader("MISS"));
  }
  if ((m = subPath.match(/^\/books\/(\d+)$/)) && method === "GET") {
    const bookId = Number(m[1]);
    const claims = await readSessionClaims(request, db);
    const cacheKey = `book:${bookId}`;
    let cached = getReadCache(cacheKey);
    let cacheStatus = cached ? "HIT" : "MISS";
    let owned = false;

    const ownershipSql = `SELECT 1 AS ok FROM user_ebooks WHERE user_id = ? AND book_id = ?
      UNION ALL
      SELECT 1 AS ok FROM order_items oi JOIN orders o ON oi.order_id = o.order_id
      WHERE o.user_id = ? AND oi.book_id = ? AND o.status != 'Đã hủy'
        AND (o.status = 'Hoàn thành' OR lower(o.payment_method) = 'vietqr')
      LIMIT 1`;

    if (cached) {
      const isEbook = String(cached.safeBook.book_type || "").toLowerCase() === "ebook";
      if (isEbook && claims) {
        if (claims.role === "Admin") {
          const roleRow = await db.prepare("SELECT role FROM users WHERE user_id = ?").bind(claims.uid).first();
          owned = Boolean(roleRow && roleRow.role === "Admin");
        } else {
          const ownRow = await db.prepare(ownershipSql).bind(claims.uid, bookId, claims.uid, bookId).first();
          owned = Boolean(ownRow);
        }
      }
    } else {
      const stmts = [
        db.prepare(
          `SELECT b.book_id, b.title, b.author, b.description, b.price, b.stock, b.image_url, b.category_id, b.book_type,
                  b.featured, b.badge, b.publisher, b.pages, b.publish_year, b.sold_count, b.sample_chapters_json, b.created_at,
                  c.category_name
           FROM books b LEFT JOIN categories c ON b.category_id = c.category_id WHERE b.book_id = ?`
        ).bind(bookId),
        db.prepare(
          "SELECT review_id, book_id, user_id, user_name, rating, comment, created_at FROM reviews WHERE book_id = ? ORDER BY review_id DESC"
        ).bind(bookId)
      ];
      if (claims) {
        if (claims.role === "Admin") {
          stmts.push(db.prepare("SELECT role FROM users WHERE user_id = ?").bind(claims.uid));
        } else {
          stmts.push(db.prepare(ownershipSql).bind(claims.uid, bookId, claims.uid, bookId));
        }
      }

      const batchRes = await db.batch(stmts);
      const row = (batchRes[0].results || [])[0];
      if (!row) return json({ error: "Không tìm thấy sách" }, 404, timingHeader(cacheStatus));

      const reviews = batchRes[1].results || [];
      const reviewCount = reviews.length;
      const avgRating = reviewCount
        ? Math.round((reviews.reduce((s, r) => s + Number(r.rating || 0), 0) / reviewCount) * 10) / 10
        : 0;

      let rawChapters = [];
      try {
        const parsed = JSON.parse(row.sample_chapters_json || "[]");
        if (Array.isArray(parsed)) rawChapters = parsed;
      } catch {
        rawChapters = [];
      }

      const { sample_chapters_json: _sc, ...safeBook } = row;
      cached = { safeBook, rawChapters, reviews, avgRating, reviewCount };
      setReadCache(cacheKey, cached);

      if (claims && batchRes[2]) {
        const ownResults = batchRes[2].results || [];
        if (claims.role === "Admin") {
          owned = Boolean(ownResults[0] && ownResults[0].role === "Admin");
        } else {
          owned = ownResults.length > 0;
        }
      }
    }

    const isEbook = String(cached.safeBook.book_type || "").toLowerCase() === "ebook";
    const chapters = cached.rawChapters.map((ch, idx) => {
      const locked = isEbook && !owned && idx > 0;
      return {
        title: String(ch?.title || `Chương ${idx + 1}`),
        content: locked ? "" : String(ch?.content || ""),
        locked
      };
    });

    return json(
      {
        ...cached.safeBook,
        owned,
        chapters,
        reviews: cached.reviews,
        avg_rating: cached.avgRating,
        review_count: cached.reviewCount
      },
      200,
      timingHeader(cacheStatus)
    );
  }

  // E-BOOKS LIBRARY
  if ((m = subPath.match(/^\/ebooks\/(\d+)$/)) && method === "GET") {
    const uid = Number(m[1]);
    const deny = await requireSelfOrAdmin(uid);
    if (deny) return deny;
    const userRow = await db.prepare("SELECT role FROM users WHERE user_id = ?").bind(uid).first();
    if (!userRow) return json([]);
    let res;
    if (userRow.role === "Admin") {
      res = await db.prepare(
        `SELECT b.book_id, b.title, b.author, b.description, b.price, b.image_url, b.category_id, b.book_type,
                b.publisher, b.pages, b.publish_year, b.sold_count, b.badge, c.category_name
         FROM books b LEFT JOIN categories c ON b.category_id = c.category_id
         WHERE lower(b.book_type) = 'ebook' ORDER BY b.book_id DESC`
      ).all();
    } else {
      res = await db.prepare(
        `SELECT DISTINCT b.book_id, b.title, b.author, b.description, b.price, b.image_url, b.category_id, b.book_type,
                b.publisher, b.pages, b.publish_year, b.sold_count, b.badge, c.category_name
         FROM books b
         LEFT JOIN categories c ON b.category_id = c.category_id
         WHERE lower(b.book_type) = 'ebook' AND (
           b.book_id IN (SELECT book_id FROM user_ebooks WHERE user_id = ?)
           OR b.book_id IN (
             SELECT oi.book_id FROM order_items oi JOIN orders o ON oi.order_id = o.order_id
             WHERE o.user_id = ? AND o.status != 'Đã hủy' AND (o.status = 'Hoàn thành' OR lower(o.payment_method) = 'vietqr')
           )
         )
         ORDER BY b.book_id DESC`
      ).bind(uid, uid).all();
    }
    return json(res.results || []);
  }

  // REVIEWS
  if (subPath === "/reviews" && method === "POST") {
    const deny = await requireAuth();
    if (deny) return deny;
    const body = await request.json().catch(() => ({}));
    const bookId = Number(body.book_id);
    const userId = Number(sessionUser.user_id);
    const userName = String(sessionUser.full_name || "Độc giả BookHub").trim();
    const rating = Math.round(Number(body.rating));
    const comment = String(body.comment || "").trim();
    if (!bookId || !Number.isFinite(rating) || rating < 1 || rating > 5 || !comment) {
      return json({ error: "Vui lòng chọn số sao (1-5) và nhập nội dung đánh giá." }, 400);
    }
    const exists = await db.prepare("SELECT book_id FROM books WHERE book_id = ?").bind(bookId).first();
    if (!exists) return json({ error: "Không tìm thấy sách để đánh giá." }, 404);
    const out = await db.prepare(
      "INSERT INTO reviews (book_id, user_id, user_name, rating, comment) VALUES (?, ?, ?, ?, ?)"
    ).bind(bookId, userId, userName, rating, comment).run();
    invalidateReadCache();
    return json({
      message: "Đã gửi đánh giá thành công!",
      review_id: out.meta?.last_row_id,
      book_id: bookId,
      user_id: userId,
      user_name: userName,
      rating,
      comment,
      created_at: new Date().toISOString()
    }, 201);
  }
  if (subPath === "/books" && method === "POST") {
    const deny = await requireAdmin();
    if (deny) return deny;
    const body = await request.json().catch(() => ({}));
    const title = String(body.title || "").trim();
    const author = String(body.author || "").trim();
    const price = Number(body.price);
    const bookType = body.book_type === "Ebook" ? "Ebook" : "Physical";
    const stock = bookType === "Ebook" ? 0 : Math.max(0, Math.floor(Number(body.stock) || 0));
    const catId = Number(body.category_id);
    if (!title || !author || !Number.isFinite(price) || price < 0 || !catId) {
      return json({ error: "Dữ liệu sách chưa hợp lệ." }, 400);
    }
    const out = await db.prepare(
      "INSERT INTO books (title, author, description, price, stock, image_url, category_id, book_type) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    ).bind(title, author, String(body.description || "").trim(), price, stock, String(body.image_url || "").trim(), catId, bookType).run();
    invalidateReadCache();
    return json({ message: "Thêm sách thành công", book_id: out.meta?.last_row_id }, 201);
  }
  if ((m = subPath.match(/^\/books\/(\d+)$/)) && method === "PUT") {
    const deny = await requireAdmin();
    if (deny) return deny;
    const body = await request.json().catch(() => ({}));
    const title = String(body.title || "").trim();
    const author = String(body.author || "").trim();
    const price = Number(body.price);
    const bookType = body.book_type === "Ebook" ? "Ebook" : "Physical";
    const stock = bookType === "Ebook" ? 0 : Math.max(0, Math.floor(Number(body.stock) || 0));
    const catId = Number(body.category_id);
    if (!title || !author || !Number.isFinite(price) || price < 0 || !catId) {
      return json({ error: "Dữ liệu sách chưa hợp lệ." }, 400);
    }
    await db.prepare(
      "UPDATE books SET title=?, author=?, description=?, price=?, stock=?, image_url=?, category_id=?, book_type=? WHERE book_id=?"
    ).bind(title, author, String(body.description || "").trim(), price, stock, String(body.image_url || "").trim(), catId, bookType, Number(m[1])).run();
    invalidateReadCache();
    return json({ message: "Cập nhật sách thành công" });
  }
  if ((m = subPath.match(/^\/books\/(\d+)$/)) && method === "DELETE") {
    const deny = await requireAdmin();
    if (deny) return deny;
    const used = await db.prepare("SELECT COUNT(*) AS cnt FROM order_items WHERE book_id = ?").bind(Number(m[1])).first();
    if (Number(used?.cnt || 0) > 0) return json({ error: "Không thể xóa sách đang nằm trong đơn hàng." }, 409);
    await db.prepare("DELETE FROM books WHERE book_id = ?").bind(Number(m[1])).run();
    invalidateReadCache();
    return json({ message: "Xóa sách thành công" });
  }

  // ACCOUNTS
  if (subPath === "/accounts/me" && method === "GET") {
    const u = await getSessionUser();
    if (!u) return json({ error: "Chưa đăng nhập." }, 401);
    return json({ user: u });
  }
  if (subPath === "/accounts/logout" && method === "POST") {
    return json({ message: "Đã đăng xuất." }, 200, { "Set-Cookie": buildClearSessionCookie() });
  }
  if (subPath === "/accounts/change-password" && method === "POST") {
    const deny = await requireAuth();
    if (deny) return deny;
    const body = await request.json().catch(() => ({}));
    const currentPassword = String(body.current_password || "");
    const newPassword = String(body.new_password || "");
    const pwErr = validateStrongPassword(newPassword, true);
    if (pwErr) return json({ error: pwErr }, 400);
    if (currentPassword === newPassword) return json({ error: "Mật khẩu mới phải khác mật khẩu hiện tại." }, 400);

    const row = await db.prepare("SELECT user_id, password, role FROM users WHERE user_id = ?").bind(Number(sessionUser.user_id)).first();
    if (!row || !(await verifyD1Password(currentPassword, row.password))) {
      return json({ error: "Mật khẩu hiện tại không đúng." }, 401);
    }
    const newHash = await hashPasswordPBKDF2(newPassword);
    await db.prepare("UPDATE users SET password = ? WHERE user_id = ?").bind(newHash, Number(sessionUser.user_id)).run();
    const secret = await getAuthSecret(db);
    const token = await createSessionToken(secret, row);
    return json({ message: "Đổi mật khẩu thành công!" }, 200, { "Set-Cookie": buildSessionCookie(token) });
  }
  if (subPath === "/accounts" && method === "GET") {
    const deny = await requireAdmin();
    if (deny) return deny;
    const res = await db.prepare("SELECT user_id, full_name, email, phone, address, role, created_at FROM users ORDER BY user_id DESC").all();
    return json(res.results || []);
  }
  if (subPath === "/accounts/register" && method === "POST") {
    const ip = getClientIp(request);
    const waitSec = await checkActionRateLimit(db, `reg:${ip}`, 5, 15 * 60 * 1000);
    if (waitSec > 0) {
      return json({ error: `Bạn thao tác đăng ký quá nhanh. Vui lòng thử lại sau ${Math.ceil(waitSec / 60)} phút.` }, 429);
    }
    const body = await request.json().catch(() => ({}));
    const fullName = String(body.full_name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    if (!fullName) return json({ error: "Họ tên không được để trống." }, 400);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Email không hợp lệ." }, 400);
    const pwErr = validateStrongPassword(password, false);
    if (pwErr) return json({ error: pwErr }, 400);
    const exists = await db.prepare("SELECT user_id FROM users WHERE LOWER(email) = ?").bind(email).first();
    if (exists) return json({ error: "Email này đã được đăng ký trước đó." }, 409);
    const hash = await hashPasswordPBKDF2(password);
    const out = await db.prepare(
      "INSERT INTO users (full_name, email, password, phone, address, role) VALUES (?, ?, ?, ?, ?, 'Member')"
    ).bind(fullName, email, hash, String(body.phone || "").trim(), String(body.address || "").trim()).run();
    return json({ message: "Đăng ký thành công", user_id: out.meta?.last_row_id }, 201);
  }
  if ((m = subPath.match(/^\/accounts\/(\d+)$/)) && method === "DELETE") {
    const deny = await requireAdmin();
    if (deny) return deny;
    const targetId = Number(m[1]);
    if (targetId === Number(sessionUser.user_id)) {
      return json({ error: "Không thể tự xóa tài khoản Admin đang đăng nhập." }, 400);
    }
    const target = await db.prepare("SELECT user_id, role FROM users WHERE user_id = ?").bind(targetId).first();
    if (!target) return json({ error: "Không tìm thấy tài khoản." }, 404);
    if (target.role === "Admin") return json({ error: "Không thể xóa tài khoản Admin." }, 403);
    await db.batch([
      db.prepare("DELETE FROM order_items WHERE order_id IN (SELECT order_id FROM orders WHERE user_id = ?)").bind(targetId),
      db.prepare("DELETE FROM orders WHERE user_id = ?").bind(targetId),
      db.prepare("DELETE FROM carts WHERE user_id = ?").bind(targetId),
      db.prepare("DELETE FROM favorites WHERE user_id = ?").bind(targetId),
      db.prepare("DELETE FROM user_ebooks WHERE user_id = ?").bind(targetId),
      db.prepare("DELETE FROM reviews WHERE user_id = ?").bind(targetId),
      db.prepare("DELETE FROM checkout_locks WHERE user_id = ?").bind(targetId),
      db.prepare("DELETE FROM users WHERE user_id = ?").bind(targetId)
    ]);
    invalidateReadCache();
    return json({ message: "Đã xóa tài khoản và dữ liệu liên quan." });
  }
  if (subPath === "/accounts/login" && method === "POST") {
    const body = await request.json().catch(() => ({}));
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const ip = getClientIp(request);
    const waitMin = await checkRateLimit(db, email, ip);
    if (waitMin > 0) {
      return json({ error: `Quá nhiều lần đăng nhập sai. Vui lòng thử lại sau ${waitMin} phút.` }, 429);
    }
    const row = await db.prepare(
      "SELECT user_id, full_name, email, password, role, phone, address FROM users WHERE LOWER(email) = ?"
    ).bind(email).first();
    if (!row || !(await verifyD1Password(password, row.password))) {
      await recordLoginFailure(db, email, ip);
      return json({ error: "Sai email hoặc mật khẩu" }, 401);
    }
    if (!String(row.password).startsWith("pbkdf2:")) {
      const upgraded = await hashPasswordPBKDF2(password);
      await db.prepare("UPDATE users SET password = ? WHERE user_id = ?").bind(upgraded, row.user_id).run();
    }
    await clearLoginFailures(db, email, ip);
    const secret = await getAuthSecret(db);
    const token = await createSessionToken(secret, row);
    const { password: _p, ...safeUser } = row;
    return json({ message: "Đăng nhập thành công", user: safeUser }, 200, { "Set-Cookie": buildSessionCookie(token) });
  }

  // CARTS (composite PK user_id + book_id mapped to cart_item_id = "userId_bookId")
  if ((m = subPath.match(/^\/carts\/(\d+)$/)) && method === "GET") {
    const uid = Number(m[1]);
    const deny = await requireSelfOrAdmin(uid);
    if (deny) return deny;
    const res = await db.prepare(
      `SELECT (c.user_id || '_' || c.book_id) AS cart_item_id, c.quantity,
              b.book_id, b.title, b.author, b.price, b.image_url, b.book_type, b.stock
       FROM carts c JOIN books b ON c.book_id = b.book_id WHERE c.user_id = ?`
    ).bind(uid).all();
    return json(res.results || []);
  }
  if (subPath === "/carts/add" && method === "POST") {
    const deny = await requireAuth();
    if (deny) return deny;
    const body = await request.json().catch(() => ({}));
    const uid = Number(sessionUser.user_id);
    if (body.user_id !== undefined && Number(body.user_id) !== uid) {
      return json({ error: "Không được phép thao tác giỏ hàng của người dùng khác." }, 403);
    }
    const bid = Number(body.book_id);
    const bookRow = await db.prepare("SELECT book_type FROM books WHERE book_id = ?").bind(bid).first();
    if (!bookRow) return json({ error: "Không tìm thấy sách." }, 404);
    const isEbook = String(bookRow.book_type || "").toLowerCase() === "ebook";
    if (isEbook) {
      await db.prepare(
        "INSERT INTO carts (user_id, book_id, quantity) VALUES (?, ?, 1) ON CONFLICT(user_id, book_id) DO UPDATE SET quantity = 1"
      ).bind(uid, bid).run();
    } else {
      const qty = Math.max(1, Number(body.quantity) || 1);
      await db.prepare(
        "INSERT INTO carts (user_id, book_id, quantity) VALUES (?, ?, ?) ON CONFLICT(user_id, book_id) DO UPDATE SET quantity = quantity + excluded.quantity"
      ).bind(uid, bid, qty).run();
    }
    return json({ message: "Đã thêm vào giỏ hàng" }, 201);
  }
  if (subPath === "/carts/update" && method === "PUT") {
    const body = await request.json().catch(() => ({}));
    const parts = String(body.cart_item_id || "").split("_").map(Number);
    if (parts.length !== 2 || !parts[0] || !parts[1]) return json({ error: "Mã giỏ hàng không hợp lệ" }, 400);
    const deny = await requireSelfOrAdmin(parts[0]);
    if (deny) return deny;
    const qty = Number(body.quantity);
    if (qty <= 0) {
      await db.prepare("DELETE FROM carts WHERE user_id = ? AND book_id = ?").bind(parts[0], parts[1]).run();
    } else {
      await db.prepare("UPDATE carts SET quantity = ? WHERE user_id = ? AND book_id = ?").bind(qty, parts[0], parts[1]).run();
    }
    return json({ message: "Cập nhật giỏ hàng thành công" });
  }
  if ((m = subPath.match(/^\/carts\/remove\/(\d+)_(\d+)$/)) && method === "DELETE") {
    const deny = await requireSelfOrAdmin(Number(m[1]));
    if (deny) return deny;
    await db.prepare("DELETE FROM carts WHERE user_id = ? AND book_id = ?").bind(Number(m[1]), Number(m[2])).run();
    return json({ message: "Đã xóa khỏi giỏ hàng" });
  }

  // ORDERS
  if (subPath === "/orders/stats/summary" && method === "GET") {
    const deny = await requireAdmin();
    if (deny) return deny;
    const [revRow, ordRow, bookRow, userRow, byStatus, byCat] = await db.batch([
      db.prepare("SELECT COALESCE(SUM(total_amount), 0) AS total_revenue FROM orders WHERE status != 'Đã hủy'"),
      db.prepare("SELECT COUNT(*) AS total_orders FROM orders"),
      db.prepare("SELECT COUNT(*) AS total_books FROM books"),
      db.prepare("SELECT COUNT(*) AS total_users FROM users"),
      db.prepare("SELECT status, COUNT(*) AS cnt FROM orders GROUP BY status"),
      db.prepare(`SELECT c.category_name, COUNT(b.book_id) AS cnt FROM categories c LEFT JOIN books b ON c.category_id = b.category_id GROUP BY c.category_id, c.category_name ORDER BY c.category_id ASC`)
    ]);
    return json({
      totalRevenue: Number(revRow.results?.[0]?.total_revenue || 0),
      totalOrders: Number(ordRow.results?.[0]?.total_orders || 0),
      totalBooks: Number(bookRow.results?.[0]?.total_books || 0),
      totalUsers: Number(userRow.results?.[0]?.total_users || 0),
      ordersByStatus: byStatus.results || [],
      booksByCategory: byCat.results || []
    });
  }
  if (subPath === "/orders" && method === "GET") {
    const deny = await requireAdmin();
    if (deny) return deny;
    const res = await db.prepare(
      `SELECT o.*, u.full_name, u.email FROM orders o LEFT JOIN users u ON o.user_id = u.user_id ORDER BY o.order_id DESC`
    ).all();
    return json(res.results || []);
  }
  if ((m = subPath.match(/^\/orders\/user\/(\d+)$/)) && method === "GET") {
    const deny = await requireSelfOrAdmin(Number(m[1]));
    if (deny) return deny;
    const res = await db.prepare(
      `SELECT o.*, u.full_name, u.email FROM orders o LEFT JOIN users u ON o.user_id = u.user_id WHERE o.user_id = ? ORDER BY o.order_id DESC`
    ).bind(Number(m[1])).all();
    return json(res.results || []);
  }
  if (subPath === "/orders/checkout" && method === "POST") {
    const deny = await requireAuth();
    if (deny) return deny;
    const body = await request.json().catch(() => ({}));
    const uid = Number(sessionUser.user_id);
    if (body.user_id !== undefined && Number(body.user_id) !== uid) {
      return json({ error: "Không được phép đặt hàng thay người dùng khác." }, 403);
    }
    const rlSec = await checkActionRateLimit(db, `chk:${uid}`, 10, 60 * 1000);
    if (rlSec > 0) {
      return json({ error: `Bạn thao tác đặt hàng quá nhanh. Vui lòng chờ ${rlSec} giây.` }, 429);
    }

    const addr = String(body.shipping_address || "").trim();
    const paymentMethod = String(body.payment_method || "COD");
    if (!uid || !addr) return json({ error: "Thiếu thông tin địa chỉ nhận hàng." }, 400);

    const idempotencyKey = String(body.idempotency_key || request.headers.get("Idempotency-Key") || "").trim().slice(0, 128);
    if (idempotencyKey) {
      const existing = await findOrderByIdempotency(db, uid, idempotencyKey);
      if (existing) {
        return json({
          message: "Đơn hàng đã được ghi nhận trước đó.",
          order_id: existing.order_id,
          status: existing.status,
          total_amount: Number(existing.total_amount),
          idempotent: true
        }, 200);
      }
    }

    // Lớp 1: Khóa nguyên tử theo từng user_id — trong N request song song, DUY NHẤT 1 request thắng khóa
    const lockToken = await acquireCheckoutLock(db, uid);
    if (!lockToken) {
      if (idempotencyKey) {
        const retryExisting = await findOrderByIdempotency(db, uid, idempotencyKey);
        if (retryExisting) {
          return json({
            message: "Đơn hàng đã được ghi nhận trước đó.",
            order_id: retryExisting.order_id,
            status: retryExisting.status,
            total_amount: Number(retryExisting.total_amount),
            idempotent: true
          }, 200);
        }
      }
      return json({ error: "Đơn hàng đang được xử lý, vui lòng không bấm đặt nhiều lần." }, 409);
    }

    try {
      // Kiểm tra lại idempotency_key sau khi giành được khóa
      if (idempotencyKey) {
        const existingAfterLock = await findOrderByIdempotency(db, uid, idempotencyKey);
        if (existingAfterLock) {
          return json({
            message: "Đơn hàng đã được ghi nhận trước đó.",
            order_id: existingAfterLock.order_id,
            status: existingAfterLock.status,
            total_amount: Number(existingAfterLock.total_amount),
            idempotent: true
          }, 200);
        }
      }

      const cartRes = await db.prepare(
        `SELECT c.quantity, b.book_id, b.title, b.price, b.stock, b.book_type AS bookType
         FROM carts c JOIN books b ON c.book_id = b.book_id WHERE c.user_id = ?`
      ).bind(uid).all();
      const items = cartRes.results || [];
      if (!items.length) return json({ error: "Giỏ hàng đang trống." }, 400);
      for (const it of items) {
        if (String(it.bookType || "").toLowerCase() === "physical" && Number(it.stock) < Number(it.quantity)) {
          return json({ error: `Sách "${it.title}" chỉ còn ${it.stock} cuốn trong kho.` }, 409);
        }
      }

      const totals = calcTotals(items, body.voucher_code || "");
      if (totals.voucherError) return json({ error: totals.voucherError }, 400);

      const isEbookOnly = items.every((i) => String(i.bookType || "").toLowerCase() === "ebook");
      const status = isEbookOnly && paymentMethod === "VietQR" ? "Hoàn thành" : "Chờ xác nhận";

      let orderId;
      try {
        const ordOut = await db.prepare(
          "INSERT INTO orders (user_id, subtotal, discount_amount, shipping_fee, total_amount, voucher_code, payment_method, status, shipping_address, idempotency_key) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
        ).bind(uid, totals.subtotal, totals.discountAmount, totals.shippingFee, totals.totalAmount, totals.appliedVoucher, paymentMethod, status, addr, idempotencyKey || null).run();
        orderId = ordOut.meta?.last_row_id;
      } catch (e) {
        if (idempotencyKey && String(e?.message || "").toLowerCase().includes("unique")) {
          const dupOrd = await findOrderByIdempotency(db, uid, idempotencyKey);
          if (dupOrd) {
            return json({
              message: "Đơn hàng đã được ghi nhận trước đó.",
              order_id: dupOrd.order_id,
              status: dupOrd.status,
              total_amount: Number(dupOrd.total_amount),
              idempotent: true
            }, 200);
          }
        }
        throw e;
      }

      const stmts = [];
      for (const it of items) {
        stmts.push(db.prepare("INSERT INTO order_items (order_id, book_id, quantity, unit_price) VALUES (?, ?, ?, ?)").bind(orderId, it.book_id, it.quantity, it.price));
        if (String(it.bookType || "").toLowerCase() === "physical") {
          stmts.push(db.prepare("UPDATE books SET stock = MAX(0, stock - ?), sold_count = sold_count + ? WHERE book_id = ? AND stock >= ?").bind(it.quantity, it.quantity, it.book_id, it.quantity));
        } else {
          stmts.push(db.prepare("UPDATE books SET sold_count = sold_count + ? WHERE book_id = ?").bind(it.quantity, it.book_id));
          if (paymentMethod === "VietQR") {
            stmts.push(db.prepare("INSERT OR IGNORE INTO user_ebooks (user_id, book_id, order_id) VALUES (?, ?, ?)").bind(uid, it.book_id, orderId));
          }
        }
      }
      stmts.push(db.prepare("DELETE FROM carts WHERE user_id = ?").bind(uid));
      await db.batch(stmts);
      invalidateReadCache();
      return json({ message: "Đặt hàng thành công!", order_id: orderId, status, total_amount: totals.totalAmount }, 201);
    } finally {
      await releaseCheckoutLock(db, uid, lockToken);
    }
  }
  if ((m = subPath.match(/^\/orders\/(\d+)$/)) && method === "GET") {
    const deny = await requireAuth();
    if (deny) return deny;
    const orderId = Number(m[1]);
    const ord = await db.prepare(
      "SELECT o.*, u.full_name, u.email, u.phone FROM orders o LEFT JOIN users u ON o.user_id = u.user_id WHERE o.order_id = ?"
    ).bind(orderId).first();
    if (!ord) return json({ error: "Không tìm thấy đơn hàng" }, 404);
    if (!isAdminSession && Number(ord.user_id) !== Number(sessionUser.user_id)) {
      return json({ error: "Không có quyền xem đơn hàng này." }, 403);
    }
    const itemsRes = await db.prepare(
      `SELECT oi.order_item_id, oi.book_id, oi.quantity, oi.unit_price, b.title, b.author, b.image_url, b.book_type
       FROM order_items oi LEFT JOIN books b ON oi.book_id = b.book_id WHERE oi.order_id = ?`
    ).bind(orderId).all();
    return json({ ...ord, items: itemsRes.results || [] });
  }
  if ((m = subPath.match(/^\/orders\/(\d+)\/status$/)) && method === "PUT") {
    const deny = await requireAdmin();
    if (deny) return deny;
    const body = await request.json().catch(() => ({}));
    const allowed = ["Chờ xác nhận", "Đang giao", "Hoàn thành", "Đã hủy"];
    const status = String(body.status || "");
    if (!allowed.includes(status)) return json({ error: "Trạng thái không hợp lệ." }, 400);
    await db.prepare("UPDATE orders SET status = ? WHERE order_id = ?").bind(status, Number(m[1])).run();
    invalidateReadCache();
    return json({ message: "Cập nhật trạng thái thành công" });
  }

  return json({ error: `Không tìm thấy REST endpoint: ${method} /rest${subPath}` }, 404);
}
