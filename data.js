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
                    {
                        "title": "Chương 1: Tuổi thơ dữ dội và khát vọng tự do",
                        "content": "Mở đầu hành trình của Pavel Korchagin (Pavka) là bức tranh hiện thực khắc nghiệt của một thị trấn nhỏ đầu thế kỷ hai mươi, nơi những đứa trẻ nghèo phải lớn lên sớm hơn tuổi. Hoàn cảnh thiếu thốn không làm tắt đi sự bướng bỉnh và lòng tự trọng của Pavka; ngược lại, từng va vấp đầu đời sớm rèn cho cậu tinh thần phản kháng trước bất công và thói quen không chịu khuất phục.\n\nĐiểm cuốn hút của phần mở đầu nằm ở cách tác giả dựng lên bầu không khí ngột ngạt của thời cuộc thông qua những chi tiết rất đời thường: căn bếp nóng nực ở ga tàu, những đêm làm việc kiệt sức và ánh mắt khao khát được học hỏi của một cậu bé bình thường. Pavka không phải kiểu anh hùng hoàn hảo ngay từ trang đầu tiên; cậu nóng nảy, đôi khi bồng bột, nhưng luôn chân thành và sẵn sàng bảo vệ bạn bè yếu thế.\n\nChính những biến cố tuổi mới lớn ấy đã đặt câu hỏi lớn xuyên suốt toàn bộ tác phẩm: một con người bình thường cần điều gì để đứng vững khi cuộc đời liên tiếp thử thách? Khi đọc trọn phần mở đầu này, người đọc sẽ cảm nhận được nguồn năng lượng tuổi trẻ mãnh liệt đang âm ỉ hình thành trước khi những cơn bão thật sự ập đến ở các chương tiếp theo."
                    },
                    {
                        "title": "Chương 2: Lửa thử vàng nơi chiến trường và công trường",
                        "content": "Bước vào giai đoạn trưởng thành, Pavka phải đối diện với những thử thách còn cam go gấp bội so với thời niên thiếu. Không chỉ là hiểm nguy cận kề, điều khiến nhân vật trở nên đáng nhớ chính là khả năng biến gian khó thành môi trường tôi luyện ý chí — giống như thanh thép chỉ thật sự cứng cáp sau khi trải qua lửa đỏ và những nhát búa liên hồi.\n\nTrong những tháng ngày lao động xây dựng tuyến đường sắt giữa mùa đông rét buốt, tác giả khắc họa sâu sắc tinh thần đồng đội, sự sẻ chia miếng bánh khô và ý thức trách nhiệm với tập thể. Càng rơi vào cảnh đói lạnh, bệnh tật và thiếu thốn, người đọc càng thấy rõ sự chuyển hóa bên trong Pavka: từ một thanh niên hành động theo cảm tính trở thành người có kỷ luật, biết suy nghĩ cho đại cục.\n\nChương này đặt trọng tâm vào cái giá của lý tưởng. Mọi bước tiến đều đòi hỏi sự đánh đổi bằng sức khỏe, tuổi trẻ và những niềm vui riêng tư. Qua đó, tác phẩm mở ra một suy ngẫm vượt thời gian về sức chịu đựng phi thường của con người khi tìm thấy mục đích sống đủ lớn."
                    },
                    {
                        "title": "Chương 3: Bi kịch thể xác và cuộc chiến trong tâm trí",
                        "content": "Một trong những đoạn xúc động nhất của tác phẩm diễn ra khi bệnh tật và vết thương cũ đồng loạt quật ngã nhân vật chính. Từ một người quen sống bằng hành động và chạy nhảy không biết mệt mỏi, Pavka bỗng bị buộc phải nằm bất động trong căn phòng lặng lẽ, mất dần khả năng vận động và đối mặt với bóng tối bao trùm đôi mắt.\n\nTrận chiến khó khăn nhất đời người đôi khi không diễn ra ở bên ngoài mà nằm ngay trong chính suy nghĩ của mình. Cậu từng rơi xuống đáy tuyệt vọng, từng tự hỏi liệu cuộc sống còn ý nghĩa gì khi bản thân không thể đóng góp theo cách cũ. Tác giả miêu tả rất chân thực sự giằng xé ấy mà không tô hồng, khiến độc giả đồng cảm sâu sắc với nỗi cô đơn tột độ của nhân vật.\n\nThế nhưng chính tại khoảnh khắc tưởng chừng mọi cánh cửa đã khép lại, sức mạnh tinh thần được tích lũy suốt những năm tháng gian khổ bắt đầu lên tiếng. Nếu đôi chân không thể bước tiếp và đôi mắt không còn nhìn thấy ánh sáng, liệu có con đường nào khác để tiếp tục sống có ích? Câu trả lời mở ra chương cuối đầy truyền cảm hứng."
                    },
                    {
                        "title": "Chương 4: Cầm bút viết tiếp số phận",
                        "content": "Quyết định học viết văn trong hoàn cảnh gần như không còn nhìn thấy gì là minh chứng trọn vẹn nhất cho thông điệp cốt lõi của cuốn sách. Pavka tự tạo một khung giấy bằng bìa cứng để giữ cho từng dòng chữ không bị chồng lên nhau, kiên nhẫn ghi lại ký ức của mình bằng ý chí sắt đá.\n\nMỗi trang bản thảo không chỉ là câu chuyện của riêng nhân vật mà còn là tuyên ngôn về nghị lực con người trước nghịch cảnh. Những thất vọng tạm thời, kể cả lần bản thảo bị thất lạc qua đường bưu điện, vẫn không khiến cậu bỏ cuộc. Nhờ có gia đình, người đồng hành kiên nhẫn và niềm tin không lay chuyển, tác phẩm đầu tay cuối cùng cũng ra đời và chạm tới trái tim hàng triệu độc giả.\n\nKhép lại bốn chương phân tích, bài học lớn nhất còn đọng lại không thuộc về riêng một thời kỳ lịch sử nào. Đó là lời nhắc nhở nhẹ nhàng nhưng sâu sắc: cuộc đời chỉ có một lần duy nhất, hãy chọn sống sao cho khi ngoảnh lại, ta không phải nuối tiếc vì đã để những ngày tháng quý giá trôi qua hoài phí."
                    }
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
                    {
                        "title": "Chương 1: Khan hiếm, lựa chọn và chi phí cơ hội",
                        "content": "Mọi nền kinh tế — từ ví tiền của một sinh viên cho đến ngân sách của một quốc gia — đều xoay quanh một sự thật nền tảng: nhu cầu của con người gần như vô hạn, còn nguồn lực như thời gian, tiền bạc và nguyên liệu lại luôn hữu hạn. Kinh tế học bắt đầu đúng tại khoảnh khắc bạn phải chọn điều này và từ bỏ điều kia.\n\nKhái niệm quan trọng nhất để tư duy như một nhà kinh tế là chi phí cơ hội — giá trị của phương án tốt nhất mà bạn đã bỏ lỡ khi đưa ra lựa chọn. Ví dụ, bỏ ba giờ buổi tối để đi xem phim không chỉ tốn tiền vé; chi phí thực sự còn bao gồm ba giờ học lập trình, nghỉ ngơi hoặc làm thêm mà bạn đã không thực hiện.\n\nHiểu rõ tính hiệu quả giúp ta nhìn các vấn đề xã hội tỉnh táo hơn. Một quyết định tốt không chỉ làm ra kết quả đẹp mắt, mà phải sử dụng nguồn lực khôn ngoan để không ai phải chịu thiệt vô ích. Đây chính là nền tảng dẫn vào cơ chế vận hành của thị trường ở chương sau."
                    },
                    {
                        "title": "Chương 2: Thị trường, cung cầu và sức mạnh của giá cả",
                        "content": "Trong nền kinh tế thị trường, không cần một bàn tay vô hình nào đứng ra ra lệnh mỗi sáng xem tiệm bánh phải nướng bao nhiêu ổ mì hay cửa hàng sách cần nhập bao nhiêu cuốn tiểu thuyết. Chính giá cả đóng vai trò như hệ thống tín hiệu trung tâm kết nối hàng triệu người mua và người bán.\n\nKhi một món hàng trở nên khan hiếm hoặc được ưa chuộng đột biến, giá có xu hướng tăng lên. Giá cao gửi tín hiệu tới người sản xuất rằng họ nên tăng cường nguồn cung, đồng thời khuyến khích người tiêu dùng cân nhắc sử dụng tiết kiệm hơn hoặc tìm sản phẩm thay thế. Ngược lại, khi dư thừa, giá giảm giúp giải phóng hàng tồn.\n\nĐương nhiên thị trường không phải lúc nào cũng hoàn hảo. Hiện tượng độc quyền, thông tin bất cân xứng hay ô nhiễm môi trường là những trường hợp đòi hỏi sự điều tiết hợp lý từ chính sách công để bảo vệ lợi ích lâu dài cho toàn xã hội."
                    },
                    {
                        "title": "Chương 3: Kinh tế vĩ mô — GDP, lạm phát và việc làm",
                        "content": "Nếu kinh tế vi mô giống như kính hiển vi quan sát từng hộ gia đình và doanh nghiệp, thì kinh tế vĩ mô giống như góc nhìn từ vệ tinh theo dõi nhịp đập chung của cả quốc gia. Ba chỉ số cốt lõi thường được nhắc tới nhất là tăng trưởng GDP, tỷ lệ lạm phát và tỷ lệ thất nghiệp.\n\nGDP đo lường tổng giá trị hàng hóa và dịch vụ cuối cùng được sản xuất trong một khoảng thời gian. Tuy nhiên, tăng trưởng nóng quá mức thường kéo theo lạm phát — khiến đồng tiền mất dần sức mua và làm cuộc sống người lao động trở nên chật vật hơn.\n\nNgân hàng trung ương và chính phủ sử dụng chính sách tiền tệ (lãi suất, cung tiền) cùng chính sách tài khóa (thuế, chi tiêu công) để giữ cho nền kinh tế đi vào quỹ đạo ổn định: tạo thêm việc làm nhưng vẫn kiểm soát được mặt bằng giá cả."
                    }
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
                    {
                        "title": "Chương 1: Sức mạnh kỳ diệu của 1% mỗi ngày",
                        "content": "Chúng ta thường đánh giá quá cao những bước ngoặt lớn lao và đánh giá quá thấp giá trị của những cải tiến nhỏ bé diễn ra đều đặn mỗi ngày. Nếu mỗi ngày bạn chỉ tốt hơn 1%, sự thay đổi trông gần như vô hình trong tuần đầu tiên. Nhưng sau một năm, sức mạnh của lãi kép sẽ đưa bạn tiến xa gần gấp ba mươi bảy lần so với điểm xuất phát.\n\nThói quen hoạt động giống như thanh kiếm hai lưỡi. Một bữa ăn nhanh, một lần trì hoãn hay ba mươi phút lướt mạng xã hội vô thức không phá hỏng cuộc sống của bạn ngay lập tức. Nhưng khi lặp lại hàng trăm lần, chúng âm thầm định hình vóc dáng, kiến thức và sự nghiệp của bạn ở tương lai.\n\nThay vì chỉ đặt mục tiêu to lớn rồi sớm nản chí, hãy chuyển sự chú ý sang hệ thống hàng ngày. Mục tiêu giúp bạn chọn hướng đi, còn hệ thống mới là thứ thật sự đưa bạn tới đích. Ở chương tiếp theo, chúng ta sẽ khám phá vòng lặp tâm lý đứng sau mọi thói quen."
                    },
                    {
                        "title": "Chương 2: Vòng lặp thói quen và danh tính bản thân",
                        "content": "Mọi hành vi tự động trong ngày đều đi qua bốn bước liên tiếp: tín hiệu gợi ý, sự khao khát, phản hồi hành động và phần thưởng nhận được. Nếu thiếu bất kỳ mắt xích nào trong bốn bước này, thói quen sẽ khó hình thành hoặc nhanh chóng biến mất.\n\nĐiều thú vị nhất là sự thay đổi bền vững không bắt đầu từ câu hỏi tôi muốn đạt được gì, mà từ câu hỏi tôi muốn trở thành kiểu người như thế nào. Mỗi lần bạn viết được một đoạn code, đọc mười trang sách hay chạy bộ hai kilomet, bạn đang bỏ một lá phiếu khẳng định bản sắc mới cho chính mình.\n\nKhi bạn tự hào về bản sắc đó, việc duy trì thói quen không còn là cuộc đấu tranh ý chí mệt mỏi nữa — nó trở thành cách bạn thể hiện con người thật của mình mỗi ngày."
                    },
                    {
                        "title": "Chương 3: Bốn quy luật để xây dựng thói quen bền vững",
                        "content": "Để hình thành thói quen tốt, hãy áp dụng đồng thời bốn quy luật thực tiễn: làm cho nó rõ ràng, làm cho nó hấp dẫn, làm cho nó dễ dàng và làm cho nó thỏa mãn. Đừng trông chờ vào trí nhớ; hãy thiết kế lại môi trường sống để điều tốt trở thành lựa chọn tiện lợi nhất ngay trước mắt bạn.\n\nMột mẹo cực kỳ hiệu quả là quy tắc hai phút: mọi thói quen mới khi bắt đầu nên được thu gọn sao cho chỉ tốn chưa tới hai phút thực hiện. Đừng tự ép đọc một chương sách dày; hãy bắt đầu bằng việc mở sách và đọc đúng một trang. Khi đã vượt qua sức ì ban đầu, bạn sẽ dễ dàng đi tiếp.\n\nVà để phá bỏ thói quen xấu, hãy đảo ngược cả bốn quy luật: giấu tín hiệu đi, tăng độ khó thực hiện, làm rõ hậu quả và gắn nó với cảm giác không thoải mái. Thành công không thuộc về người có ý chí thép nhất, mà thuộc về người biết sắp xếp môi trường thông minh nhất."
                    }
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
                    {
                        "title": "Chương 1: Hai hệ thống tư duy trong bộ não bạn",
                        "content": "Bạn có bao giờ tự hỏi vì sao mình dễ dàng nhận ra khuôn mặt người quen trong đám đông chỉ sau một tích tắc, nhưng lại phải nhăn trán vài giây khi tính nhẩm mười bảy nhân hai mươi tư? Bí mật nằm ở hai chế độ vận hành song song trong bộ não mà tâm lý học gọi là Hệ thống 1 và Hệ thống 2.\n\nHệ thống 1 chạy tự động, siêu nhanh, hầu như không tốn năng lượng và dựa nhiều vào cảm xúc lẫn kinh nghiệm trực giác. Hệ thống 2 thì ngược lại: chậm rãi, logic, kiểm soát cẩn thận nhưng rất nhanh mệt mỏi và bản tính lại lười biếng.\n\nVì Hệ thống 2 luôn muốn tiết kiệm năng lượng, nó thường tin tưởng dễ dãi vào kết luận nhanh mà Hệ thống 1 đưa ra. Chính sự bắt tay quá vội vàng này là nguồn gốc của hàng loạt phán đoán sai lầm thú vị mà chúng ta mắc phải hàng ngày."
                    },
                    {
                        "title": "Chương 2: Thiên kiến neo giữ và ảo giác tự tin",
                        "content": "Khi đứng trước một con số chưa biết rõ giá trị thật — chẳng hạn giá một chiếc áo khoác hay mức lương khởi điểm — bộ não thường vô thức bám vào con số đầu tiên nó nghe thấy. Hiệu ứng tâm lý này được gọi là thiên kiến neo giữ.\n\nCác chiến dịch giảm giá hiểu quá rõ điều này: một mức giá gốc gạch ngang đủ cao sẽ khiến con số bán ra trông hời hơn hẳn dù chất lượng không đổi. Tương tự, việc nghe quá nhiều người lặp lại một nhận định khiến chúng ta nhầm tưởng sự quen thuộc chính là sự thật hiển nhiên.\n\nNhận diện được thiên kiến không giúp ta miễn nhiễm hoàn toàn với nó, nhưng tạo ra một khoảng dừng quý giá để Hệ thống 2 kịp đặt câu hỏi phản biện trước khi đưa ra quyết định quan trọng."
                    },
                    {
                        "title": "Chương 3: Ác cảm mất mát trong đời sống hàng ngày",
                        "content": "Một phát hiện nổi tiếng trong kinh tế học hành vi cho thấy nỗi đau khi mất đi một trăm nghìn đồng lớn hơn khoảng gấp đôi so với niềm vui khi nhặt được đúng một trăm nghìn đồng. Tâm lý sợ mất mát này chi phối mạnh mẽ cách chúng ta mua sắm, đầu tư và thậm chí là lựa chọn sự nghiệp.\n\nNhiều người sẵn sàng giữ một món đồ cũ không còn dùng chỉ vì tiếc tiền đã mua, hoặc ngại rời bỏ một công việc kém phù hợp vì sợ đánh mất sự an toàn quen thuộc. Khi nhìn từ góc độ rộng hơn, việc đứng yên vì sợ rủi ro đôi khi lại mang đến chi phí dài hạn lớn nhất.\n\nLuyện tập tư duy xác suất và đặt các quyết định vào khung thời gian dài hơn là cách thực tế để cân bằng cảm xúc trực giác với lý trí tỉnh táo."
                    }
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
                    {
                        "title": "Chương 1: Tư duy giải quyết vấn đề như một kỹ sư",
                        "content": "Học lập trình không bắt đầu từ việc học thuộc lòng cú pháp của thật nhiều ngôn ngữ, mà bắt đầu từ cách bạn phân tích một bài toán rối rắm thành những mảnh nhỏ rõ ràng, kiểm chứng được. Một đoạn code tốt không chỉ chạy đúng ở hiện tại mà còn phải dễ hiểu với chính bạn sau sáu tháng quay lại đọc.\n\nHãy tập thói quen đi qua bốn bước trước khi mở trình soạn thảo: làm rõ đầu vào và đầu ra mong muốn, liệt kê các trường hợp biên dễ gây lỗi, phác thảo luồng xử lý bằng lời thường, rồi mới viết mã nguồn tối giản để kiểm thử nhanh. Tư duy chia nhỏ giúp bạn không bao giờ bị choáng ngợp trước một dự án lớn.\n\nTrên thực tế, khoảng cách giữa người mới học và lập trình viên có kinh nghiệm không nằm ở tốc độ gõ phím, mà nằm ở cách họ đặt câu hỏi, đọc thông báo lỗi bình tĩnh và tìm ra nguyên nhân gốc rễ thay vì sửa mò bằng cách thử và sai.\n\nNgay từ bài tập nhỏ nhất như giỏ hàng hay trang đọc sách điện tử, nếu bạn giữ cấu trúc gọn gàng và tách riêng dữ liệu với giao diện, việc mở rộng tính năng mới ở các chương sau sẽ trở nên nhẹ nhàng hơn rất nhiều."
                    },
                    {
                        "title": "Chương 2: Kiến trúc Client – Server và REST API",
                        "content": "Mọi ứng dụng web hiện đại đều dựa trên một cuộc đối thoại nhịp nhàng giữa hai phía: Client (trình duyệt hoặc ứng dụng trên điện thoại của người dùng) và Server (nơi xử lý logic nghiệp vụ, xác thực quyền và giao tiếp với cơ sở dữ liệu). Hai phía trò chuyện với nhau thông qua giao thức HTTP và định dạng dữ liệu JSON gọn nhẹ.\n\nKhi thiết kế REST API, sự nhất quán giúp đội nhóm làm việc nhanh gấp bội. Dùng đúng phương thức HTTP cho đúng mục đích: GET để đọc dữ liệu, POST để tạo mới, PUT hoặc PATCH để cập nhật và DELETE để xóa. Kèm theo đó là mã trạng thái chuẩn xác như 200 khi thành công, 400 khi đầu vào sai, 401 khi chưa đăng nhập và 403 khi không đủ quyền.\n\nMột nguyên tắc bảo mật sống còn là không bao giờ chỉ kiểm tra quyền ở phía giao diện. Dù bạn ẩn nút mua hay làm mờ nội dung bằng CSS, người dùng am hiểu kỹ thuật vẫn có thể mở công cụ trình duyệt xem mã nguồn. Do đó, dữ liệu nhạy cảm hoặc chương sách trả phí bắt buộc phải được lọc và bảo vệ ngay từ tầng Server — giống hệt cơ chế Paywall đang chạy trên chính BookHub này."
                    },
                    {
                        "title": "Chương 3: Edge Computing, Workers và Cloudflare D1",
                        "content": "Trong mô hình truyền thống, bạn phải thuê một máy chủ đặt cố định ở một quốc gia, tự cài hệ điều hành, vá lỗi bảo mật và lo lắng mỗi khi lượng người truy cập tăng đột biến. Edge Computing đảo ngược cách làm đó bằng việc đưa mã nguồn chạy phân tán ở hàng trăm trung tâm dữ liệu gần người dùng nhất trên toàn cầu.\n\nCloudflare Workers cho phép bạn triển khai đồng thời cả giao diện tĩnh (Static Assets) lẫn API backend trong một gói duy nhất mà không cần quản lý máy chủ rườm rà. Độ trễ phản hồi giảm xuống mức cực thấp, còn chi phí vận hành ban đầu có thể bắt đầu hoàn toàn miễn phí cho các dự án học tập và sản phẩm khởi nghiệp.\n\nKết hợp cùng Cloudflare D1 — cơ sở dữ liệu quan hệ SQLite chạy ở biên — bạn có đầy đủ sức mạnh của SQL chuẩn (bảng, khóa chính, batch giao dịch, truy vấn nối bảng) ngay cạnh Worker. Chỉ cần cẩn thận thiết kế schema rõ ràng và luôn dùng câu lệnh truy vấn có tham số (prepared statements) để phòng chống SQL Injection, ứng dụng của bạn đã đạt chuẩn thực tế rất vững vàng."
                    },
                    {
                        "title": "Chương 4: Tối ưu trải nghiệm người dùng và bảo mật web",
                        "content": "Một sản phẩm kỹ thuật dù mạnh mẽ đến đâu nhưng giao diện khó hiểu, phản hồi chậm hoặc vỡ bố cục trên điện thoại thì người dùng vẫn sẽ rời đi chỉ sau vài giây. Trải nghiệm người dùng tốt đến từ những chi tiết nhỏ: nút bấm phản hồi tức thì, thông báo lỗi nói bằng ngôn ngữ dễ hiểu, trạng thái tải dữ liệu rõ ràng và khả năng đọc thoải mái trên mọi kích thước màn hình.\n\nSong song với trải nghiệm mượt mà là ba lớp phòng thủ tối thiểu bạn nên áp dụng cho mọi trang web công khai. Thứ nhất, luôn thoát ký tự HTML đặc biệt (escape HTML) trước khi hiển thị dữ liệu do người dùng nhập để tránh tấn công XSS. Thứ hai, không trả về mật khẩu hoặc thông tin nội bộ trong các endpoint API công cộng. Thứ ba, giữ tách biệt cấu hình nhạy cảm và tệp hệ thống thông qua tệp bỏ qua như .assetsignore.\n\nKhi bạn kết hợp được tư duy kiến trúc sạch, backend vững chắc ở phía Cloud D1 và giao diện tinh tế hướng tới độc giả, dự án không còn là bài tập trên lớp nữa — nó đã trở thành một sản phẩm web hoàn chỉnh sẵn sàng phục vụ người dùng thật trên internet."
                    }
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
                    {
                        "title": "Chương 1: Đừng làm việc suốt đời chỉ vì tiền",
                        "content": "Điểm khác biệt lớn nhất trong tư duy tài chính thường không nằm ở mức lương khởi điểm, mà ở cách mỗi người phản ứng khi nhận được đồng tiền đầu tiên. Phần lớn chúng ta được dạy cách học giỏi để tìm một công việc ổn định, nhưng hiếm khi được hướng dẫn cách quản lý và nhân lên số tiền mình kiếm được.\n\nKhi thu nhập tăng lên, nhiều người lập tức nâng mức chi tiêu tương ứng — mua đồ đắt hơn, đổi xe sớm hơn — và rơi vào vòng lặp làm việc càng chăm chỉ nhưng vẫn thiếu thốn. Thoát khỏi vòng lặp ấy bắt đầu từ việc học cách nhìn tiền bạc như một công cụ tạo giá trị chứ không chỉ là phần thưởng ngắn hạn để tiêu xài.\n\nNgay từ tuổi đôi mươi, rèn thói quen ghi chép dòng tiền, dành ra một tỷ lệ tiết kiệm cố định trước khi chi tiêu và đầu tư vào kỹ năng chuyên môn sẽ tạo ra lợi thế khổng lồ cho mười năm sau."
                    },
                    {
                        "title": "Chương 2: Phân biệt rõ tài sản và tiêu sản",
                        "content": "Một định nghĩa cực kỳ ngắn gọn và thực tế giúp bạn đánh giá gần như mọi quyết định mua sắm lớn: tài sản là thứ bỏ tiền vào túi bạn theo thời gian, còn tiêu sản là thứ liên tục lấy tiền ra khỏi túi bạn thông qua chi phí bảo trì, khấu hao hoặc lãi vay.\n\nNhầm lẫn phổ biến nhất là coi mọi món đồ giá trị cao đều là tài sản. Một chiếc điện thoại đời mới mua trả góp hay một căn nhà vượt xa khả năng trả nợ có thể trở thành gánh nặng kéo tụt dòng tiền hàng tháng nếu nó không sinh ra thu nhập hoặc giá trị gia tăng rõ ràng.\n\nNguyên tắc giữ sức khỏe tài chính rất dễ nhớ: ưu tiên tích lũy những thứ tạo ra dòng tiền hoặc nâng cao năng lực kiếm tiền — như kiến thức thực chiến, công cụ làm việc hiệu quả và các khoản đầu tư an toàn dài hạn — trước khi chi tiền cho tiện nghi xa xỉ."
                    },
                    {
                        "title": "Chương 3: Xây dựng lộ trình tự do tài chính thực tế",
                        "content": "Tự do tài chính không có nghĩa là trở thành tỷ phú qua một đêm hay ngừng làm việc hoàn toàn. Với phần lớn mọi người, cột mốc đáng mơ ước nhất là khi nguồn thu nhập dự phòng và tài sản sinh lời đủ trang trải chi phí sinh hoạt thiết yếu, giúp bạn có quyền nói không với những lựa chọn mình không mong muốn.\n\nHãy đi từng bước chắc chắn: trước tiên lập quỹ dự phòng từ ba đến sáu tháng chi tiêu, sau đó tránh xa các khoản nợ tiêu dùng lãi suất cao, đồng thời kiên trì trau dồi một kỹ năng có nhu cầu thị trường tốt.\n\nKiên nhẫn và kỷ luật luôn chiến thắng những lời hứa làm giàu nhanh. Khi hiểu rõ quy luật của dòng tiền, đồng tiền dần trở thành người trợ lý thầm lặng phục vụ lại mục tiêu sống của chính bạn."
                    }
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
                    {
                        "title": "Chương 1: Giấc mơ lặp lại của chàng chăn cừu",
                        "content": "Santiago là một cậu bé chăn cừu trẻ tuổi sống thong dong dưới bầu trời rộng lớn của xứ Andalusia. Cậu vốn chẳng đòi hỏi gì nhiều ngoài bầy cừu, một cuốn sách dày để vừa đọc vừa làm gối ngủ, và những chuyến đi ngắn ghé thăm các thị trấn quen thuộc.\n\nThế nhưng giấc mơ kỳ lạ lặp đi lặp lại hai lần về một kho báu ẩn giấu dưới chân Kim Tự Tháp Ai Cập đã đánh thức sự tò mò sâu thẳm bên trong cậu. Giữa cuộc sống quen thuộc an toàn và tiếng gọi mơ hồ của hành trình chưa biết trước, ai cũng từng đứng ở ngã rẽ giống như Santiago.\n\nLời khuyên đầu tiên mà cậu nhận được trên đường đi là: đừng để nỗi sợ thất bại hay thói quen ổn định khiến bạn quên mất ước mơ ban đầu của mình. Chuyến phiêu lưu thực sự bắt đầu từ bước chân đầu tiên dám rời khỏi vùng quen thuộc."
                    },
                    {
                        "title": "Chương 2: Học cách đọc những dấu hiệu của cuộc sống",
                        "content": "Hành trình vượt sa mạc không hề bằng phẳng. Santiago từng bị lừa mất sạch tiền bạc ở một vùng đất lạ, từng phải làm thuê trong tiệm pha lê nhiều tháng trời để gom góp lại từng đồng bạc lẻ. Chính những cú vấp ấy giúp cậu nhận ra rằng thử thách không phải dấu chấm hết, mà là bài kiểm tra sự kiên định.\n\nTại tiệm pha lê, cậu học cách quan sát nhu cầu thật sự của người xung quanh, biến ý tưởng nhỏ thành giá trị thiết thực và nhận ra nhiều người cả đời chỉ đứng nhìn ước mơ vì sợ rằng nếu thực hiện được rồi họ sẽ không còn gì để theo đuổi nữa.\n\nKhi bạn mở lòng học hỏi từ mỗi người gặp trên đường, cả sa mạc tưởng chừng khô cằn cũng dần hiện ra những bài học quý giá."
                    },
                    {
                        "title": "Chương 3: Lắng nghe trái tim và kho báu thực sự",
                        "content": "Càng đi gần đến đích, nỗi do dự càng lớn hơn — đó là thử thách tâm lý cuối cùng mà bất kỳ người theo đuổi mục tiêu nào cũng gặp phải. Giây phút tăm tối nhất của đêm luôn xuất hiện ngay trước khi bình minh ló rạng.\n\nQua câu chuyện giàu chất thơ, độc giả nhận ra rằng giá trị lớn nhất của chuyến đi không chỉ nằm ở rương vàng cuối con đường. Chính sự trưởng thành, lòng can đảm, tình yêu và khả năng hiểu được chính mình trong suốt hành trình mới là kho báu không ai có thể lấy mất.\n\nĐôi khi thứ chúng ta lặn lội đi tìm ở tận chân trời xa xôi lại vốn bắt đầu từ chính nơi mình đứng — nhưng chỉ khi đã dám lên đường, ta mới đủ sáng suốt để nhận ra nó."
                    }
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
                    {
                        "title": "Chương 1: Đừng chỉ trích, oán trách hay than phiền",
                        "content": "Phản ứng tự nhiên của con người khi gặp sai sót là nhanh chóng đổ lỗi và phê phán gay gắt. Tuy nhiên, lời chỉ trích hiếm khi làm đối phương thay đổi tích cực; ngược lại, nó đặt họ vào thế phòng thủ và nuôi dưỡng sự tự ái.\n\nBản chất con người luôn khao khát được tôn trọng và cảm thấy mình có giá trị. Thay vì vội vàng phán xét hành động bề nổi, hãy thử lùi lại một nhịp và tự hỏi: nếu ở đúng hoàn cảnh, áp lực và vốn kinh nghiệm của họ, liệu mình có chắc sẽ làm tốt hơn không?\n\nSự bao dung đúng lúc không phải là thỏa hiệp với sai lầm, mà là cách khôn ngoan để giữ lại thiện chí hợp tác và giải quyết vấn đề hiệu quả hơn."
                    },
                    {
                        "title": "Chương 2: Quan tâm chân thành đến người khác",
                        "content": "Một bí mật giao tiếp đơn giản mà nhiều người thường bỏ quên: bạn sẽ dễ dàng kết nối với hàng chục người hơn khi bạn thật lòng quan tâm đến câu chuyện của họ, thay vì dành cả buổi cố gắng chứng minh mình thú vị.\n\nHãy nhớ và gọi đúng tên người đối diện, lắng nghe trọn vẹn không ngắt lời, và đặt những câu hỏi mở về điều họ yêu thích. Đôi khi một cái gật đầu đồng cảm còn có sức mạnh chữa lành và gắn kết hơn cả trăm lời khuyên thông thái.\n\nLời khen chân thành khác hoàn toàn lời nịnh nọt giả tạo. Nó xuất phát từ sự quan sát tinh tế và lòng trân trọng thật sự dành cho nỗ lực của người bên cạnh."
                    },
                    {
                        "title": "Chương 3: Cách thuyết phục mà không gây tranh cãi",
                        "content": "Không ai thật sự chiến thắng trong một cuộc tranh cãi gay gắt. Dù bạn có dồn đối phương vào chân tường bằng lý lẽ sắc bén đến đâu, họ vẫn sẽ giữ nguyên quan điểm trong lòng chỉ vì lòng tự tôn bị tổn thương.\n\nNgười giao tiếp tinh tế luôn bắt đầu bằng điểm chung để tạo bầu không khí thiện cảm, tôn trọng góc nhìn khác biệt và dẫn dắt câu chuyện theo cách giúp đối phương tự thấy lợi ích của giải pháp mới.\n\nGiao tiếp khéo léo không phải thủ thuật thao túng mà là nghệ thuật đối nhân xử thế xuất phát từ sự tử tế và thấu hiểu chân thành."
                    }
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
                    {
                        "title": "Chương 1: Đặt tên có ý nghĩa và trung thực",
                        "content": "Mã nguồn được đọc nhiều gấp mười lần so với số lần nó được viết ra. Bởi vậy, đầu tư thêm vài giây để chọn một cái tên biến hay tên hàm rõ nghĩa sẽ tiết kiệm cho cả đội nhóm hàng giờ phỏng đoán sau này.\n\nMột cái tên tốt phải trả lời được ngay câu hỏi: biến này chứa gì, vì sao nó tồn tại và hàm này làm nhiệm vụ gì — không cần kèm theo chú thích dài dòng giải thích. Hãy tránh những cái tên chung chung kiểu data, temp, item1 hoặc viết tắt khó hiểu chỉ một mình tác giả nhớ.\n\nKhi bạn đổi cách đặt tên sao cho chính xác hơn, bạn thường phát hiện luôn những chỗ thiết kế còn lẫn lộn trách nhiệm và làm mã nguồn sáng sủa hơn rõ rệt."
                    },
                    {
                        "title": "Chương 2: Hàm ngắn gọn và một trách nhiệm duy nhất",
                        "content": "Một quy tắc vàng khi viết mã sạch là mỗi hàm chỉ nên làm tốt một việc duy nhất và đặt ở cùng một mức độ trừu tượng. Khi một hàm dài hàng trăm dòng vừa đọc request, vừa kiểm tra lỗi, vừa tính tiền, vừa gửi email, bất kỳ chỉnh sửa nhỏ nào cũng dễ kéo theo lỗi dây chuyền.\n\nTách nhỏ hàm giúp code dễ đọc như một bài văn mạch lạc từ trên xuống dưới, đồng thời việc viết kiểm thử tự động và tái sử dụng các đoạn logic cũng trở nên đơn giản hơn hẳn.\n\nĐừng ngại đặt nhiều hàm phụ nhỏ gọn có tên mô tả rõ ràng; thời gian máy tính thực thi lời gọi hàm không đáng kể so với chi phí con người bỏ ra để bảo trì một khối mã rối rắm."
                    },
                    {
                        "title": "Chương 3: Nguyên tắc Hướng đạo sinh và dọn dẹp code",
                        "content": "Không có hệ thống phần mềm nào hoàn hảo mãi mãi ngay từ bản đầu tiên. Điều tạo nên sự khác biệt giữa dự án bền vững và dự án nhanh chóng xuống cấp là kỷ luật cải tiến nhỏ mỗi ngày: hãy luôn rời khỏi một tệp code trong trạng thái sạch hơn một chút so với lúc bạn mở nó.\n\nĐổi lại một tên biến mờ nghĩa, xóa một đoạn code thừa bị comment bỏ quên, hay tách một câu điều kiện lồng nhau quá sâu — tất cả chỉ mất vài phút nhưng giữ cho cả dự án luôn linh hoạt khi mở rộng tính năng mới.\n\nViết code cho máy chạy được là kỹ năng cơ bản; viết code để đồng đội đọc hiểu và yêu thích mới là dấu ấn của một kỹ sư chuyên nghiệp."
                    }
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
                    {
                        "title": "Chương 1: Cách mạng Nhận thức và sức mạnh kể chuyện",
                        "content": "Cách đây khoảng bảy mươi nghìn năm, tổ tiên Homo Sapiens của chúng ta không hề vượt trội về sức mạnh cơ bắp so với nhiều loài khác. Thế nhưng bước ngoặt mang tên Cách mạng Nhận thức đã thay đổi hoàn toàn lịch sử hành tinh.\n\nVũ khí lợi hại nhất giúp loài người vươn lên đứng đầu không chỉ là ngôn ngữ miêu tả nguy hiểm đơn thuần, mà là khả năng tạo ra và cùng tin vào những câu chuyện tưởng tượng chung: luật pháp, tiền tệ, quốc gia và doanh nghiệp.\n\nNhờ những niềm tin chung ấy, hàng nghìn thậm chí hàng triệu người chưa từng quen biết nhau vẫn có thể hợp tác trật tự và linh hoạt ở quy mô mà không loài sinh vật nào khác đạt được."
                    },
                    {
                        "title": "Chương 2: Cách mạng Nông nghiệp — Tiến bước hay đánh đổi?",
                        "content": "Chúng ta thường ca ngợi việc chuyển từ săn bắt hái lượm sang định cư trồng trọt là bước tiến vĩ đại. Tuy nhiên, góc nhìn mới mẻ của tác giả đặt ra câu hỏi ngược lại: liệu con người thuần hóa lúa mì, hay chính lúa mì đã buộc con người phải làm việc vất vả hơn từ sáng đến tối?\n\nNông nghiệp tạo ra lượng lương thực dồi dào giúp dân số bùng nổ nhanh chóng, nhưng đổi lại mỗi cá nhân phải gánh nhiều lao động nặng nhọc hơn, chế độ ăn đơn điệu hơn và dễ tổn thương trước mất mùa hay dịch bệnh.\n\nLịch sử nhắc ta nhớ rằng không phải tiến bộ nào giúp cả tập thể phát triển lớn hơn cũng tự động làm mỗi cá nhân hạnh phúc hơn ngay lập tức."
                    },
                    {
                        "title": "Chương 3: Cách mạng Khoa học và sự khiêm tốn tri thức",
                        "content": "Bí mật bùng nổ của Cách mạng Khoa học bắt nguồn từ một câu nói tưởng chừng đơn giản nhưng vô cùng dũng cảm: Chúng ta không biết. Khác với các hệ thống tri thức xưa tin rằng mọi câu trả lời đã được viết sẵn, khoa học hiện đại đặt nền móng trên sự thừa nhận giới hạn của mình.\n\nNhờ sẵn sàng quan sát, đo đạc, thử nghiệm và chấp nhận sửa sai, nhân loại đã đạt được những thành tựu phi thường trong y học, công nghệ và khám phá vũ trụ chỉ trong vài thế kỷ gần đây.\n\nNhưng sức mạnh công nghệ càng lớn thì câu hỏi đạo đức càng quan trọng: khi có thể tạo ra hầu hết mọi thứ, chúng ta thật sự muốn trở thành ai?"
                    }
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
                    {
                        "title": "Chương 1: Không ai điên cả trong câu chuyện tiền bạc",
                        "content": "Một người sinh ra trong giai đoạn lạm phát cao sẽ nhìn nhận rủi ro khác hoàn toàn với một người lớn lên giữa thời kỳ công nghệ bùng nổ. Khi đánh giá quyết định tài chính của người khác, chúng ta thường vội vàng dán nhãn họ tham lam hoặc quá rụt rè mà quên mất trải nghiệm cá nhân mới là thứ chiếm phần lớn lăng kính của mỗi người.\n\nKiến thức tài chính mà bạn đọc trong sách báo chỉ chiếm một phần nhỏ trong cách con người thật sự hành xử. Một người có thể hiểu rõ mọi công thức tính toán lãi suất nhưng vẫn hoảng loạn bán tháo tài sản khi thị trường sụt giảm, hoặc chi tiêu quá tay vì muốn chứng tỏ bản thân trước bạn bè.\n\nVì vậy, muốn quản lý tiền bạc hiệu quả, điều đầu tiên không phải tìm công thức phức tạp nhất, mà là thấu hiểu chính tâm lý, nỗi sợ và lịch sử trải nghiệm của bản thân mình.\n\nBài học mở đầu này giúp bạn bớt khắt khe khi nhìn người khác và tỉnh táo hơn khi lắng nghe lời khuyên đầu tư — bởi mục tiêu và mức chịu đựng rủi ro của mỗi người không bao giờ giống hệt nhau."
                    },
                    {
                        "title": "Chương 2: Kỹ năng khó nhất là biết đủ",
                        "content": "Có một câu chuyện ngụ ngôn hiện đại rất đáng suy ngẫm: một nhà văn nói với người bạn rằng ông sở hữu một thứ mà vị tỷ phú giàu có bậc nhất kia không có — đó là cảm giác đã đủ. Trong tài chính cá nhân, kỹ năng khó rèn luyện nhất không phải kiếm thật nhiều tiền, mà là giữ cho cột mốc kỳ vọng của bạn ngừng dịch chuyển lên cao mãi.\n\nSo sánh xã hội là cuộc đua không bao giờ có vạch đích. Khi bạn đạt được thu nhập mục tiêu, bạn lập tức thấy xung quanh có người cao hơn; cứ như thế, sự hài lòng luôn bị đẩy lùi về tương lai. Nhiều bi kịch tài chính nổi tiếng xảy ra không phải vì thiếu tiền sống, mà vì những người đã có rất nhiều vẫn liều lĩnh đánh cược những thứ không thể mất để giành lấy thứ mình không thật sự cần.\n\nDanh tiếng, tự do, gia đình và sự bình yên trong tâm trí là những tài sản vô giá. Không có khoản lợi nhuận nào đáng để đánh đổi những điều ấy chỉ vì không biết điểm dừng hợp lý."
                    },
                    {
                        "title": "Chương 3: Lãi kép và nghệ thuật sống sót dài hạn",
                        "content": "Điều làm nên sự kỳ diệu của lãi kép không nằm ở việc đạt mức sinh lời thật sốc trong một năm, mà nằm ở việc duy trì mức tăng trưởng hợp lý trong một khoảng thời gian thật dài mà không bị đứt gãy giữa chừng.\n\nĐa phần mọi người tập trung hết sức vào việc làm sao để giàu nhanh nhất, nhưng người khôn ngoan lại đặt câu hỏi: làm sao để không bao giờ bị loại khỏi cuộc chơi? Luôn giữ một biên độ an toàn — như quỹ tiền mặt dự phòng, không vay mượn quá sức và đa dạng hóa rủi ro — giúp bạn ngủ ngon và vượt qua những giai đoạn bất ngờ của cuộc sống.\n\nHãy nhớ rằng sự giàu có thật sự là phần bạn không nhìn thấy ở bên ngoài: những món đồ xa xỉ không mua, những khoản nợ không gánh và những khoản tích lũy thầm lặng đang làm việc cho tương lai của bạn."
                    },
                    {
                        "title": "Chương 4: Cổ tức cao nhất của tiền bạc là quyền tự do",
                        "content": "Nếu hỏi phần lớn mọi người điều gì mang lại hạnh phúc bền vững nhất, câu trả lời rất ít khi là một món đồ đắt tiền cụ thể. Thứ khiến con người thực sự mãn nguyện là khả năng thức dậy mỗi sáng và chủ động nói: hôm nay tôi có thể chọn làm điều mình muốn, cùng người mình yêu quý, vào thời điểm tôi cảm thấy phù hợp.\n\nĐó chính là cổ tức cao nhất mà tiền bạc mang lại — quyền kiểm soát thời gian. Một người kiếm thu nhập vừa phải nhưng chi tiêu có kế hoạch và sở hữu quỹ dự phòng vững vàng thường cảm thấy tự do và thanh thản hơn nhiều so với người thu nhập cao nhưng bị trói chặt bởi áp lực trả nợ.\n\nKhép lại bốn chương sách điện tử này, hãy bắt đầu từ những thói quen nhỏ nhưng bền vững ngay hôm nay: tiết kiệm đều đặn, giữ biên độ an toàn, tránh chạy theo cuộc chơi của người khác và dùng tiền để mua lấy sự bình an lẫn thời gian quý giá cho chính cuộc đời mình."
                    }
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
                    {
                        "title": "Chương 1: Bài học đường đời đầu tiên",
                        "content": "Mở đầu câu chuyện, chú Dế Mèn hiện lên đầy sinh động với thân hình cường tráng, đôi càng mẫm bóng và dáng đi oai vệ. Bởi chăm chỉ ăn uống điều độ và vận động sớm nên Mèn ta lớn nhanh vượt trội — nhưng cũng chính từ đó mà nảy sinh thói kiêu căng, xem thường những bạn nhỏ yếu ớt quanh mình.\n\nTrò đùa dại dột trêu chị Cốc bên bờ đầm tưởng chỉ để mua vui đã gây ra hậu quả đau lòng cho cậu bạn Dế Choắt gầy gò hàng xóm. Giây phút chứng kiến sự ra đi của bạn và nghe lời khuyên chân thành trước lúc chia ly trở thành bước ngoặt khiến Dế Mèn tỉnh ngộ sâu sắc.\n\nCâu văn dung dị giàu hình ảnh của nhà văn Tô Hoài mang đến bài học gần gũi cho mọi lứa tuổi: tuổi trẻ có thể nông nổi vấp ngã, nhưng điều quyết định giá trị một con người là biết nhận lỗi và sống chín chắn hơn sau mỗi sai lầm."
                    },
                    {
                        "title": "Chương 2: Lên đường phiêu lưu và kết nghĩa anh em",
                        "content": "Không muốn chỉ quẩn quanh xó hang chật hẹp, Dế Mèn quyết định lên đường ngao du để mở mang tầm mắt. Trong hành trình gian nan qua nhiều vùng cỏ cây, cậu gặp gỡ Dế Trũi — một người bạn hiền lành, dũng cảm và hết lòng vì nghĩa lớn.\n\nKhi Trũi gặp nạn, Dế Mèn không còn bỏ chạy hèn nhát như trước nữa mà biết dũng cảm đứng ra gánh vác và tìm cách giải cứu bạn. Tình anh em gắn bó ấy giúp cả hai vượt qua biết bao thử thách từ thiên nhiên đến những cuộc đụng độ bất ngờ.\n\nMỗi chặng đường đi qua đều làm phong phú thêm thế giới nội tâm của Mèn: cậu biết lắng nghe hơn, biết đặt mình vào vị trí người khác và trân trọng từng tình bạn chân thành."
                    },
                    {
                        "title": "Chương 3: Khát vọng thế giới đại đồng",
                        "content": "Càng đi xa và gặp nhiều loài vật khác nhau — từ bác Xiến Tóc, chị Nhà Trò đến cộng đồng kiến cần cù — Dế Mèn càng hiểu rằng dù khác biệt hình dáng hay tập tính, muôn loài đều mong muốn sống hòa bình và yêu thương lẫn nhau.\n\nNhững trang cuối khép lại trong không khí ấm áp của lý tưởng đoàn kết và khát vọng khám phá chưa bao giờ tắt. Tác phẩm vì thế không chỉ là truyện thiếu nhi thú vị mà còn là hành trang trưởng thành đầy ý nghĩa qua nhiều thế hệ độc giả Việt Nam."
                    }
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
                    {
                        "title": "Chương 1: Mở rộng từ một người dùng lên hàng triệu",
                        "content": "Khi mới xây dựng sản phẩm đầu tay, điều tốt nhất bạn nên làm là giữ kiến trúc thật đơn giản: một máy chủ web, một cơ sở dữ liệu và luồng triển khai gọn nhẹ. Đừng vội dựng hàng chục microservice phức tạp khi chưa có người dùng thật, vì điều đó chỉ làm chậm tốc độ phát triển.\n\nKhi lượng truy cập bắt đầu tăng lên, những nút thắt cổ chai rõ ràng sẽ xuất hiện theo từng giai đoạn: đầu tiên là tách cơ sở dữ liệu khỏi máy chủ ứng dụng, tiếp theo là bổ sung bộ cân bằng tải (Load Balancer) đứng trước nhiều máy chủ xử lý song song, và cấu hình sao chép dữ liệu (Replication) để giảm tải cho các truy vấn đọc vốn chiếm tỷ trọng áp đảo.\n\nBí quyết của người thiết kế hệ thống giỏi là luôn đo đạc số liệu thực tế trước khi tối ưu. Nâng cấp đúng chỗ đang nghẽn cổ chai sẽ mang lại hiệu quả vượt trội mà vẫn giữ được chi phí vận hành trong tầm kiểm soát.\n\nNền tảng mở rộng từng bước này là kim chỉ nam giúp bạn đọc hiểu dễ dàng các kỹ thuật đệm dữ liệu, phân phối biên và chịu lỗi được phân tích ở các chương tiếp theo."
                    },
                    {
                        "title": "Chương 2: Caching, CDN và chiến lược đọc nhanh",
                        "content": "Trong hầu hết ứng dụng web thương mại điện tử hay thư viện sách, tỷ lệ đọc dữ liệu thường cao gấp chục lần so với ghi dữ liệu. Nếu cứ mỗi lần khách mở trang chủ hệ thống lại chạy truy vấn nặng vào cơ sở dữ liệu chính, tốc độ sẽ sớm chững lại vào giờ cao điểm.\n\nBộ nhớ đệm (Cache) giữ lại kết quả của những truy vấn phổ biến trong bộ nhớ truy xuất nhanh để trả lời lập tức cho hàng nghìn lượt khách tiếp theo. Đi kèm với đó là mạng phân phối nội dung (CDN) lưu trữ sẵn ảnh bìa, tệp CSS và JavaScript tại các máy chủ biên nằm sát người dùng địa phương.\n\nTuy nhiên, bộ nhớ đệm luôn đi kèm bài toán khó nhất: khi nào thì làm mới dữ liệu cũ (Cache Invalidation)? Bạn cần kết hợp thời gian hết hạn hợp lý (TTL) và xóa cache có chủ đích mỗi khi Admin chỉnh sửa thông tin sách hoặc giá bán, đảm bảo khách luôn thấy dữ liệu chính xác mà vẫn tải trang mượt mà."
                    },
                    {
                        "title": "Chương 3: Thiết kế cơ sở dữ liệu và độ tin cậy giao dịch",
                        "content": "Dữ liệu là tài sản quý giá nhất của mọi sản phẩm phần mềm; giao diện hỏng có thể sửa lại trong năm phút, nhưng dữ liệu đơn hàng bị sai lệch hoặc mất mát sẽ phá vỡ niềm tin của khách hàng. Khi thiết kế schema SQL, hãy đặt rõ khóa chính, khóa ngoại, ràng buộc không trùng lặp (UNIQUE) và chỉ mục (INDEX) cho các cột hay tìm kiếm.\n\nVới những thao tác quan trọng như thanh toán đơn hàng — vừa tạo bản ghi hóa đơn, vừa trừ tồn kho, vừa xóa giỏ hàng và mở khóa quyền đọc E-book — hãy gom chúng vào cùng một giao dịch hoặc batch nguyên tử. Nhờ vậy, hệ thống tránh được tình huống dở dang như khách bị trừ tiền nhưng sách chưa được mở khóa.\n\nĐồng thời, thiết kế các API nhạy cảm theo hướng idempotent (an toàn khi bị gọi lặp lại do mạng chập chờn) giúp giảm thiểu tối đa lỗi tạo đơn trùng lặp khi người dùng bấm nút xác nhận hai lần liên tiếp."
                    },
                    {
                        "title": "Chương 4: Quan sát hệ thống, bảo mật và sẵn sàng mở rộng",
                        "content": "Một hệ thống chạy ngoài môi trường thật không bao giờ tránh khỏi sự cố bất ngờ. Điều làm nên sự chuyên nghiệp là khả năng phát hiện lỗi sớm trước khi người dùng kịp phàn nàn nhờ ba trụ cột quan sát: log có cấu trúc (Logs), chỉ số hiệu năng (Metrics) và truy vết luồng request (Traces).\n\nTrên Cloudflare Workers, việc bật observability giúp bạn nhìn rõ endpoint nào phản hồi chậm, truy vấn D1 nào tốn nhiều thời gian hay lỗi nào mới xuất hiện sau bản deploy gần nhất. Khi có đầy đủ bằng chứng số liệu, quá trình sửa lỗi nhanh hơn gấp nhiều lần so với suy đoán.\n\nKhép lại cuốn E-book thực chiến, hãy giữ thói quen suy nghĩ theo sự đánh đổi (trade-offs): không có kiến trúc nào hoàn hảo tuyệt đối cho mọi bài toán. Chọn thiết kế đủ đơn giản để đội ngũ làm chủ được, đủ chắc chắn để bảo vệ dữ liệu và đủ linh hoạt để mở rộng khi sản phẩm lớn mạnh."
                    }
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
                    {
                        "title": "Chương 1: Cậu bé năm tuổi mang tâm hồn nhạy cảm",
                        "content": "Zezé lớn lên trong một gia đình đông con nghèo khó tại Brazil, nơi người lớn luôn quay cuồng với nỗi lo cơm áo nên đôi khi quên mất sự dịu dàng dành cho con trẻ. Nghịch ngợm, lém lỉnh nhưng lại tự biết đọc từ rất sớm, cậu bé năm tuổi ấy mang trong mình trí tưởng tượng phong phú đáng kinh ngạc.\n\nKhi gia đình chuyển nhà, giữa khu vườn nhỏ phía sau, Zezé tìm thấy một cây cam ngọt bé xíu mà cậu đặt tên là Minguinho. Đối với cậu, cây cam không chỉ là cái cây vô tri mà là người bạn bí mật biết lắng nghe mọi ước mơ, niềm vui và cả những vết xước chưa thể kể cùng ai.\n\nTrang sách mở đầu dung dị mà đầy chất thơ khiến người đọc vừa bật cười trước sự hồn nhiên của tuổi nhỏ, vừa khẽ chạnh lòng trước sự cô đơn giấu kín sau ánh mắt tinh nghịch."
                    },
                    {
                        "title": "Chương 2: Tình bạn ấm áp xóa nhòa khoảng cách tuổi tác",
                        "content": "Cuộc đời Zezé bước sang một trang thật khác khi cậu gặp ông Portuga — một người đàn ông lớn tuổi sống điềm đạm và nhân hậu. Ban đầu chỉ là một lần trêu đùa nghịch ngợm, nhưng sự bao dung và cách đối xử chân thành của ông đã chạm thẳng vào nơi mềm yếu nhất trong trái tim cậu bé.\n\nBên cạnh ông, Zezé không còn phải tỏ ra mạnh mẽ hay gồng mình chịu đựng những lời trách mắng nữa. Cậu được phép làm một đứa trẻ đúng nghĩa: được hỏi han, được lắng nghe, được yêu thương vô điều kiện.\n\nĐó là khoảng thời gian rực rỡ nhất giúp người đọc tin rằng chỉ cần một tấm lòng dịu dàng xuất hiện đúng lúc cũng đủ soi sáng cả một tuổi thơ nhiều giông bão."
                    },
                    {
                        "title": "Chương 3: Trưởng thành qua nỗi nhớ và lòng bao dung",
                        "content": "Khi biến cố bất ngờ ập tới, cậu bé năm tuổi buộc phải sớm học cách hiểu về sự chia ly và nỗi mất mát. Tác phẩm không né tránh nỗi buồn nhưng cũng không dừng lại ở sự tuyệt vọng; qua từng trang hồi ức, tình yêu thương chân thành luôn còn ở lại và nuôi dưỡng tâm hồn cậu suốt những năm tháng sau.\n\nCây Cam Ngọt Của Tôi là cuốn sách mà mỗi lần đọc lại ở một độ tuổi khác nhau, ta đều thấy rung động theo một cách rất riêng — như một lời nhắc nhở nhẹ nhàng hãy luôn đối xử tử tế với những đứa trẻ và cả đứa trẻ vẫn còn ở bên trong chính mình."
                    }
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

    function makePreview(text, maxLen) {
        const clean = String(text || "").replace(/\s+/g, " ").trim();
        if (clean.length <= maxLen) return clean;
        const sliced = clean.slice(0, maxLen);
        const lastSpace = sliced.lastIndexOf(" ");
        return (lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trim() + "...";
    }

    function applyLocalPaywall(books, ownedSet, isAdmin) {
        return books.map(b => {
            const unlocked = Boolean(isAdmin || ownedSet.has(Number(b.bookId)));
            const raw = Array.isArray(b.sampleChapters) ? b.sampleChapters : [];
            return {
                ...b,
                totalChapters: raw.length,
                isUnlocked: unlocked,
                sampleChapters: raw.map((ch, idx) => {
                    if (idx === 0 || unlocked) {
                        return { title: ch.title, content: ch.content || "", locked: false };
                    }
                    return { title: ch.title, preview: makePreview(ch.content || ch.preview || "", 190), locked: true };
                })
            };
        });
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
                        ownedBookIds: data.ownedBookIds || [],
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
            const curUser = curUid != null ? local.users.find(u => u.userId === curUid) : null;
            const isAdmin = Boolean(curUser && curUser.role === "Admin");
            const ownedSet = new Set();
            if (curUid != null) {
                for (const o of local.orders || []) {
                    if (o.userId === curUid && o.status !== "Đã hủy" && (o.status === "Hoàn thành" || String(o.paymentMethod || "").toLowerCase() === "vietqr")) {
                        for (const it of o.items || []) ownedSet.add(Number(it.bookId));
                    }
                }
            }
            this.state = {
                categories: local.categories,
                books: applyLocalPaywall(local.books, ownedSet, isAdmin),
                reviews: local.reviews,
                users: local.users,
                orders: local.orders,
                cartItems: Array.isArray(local.carts[cartKey]) ? local.carts[cartKey] : [],
                favoriteIds: Array.isArray(local.favorites[favKey]) ? local.favorites[favKey] : [],
                ownedBookIds: Array.from(ownedSet),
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

        hasUnlockedBook(bookId) {
            const user = this.getCurrentUser();
            if (user && user.role === "Admin") return true;
            if ((this.state?.ownedBookIds || []).includes(Number(bookId))) return true;
            const b = (this.state?.books || []).find(x => x.bookId === Number(bookId));
            return Boolean(b && b.isUnlocked);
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
                return {
                    orderId: res.orderId,
                    unlockedBookIds: res.unlockedBookIds || [],
                    instantUnlocked: Boolean(res.instantUnlocked)
                };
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

            const isEbookOnly = detailed.every(d => String(d.bookType).toLowerCase() === "ebook");
            const paymentMethod = payload.paymentMethod || "COD";
            const isVietQR = String(paymentMethod).toLowerCase() === "vietqr";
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
                paymentMethod,
                status: (isVietQR && isEbookOnly) ? "Hoàn thành" : "Chờ xác nhận",
                shippingAddress: (payload.shippingAddress || "").trim() || "Giao bản E-book trực tuyến qua tài khoản BookHub",
                items: detailed.map(d => ({ bookId: d.bookId, quantity: d.quantity, unitPrice: d.price }))
            });
            local.carts[key] = [];
            writeLocal(local);
            await this.refresh();
            return {
                orderId: newId,
                unlockedBookIds: isVietQR ? detailed.map(d => d.bookId) : [],
                instantUnlocked: isVietQR
            };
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
            const chapters = Array.isArray(bookData.sampleChapters) && bookData.sampleChapters.length
                ? bookData.sampleChapters.map((c, i) => ({ title: String(c.title || `Chương ${i + 1}`).trim(), content: String(c.content || "").trim() }))
                : null;
            if (editBookId != null) {
                const target = local.books.find(b => b.bookId === editBookId);
                if (target) {
                    Object.assign(target, bookData);
                    if (chapters) target.sampleChapters = chapters;
                }
            } else {
                const newId = local.books.length ? Math.max(...local.books.map(b => b.bookId)) + 1 : 1;
                local.books.push({
                    bookId: newId,
                    ...bookData,
                    featured: Boolean(bookData.featured),
                    soldCount: 0,
                    sampleChapters: chapters || [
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
