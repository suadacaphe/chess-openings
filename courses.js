// Dữ liệu bài học. Mỗi biến: "nước {lời giải thích}". Lời giải thích chỉ cần viết một lần cho mỗi thế cờ trong cùng khai cuộc.
const COURSES = [
{ id:'italian', name:'Khai cuộc Ý', side:'w', about:'Vũ khí chính khi bạn cầm Trắng: ra quân nhanh, nhập thành sớm, nhắm ô f7.', lines:[
 { id:'it-main', name:'Biến chính: Tượng ra c5', pgn:`
 e4 {Chiếm trung tâm, mở đường cho Tượng và Hậu.} e5 {Đen cũng chiếm trung tâm. Đây là câu trả lời hay gặp nhất.}
 Nf3 {Ra Mã và tấn công ngay tốt e5, buộc Đen phải lo đỡ.} Nc6 {Mã đỡ tốt e5.}
 Bc4 {Tượng nhắm ô f7, điểm yếu nhất của Đen vì chỉ có Vua bảo vệ.} Bc5 {Đen làm tương tự, nhắm ô f2 của bạn.}
 c3 {Chuẩn bị đẩy d4 ở các nước sau, đồng thời giữ ô d4 không cho Mã Đen nhảy vào.} Nf6 {Đen ra Mã, tấn công tốt e4.}
 d3 {Đỡ tốt e4 và mở đường cho Tượng c1. Chắc chắn, ít rủi ro.} d6 {Đen đỡ e5 và mở đường cho Tượng c8.}
 O-O {Vua an toàn, Xe vào cuộc. Nên nhập thành trước nước 10.} O-O {Hai bên đã ra quân xong phần đầu.}
 Re1 {Xe đỡ e4 từ xa để sau này đẩy d4 được thoải mái.}`,
 plan:'Đưa Mã b1 qua d2, f1 rồi g3. Khi đã sẵn sàng, đẩy d4 để chiếm trung tâm. Có thể đi h3 để chặn Tượng Đen ghim Mã.' },
 { id:'it-two', name:'Đen ra Mã f6', pgn:`
 e4 e5 Nf3 Nc6 Bc4 Nf6 {Phòng thủ Hai Mã: Đen tấn công tốt e4 ngay.}
 d3 {Đỡ e4 đơn giản nhất. Bạn chưa cần học nhánh Ng5 nhiều biến phức tạp.} Be7 {Đen chuẩn bị nhập thành.}
 O-O {Đưa Vua vào nơi an toàn trước đã.} O-O {Đen cũng nhập thành.}
 Re1 {Đỡ chắc tốt e4 và đặt Xe vào cột trung tâm.} d6 {Đỡ e5, mở đường cho Tượng.}
 c3 {Cho Tượng c4 đường lui về c2 và chuẩn bị d4.}`,
 plan:'Thế trận giống hệt biến chính: Mã b1 đi d2, f1, g3 rồi đẩy d4. Bạn chỉ cần nhớ một kế hoạch cho cả hai biến.' },
 { id:'it-h6', name:'Đen phí nước với h6', pgn:`
 e4 e5 Nf3 Nc6 Bc4 h6 {Nước rất hay gặp ở mức 600. Đen sợ Ng5 nhưng mất một nhịp ra quân.}
 d4 {Đối thủ chậm một nhịp thì mở trung tâm ngay.} exd4 {Đen ăn tốt.}
 Nxd4 {Ăn lại, Mã đứng giữa bàn cờ.} Nf6 {Đen tấn công tốt e4.}
 Nc3 {Vừa đỡ e4 vừa ra thêm quân. Bạn đang phát triển nhanh hơn.}`,
 plan:'Nhập thành, đặt Xe vào e1. Bạn hơn về phát triển quân nên cứ mở đường và chơi chủ động.' },
 { id:'it-nd4', name:'Bẫy Nd4 của Đen', pgn:`
 e4 e5 Nf3 Nc6 Bc4 Nd4 {Đen bỏ ngỏ tốt e5 để gài bẫy. Nếu ăn Nxe5, Đen đi Qg5 đánh cùng lúc Mã e5 và tốt g2.}
 Nxd4 {Không tham tốt. Đổi Mã là cách đơn giản và tốt.} exd4 {Đen ăn lại, tốt d4 lên quá cao và thành tốt chồng.}
 O-O {Nhập thành, bạn đã hơn hẳn về ra quân.} Nf6 {Đen bắt đầu ra quân, nhưng hơi muộn.}
 Re1 {Đỡ e4 và dọa đẩy e5 đuổi Mã.} d6 {Đen chặn nước e5.}
 c3 {Đánh vào tốt d4 để phá trung tâm của Đen.}`,
 plan:'Bạn ra quân nhanh hơn. Đổi tốt d4, đưa Mã ra c3 hoặc d2 rồi chiếm trung tâm.' },
 { id:'it-philidor', name:'Đen đỡ bằng d6 (Philidor)', pgn:`
 e4 e5 Nf3 d6 {Đỡ e5 bằng tốt. Chắc nhưng làm Tượng f8 bị bó.}
 Bc4 {Vẫn đưa Tượng ra ô quen thuộc, nhắm f7.} Nf6 {Đen tấn công e4.}
 d3 {Đỡ e4, mở đường cho Tượng c1.} Be7 {Đen chuẩn bị nhập thành.}
 O-O {Vua an toàn.} O-O {Đen nhập thành.}
 Re1 {Đặt Xe vào cột trung tâm và đỡ e4.}`,
 plan:'Đi c3 rồi d4. Đen hơi chật chội, bạn cứ từ từ lấn trung tâm.' },
 { id:'it-legal', name:'Bẫy Légal: bỏ Hậu, chiếu hết', pgn:`
 e4 e5 Nf3 d6 Bc4 Bg4 {Đen ghim Mã f3 vào Hậu. Trông khó chịu nhưng có thể phản đòn.}
 Nc3 {Ra quân, âm thầm chuẩn bị bẫy.} g6 {Sai lầm. Đen không đưa Mã ra c6 để canh ô e5.}
 Nxe5 {Bỏ mặc Hậu. Nếu Đen ăn Hậu thì bị chiếu hết; nếu dxe5 thì Qxg4, bạn lời một tốt.} Bxd1 {Đen tham Hậu.}
 Bxf7+ {Chiếu. Vua Đen chỉ còn một ô để chạy.} Ke7 {Nước duy nhất.}
 Nd5# {Chiếu hết bằng hai Mã và một Tượng.}`,
 plan:'Bẫy này chỉ đúng khi Đen chưa có Mã ở c6. Nếu Mã đã ở c6, nó ăn Mã e5 và còn che cho Tượng g4, bạn sẽ mất quân.' },
 { id:'it-petrov', name:'Đen phản đòn Nf6 (Petrov)', pgn:`
 e4 e5 Nf3 Nf6 {Thay vì đỡ e5, Đen tấn công lại e4.}
 Nxe5 {Ăn tốt trước.} d6 {Đúng: Đen đuổi Mã trước rồi mới ăn lại e4.}
 Nf3 {Rút Mã về ô tốt.} Nxe4 {Đen lấy lại tốt.}
 d4 {Chiếm trung tâm, mở đường cho Tượng.} d5 {Đen củng cố Mã e4.}
 Bd3 {Ra Tượng và tấn công Mã e4.} Be7 {Đen chuẩn bị nhập thành.}
 O-O {Nhập thành, thế cờ mở và dễ chơi.}`,
 plan:'Đi c4 để phá chỗ dựa của Mã e4, Re1 để ép trên cột e, và đưa Mã ra c3.' },
 { id:'it-petrov-trap', name:'Petrov: bẫy ăn Hậu', pgn:`
 e4 e5 Nf3 Nf6 Nxe5 Nxe4 {Sai lầm rất phổ biến: ăn lại ngay.}
 Qe2 {Hậu tấn công Mã e4 và đứng cùng cột với Vua Đen.} Nf6 {Rút Mã theo phản xạ, và mất Hậu.}
 Nc6+ {Mã rời cột e nên Hậu chiếu. Cùng lúc Mã đánh Hậu d8.} Be7 {Đen phải chặn chiếu.}
 Nxd8 {Ăn Hậu. Ván cờ gần như đã thắng.}`,
 plan:'Đưa Mã về an toàn, ra quân và đổi bớt. Hơn Hậu thì đổi quân càng nhiều càng dễ thắng.' },
 { id:'it-damiano', name:'Trừng phạt f6', pgn:`
 e4 e5 Nf3 f6 {Đỡ e5 bằng tốt f là nước tệ: Vua Đen bị hở.}
 Nxe5 {Bỏ Mã để kéo Vua ra ngoài.} fxe5 {Đen ăn Mã.}
 Qh5+ {Chiếu trên đường chéo vừa mở. Nếu g6 thì Qxe5+ ăn luôn Xe h8.} Ke7 {Vua phải chạy.}
 Qxe5+ {Ăn tốt và chiếu tiếp.} Kf7 {Vua tiếp tục chạy.}
 Bc4+ {Đưa thêm quân vào tấn công, vẫn là chiếu.} d5 {Đen trả một tốt để mở đường cho Tượng.}
 Bxd5+ {Ăn tốt, chiếu tiếp.} Kg6 {Vua Đen lang thang giữa bàn.}
 h4 {Dọa h5+. Vua Đen không còn chỗ trốn yên ổn.}`,
 plan:'Kéo thêm quân vào: d4, Nc3 và h5. Bạn có ba tốt cho Mã và Vua Đen rất nguy hiểm.' },
]},
{ id:'black-e4', name:'Đen chống 1.e4', side:'b', about:'Trả lời e5: dễ hiểu nhất, và học luôn cách chặn chiếu hết 4 nước.', lines:[
 { id:'be-qh5', name:'Chặn chiếu hết 4 nước', pgn:`
 e4 {Nước đầu phổ biến nhất ở mọi trình độ.} e5 {Chiếm trung tâm, mở đường cho Tượng và Hậu.}
 Qh5 {Trắng đánh tốt e5 và muốn ghép với Tượng để chiếu hết ở f7.} Nc6 {Đỡ e5 trước. Đừng đi g6 ngay vì Qxe5+ sẽ ăn Xe h8.}
 Bc4 {Dọa Qxf7 chiếu hết.} g6 {Chặn đường Hậu tới f7 và đuổi Hậu đi.}
 Qf3 {Dọa chiếu hết ở f7 lần nữa.} Nf6 {Mã chặn cột f. Hết dọa, bạn lại có thêm một quân ra trận.}
 Ne2 {Trắng phải ra quân ở ô không đẹp.} Bg7 {Tượng ra ô tốt nhất sau khi đã đi g6.}
 d3 {Trắng mở đường cho Tượng c1.} d6 {Đỡ e5 và mở đường cho Tượng c8. Tiếp theo là nhập thành.}`,
 plan:'Nhập thành rồi tìm cách đuổi Hậu Trắng bằng Bg4 hoặc Nd4. Mỗi lần Hậu chạy là bạn được thêm một nước.' },
 { id:'be-bc4', name:'Trắng ra Tượng rồi Qf3', pgn:`
 e4 e5 Bc4 {Trắng nhắm f7 ngay nước hai.} Nf6 {Ra Mã, đánh tốt e4. Mã này cũng chặn luôn Qh5.}
 Qf3 {Đỡ e4 nhưng Hậu ra quá sớm, chiếm mất ô của Mã.} Nc6 {Ra quân, dọa Nd4 đánh Hậu.}
 Ne2 {Trắng canh ô d4.} Bc5 {Ra Tượng ô tốt, chuẩn bị nhập thành.}
 d3 {Trắng củng cố e4.} d6 {Mở đường cho Tượng c8, dọa Bg4 đánh Hậu.}`,
 plan:'Đi Bg4 đuổi Hậu, nhập thành, rồi dùng Mã nhảy vào d4.' },
 { id:'be-italian', name:'Gặp khai cuộc Ý', pgn:`
 e4 e5 Nf3 {Trắng tấn công e5.} Nc6 {Đỡ e5 và ra quân cùng lúc.}
 Bc4 {Khai cuộc Ý, chính là bài bạn học bên Trắng.} Bc5 {Ra Tượng. Cách này cũng né được đòn Ng5 nhắm f7 khi Mã bạn ở f6.}
 c3 {Trắng chuẩn bị d4.} Nf6 {Tấn công e4 ngay để Trắng không thoải mái đẩy d4.}
 d3 {Trắng chọn cách chơi chậm.} d6 {Đỡ e5, mở đường cho Tượng c8.}
 O-O {Trắng nhập thành.} O-O {Vua an toàn. Hai bên cân bằng.}`,
 plan:'Đi a6 và Ba7 để cất Tượng vào chỗ an toàn. Sau đó Be6 hoặc Re8, chờ lúc tốt thì đẩy d5.' },
 { id:'be-italian-d4', name:'Khai cuộc Ý: Trắng đẩy d4', pgn:`
 e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 {Trắng phá trung tâm và đánh Tượng c5.}
 exd4 {Ăn tốt. Đừng rút Tượng vì sẽ mất trung tâm.} cxd4 {Trắng ăn lại và lại đánh Tượng.}
 Bb4+ {Rút Tượng kèm chiếu nên không mất nhịp.} Bd2 {Trắng chặn chiếu.}
 Bxd2+ {Đổi Tượng cho gọn.} Nbxd2 {Trắng ăn lại.}
 d5 {Nước quan trọng nhất: phá trung tâm Trắng trước khi nó tiến lên.} exd5 {Trắng phải đổi.}
 Nxd5 {Mã đứng vững ở d5, chặn đứng tốt d4 bị cô lập.} O-O {Trắng nhập thành.} O-O {Vua an toàn, bạn có thế cờ rất ổn.}`,
 plan:'Tốt d4 của Trắng đứng một mình, không có tốt nào đỡ. Giữ Mã ở d5 và dồn quân đánh vào d4.' },
 { id:'be-ng5', name:'Trắng nhảy Ng5 quá sớm', pgn:`
 e4 e5 Nf3 Nc6 Bc4 Bc5 Ng5 {Trắng nhắm f7, nhưng quên rằng Hậu Đen đang canh g5.}
 Qxg5 {Ăn Mã miễn phí. Luôn kiểm tra: quân vừa tới có ai đỡ không?} d4 {Trắng mở Tượng c1 đánh Hậu, đồng thời đánh Tượng c5.}
 Qxg2 {Hậu thoát, ăn thêm tốt và đánh Xe h1.} Rf1 {Trắng cứu Xe.}
 Qxe4+ {Ăn thêm tốt kèm chiếu, nên Trắng chưa kịp ăn Tượng c5. Bạn hơn một Mã và hai tốt.}`,
 plan:'Nước tới hãy dùng Tượng hoặc Mã ăn d4. Sau đó đi Nf6 và d6, đưa Vua vào nơi an toàn rồi đổi quân. Hơn quân thì đơn giản hóa là cách thắng dễ nhất.' },
 { id:'be-ruy', name:'Gặp Tây Ban Nha (Bb5)', pgn:`
 e4 e5 Nf3 Nc6 Bb5 {Trắng ép vào Mã đang đỡ e5.} a6 {Hỏi Tượng: đổi hay lui?}
 Ba4 {Tượng lui, vẫn ép Mã.} Nf6 {Tấn công e4, chuẩn bị nhập thành.}
 O-O {Trắng nhập thành.} Be7 {Ra Tượng, sẵn sàng nhập thành.}
 Re1 {Xe đỡ e4, giờ dọa đổi Mã rồi ăn e5 thật.} b5 {Đuổi Tượng khỏi đường chéo đang ép Mã.}
 Bb3 {Tượng chuyển sang nhắm f7.} d6 {Đỡ chắc e5.}
 c3 {Trắng chuẩn bị d4.} O-O {Hoàn thành ra quân cánh Vua.}`,
 plan:'Đi Na5 đuổi Tượng b3 rồi c5 giành không gian. Đưa Tượng c8 ra b7 hoặc g4.' },
 { id:'be-ruy-ex', name:'Tây Ban Nha: Trắng đổi Mã', pgn:`
 e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 {Trắng đổi Tượng lấy Mã.} dxc6 {Ăn lại bằng tốt d để mở đường cho Hậu và Tượng c8.}
 Nxe5 {Trắng tưởng ăn được tốt.} Qd4 {Hậu đánh cùng lúc Mã e5 và tốt e4.}
 Nf3 {Mã phải chạy.} Qxe4+ {Lấy lại tốt kèm chiếu.}
 Qe2 {Trắng chặn chiếu và đề nghị đổi Hậu.} Qxe2+ {Đổi Hậu. Bạn có hai Tượng trong thế cờ mở, rất dễ chịu.}`,
 plan:'Ra Bd6 và Bg4 hoặc Bf5, nhập thành cánh Hậu. Hai Tượng của bạn là lợi thế lâu dài.' },
 { id:'be-scotch', name:'Gặp ván Scotland (d4)', pgn:`
 e4 e5 Nf3 Nc6 d4 {Trắng mở trung tâm ngay.} exd4 {Ăn tốt, tránh bị đẩy d5 đuổi Mã.}
 Nxd4 {Trắng ăn lại.} Nf6 {Ra Mã, tấn công e4.}
 Nc3 {Trắng đỡ e4.} Bb4 {Ghim Mã c3, tức là e4 lại bị đe dọa.}
 Nxc6 {Trắng đổi Mã.} bxc6 {Ăn lại về phía trung tâm, có thêm tốt để đẩy d5.}
 Bd3 {Trắng đỡ e4.} d5 {Phá trung tâm, giải phóng toàn bộ quân của bạn.}`,
 plan:'Nhập thành, đặt Xe vào e8 và Tượng ra g4. Thế cờ cân bằng.' },
 { id:'be-four', name:'Bốn Mã: đòn chĩa đôi', pgn:`
 e4 e5 Nf3 Nc6 Nc3 {Trắng ra cả hai Mã.} Nf6 {Bạn cũng vậy.}
 Bc4 {Nước tự nhiên nhưng cho phép một đòn hay.} Nxe4 {Tạm bỏ Mã để lấy trung tâm.}
 Nxe4 {Trắng ăn Mã.} d5 {Một tốt đánh cùng lúc Tượng c4 và Mã e4. Bạn chắc chắn lấy lại quân.}
 Bd3 {Trắng giữ thế tốt nhất.} dxe4 {Lấy lại quân.}
 Bxe4 {Trắng ăn lại.} Bd6 {Đỡ e5 và chuẩn bị nhập thành. Trung tâm của bạn đẹp hơn.}`,
 plan:'Nhập thành rồi đẩy f5 hoặc đi Bg4. Bạn có tốt e5 ở trung tâm và thế cờ thoáng.' },
 { id:'be-kg', name:'Gặp Gambit Vua (f4)', pgn:`
 e4 e5 f4 {Trắng thí tốt để tấn công nhanh.} d5 {Phản công trung tâm, tránh những biến tấn công Trắng đã chuẩn bị.}
 exd5 {Trắng ăn tốt d5.} exf4 {Ăn tốt f4. Vua Trắng đã bị hở.}
 Nf3 {Trắng chặn nước Qh4+.} Nf6 {Ra Mã và nhắm lấy lại tốt d5.}
 Bc4 {Trắng giữ d5.} Nxd5 {Lấy lại tốt. Bạn đang hơn một tốt ở f4.}
 O-O {Trắng nhập thành.} Be6 {Đỡ Mã d5 và đối đầu Tượng c4.}`,
 plan:'Đi Be7 hoặc Bd6 rồi nhập thành. Chú ý khi Trắng đẩy d4: tốt f4 sẽ bị nhắm tới.' },
 { id:'be-vienna', name:'Gặp ván Vienna', pgn:`
 e4 e5 Nc3 {Trắng ra Mã này trước, thường để chuẩn bị f4.} Nf6 {Ra Mã, chuẩn bị đẩy d5.}
 f4 {Gambit Vienna, rất phổ biến trên mạng.} d5 {Nhớ kỹ nước này. Ăn exf4 là sai vì e5 sẽ đuổi Mã bạn về g8.}
 fxe5 {Trắng ăn tốt.} Nxe4 {Mã đứng mạnh ở giữa bàn cờ.}
 Nf3 {Trắng chặn Qh4+.} Be7 {Chuẩn bị nhập thành.}
 d4 {Trắng chiếm trung tâm.} O-O {Vua an toàn, thế cờ ổn.}`,
 plan:'Đẩy c5 để phá trung tâm Trắng, rồi đưa Mã ra c6 và Tượng ra g4.' },
 { id:'be-center', name:'Trắng đi d4 ở nước hai', pgn:`
 e4 e5 d4 {Trắng mở trung tâm rất sớm.} exd4 {Ăn tốt.}
 Qxd4 {Trắng ăn lại bằng Hậu, tức là Hậu ra quá sớm.} Nc6 {Ra quân và đuổi Hậu, được lợi một nước.}
 Qe3 {Hậu phải chạy.} Nf6 {Tiếp tục ra quân.}
 Nc3 {Trắng đỡ e4.} Bb4 {Ghim Mã, tăng áp lực vào e4.}
 Bd2 {Trắng gỡ ghim, chuẩn bị nhập thành cánh Hậu.} O-O {Vua an toàn, Xe sắp vào cột e.}`,
 plan:'Đặt Xe vào e8 để đánh vào e4 và Hậu e3 trên cùng một cột. Bạn đang ra quân nhanh hơn.' },
]},
{ id:'black-d4', name:'Đen chống 1.d4 và 1.c4', side:'b', about:'Dựng trung tâm với d5 và e6. Một cách bố trí dùng được cho gần như mọi trường hợp.', lines:[
 { id:'bd-london', name:'Gặp hệ thống London', pgn:`
 d4 {Trắng chiếm trung tâm bằng tốt d.} d5 {Chặn ngay, không cho Trắng đẩy e4.}
 Bf4 {Hệ thống London. Ở mức của bạn sẽ gặp rất nhiều.} Nf6 {Ra Mã, canh ô e4.}
 e3 {Trắng dựng thế tam giác.} c5 {Đánh vào d4 ngay, đừng để Trắng xây thoải mái.}
 c3 {Trắng củng cố d4.} Nc6 {Thêm một quân ép vào d4.}
 Nd2 {Trắng ra Mã.} e6 {Đỡ d5 và mở đường cho Tượng f8.}
 Ngf3 {Trắng ra nốt Mã.} Bd6 {Đối đầu với Tượng f4, quân mạnh nhất của Trắng.}
 Bg3 {Trắng giữ Tượng.} O-O {Vua an toàn.}
 Bd3 {Trắng nhắm vào h7.} b6 {Chuẩn bị đưa Tượng ra b7. Quân nào cũng có chỗ đứng.}`,
 plan:'Đi Bb7, Qe7 và chờ lúc đẩy e5. Để ý Tượng d3 nhắm h7: đừng rời Mã f6 khi chưa cần.' },
 { id:'bd-qgd', name:'Gambit Hậu: thế chắc chắn', pgn:`
 d4 d5 c4 {Gambit Hậu: Trắng mời ăn tốt để chiếm trung tâm.} e6 {Không ăn. Đỡ d5 thật chắc và mở đường cho Tượng f8.}
 Nc3 {Trắng ép thêm vào d5.} Nf6 {Đỡ d5 và ra quân.}
 Bg5 {Trắng ghim Mã f6 vào Hậu.} Nbd7 {Đỡ Mã f6. Nước này còn có một cái bẫy ở bài kế tiếp.}
 e3 {Trắng ra quân bình thường, né bẫy.} Be7 {Gỡ ghim, chuẩn bị nhập thành.}
 Nf3 {Trắng ra Mã.} O-O {Vua an toàn.}
 Rc1 {Trắng đặt Xe vào cột c.} c6 {Dựng bức tường b7, c6, d5 rất khó phá.}`,
 plan:'Đi h6 đuổi Tượng, rồi dxc4 và đẩy c5 hoặc e5 để giải phóng quân. Đừng vội, thế này rất bền.' },
 { id:'bd-elephant', name:'Bẫy Voi: ăn quân từ thế ghim', pgn:`
 d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 {Trắng đổi tốt.} exd5 {Ăn lại, giữ trung tâm.}
 Nxd5 {Trắng tưởng Mã f6 bị ghim nên ăn tốt miễn phí.} Nxd5 {Cứ ăn Mã, bỏ mặc Hậu.}
 Bxd8 {Trắng ăn Hậu.} Bb4+ {Chiếu, và Trắng chỉ có thể lấy Hậu ra chặn.}
 Qd2 {Nước duy nhất.} Bxd2+ {Lấy lại Hậu, vẫn là chiếu.}
 Kxd2 {Trắng ăn Tượng.} Kxd8 {Ăn Tượng. Tính lại: bạn lời một quân nhẹ, chỉ mất một tốt.}`,
 plan:'Bạn hơn một quân. Đưa Vua vào nơi an toàn, đổi bớt quân và thắng ở tàn cuộc.' },
 { id:'bd-nf3', name:'Trắng ra Mã trước rồi c4', pgn:`
 d4 d5 Nf3 {Trắng ra Mã, chưa lộ kế hoạch.} Nf6 {Bạn cũng ra Mã.}
 c4 {Giờ mới đánh vào d5.} e6 {Vẫn thế chắc chắn quen thuộc.}
 Nc3 {Trắng ép thêm vào d5.} Be7 {Ra Tượng sớm, nên nước ghim Bg5 không còn khó chịu.}
 Bg5 {Trắng vẫn ra Tượng.} O-O {Vua an toàn.}
 e3 {Trắng mở đường cho Tượng f1.} Nbd7 {Về đúng thế trận của bài Gambit Hậu.}`,
 plan:'Giống bài Gambit Hậu: c6, h6, rồi dxc4 và đẩy c5 hoặc e5.' },
 { id:'bd-bdg', name:'Trắng thí tốt với e4', pgn:`
 d4 d5 e4 {Gambit Blackmar-Diemer, muốn tấn công chớp nhoáng.} dxe4 {Ăn tốt.}
 Nc3 {Trắng đánh lại e4.} Nf6 {Đỡ e4 và ra quân.}
 f3 {Trắng mở cột f cho Xe.} exf3 {Ăn tiếp, bạn hơn một tốt.}
 Nxf3 {Trắng ra quân nhanh.} e6 {Chơi chắc: mở đường cho Tượng, chuẩn bị nhập thành.}
 Bg5 {Trắng ghim Mã.} Be7 {Gỡ ghim ngay.}
 Bd3 {Trắng nhắm cánh Vua.} Nc6 {Ra quân và ép vào d4. Đừng tham thêm tốt.}`,
 plan:'Bạn hơn một tốt. Đi Nb4 đổi Tượng d3 là quân tấn công chính của Trắng, rồi mới nhập thành.' },
 { id:'bd-english', name:'Gặp khai cuộc Anh (1.c4)', pgn:`
 c4 {Trắng canh ô d5 từ cánh.} e5 {Chiếm trung tâm ngay.}
 Nc3 {Trắng ép ô d5.} Nf6 {Ra Mã, chuẩn bị đẩy d5.}
 Nf3 {Trắng đánh e5.} Nc6 {Đỡ e5.}
 g3 {Trắng chuẩn bị đưa Tượng ra g2.} d5 {Mở trung tâm.}
 cxd5 {Trắng đổi.} Nxd5 {Ăn lại, Mã đứng giữa bàn.}
 Bg2 {Tượng Trắng nhắm vào d5.} Nb6 {Rút Mã khỏi tầm Tượng, bạn giữ được không gian.}`,
 plan:'Đi Be7, nhập thành, Be6 rồi f6 để giữ vững e5.' },
]},
{ id:'white-other', name:'Trắng gặp nước đáp khác', side:'w', about:'Sau 1.e4, không phải ai cũng trả lời e5. Đây là cách chơi gọn cho từng trường hợp.', lines:[
 { id:'wo-scandi', name:'Scandinavia: Hậu ra sớm', pgn:`
 e4 {Vẫn nước đầu quen thuộc.} d5 {Đen đánh thẳng vào e4.}
 exd5 {Ăn tốt.} Qxd5 {Đen ăn lại bằng Hậu.}
 Nc3 {Ra quân và đuổi Hậu, được lợi một nước.} Qa5 {Ô Hậu hay lui về nhất.}
 d4 {Chiếm trung tâm.} Nf6 {Đen ra Mã.}
 Nf3 {Ra Mã, chuẩn bị nhập thành.} c6 {Cho Hậu đường lui.}
 Bc4 {Tượng ra ô chủ động, nhắm f7.} Bf5 {Đen ra Tượng.}
 Bd2 {Đứng sau Mã c3, dọa nhảy Mã đi để đánh Hậu a5.}`,
 plan:'Nhập thành, đi Qe2, tìm lúc nhảy Nd5 hoặc Ne4 để mở đường Tượng d2 đánh Hậu.' },
 { id:'wo-scandi-n', name:'Scandinavia: Đen ra Mã', pgn:`
 e4 d5 exd5 Nf6 {Đen định lấy lại tốt bằng Mã.}
 d4 {Đừng cố giữ d5. Chiếm trung tâm có giá trị hơn.} Nxd5 {Đen lấy lại tốt.}
 Nf3 {Ra quân tự nhiên.} g6 {Đen chuẩn bị đưa Tượng ra g7.}
 Be2 {Đơn giản, chuẩn bị nhập thành.} Bg7 {Tượng Đen nhắm d4.}
 O-O {Vua an toàn. Khi cần, đẩy c4 đuổi Mã d5.}`,
 plan:'Đẩy c4 đuổi Mã rồi Nc3. Bạn có nhiều không gian hơn.' },
 { id:'wo-french', name:'Phòng thủ Pháp (e6)', pgn:`
 e4 e6 {Đen chuẩn bị đẩy d5.}
 d4 {Được mời thì chiếm trọn trung tâm.} d5 {Đen đánh vào e4.}
 exd5 {Đổi tốt cho thế cờ rõ ràng, dễ nhớ.} exd5 {Thế cờ đối xứng, Tượng hai bên đều thoáng.}
 Nf3 {Ra Mã.} Nf6 {Đen làm theo.}
 Bd3 {Tượng nhắm vào h7.} Bd6 {Đen làm theo.}
 O-O {Vua an toàn trước.} O-O {Đen nhập thành.}
 Bg5 {Ghim Mã f6 trước. Trong thế đối xứng, ai chủ động trước có lợi.}`,
 plan:'Đi c3, Nbd2 và Re1 giành cột e trước đối thủ.' },
 { id:'wo-caro', name:'Caro-Kann (c6)', pgn:`
 e4 c6 {Đen chuẩn bị d5 mà vẫn để đường cho Tượng c8.}
 d4 {Chiếm trung tâm.} d5 {Đen đánh vào e4.}
 exd5 {Đổi tốt cho đơn giản.} cxd5 {Đen ăn lại.}
 Bd3 {Chiếm ô f5 trước, không cho Tượng Đen ra đó.} Nc6 {Đen đánh d4.}
 c3 {Đỡ d4 chắc chắn.} Nf6 {Đen ra Mã.}
 Bf4 {Tượng ra ô đẹp, canh ô e5.} Bg4 {Đen ra Tượng và đánh Hậu.}
 Qb3 {Hậu tránh đi và đánh ngay vào b7, nơi Tượng vừa bỏ trống.}`,
 plan:'Đi Nd2, Ngf3 và nhập thành. Mục tiêu là cắm Mã vào ô e5.' },
 { id:'wo-sic-d5', name:'Sicilia: Đen đáp d5', pgn:`
 e4 c5 {Phòng thủ Sicilia, rất phổ biến.}
 c3 {Chuẩn bị d4 để có trung tâm hai tốt. Bạn né được rất nhiều lý thuyết.} d5 {Cách đáp trả tốt nhất của Đen.}
 exd5 {Ăn tốt.} Qxd5 {Hậu ra giữa bàn, và ô c3 đã có tốt nên chưa đuổi được bằng Mã.}
 d4 {Chiếm trung tâm.} Nf6 {Đen ra Mã.}
 Nf3 {Ra quân, đỡ d4.} e6 {Đen mở đường cho Tượng.}
 Bd3 {Tượng ra ô chủ động.} Nc6 {Đen ép vào d4.}
 O-O {Vua an toàn, sẵn sàng chơi giữa ván.}`,
 plan:'Đi Be3 hoặc Qe2, rồi đẩy c4 đuổi Hậu hay ăn dxc5 khi có lợi.' },
 { id:'wo-sic-nf6', name:'Sicilia: Đen ra Mã f6', pgn:`
 e4 c5 c3 Nf6 {Đen đánh e4, vốn không còn Mã c3 để đỡ.}
 e5 {Đẩy lên đuổi Mã, giành không gian.} Nd5 {Mã nhảy vào giữa.}
 d4 {Dựng trung tâm.} cxd4 {Đen đổi tốt.}
 Nf3 {Chưa cần ăn lại ngay, ra quân trước.} Nc6 {Đen ép trung tâm.}
 cxd4 {Giờ ăn lại, trung tâm d4 và e5 rất đẹp.} d6 {Đen phá trung tâm.}
 Bc4 {Ra quân và đuổi Mã d5.}`,
 plan:'Nhập thành sớm. Nếu Đen rút Mã về b6, lui Tượng về b3 hoặc b5 để ép Mã c6.' },
 { id:'wo-sic-nc6', name:'Sicilia: Đen ra Mã c6', pgn:`
 e4 c5 c3 Nc6 {Đen canh ô d4.}
 d4 {Vẫn đẩy, vì đã có tốt c3 đỡ.} cxd4 {Đen đổi.}
 cxd4 {Bạn có trung tâm hai tốt đúng như ý.} d5 {Đen phải đánh ngay.}
 exd5 {Đổi tốt.} Qxd5 {Hậu Đen ra giữa.}
 Nf3 {Đỡ d4 và ra quân.} Bg4 {Đen ghim Mã đang đỡ d4.}
 Nc3 {Đuổi Hậu và cài bẫy: nếu Bxf3 thì Nxd5, Bxd1, Nc7+ đánh cùng lúc Vua và Xe a8.}`,
 plan:'Khi Hậu Đen đã chạy, đi Be2 gỡ ghim rồi nhập thành. Tốt d4 đứng một mình nên hãy chơi chủ động, đừng để ván cờ chậm lại.' },
 { id:'wo-pirc', name:'Đen chơi d6 và g6 (Pirc)', pgn:`
 e4 d6 {Đen để bạn chiếm trung tâm.}
 d4 {Nhận lời, chiếm trọn trung tâm.} Nf6 {Đen đánh e4.}
 Nc3 {Đỡ e4 và ra quân.} g6 {Đen chuẩn bị Tượng g7.}
 Nf3 {Ra Mã, củng cố d4.} Bg7 {Tượng Đen nhắm trung tâm.}
 Be2 {Khiêm tốn mà chắc, chuẩn bị nhập thành.} O-O {Đen nhập thành.}
 O-O {Ra quân xong mà trung tâm vẫn vững.}`,
 plan:'Đi Re1 và h3 rồi chờ lúc đẩy e5. Bạn có nhiều không gian hơn nên không cần vội.' },
]},
{ id:'london', name:'Hệ thống London', side:'w', opt:1, about:'Lựa chọn thay cho 1.e4: gần như luôn bày quân một kiểu, ít phải nhớ.', lines:[
 { id:'lo-main', name:'Thế trận chuẩn', pgn:`
 d4 {Chiếm trung tâm bằng tốt có Hậu đỡ sẵn.} d5 {Đen chặn e4.}
 Bf4 {Đưa Tượng ra trước khi đi e3, nếu không nó sẽ bị nhốt.} Nf6 {Đen ra Mã.}
 e3 {Đỡ d4, mở đường cho Tượng f1.} c5 {Đen đánh vào d4.}
 c3 {Dựng thế tam giác c3, d4, e3 rất bền.} Nc6 {Đen ép thêm vào d4.}
 Nd2 {Mã ra d2 vì ô c3 đã có tốt. Nó còn canh ô e4.} e6 {Đen mở đường cho Tượng.}
 Ngf3 {Ra nốt Mã, canh ô e5.} Bd6 {Đen muốn đổi Tượng.}
 Bg3 {Lui lại. Nếu Đen đổi, hxg3 mở cột h cho Xe của bạn.} O-O {Đen nhập thành.}
 Bd3 {Tượng nhắm h7, sẵn sàng tấn công cánh Vua.}`,
 plan:'Cắm Mã vào e5, đỡ bằng f4, rồi đưa Hậu sang f3 hoặc h5 tấn công Vua.' },
 { id:'lo-qb6', name:'Đen đánh b2 bằng Hậu', pgn:`
 d4 d5 Bf4 c5 {Đen đánh d4 ngay.}
 e3 {Đỡ d4.} Nc6 {Đen ép thêm.}
 c3 {Hoàn thành tam giác.} Qb6 {Đánh tốt b2 mà Tượng vừa bỏ lại.}
 Qb3 {Cách đáp dễ nhớ: Hậu gặp Hậu.} c4 {Đen đuổi Hậu.}
 Qc2 {Lui về. Đen đẩy c4 rồi nên d4 của bạn hết bị ép.} Bf5 {Bẫy: Đen mời ăn Tượng.}
 Qc1 {Đừng ăn f5: khi Hậu rời đi, Qxb2 sẽ ăn luôn Xe a1. Lui c1 là giữ được tất cả.}`,
 plan:'Đi Nd2, Ngf3 rồi đẩy b3 hoặc e4 để phá chuỗi tốt. Nếu Đen đổi Hậu ở b3, ăn axb3 và có cột a cho Xe.' },
 { id:'lo-e6', name:'Đen đi e6 và Bd6', pgn:`
 d4 d5 Bf4 Nf6 e3 e6 {Đen chơi kín đáo.}
 Nf3 {Ra Mã, canh ô e5.} Bd6 {Đen muốn đổi Tượng tốt của bạn.}
 Bg3 {Giữ Tượng, mời Đen đổi để mở cột h.} O-O {Đen nhập thành.}
 Bd3 {Nhắm h7.} c5 {Đen đánh trung tâm.}
 c3 {Củng cố d4, về đúng thế trận chuẩn.}`,
 plan:'Đi Nbd2, Ne5 rồi f4. Kế hoạch giống hệt bài đầu.' },
 { id:'lo-kid', name:'Đen đưa Tượng ra g7', pgn:`
 d4 Nf6 {Đen chưa đẩy tốt trung tâm.}
 Bf4 {Vẫn ra Tượng.} g6 {Đen chuẩn bị Tượng g7.}
 e3 {Củng cố d4.} Bg7 {Tượng nhắm vào d4.}
 Nf3 {Ra Mã.} O-O {Đen nhập thành.}
 Be2 {Trước Tượng g7, ô e2 chắc hơn d3.} d6 {Đen canh ô e5, chuẩn bị đẩy e5.}
 h3 {Cho Tượng f4 ô lui h2 khi Đen đánh nó.} c5 {Đen đánh d4.}
 c3 {Tam giác quen thuộc.}`,
 plan:'Nhập thành, đi Nbd2 và a4 để giành chỗ ở cánh Hậu. Tượng lui h2 khi cần.' },
]},
{ id:'caro', name:'Caro-Kann', side:'b', opt:1, about:'Lựa chọn thay cho 1...e5: rất chắc và ít bẫy, hợp với người thích chơi bền.', lines:[
 { id:'ck-exchange', name:'Trắng đổi tốt', pgn:`
 e4 {Trắng chiếm trung tâm.} c6 {Chuẩn bị đẩy d5 mà không nhốt Tượng c8.}
 d4 {Trắng chiếm trọn trung tâm.} d5 {Đánh thẳng vào e4.}
 exd5 {Trắng đổi cho đơn giản.} cxd5 {Ăn lại về phía trung tâm.}
 Bd3 {Trắng canh ô f5.} Nc6 {Ra quân, đánh d4.}
 c3 {Trắng đỡ d4.} Nf6 {Ra Mã tự nhiên.}
 Bf4 {Trắng canh ô e5.} Bg4 {Đưa Tượng ra ngoài trước khi đi e6.}
 Qb3 {Trắng đánh b7.} Qd7 {Đỡ b7 bằng Hậu.}`,
 plan:'Đi e6, Bd6 đổi Tượng f4, nhập thành rồi đẩy b5 ở cánh Hậu.' },
 { id:'ck-advance', name:'Trắng đẩy e5', pgn:`
 e4 c6 d4 d5 e5 {Trắng giành không gian.} Bf5 {Đưa Tượng ra trước khi đi e6. Đây là ưu điểm của Caro-Kann.}
 Nf3 {Trắng ra Mã.} e6 {Đỡ d5, mở đường cho Tượng f8.}
 Be2 {Trắng chuẩn bị nhập thành.} c5 {Đánh vào gốc d4 của trung tâm Trắng.}
 O-O {Trắng nhập thành.} Nc6 {Ép thêm vào d4.}`,
 plan:'Đưa Mã g8 qua e7 hoặc h6 tới f5 để cùng đánh d4. Đổi trên d4 khi có lợi.' },
 { id:'ck-classic', name:'Biến cổ điển', pgn:`
 e4 c6 d4 d5 Nc3 {Trắng đỡ e4.} dxe4 {Đổi tốt để Tượng c8 có đường ra.}
 Nxe4 {Trắng ăn lại.} Bf5 {Ra Tượng và đánh Mã.}
 Ng3 {Mã lui và đánh Tượng.} Bg6 {Lui về ô an toàn.}
 h4 {Trắng dọa h5 bắt Tượng.} h6 {Mở ô h7 cho Tượng.}
 Nf3 {Trắng ra Mã.} Nd7 {Canh ô e5, không cho Mã Trắng nhảy vào đánh Tượng.}
 h5 {Trắng đuổi Tượng.} Bh7 {Tượng an toàn.}
 Bd3 {Trắng muốn đổi Tượng.} Bxd3 {Đổi luôn.}
 Qxd3 {Trắng ăn lại.} e6 {Thế cờ kín kẽ, không có điểm yếu.}`,
 plan:'Đi Ngf6, Be7 rồi nhập thành. Đẩy c5 khi đã sẵn sàng.' },
 { id:'ck-two', name:'Trắng ra hai Mã', pgn:`
 e4 c6 Nf3 {Trắng ra Mã trước.} d5 {Vẫn đánh e4 như thường.}
 Nc3 {Trắng đỡ e4.} Bg4 {Lần này ra g4 để ghim Mã.}
 h3 {Trắng hỏi Tượng.} Bxf3 {Đổi cho gọn.}
 Qxf3 {Trắng ăn lại.} e6 {Dựng tường tốt chắc chắn trên ô trắng.}`,
 plan:'Đi Nf6, Nd7, Be7 rồi nhập thành. Bạn chắc chắn, Trắng có hai Tượng nên tránh mở trung tâm quá sớm.' },
 { id:'ck-fantasy', name:'Trắng đỡ bằng f3', pgn:`
 e4 c6 d4 d5 f3 {Trắng giữ e4 bằng tốt f, làm yếu chỗ Vua.} dxe4 {Ăn tốt.}
 fxe4 {Trắng ăn lại.} e5 {Phá trung tâm ngay. Nếu Trắng ăn dxe5 thì Qh4+ rất đau.}
 Nf3 {Trắng chặn Qh4+.} Bg4 {Ghim Mã đang đỡ trung tâm.}`,
 plan:'Đi Nd7, Ngf6 và Bd6 rồi nhập thành. Vua Trắng khó tìm chỗ yên ổn.' },
]},
];
if (typeof module !== 'undefined') module.exports = COURSES;
