/* ==========================================================================
   AN TÂM CHẠM - Dữ liệu bộ thẻ thực hành & kiểm tra tình huống
   Mỗi bộ 10 thẻ PVC:
   - 01 Thẻ Chạm dán cố định cạnh ổ sạc + 01 Thẻ Chạm bỏ ví/móc khóa
   - 08 Thẻ thực hành cốt lõi (Mã 01 -> 08, đủ 4 nhóm lừa đảo phổ biến nhất)
   - Kèm 16 tình huống đọc thêm trên web (Mã 09 -> 24)
   ========================================================================== */

window.ANTAM_DATA = {
  // Đổi thành true sau khi nhóm thu âm xong file audio/call_01.mp3 ... call_24.mp3
  // (thẻ nào chưa có file thì trang tự đọc bằng giọng máy)
  useCustomMp3: false,

  // Số thẻ tình huống cứng trong mỗi bộ 10 thẻ
  coreCardCount: 8,

  cards: [
    // ================= 8 THẺ CỐT LÕI (IN TRÊN THẺ PVC: 01 -> 08) =================
    {
      id: "01",
      core: true,
      group: "red",
      groupName: "Giả cơ quan nhà nước",
      title: "Giả công an báo dính vụ rửa tiền",
      callerName: "Người xưng cán bộ công an",
      callerPhone: "Số điện thoại lạ",
      audioFile: "audio/call_01.mp3",
      script: "Alô, tôi gọi từ cơ quan công an điều tra. Căn cước của bác đang liên quan đến vụ rửa tiền hai tỷ đồng. Bác tuyệt đối không được kể cho con cháu biết, và phải chuyển tiền tiết kiệm sang tài khoản tạm giữ để chúng tôi kiểm tra ngay trong sáng nay.",
      wrongChoice: "Sợ quá, giấu con cháu rồi làm theo lời họ",
      rightChoice: "Tắt máy ngay, gọi cho con cháu hỏi lại",
      redFlags: [
        "Công an không làm việc hay lệnh bắt qua điện thoại.",
        "Cấm kể với con cháu để làm mình cuống lên.",
        "Bắt chuyển tiền tiết kiệm vào tài khoản xác minh."
      ],
      safeReply: "Tôi không làm việc qua điện thoại đâu, có việc gì mời gửi giấy về phường!"
    },
    {
      id: "02",
      core: true,
      group: "red",
      groupName: "Giả cơ quan nhà nước",
      title: "Giả cán bộ gọi sửa VNeID qua Zalo",
      callerName: "Người xưng hỗ trợ VNeID",
      callerPhone: "Gọi qua số lạ / Zalo",
      audioFile: "audio/call_02.mp3",
      script: "Chào bác, định danh VNeID của bác bị lỗi nên sắp bị khóa tài khoản ngân hàng. Bác kết bạn Zalo rồi bấm vào đường link cháu gửi để tải ứng dụng cập nhật lại ngay kẻo mất quyền lợi nhé.",
      wrongChoice: "Bấm vào link Zalo và tải ứng dụng họ gửi",
      rightChoice: "Không bấm link lạ, ra thẳng công an phường hoặc hỏi con cháu",
      redFlags: [
        "Gửi link lạ hoặc bắt tải phần mềm ngoài qua Zalo.",
        "Dọa khóa VNeID, khóa tài khoản ngân hàng ngay lập tức.",
        "Đòi quét khuôn mặt hoặc điều khiển màn hình từ xa."
      ],
      safeReply: "Tôi nhờ con chở ra công an phường làm trực tiếp, không cài gì qua Zalo cả!"
    },
    {
      id: "03",
      core: true,
      group: "amber",
      groupName: "Giả người thân",
      title: "Gọi video mờ giả mặt con cháu vay tiền",
      callerName: "Cuộc gọi video (hình mờ)",
      callerPhone: "Zalo / Facebook lạ",
      audioFile: "audio/call_03.mp3",
      script: "Bố mẹ ơi, chỗ con sóng yếu nên hình hơi mờ nhé. Con đang kẹt tiền thanh toán gấp, bố mẹ chuyển trước mười lăm triệu vào số tài khoản bạn con giúp con với, chiều con gửi lại ngay.",
      wrongChoice: "Thấy giống mặt con nên vội chuyển tiền luôn",
      rightChoice: "Gọi lại số di động thật của con và hỏi Mật khẩu nhà mình",
      redFlags: [
        "Video chỉ hiện mấy giây, mờ nhòe rồi tự tắt vội.",
        "Lấy cớ gấp lắm, nhờ chuyển sang tài khoản người lạ.",
        "Không dám nghe cuộc gọi điện thoại thường bằng SIM."
      ],
      safeReply: "Khoan đã, trả lời đúng Mật khẩu nhà mình rồi bố mẹ mới chuyển!"
    },
    {
      id: "04",
      core: true,
      group: "amber",
      groupName: "Giả người thân",
      title: "Báo con cháu bị tai nạn cần chuyển tiền mổ gấp",
      callerName: "Người xưng bác sĩ cấp cứu",
      callerPhone: "Số điện thoại lạ",
      audioFile: "audio/call_04.mp3",
      script: "Alô gia đình cháu Minh phải không? Cháu vừa bị tai nạn giao thông nặng đang nằm phòng mổ cấp cứu. Gia đình chuyển gấp ba mươi triệu tiền viện phí vào số tài khoản này để bác sĩ mổ ngay, chậm năm phút là nguy hiểm.",
      wrongChoice: "Hoảng quá, đi chuyển tiền ngay theo số họ đọc",
      rightChoice: "Bình tĩnh tắt máy, gọi thẳng cho con cháu hỏi lại",
      redFlags: [
        "Nói chuyện tai nạn rất nặng để làm ông bà hoảng loạn.",
        "Bệnh viện thật không bắt chuyển khoản cá nhân mới chịu mổ.",
        "Giục chuyển trong 5 phút để không kịp gọi hỏi ai."
      ],
      safeReply: "Tôi gọi thẳng cho con cháu hỏi lại đã, tôi không chuyển đâu!"
    },
    {
      id: "05",
      core: true,
      group: "green",
      groupName: "Giả giao hàng / Ngân hàng",
      title: "Shipper thu 35 nghìn rồi gửi link hủy hội viên",
      callerName: "Người xưng giao hàng",
      callerPhone: "Số điện thoại lạ",
      audioFile: "audio/call_05.mp3",
      script: "Bác ơi cháu để đơn hàng ba mươi lăm nghìn ở cổng rồi, bác chuyển khoản nhé... Ôi chết, bác chuyển nhầm sang tài khoản đăng ký hội viên mất ba triệu mỗi tháng rồi. Bác bấm gấp vào link cháu gửi để hủy kẻo bị trừ tiền.",
      wrongChoice: "Sợ mất 3 triệu mỗi tháng nên bấm vào đường link họ gửi",
      rightChoice: "Không chuyển tiền khi chưa cầm hàng, tuyệt đối không bấm link",
      redFlags: [
        "Giục chuyển khoản đơn nhỏ khi chưa tận tay nhận hàng.",
        "Bịa chuyện chuyển nhầm thành đăng ký hội viên mất tiền.",
        "Gửi link giả để lấy hết tiền trong tài khoản ngân hàng."
      ],
      safeReply: "Tôi không đặt đơn này và cũng không bấm bất kỳ đường link nào cả!"
    },
    {
      id: "06",
      core: true,
      group: "green",
      groupName: "Giả giao hàng / Ngân hàng",
      title: "Giả nhân viên ngân hàng đòi đọc 6 số OTP",
      callerName: "Người xưng bên ngân hàng",
      callerPhone: "Số điện thoại lạ",
      audioFile: "audio/call_06.mp3",
      script: "Em gọi từ bộ phận bảo mật ngân hàng. Tài khoản của bác vừa có người rút hai mươi triệu. Để em chặn lại giúp bác ngay, bác đọc nhanh sáu chữ số ngân hàng vừa nhắn về máy cho em nhé.",
      wrongChoice: "Sợ mất tiền nên đọc nhanh 6 chữ số trong tin nhắn cho họ",
      rightChoice: "Tắt máy ngay, ra thẳng quầy ngân hàng hoặc gọi con cháu",
      redFlags: [
        "Dọa tài khoản đang bị trộm tiền để ông bà rối trí.",
        "Đòi đọc 6 số OTP vừa gửi về tin nhắn điện thoại.",
        "Đọc mã OTP chính là tự tay đưa tiền cho kẻ gian."
      ],
      safeReply: "Ngân hàng không bao giờ hỏi mã OTP. Tôi tự ra quầy kiểm tra!"
    },
    {
      id: "07",
      core: true,
      group: "purple",
      groupName: "Lừa đảo ngoài đời",
      title: "Mời đi lễ chùa, du lịch 0 đồng rồi ép mua thuốc",
      callerName: "Đoàn tổ chức tour miễn phí",
      callerPhone: "Gặp trực tiếp / Tờ rơi",
      audioFile: "audio/call_07.mp3",
      script: "Ông bà ơi mai có xe ô tô đón đi lễ chùa ăn trưa hoàn toàn miễn phí. Tới nơi công ty dược còn tặng phiếu giảm giá, mua hộp thuốc bổ xương khớp sáu triệu là được hoàn lại tiền ngay tại chỗ.",
      wrongChoice: "Đi theo đoàn không báo con cháu và bỏ tiền mua thuốc để chờ hoàn tiền",
      rightChoice: "Hỏi con cháu trước khi đi, không bỏ tiền mua thuốc ở hội thảo",
      redFlags: [
        "Tour miễn phí thực chất là chở vào phòng kín bán hàng.",
        "Chiêu mua rồi hoàn tiền: gói nhỏ thì trả, gói tiền triệu ôm chạy.",
        "Thuốc không rõ nguồn gốc, mua trăm nghìn bán mấy triệu."
      ],
      safeReply: "Tôi không đi tour 0 đồng và không mua thuốc ngoài bệnh viện đâu!"
    },
    {
      id: "08",
      core: true,
      group: "purple",
      groupName: "Lừa đảo ngoài đời",
      title: "Hội thảo tặng dầu ăn để bán nồi, máy giá cao",
      callerName: "Hội thảo gần khu dân cư",
      callerPhone: "Mời trực tiếp quanh nhà",
      audioFile: "audio/call_08.mp3",
      script: "Các bác ra nghe giới thiệu là nhận ngay chai dầu ăn với gói hạt nêm mang về. Riêng hôm nay còn năm suất mua nồi Nhật giá tám triệu, ai đóng tiền luôn tại chỗ sẽ được tặng thêm quà to.",
      wrongChoice: "Thấy nhiều người xung quanh giơ tay mua nên cũng rút tiền mua theo",
      rightChoice: "Không rút tiền mua đồ đắt tiền tại hội thảo, hỏi con cháu tra giá trước",
      redFlags: [
        "Tặng quà nhỏ như dầu ăn, mì chính để kéo đông người tới ngồi.",
        "Cài người ngồi xung quanh giả vờ tranh mua để kích tâm lý.",
        "Cấm quay phim hoặc gọi điện hỏi con cháu tra giá trên mạng."
      ],
      safeReply: "Đồ mấy triệu tôi phải hỏi con cháu tra giá trước đã, tôi không mua ngay!"
    },

    // ================= 16 TÌNH HUỐNG TẬP THÊM TRÊN WEB (09 -> 24) =================
    {
      id: "09",
      core: false,
      group: "red",
      groupName: "Giả cơ quan nhà nước",
      title: "Giả tòa án gọi tổng đài tự động báo nợ xấu",
      callerName: "Tổng đài tự động lạ",
      callerPhone: "Đầu số lạ",
      audioFile: "audio/call_09.mp3",
      script: "Thông báo từ Tòa án Nhân dân. Bác có giấy triệu tập do nợ ngân hàng một trăm năm mươi triệu. Bấm phím 9 gặp thư ký nộp tiền bảo lãnh ngay kẻo bị kê biên nhà cửa.",
      wrongChoice: "Bấm phím 9 để giải thích và đọc số căn cước",
      rightChoice: "Cúp máy luôn, không bấm phím theo tổng đài lạ",
      redFlags: [
        "Tổng đài tự động bảo bấm phím 0 hoặc 9 gặp cán bộ.",
        "Dọa kê biên nhà cửa trong vài tiếng nếu không đóng tiền.",
        "Đòi chuyển tiền bảo lãnh qua tài khoản."
      ],
      safeReply: "Tôi không nợ ai cả, có giấy mời cứ gửi bưu điện về nhà!"
    },
    {
      id: "10",
      core: false,
      group: "red",
      groupName: "Giả cơ quan nhà nước",
      title: "Giả điện lực dọa cắt điện sau 2 tiếng",
      callerName: "Người xưng bên điện lực",
      callerPhone: "Số di động lạ",
      audioFile: "audio/call_10.mp3",
      script: "Alô, bên Điện lực báo nhà bác chưa đóng tiền điện tháng này. Hai tiếng nữa thợ xuống cắt điện toàn bộ nhà. Bác kết bạn Zalo chuyển khoản gấp kẻo tối mất điện.",
      wrongChoice: "Chuyển tiền vào số tài khoản cá nhân họ gửi qua Zalo",
      rightChoice: "Tắt máy, xem lại hóa đơn điện hoặc gọi hỏi con cháu",
      redFlags: [
        "Dùng số di động cá nhân nhưng xưng là ngành Điện lực.",
        "Dọa cắt điện ngay trong ngày để giục chuyển gấp.",
        "Gửi số tài khoản cá nhân hoặc đường link thanh toán lạ."
      ],
      safeReply: "Tiền điện nhà tôi con cháu đóng rồi, tôi không chuyển qua Zalo!"
    },
    {
      id: "11",
      core: false,
      group: "red",
      groupName: "Giả cơ quan nhà nước",
      title: "Giả bảo hiểm xã hội đổi thẻ, nhận lương hưu",
      callerName: "Người xưng cán bộ BHXH",
      callerPhone: "Số điện thoại lạ",
      audioFile: "audio/call_11.mp3",
      script: "Bác ơi tháng này đổi hệ thống trả lương hưu mới. Bác đọc cho cháu số thẻ ngân hàng và sáu số OTP vừa nhắn về máy để cháu đồng bộ kịp nhận lương nhé.",
      wrongChoice: "Đọc số thẻ ngân hàng và 6 số OTP cho họ",
      rightChoice: "Không đọc mã OTP, tắt máy hỏi tổ trưởng dân phố hoặc con cháu",
      redFlags: [
        "Đánh vào nỗi lo mất lương hưu, khóa thẻ bảo hiểm y tế.",
        "Hỏi số thẻ ngân hàng và 6 số OTP gửi qua tin nhắn.",
        "Cán bộ bảo hiểm không bao giờ hỏi mật khẩu hay mã OTP."
      ],
      safeReply: "Mã OTP là chìa khóa két sắt, tôi không đọc cho ai hết!"
    },
    {
      id: "12",
      core: false,
      group: "red",
      groupName: "Giả cơ quan nhà nước",
      title: "Giả phường báo nhận tiền hỗ trợ người cao tuổi",
      callerName: "Người xưng cán bộ phường",
      callerPhone: "Số điện thoại lạ",
      audioFile: "audio/call_12.mp3",
      script: "Nhà nước đang có khoản trợ cấp ba triệu cho người cao tuổi. Bác bấm vào đường link cháu gửi, nhập mật khẩu ngân hàng để tiền chảy về ngay hôm nay.",
      wrongChoice: "Nhập mật khẩu ngân hàng vào trang web họ gửi",
      rightChoice: "Không bấm link, hỏi tổ trưởng dân phố hoặc ra trực tiếp phường",
      redFlags: [
        "Dụ nhận tiền trợ cấp, hoàn thuế miễn phí.",
        "Bắt nhập mật khẩu ngân hàng vào trang web lạ.",
        "Nhận tiền thật không bao giờ phải đọc mật khẩu."
      ],
      safeReply: "Có trợ cấp thì tôi ra thẳng Ủy ban phường ký nhận trực tiếp!"
    },
    {
      id: "13",
      core: false,
      group: "amber",
      groupName: "Giả người thân",
      title: "Số lạ giả giọng cháu báo làm rơi vỡ máy",
      callerName: "Số lạ xưng là cháu",
      callerPhone: "Số điện thoại lạ",
      audioFile: "audio/call_13.mp3",
      script: "Ông bà ơi cháu đây, điện thoại cháu bị rơi vỡ phải mượn máy bạn gọi về. Cháu đang kẹt xe cần sửa gấp, ông bà chuyển tạm hai triệu vào tài khoản chủ tiệm này giúp cháu nhé.",
      wrongChoice: "Nghe giọng quen quen nên chuyển tiền luôn",
      rightChoice: "Hỏi Mật khẩu nhà mình và gọi lại vào số cũ của cháu",
      redFlags: [
        "Chỉ ậm ừ 'cháu đây' để ông bà tự gọi tên cháu ra.",
        "Lấy cớ mất máy, hỏng máy nên dùng số điện thoại lạ.",
        "Nhờ chuyển vào tài khoản mang tên người lạ."
      ],
      safeReply: "Cháu tên gì? Mật khẩu nhà mình là gì? Không trả lời đúng thì ông tắt máy!"
    },
    {
      id: "14",
      core: false,
      group: "amber",
      groupName: "Giả người thân",
      title: "Zalo, Facebook người quen bị chiếm quyền nhắn mượn tiền",
      callerName: "Tin nhắn từ người quen",
      callerPhone: "Zalo / Facebook",
      audioFile: "audio/call_14.mp3",
      script: "Bác ơi chuyển hộ cháu năm triệu sang số này với, máy cháu đang lỗi ngân hàng không chuyển được. Tối cháu mang tiền mặt qua gửi lại bác ngay.",
      wrongChoice: "Nhắn hỏi lại ngay trên Zalo đó rồi chuyển khoản",
      rightChoice: "Gọi thẳng vào số di động thường để nghe giọng người quen xác nhận",
      redFlags: [
        "Chỉ nhắn tin mượn tiền, né không nghe điện thoại.",
        "Nhờ chuyển sang tài khoản mang tên người khác.",
        "Nhắn hỏi lại trên chính nick bị chiếm thì kẻ gian vẫn trả lời."
      ],
      safeReply: "Đợi bác gọi thẳng vào số di động của cháu nói chuyện xong đã nhé!"
    },
    {
      id: "15",
      core: false,
      group: "amber",
      groupName: "Giả người thân",
      title: "Giả cô giáo báo đóng tiền học phí, trại hè gấp",
      callerName: "Người xưng cô giáo cháu",
      callerPhone: "Số điện thoại lạ",
      audioFile: "audio/call_15.mp3",
      script: "Chào ông bà, cô là giáo viên lớp cháu. Hôm nay hạn cuối đăng ký trại hè, ông bà chuyển khoản gấp bốn triệu tiền cọc kẻo cháu mất suất nhé.",
      wrongChoice: "Sợ cháu mất suất nên tự chuyển tiền luôn",
      rightChoice: "Tắt máy, gọi cho bố mẹ cháu kiểm tra lại trên nhóm lớp",
      redFlags: [
        "Thu tiền học vào số tài khoản cá nhân lạ.",
        "Dọa hết hạn trong hôm nay để không kịp hỏi bố mẹ cháu.",
        "Không có thông báo trên nhóm lớp của nhà trường."
      ],
      safeReply: "Tiền học của cháu do bố mẹ cháu đóng, cô cứ nhắn lên nhóm lớp nhé!"
    },
    {
      id: "16",
      core: false,
      group: "amber",
      groupName: "Giả người thân",
      title: "Giả hải quan báo quà từ nước ngoài đòi đóng thuế",
      callerName: "Người xưng bên hải quan",
      callerPhone: "Số điện thoại lạ",
      audioFile: "audio/call_16.mp3",
      script: "Bác có thùng quà nước hoa và năm nghìn đô la từ người thân bên Mỹ gửi về. Kiện hàng đang kẹt sân bay, bác chuyển tám triệu tiền thuế để bên em giao tận nhà chiều nay.",
      wrongChoice: "Chuyển 8 triệu tiền thuế để nhận thùng quà",
      rightChoice: "Tắt máy luôn, gọi hỏi người thân bên nước ngoài trước",
      redFlags: [
        "Báo có thùng quà lớn chứa tiền mặt, đô la từ nước ngoài.",
        "Đòi chuyển tiền thuế vào tài khoản cá nhân.",
        "Đóng xong một lần sẽ tiếp tục bị đòi thêm đủ loại phí."
      ],
      safeReply: "Tôi không nhận hàng gửi lạ, cứ hoàn trả về bên gửi đi!"
    },
    {
      id: "17",
      core: false,
      group: "green",
      groupName: "Giả giao hàng / Ngân hàng",
      title: "Báo trúng tivi, xe máy yêu cầu đóng phí vận chuyển",
      callerName: "Người báo trúng thưởng",
      callerPhone: "Số điện thoại lạ",
      audioFile: "audio/call_17.mp3",
      script: "Chúc mừng bác trúng một chiếc tivi năm mươi lăm inch và năm mươi triệu tiền mặt. Bác mua thẻ cào hoặc chuyển một triệu phí vận chuyển là chiều công ty chở quà tới nhà.",
      wrongChoice: "Chuyển 1 triệu phí vận chuyển để nhận tivi",
      rightChoice: "Từ chối thẳng và tắt máy ngay",
      redFlags: [
        "Không tham gia chương trình gì tự dưng báo trúng giải to.",
        "Bắt mua thẻ cào hoặc đóng phí trước khi nhận quà.",
        "Gọi dồn dập giục chuyển trong ngày kẻo mất phần."
      ],
      safeReply: "Không ai tự nhiên cho không tivi đâu, tôi không nhận thưởng!"
    },
    {
      id: "18",
      core: false,
      group: "green",
      groupName: "Giả giao hàng / Ngân hàng",
      title: "Mời làm việc nhẹ xem video kiếm tiền tại nhà",
      callerName: "Tuyển cộng tác viên online",
      callerPhone: "Zalo người lạ",
      audioFile: "audio/call_18.mp3",
      script: "Bác ở nhà rảnh bấm thích video được trả hai trăm nghìn một ngày. Hai lần đầu cháu trả tiền thật rồi đấy, giờ bác nạp năm triệu làm nhiệm vụ lớn để nhận lại bảy triệu nhé.",
      wrongChoice: "Thấy lần đầu được trả tiền thật nên nạp 5 triệu làm tiếp",
      rightChoice: "Dừng ngay lập tức, chặn số và kể với con cháu",
      redFlags: [
        "Mấy lần đầu trả vài chục nghìn thật để lấy lòng tin.",
        "Sau đó dụ nạp tiền triệu làm nhiệm vụ nâng cấp.",
        "Nạp xong sẽ báo lỗi cú pháp bắt nạp thêm, không rút ra được."
      ],
      safeReply: "Việc gì bắt nạp tiền trước chắc chắn là lừa, tôi nghỉ!"
    },
    {
      id: "19",
      core: false,
      group: "green",
      groupName: "Giả giao hàng / Ngân hàng",
      title: "Giả nhà mạng gọi nâng cấp SIM 5G, dọa khóa số",
      callerName: "Người xưng tổng đài mạng",
      callerPhone: "Số điện thoại lạ",
      audioFile: "audio/call_19.mp3",
      script: "Sau hai tiếng nữa SIM của bác sẽ bị khóa hai chiều vì chưa đổi sang 5G. Bác soạn ngay tin nhắn theo cú pháp cháu đọc để nâng cấp từ xa miễn phí nhé.",
      wrongChoice: "Soạn tin nhắn theo cú pháp lạ họ đọc",
      rightChoice: "Tắt máy, tuyệt đối không soạn tin nhắn đổi SIM theo người lạ",
      redFlags: [
        "Dọa khóa SIM sau 2 tiếng nếu không làm ngay.",
        "Soạn tin theo cú pháp lạ là mất quyền SIM sang tay kẻ gian.",
        "Mất SIM là kẻ gian lấy được hết mã OTP ngân hàng."
      ],
      safeReply: "Tôi nhờ con cháu chở ra cửa hàng nhà mạng làm trực tiếp!"
    },
    {
      id: "20",
      core: false,
      group: "green",
      groupName: "Giả giao hàng / Ngân hàng",
      title: "Gửi mã QR lạ bảo quét để nhận tiền hoàn",
      callerName: "Người xưng hoàn tiền",
      callerPhone: "Zalo / Tin nhắn lạ",
      audioFile: "audio/call_20.mp3",
      script: "Bên em hoàn lại năm trăm nghìn tiền đơn cũ cho bác. Bác mở ứng dụng ngân hàng quét mã QR này rồi nhập mật khẩu để nhận tiền về tài khoản nhé.",
      wrongChoice: "Mở ứng dụng ngân hàng quét mã QR người lạ gửi",
      rightChoice: "Không quét! Nhận tiền chỉ cần đưa số tài khoản là đủ",
      redFlags: [
        "Quét mã QR trong ứng dụng ngân hàng là chuyển tiền đi, không phải nhận tiền.",
        "Nói là hoàn tiền nhưng lại đòi nhập mật khẩu, quét khuôn mặt.",
        "Nhận tiền thật không bao giờ phải quét mã QR của người khác."
      ],
      safeReply: "Nhận tiền chỉ cần số tài khoản, tôi không quét mã QR lạ!"
    },
    {
      id: "21",
      core: false,
      group: "purple",
      groupName: "Lừa đảo ngoài đời",
      title: "Khám dạo miễn phí rồi dọa bệnh nặng bán máy chữa bệnh",
      callerName: "Đoàn khám sức khỏe dạo",
      callerPhone: "Gặp trực tiếp quanh nhà",
      audioFile: "audio/call_21.mp3",
      script: "Bác ơi máy đo báo mạch máu bác tắc nặng lắm, rất dễ tai biến. Bác mua ngay chiếc máy xung điện mười hai triệu này về dùng là khỏi hẳn tiểu đường, huyết áp.",
      wrongChoice: "Lo bệnh nặng nên mua ngay chiếc máy đắt tiền đó",
      rightChoice: "Không tin kết quả khám dạo, ra bệnh viện để bác sĩ khám",
      redFlags: [
        "Mặc áo blouse nhưng không có giấy giới thiệu của bệnh viện.",
        "Ai đo cũng bị phán bệnh nặng sắp tai biến để dọa mua máy.",
        "Quảng cáo chữa khỏi bách bệnh tuổi già."
      ],
      safeReply: "Có bệnh tôi ra bệnh viện khám bảo hiểm, không mua máy dạo!"
    },
    {
      id: "22",
      core: false,
      group: "purple",
      groupName: "Lừa đảo ngoài đời",
      title: "Rủ rút sổ tiết kiệm đầu tư lãi 20% mỗi tháng",
      callerName: "Người rủ góp vốn đầu tư",
      callerPhone: "Nhóm Zalo / Người mới quen",
      audioFile: "audio/call_22.mp3",
      script: "Gửi ngân hàng lãi thấp lắm bác ạ. Bác rút sổ tiết kiệm góp vào quỹ thương mại bên cháu, trả lãi hai mươi phần trăm mỗi tháng, rút gốc lúc nào cũng được.",
      wrongChoice: "Rút sổ tiết kiệm dưỡng già bỏ vào quỹ lãi cao",
      rightChoice: "Từ chối ngay, không rút tiền tiết kiệm đầu tư theo lời rủ rê",
      redFlags: [
        "Hứa trả lãi cao bất thường và cam kết không bao giờ lỗ.",
        "Dụ rút sạch tiền tiết kiệm dưỡng già.",
        "Trả lãi được mấy tháng đầu rồi sập sàn ôm tiền trốn."
      ],
      safeReply: "Tiền dưỡng già tôi chỉ gửi tiết kiệm tại quầy ngân hàng, lãi cao bất thường là cái bẫy!"
    },
    {
      id: "23",
      core: false,
      group: "purple",
      groupName: "Lừa đảo ngoài đời",
      title: "Người lạ gõ cửa xin vào kiểm tra bếp gas, đồng hồ nước",
      callerName: "Thợ kiểm tra dạo",
      callerPhone: "Gõ cửa lúc ở nhà một mình",
      audioFile: "audio/call_23.mp3",
      script: "Em bên công ty gas đi kiểm tra miễn phí khu mình. Bác mở cửa cho em xem van gas kẻo cháy nổ, tiện thay cái van chống cháy nổ một triệu rưỡi luôn nhé.",
      wrongChoice: "Mở cửa cho người lạ vào nhà khi đang ở một mình",
      rightChoice: "Khóa cửa, không cho người lạ vào; gọi con cháu hoặc tổ trưởng",
      redFlags: [
        "Canh đúng lúc ông bà ở nhà một mình để gõ cửa.",
        "Dọa cháy nổ để ép thay đồ giá cắt cổ hoặc lợi dụng trộm cắp.",
        "Không có lịch thông báo từ tổ dân phố hay cửa hàng gas quen."
      ],
      safeReply: "Nhà tôi có chỗ gọi gas quen rồi, tôi không mở cửa cho người lạ!"
    },
    {
      id: "24",
      core: false,
      group: "purple",
      groupName: "Lừa đảo ngoài đời",
      title: "Gọi điện quảng cáo thuốc gia truyền chữa dứt bệnh",
      callerName: "Nhà thuốc gọi điện bán hàng",
      callerPhone: "Số điện thoại lạ",
      audioFile: "audio/call_24.mp3",
      script: "Nhà thuốc hỗ trợ riêng cho bác liệu trình ba tháng uống khỏi vĩnh viễn đau khớp, mờ mắt. Bác đặt cọc hai triệu, nhà thuốc gửi bưu điện về tận nhà.",
      wrongChoice: "Nghe quảng cáo hay nên đặt mua thuốc về uống",
      rightChoice: "Không mua thuốc qua điện thoại, hỏi ý kiến bác sĩ và con cháu",
      redFlags: [
        "Hứa uống một liệu trình khỏi vĩnh viễn bệnh mãn tính tuổi già.",
        "Cắt ghép hình bác sĩ nổi tiếng trên mạng để lừa.",
        "Thuốc trôi nổi dễ hại gan thận người lớn tuổi."
      ],
      safeReply: "Tôi chỉ uống thuốc theo đơn bác sĩ bệnh viện kê thôi!"
    }
  ],

  // Bộ từ khóa nhận diện tình huống rủi ro (chạy trực tiếp trên máy, không gửi đi đâu)
  // Bộ so khớp từ khóa (không phải AI). "strong": dấu hiệu gần như chắc chắn là lừa (2 điểm);
  // "weak": dấu hiệu phụ (1 điểm). Cần từ 2 điểm mới báo lừa đảo; câu được bỏ dấu trước khi so.
  // Quy tắc kết hợp: câu vừa nói tới TIỀN hoặc MÃ SỐ, vừa có dấu hiệu NGƯỜI LẠ hoặc ÉP GẤP thì cảnh báo,
  // kể cả khi không trúng từ khóa riêng của nhóm nào.
  comboRule: {
    money: ["chuyển tiền", "chuyển khoản", "nộp tiền", "nộp phạt", "gửi tiền", "đóng tiền", "đóng phí", "trả phí", "phí vận chuyển", "chuyển trước", "đặt mua", "mua ngay", "rút tiền", "cần tiền", "xin tiền", "mượn tiền", "vay tiền", "số tài khoản", "mật mã", "mật khẩu", "quét mã", "cài ứng dụng", "tiền"],
    pressure: ["xưng là", "tự xưng", "tự nhận", "mạo danh", "số lạ", "người lạ", "gấp", "ngay", "trong một tiếng", "không được", "đừng nói", "đừng cho", "bị khóa", "bị phạt", "bị bắt", "trúng", "được chọn", "chắc chắn", "gấp đôi", "chữa được", "công an", "cảnh sát", "thuế", "tòa án"]
  },

  riskRules: [
    {
      category: "Giả công an hoặc cơ quan nhà nước",
      level: "danger",
      strong: ["rửa tiền", "lệnh bắt", "bị bắt", "công an bắt", "tiền thuế", "nộp phạt", "tạm giam", "bắt giữ", "triệu tập", "phong tỏa", "tài khoản tạm giữ", "viện kiểm sát", "tòa án", "cắt điện", "sửa vneid", "cập nhật vneid", "lỗi vneid", "khóa vneid", "định danh", "cài ứng dụng", "tải ứng dụng", "đổi thẻ bảo hiểm", "nhận lương hưu", "vụ án", "dính líu", "dính vào", "làm theo hướng dẫn", "nợ tiền điện", "cập nhật thông tin", "làm lại căn cước", "căn cước điện tử", "giấy triệu tập", "hoàn tiền thuế", "mất quyền lợi"],
      weak: ["công an", "vneid", "điện lực", "bảo hiểm", "bhxh", "trợ cấp", "cán bộ", "căn cước", "giáo viên", "nhà trường", "tiền hỗ trợ", "bảo hiểm xã hội", "tiền điện", "tòa"],
      advice: "Cẩn thận ông bà ơi! Đây là kiểu giả mạo cơ quan nhà nước. Công an, tòa án hay điện lực không bao giờ gọi điện dọa bắt, bắt chuyển tiền hay cài ứng dụng qua Zalo. Ông bà tắt máy ngay rồi gọi cho con cháu nhé."
    },
    {
      category: "Giả người thân, tai nạn hoặc giả giọng",
      level: "danger",
      strong: ["tai nạn", "cấp cứu", "phòng mổ", "viện phí", "video mờ", "giả giọng", "giả mặt", "deepfake", "mượn máy bạn", "rơi vỡ", "mất máy", "hải quan", "quà nước ngoài", "nhận hộ tiền", "chuyển hộ", "mặt mờ", "bị xe đụng", "bị xe tông", "mổ gấp", "tiền mổ", "ốm nặng", "tiền chuộc", "bị bắt cóc", "bị giữ"],
      weak: ["mượn tiền", "vay tiền", "xin tiền", "kẹt tiền", "con trai", "con gái", "cháu", "đô la", "nước ngoài", "gọi video", "bệnh viện", "bồi thường", "đánh nhau", "cần tiền", "nhờ chuyển", "chuyển giúp", "con tôi", "đứa cháu"],
      advice: "Ông bà khoan chuyển tiền nhé! Kẻ gian rất hay giả giọng, giả mặt người thân hoặc bịa chuyện tai nạn làm mình hoảng lên. Ông bà gọi thẳng vào số thật của con cháu rồi hỏi Mật khẩu nhà mình cho chắc."
    },
    {
      category: "Lừa lấy mã OTP, bấm link lạ hoặc giả giao hàng",
      level: "danger",
      strong: ["otp", "mã xác nhận", "mã xác thực", "6 số", "sáu số", "sáu chữ số", "6 chữ số", "khóa hai chiều", "mật khẩu ngân hàng", "nhập mật khẩu", "đọc mật khẩu", "bấm link", "bấm vào link", "đường link", "link lạ", "hủy hội viên", "quét mã qr", "quét mã", "trúng thưởng", "thẻ cào", "sim 5g", "khóa sim", "soạn tin", "chuyển nhầm", "mã số", "mã vừa", "đọc mã", "vừa nhắn", "gửi về máy", "nhắn lại", "đường dẫn", "quà tri ân", "trúng xe", "số thẻ", "nhập số tài khoản", "bấm mấy số", "nâng cấp sim", "ứng dụng chăm sóc khách hàng"],
      weak: ["link", "shipper", "giao hàng", "hội viên", "khóa tài khoản", "ngân hàng", "tin nhắn", "hoàn tiền", "trúng giải", "đọc số", "rút tiền", "bấm vào", "nhà mạng", "số tài khoản", "hết hạn", "gia hạn", "trang web", "con số", "xác nhận", "nhận quà"],
      advice: "Dừng lại ngay ông bà nhé! Ngân hàng hay người giao hàng không bao giờ đòi 6 số OTP hay bắt bấm link để hủy phí. Đọc OTP hoặc bấm link là có thể mất tiền trong tài khoản ngay. Ông bà tắt máy đi nhé."
    },
    {
      category: "Lừa đi du lịch 0 đồng, bán thuốc hoặc góp vốn",
      level: "danger",
      strong: ["du lịch miễn phí", "du lịch 0 đồng", "tour 0 đồng", "hội thảo", "thuốc gia truyền", "máy chữa bệnh", "khỏi vĩnh viễn", "lãi suất cao", "lãi cao", "góp vốn", "nạp tiền", "làm nhiệm vụ", "xem video kiếm tiền", "kiểm tra bếp gas", "rút sổ tiết kiệm", "kiểm tra miễn phí", "máy đo", "khỏi hẳn", "chữa khỏi", "không mất tiền", "giới thiệu sản phẩm", "bỏ tiền vào", "lời mười phần trăm", "mỗi tháng được lời", "được trả tiền", "like video", "nạp thêm", "đóng trước", "hết đau"],
      weak: ["miễn phí", "tặng quà", "lễ chùa", "dầu ăn", "thuốc bổ", "xương khớp", "khám miễn phí", "đầu tư", "cộng tác viên", "kiếm tiền", "bếp gas", "gõ cửa", "người lạ", "mua ngay", "tai biến", "mở cửa", "giá rẻ", "suất", "tham quan", "giảm giá", "nửa giá", "làm ăn", "thay lõi", "bác sĩ trên mạng", "quà", "thưởng"],
      advice: "Ông bà cẩn thận nhé! Đây là chiêu lừa hay gặp với người lớn tuổi như đi du lịch miễn phí rồi bán thuốc đắt tiền, tặng quà dụ mua đồ hoặc rủ góp vốn lãi cao. Ông bà đừng vội bỏ tiền, cứ bàn với con cháu trước đã."
    },
    {
      category: "Dấu hiệu giục gấp, giữ bí mật hoặc đòi chuyển tiền",
      level: "danger",
      strong: ["giữ bí mật", "đừng nói", "không được nói", "không nói với con", "không được kể", "không được tắt máy", "đừng tắt máy", "giữ máy", "chuyển gấp", "đặt cọc", "đóng phí", "đóng tiền", "tiền cọc", "chuyển trước", "đừng cho con", "không cho con", "đừng cho ai biết", "giữ hộ", "tài khoản an toàn", "rút hết", "rút tiền tiết kiệm", "trả lại vào"],
      weak: ["số lạ", "người lạ", "tài khoản", "lo lắm", "sợ quá", "triệu", "hạn cuối", "kẻo", "làm ngay", "ngay trong hôm nay", "nợ tiền", "đến nhà", "chuyển tiền", "gửi tiền", "chuyển khoản", "gửi hết"],
      advice: "Rất dễ là lừa đảo ông bà ạ! Hễ ai giục chuyển tiền gấp hoặc dặn không được kể với con cháu thì ông bà cứ tắt máy ngay, rồi gọi hỏi người nhà."
    }
  ],

  checklistQuestions: [
    "Họ có giục ông bà chuyển tiền gấp, đọc 6 số OTP, hay dọa công an, báo con cháu gặp tai nạn không?",
    "Họ có dặn ông bà giữ bí mật, không được kể cho con cháu hay người quanh nhà biết không?",
    "Họ có bảo bấm đường link lạ, cài ứng dụng, quét mã QR, hay mời đi du lịch, nhận quà miễn phí rồi mua hàng không?"
  ],

  // Chỉ gợi ý câu hỏi; đáp án do con cháu tự nghĩ (không có đáp án mẫu trong mã nguồn công khai)
  secretSuggestions: [
    { q: "Hồi nhỏ con hay bị ông bà gọi bằng biệt danh gì?" },
    { q: "Món gì con ghét ăn nhất?" },
    { q: "Năm ngoái cả nhà đi chơi ở đâu?" },
    { q: "Mật khẩu nhà mình là gì?" }
  ]
};
