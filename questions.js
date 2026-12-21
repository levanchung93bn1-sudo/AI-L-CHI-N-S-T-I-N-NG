// Ngân hàng 10 bộ đề được chuyển từ tài liệu Word. Mỗi bộ gồm 10 câu.
const questionBank = {
  "1": [
    {
      "question": "Mức khá trong kiểm tra nhận thức chính trị là:",
      "options": {
        "A": "Từ 6,6 đến dưới 8 điểm",
        "B": "Từ 5 đến dưới 6,6 điểm",
        "C": "Từ 8 đến 10 điểm",
        "D": "Dưới 5 điểm"
      },
      "answer": "A"
    },
    {
      "question": "Người chỉ huy các cấp có trách nhiệm gì đối với tình hình vi phạm của quân nhân thuộc quyền?",
      "options": {
        "A": "Không chịu trách nhiệm nếu không trực tiếp chứng kiến",
        "B": "Chịu trách nhiệm theo tính chất, mức độ vụ việc và mức độ liên quan đến trách nhiệm chỉ huy",
        "C": "Chỉ chịu trách nhiệm khi có thiệt hại tài sản",
        "D": "Chuyển toàn bộ trách nhiệm cho cá nhân vi phạm"
      },
      "answer": "B"
    },
    {
      "question": "Đại hội đại biểu Đảng bộ Quân đội lần thứ XII xác định nhiệm kỳ nào?",
      "options": {
        "A": "2020–2025",
        "B": "2024–2029",
        "C": "2025–2030",
        "D": "2026–2031"
      },
      "answer": "C"
    },
    {
      "question": "Đại hội đại biểu toàn quốc lần thứ XIV của Đảng diễn ra tại:",
      "options": {
        "A": "Thành phố Hồ Chí Minh",
        "B": "Thủ đô Hà Nội",
        "C": "Đà Nẵng",
        "D": "Hải Phòng"
      },
      "answer": "B"
    },
    {
      "question": "Kiểm tra nhận thức chính trị được chấm theo thang điểm:",
      "options": {
        "A": "Thang 5",
        "B": "Thang 10",
        "C": "Thang 20",
        "D": "Thang 100"
      },
      "answer": "B"
    },
    {
      "question": "Trong quá trình xem xét xử lý kỷ luật, hành vi nào bị nghiêm cấm?",
      "options": {
        "A": "Xác minh tình tiết vụ việc",
        "B": "Yêu cầu người vi phạm giải trình",
        "C": "Xâm phạm thân thể, danh dự, nhân phẩm, uy tín của người vi phạm",
        "D": "Xem xét tình tiết giảm nhẹ"
      },
      "answer": "C"
    },
    {
      "question": "Một chiến sĩ thấy đồng đội bị chế giễu, xúc phạm trong nhóm trò chuyện. Cách ứng xử phù hợp là:",
      "options": {
        "A": "Hùa theo để tạo không khí",
        "B": "Lưu lại rồi phát tán rộng hơn",
        "C": "Không cổ súy, ứng xử tôn trọng và báo cáo người có trách nhiệm khi cần thiết",
        "D": "Đe dọa người đăng bài"
      },
      "answer": "C"
    },
    {
      "question": "Theo quy định được phổ biến, Tiểu đội trưởng và chức vụ tương đương có quyền:",
      "options": {
        "A": "Khiển trách chiến sĩ thuộc quyền",
        "B": "Cảnh cáo chiến sĩ thuộc quyền",
        "C": "Giáng cấp bậc quân hàm chiến sĩ",
        "D": "Tước danh hiệu quân nhân"
      },
      "answer": "A"
    },
    {
      "question": "Thông tư 143/2023/TT-BQP được ban hành ngày nào?",
      "options": {
        "A": "27/12/2023",
        "B": "15/02/2024",
        "C": "27/12/2022",
        "D": "01/01/2024"
      },
      "answer": "A"
    },
    {
      "question": "Đột phá thứ ba của Đảng bộ Quân đội XII tập trung vào:",
      "options": {
        "A": "Tăng quân số thường trực",
        "B": "Mở rộng địa bàn đóng quân",
        "C": "Khoa học công nghệ, đổi mới sáng tạo, chuyển đổi số và công nghiệp quốc phòng hiện đại",
        "D": "Giảm cường độ huấn luyện"
      },
      "answer": "C"
    }
  ],
  "2": [
    {
      "question": "Người chỉ huy các cấp có trách nhiệm gì đối với tình hình vi phạm của quân nhân thuộc quyền?",
      "options": {
        "A": "Không chịu trách nhiệm nếu không trực tiếp chứng kiến",
        "B": "Chịu trách nhiệm theo tính chất, mức độ vụ việc và mức độ liên quan đến trách nhiệm chỉ huy",
        "C": "Chỉ chịu trách nhiệm khi có thiệt hại tài sản",
        "D": "Chuyển toàn bộ trách nhiệm cho cá nhân vi phạm"
      },
      "answer": "B"
    },
    {
      "question": "Tầm nhìn đến năm 2045 được Nghị quyết Đại hội XIV xác định là:",
      "options": {
        "A": "Trở thành nước phát triển, thu nhập cao",
        "B": "Trở thành nước công nghiệp có thu nhập trung bình",
        "C": "Hoàn thành hiện đại hóa nông nghiệp",
        "D": "Trở thành trung tâm tài chính duy nhất của khu vực"
      },
      "answer": "A"
    },
    {
      "question": "Việc xử lý kỷ luật phải bảo đảm yêu cầu nào?",
      "options": {
        "A": "Khách quan, công bằng, nghiêm minh, chính xác, kịp thời và đúng thẩm quyền, trình tự, thủ tục",
        "B": "Ưu tiên xử lý nhanh, không cần xác minh",
        "C": "Do cá nhân chỉ huy tùy nghi quyết định",
        "D": "Công khai mọi thông tin cá nhân của người vi phạm"
      },
      "answer": "A"
    },
    {
      "question": "“5 vững” được tài liệu giáo dục thường xuyên nêu gồm nội dung nào?",
      "options": {
        "A": "Chính trị, kỷ luật, công nghệ, nghệ thuật quân sự, đời sống bộ đội",
        "B": "Tư tưởng, tổ chức, hậu cần, kỹ thuật, tài chính",
        "C": "Huấn luyện, hành quân, trực ban, hội thao, thi đua",
        "D": "Đảng, chính quyền, đoàn thể, nhân dân, doanh nghiệp"
      },
      "answer": "A"
    },
    {
      "question": "Hình thức kỷ luật nào là mức cao nhất trong các hình thức áp dụng đối với hạ sĩ quan, binh sĩ?",
      "options": {
        "A": "Khiển trách",
        "B": "Cảnh cáo",
        "C": "Giáng cấp bậc quân hàm",
        "D": "Tước danh hiệu quân nhân"
      },
      "answer": "D"
    },
    {
      "question": "Bộ Quy tắc ứng xử trong Quân đội nhằm mục đích trực tiếp nào?",
      "options": {
        "A": "Thay thế Điều lệnh quản lý bộ đội",
        "B": "Định hướng, điều chỉnh chuẩn mực ứng xử của quân nhân trong công tác, học tập, huấn luyện và sinh hoạt",
        "C": "Quy định chế độ tiền lương",
        "D": "Thay thế quy định xử lý kỷ luật"
      },
      "answer": "B"
    },
    {
      "question": "Mục tiêu xây dựng Quân đội được Nghị quyết Đại hội Đảng bộ Quân đội XII nhấn mạnh là:",
      "options": {
        "A": "Cách mạng, chính quy, tinh nhuệ, hiện đại",
        "B": "Tinh gọn, nhẹ, chỉ chuyên trách chiến đấu",
        "C": "Hiện đại hóa riêng lực lượng kỹ thuật",
        "D": "Tập trung sản xuất, giảm nhiệm vụ huấn luyện"
      },
      "answer": "A"
    },
    {
      "question": "Nội dung nào sau đây thuộc nhóm nội dung quản lý tư tưởng quân nhân?",
      "options": {
        "A": "Biểu hiện về ý thức tổ chức, kỷ luật",
        "B": "Chỉ số tài chính cá nhân",
        "C": "Sở thích giải trí của gia đình",
        "D": "Kết quả kinh doanh ngoài đơn vị"
      },
      "answer": "A"
    },
    {
      "question": "Đồng chí cho biết kiểm tra nhận thức chính trị được tiến hành bằng những hình thức nào?",
      "options": {
        "A": "Chỉ trắc nghiệm",
        "B": "Vấn đáp, trắc nghiệm, viết, viết thu hoạch/chuyên đề",
        "C": "Chỉ vấn đáp và thực hành",
        "D": "Chỉ viết thu hoạch"
      },
      "answer": "B"
    },
    {
      "question": "Ứng xử của cấp dưới đối với cấp trên cần thể hiện như thế nào?",
      "options": {
        "A": "Tùy ý lựa chọn mệnh lệnh để thực hiện",
        "B": "Tôn trọng, chấp hành nghiêm mệnh lệnh, kỷ luật và pháp luật; trung thực, thẳng thắn, có trách nhiệm",
        "C": "Chỉ chấp hành khi có mặt cấp trên",
        "D": "Được quyền công khai tranh cãi trên mạng xã hội"
      },
      "answer": "B"
    }
  ],
  "3": [
    {
      "question": "Khi đăng tải, chia sẻ thông tin trên mạng xã hội, chiến sĩ cần lựa chọn cách làm nào?",
      "options": {
        "A": "Chia sẻ ngay mọi thông tin gây chú ý",
        "B": "Đăng hình ảnh, thông tin nội bộ tùy ý",
        "C": "Có trách nhiệm, đúng quy định, không làm lộ bí mật hoặc ảnh hưởng uy tín Quân đội",
        "D": "Dùng tài khoản ẩn danh để bình luận xúc phạm"
      },
      "answer": "C"
    },
    {
      "question": "Theo Nghị quyết Đại hội XIV, xây dựng Đảng được xác định là:",
      "options": {
        "A": "Trung tâm",
        "B": "Then chốt",
        "C": "Nền tảng",
        "D": "Khâu đột phá duy nhất"
      },
      "answer": "B"
    },
    {
      "question": "Nguyên tắc xử lý kỷ luật đối với mỗi hành vi vi phạm là:",
      "options": {
        "A": "Có thể xử lý nhiều lần bằng cùng một hình thức",
        "B": "Mỗi hành vi vi phạm chỉ bị xử lý một lần bằng một hình thức kỷ luật",
        "C": "Chỉ xử lý khi có thiệt hại vật chất",
        "D": "Chỉ xử lý khi tập thể thống nhất"
      },
      "answer": "B"
    },
    {
      "question": "Bộ Quy tắc ứng xử trong Quân đội nhân dân Việt Nam được ban hành kèm theo quyết định nào?",
      "options": {
        "A": "Quyết định 5777/QĐ-BQP ngày 13/10/2026",
        "B": "Quyết định 143/2023/QĐ-BQP",
        "C": "Quyết định 438/QĐ-TCCT",
        "D": "Quyết định 847/QUTW"
      },
      "answer": "A"
    },
    {
      "question": "Một chiến sĩ phát hiện bản thân chưa hiểu rõ nội dung nghị quyết và quy định của đơn vị. Cách làm phù hợp nhất là:",
      "options": {
        "A": "Tự suy diễn theo ý mình",
        "B": "Chủ động hỏi cán bộ, nghiên cứu tài liệu, trao đổi để hiểu đúng và thực hiện nghiêm",
        "C": "Bỏ qua vì không liên quan nhiệm vụ",
        "D": "Học thuộc đáp án nhưng không cần vận dụng"
      },
      "answer": "B"
    },
    {
      "question": "Việc xử lý kỷ luật phải bảo đảm yêu cầu nào?",
      "options": {
        "A": "Khách quan, công bằng, nghiêm minh, chính xác, kịp thời và đúng thẩm quyền, trình tự, thủ tục",
        "B": "Ưu tiên xử lý nhanh, không cần xác minh",
        "C": "Do cá nhân chỉ huy tùy nghi quyết định",
        "D": "Công khai mọi thông tin cá nhân của người vi phạm"
      },
      "answer": "A"
    },
    {
      "question": "Bộ Quy tắc có đề cập đến ứng xử trên môi trường nào ngoài hoạt động trực tiếp?",
      "options": {
        "A": "Môi trường số",
        "B": "Chỉ môi trường thao trường",
        "C": "Chỉ môi trường hội trường",
        "D": "Không đề cập môi trường khác"
      },
      "answer": "A"
    },
    {
      "question": "Quân đội nhân dân Việt Nam có những chức năng cơ bản nào?",
      "options": {
        "A": "Đội quân chiến đấu, đội quân công tác, đội quân lao động sản xuất",
        "B": "Đội quân chiến đấu, đội quân kinh doanh, đội quân hành chính",
        "C": "Đội quân huấn luyện, đội quân quản lý, đội quân sản xuất",
        "D": "Đội quân bảo vệ, đội quân ngoại giao, đội quân tư pháp"
      },
      "answer": "A"
    },
    {
      "question": "Đột phá về khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số có vai trò gì trong định hướng phát triển đất nước theo Nghị quyết XIV?",
      "options": {
        "A": "Động lực chính của mô hình tăng trưởng mới",
        "B": "Nhiệm vụ chỉ thực hiện ở đô thị lớn",
        "C": "Nội dung thay thế nhiệm vụ quốc phòng",
        "D": "Hoạt động không liên quan phát triển kinh tế"
      },
      "answer": "A"
    },
    {
      "question": "Đột phá thứ ba của Đảng bộ Quân đội XII tập trung vào:",
      "options": {
        "A": "Tăng quân số thường trực",
        "B": "Mở rộng địa bàn đóng quân",
        "C": "Khoa học công nghệ, đổi mới sáng tạo, chuyển đổi số và công nghiệp quốc phòng hiện đại",
        "D": "Giảm cường độ huấn luyện"
      },
      "answer": "C"
    }
  ],
  "4": [
    {
      "question": "“3 trước” trong phòng, chống lụt bão là:",
      "options": {
        "A": "Phát hiện trước; chủ động phòng chống trước; xử lý trước",
        "B": "Chuẩn bị trước; báo cáo trước; kiểm tra trước",
        "C": "Cứu hộ trước; sơ tán trước; tổng kết trước",
        "D": "Chỉ huy trước; hậu cần trước; lực lượng trước"
      },
      "answer": "A"
    },
    {
      "question": "Nghị quyết Đại hội XIV xác định phát triển văn hóa, con người là:",
      "options": {
        "A": "Nền tảng",
        "B": "Trung tâm",
        "C": "Then chốt",
        "D": "Nhiệm vụ riêng của ngành văn hóa"
      },
      "answer": "A"
    },
    {
      "question": "Trong quá trình xem xét xử lý kỷ luật, hành vi nào bị nghiêm cấm?",
      "options": {
        "A": "Xác minh tình tiết vụ việc",
        "B": "Yêu cầu người vi phạm giải trình",
        "C": "Xâm phạm thân thể, danh dự, nhân phẩm, uy tín của người vi phạm",
        "D": "Xem xét tình tiết giảm nhẹ"
      },
      "answer": "C"
    },
    {
      "question": "Cấp trên ứng xử với cấp dưới cần chú trọng điều gì?",
      "options": {
        "A": "Gây áp lực bằng xúc phạm danh dự",
        "B": "Gương mẫu, gần gũi, thương yêu, giúp đỡ và tôn trọng danh dự, nhân phẩm cấp dưới",
        "C": "Chỉ quan tâm kết quả, không cần quan tâm con người",
        "D": "Phân biệt đối xử giữa các quân nhân"
      },
      "answer": "B"
    },
    {
      "question": "Một trong những nhiệm vụ của Quân đội ta là:",
      "options": {
        "A": "Chỉ thực hiện nhiệm vụ chiến đấu",
        "B": "Sẵn sàng chiến đấu và chiến đấu thắng lợi",
        "C": "Chỉ tham gia lao động sản xuất",
        "D": "Không tham gia công tác vận động Nhân dân"
      },
      "answer": "B"
    },
    {
      "question": "Trong quan hệ đồng chí, đồng đội, chuẩn mực phù hợp là:",
      "options": {
        "A": "Đoàn kết, tôn trọng, giúp đỡ lẫn nhau, trung thực, bình đẳng, nghĩa tình",
        "B": "Che giấu mọi sai phạm của đồng đội",
        "C": "Nói xấu, cô lập người có khuyết điểm",
        "D": "Chỉ hợp tác khi có lợi ích cá nhân"
      },
      "answer": "A"
    },
    {
      "question": "Quy trình quản lý tư tưởng quân nhân bắt đầu bằng nội dung nào?",
      "options": {
        "A": "Định hướng tư tưởng",
        "B": "Giải quyết tư tưởng",
        "C": "Nắm tư tưởng quân nhân",
        "D": "Đấu tranh tư tưởng"
      },
      "answer": "C"
    },
    {
      "question": "Thông tư 143/2023/TT-BQP quy định về nội dung gì?",
      "options": {
        "A": "Chế độ nghỉ phép của quân nhân",
        "B": "Xử lý kỷ luật trong Quân đội nhân dân Việt Nam",
        "C": "Tiêu chuẩn quân trang",
        "D": "Tổ chức huấn luyện chiến đấu"
      },
      "answer": "B"
    },
    {
      "question": "Phương châm Đại hội Đảng bộ Quân đội lần thứ XII là:",
      "options": {
        "A": "Đoàn kết - Dân chủ - Kỷ cương - Kiên định - Đột phá - Phát triển",
        "B": "Đoàn kết - Dân chủ - Đổi mới - Phát triển",
        "C": "Đoàn kết - Kỷ cương - Sáng tạo - Quyết thắng",
        "D": "Dân chủ - Kỷ luật - Trách nhiệm - Phát triển"
      },
      "answer": "A"
    },
    {
      "question": "Đột phá nào của Đảng bộ Quân đội XII tập trung vào nguồn nhân lực chất lượng cao?",
      "options": {
        "A": "Hoàn thiện thể chế quân sự, quốc phòng",
        "B": "Phát triển nguồn nhân lực, trọng dụng nhân tài, nâng cao chính quy và quản lý kỷ luật",
        "C": "Phát triển công nghiệp quốc phòng",
        "D": "Mở rộng hoạt động văn hóa, văn nghệ"
      },
      "answer": "B"
    }
  ],
  "5": [
    {
      "question": "Theo quy định được phổ biến, Tiểu đội trưởng và chức vụ tương đương có quyền:",
      "options": {
        "A": "Khiển trách chiến sĩ thuộc quyền",
        "B": "Cảnh cáo chiến sĩ thuộc quyền",
        "C": "Giáng cấp bậc quân hàm chiến sĩ",
        "D": "Tước danh hiệu quân nhân"
      },
      "answer": "A"
    },
    {
      "question": "Bộ Quy tắc ứng xử trong Quân đội nhằm mục đích trực tiếp nào?",
      "options": {
        "A": "Thay thế Điều lệnh quản lý bộ đội",
        "B": "Định hướng, điều chỉnh chuẩn mực ứng xử của quân nhân trong công tác, học tập, huấn luyện và sinh hoạt",
        "C": "Quy định chế độ tiền lương",
        "D": "Thay thế quy định xử lý kỷ luật"
      },
      "answer": "B"
    },
    {
      "question": "Theo nội dung được phổ biến, một nhóm quan hệ ứng xử được Bộ Quy tắc đề cập là:",
      "options": {
        "A": "Quân nhân với cấp trên, cấp dưới, đồng chí, đồng đội và Nhân dân",
        "B": "Chỉ quan hệ giữa quân nhân với cơ quan dân sự",
        "C": "Chỉ quan hệ trong gia đình",
        "D": "Chỉ quan hệ trong hội thao"
      },
      "answer": "A"
    },
    {
      "question": "Kiểm tra nhận thức chính trị được chấm theo thang điểm:",
      "options": {
        "A": "Thang 5",
        "B": "Thang 10",
        "C": "Thang 20",
        "D": "Thang 100"
      },
      "answer": "B"
    },
    {
      "question": "Hình thức kỷ luật nào là mức cao nhất trong các hình thức áp dụng đối với hạ sĩ quan, binh sĩ?",
      "options": {
        "A": "Khiển trách",
        "B": "Cảnh cáo",
        "C": "Giáng cấp bậc quân hàm",
        "D": "Tước danh hiệu quân nhân"
      },
      "answer": "D"
    },
    {
      "question": "Khi xem xét kỷ luật, căn cứ nào cần được xem xét?",
      "options": {
        "A": "Chỉ căn cứ vào lời đồn trong đơn vị",
        "B": "Chỉ căn cứ vào hậu quả vật chất",
        "C": "Nội dung, động cơ, tính chất, mức độ, hậu quả, nguyên nhân, hoàn cảnh và tình tiết liên quan",
        "D": "Chỉ căn cứ vào đề nghị của người bị ảnh hưởng"
      },
      "answer": "C"
    },
    {
      "question": "“2 đẩy mạnh” trong chỉ đạo “2 kiên định, 2 đẩy mạnh, 2 ngăn ngừa” gồm:",
      "options": {
        "A": "Xây dựng Quân đội cách mạng, chính quy, tinh nhuệ, hiện đại và hội nhập quốc tế, đối ngoại quốc phòng",
        "B": "Tăng quân số và tăng thời gian nghỉ",
        "C": "Đẩy mạnh sản xuất và kinh doanh",
        "D": "Đẩy mạnh tuyển quân và mở rộng doanh trại"
      },
      "answer": "A"
    },
    {
      "question": "“5 vững” được tài liệu giáo dục thường xuyên nêu gồm nội dung nào?",
      "options": {
        "A": "Chính trị, kỷ luật, công nghệ, nghệ thuật quân sự, đời sống bộ đội",
        "B": "Tư tưởng, tổ chức, hậu cần, kỹ thuật, tài chính",
        "C": "Huấn luyện, hành quân, trực ban, hội thao, thi đua",
        "D": "Đảng, chính quyền, đoàn thể, nhân dân, doanh nghiệp"
      },
      "answer": "A"
    },
    {
      "question": "“3 trước” trong phòng, chống lụt bão là:",
      "options": {
        "A": "Phát hiện trước; chủ động phòng chống trước; xử lý trước",
        "B": "Chuẩn bị trước; báo cáo trước; kiểm tra trước",
        "C": "Cứu hộ trước; sơ tán trước; tổng kết trước",
        "D": "Chỉ huy trước; hậu cần trước; lực lượng trước"
      },
      "answer": "A"
    },
    {
      "question": "Thông tư 143/2023/TT-BQP thay thế văn bản nào?",
      "options": {
        "A": "Thông tư 16/2020/TT-BQP",
        "B": "Thông tư 138/2020/TT-BQP",
        "C": "Thông tư 05/2016/TT-BQP",
        "D": "Thông tư 01/2019/TT-BQP"
      },
      "answer": "A"
    }
  ],
  "6": [
    {
      "question": "Một trong những nhiệm vụ của Quân đội ta là:",
      "options": {
        "A": "Chỉ thực hiện nhiệm vụ chiến đấu",
        "B": "Sẵn sàng chiến đấu và chiến đấu thắng lợi",
        "C": "Chỉ tham gia lao động sản xuất",
        "D": "Không tham gia công tác vận động Nhân dân"
      },
      "answer": "B"
    },
    {
      "question": "Quy trình quản lý tư tưởng quân nhân bắt đầu bằng nội dung nào?",
      "options": {
        "A": "Định hướng tư tưởng",
        "B": "Giải quyết tư tưởng",
        "C": "Nắm tư tưởng quân nhân",
        "D": "Đấu tranh tư tưởng"
      },
      "answer": "C"
    },
    {
      "question": "Phương châm phòng, chống lụt bão gồm:",
      "options": {
        "A": "3 trước, 4 tại chỗ",
        "B": "4 trước, 3 tại chỗ",
        "C": "5 tại chỗ, 2 trước",
        "D": "Chỉ huy tập trung, bảo đảm từ trên"
      },
      "answer": "A"
    },
    {
      "question": "Nghị quyết Đại hội XIV đặt yêu cầu bảo vệ Tổ quốc theo phương châm nào?",
      "options": {
        "A": "Chỉ bảo vệ khi có chiến tranh",
        "B": "Bảo vệ Tổ quốc từ sớm, từ xa",
        "C": "Chỉ tập trung bảo vệ biên giới đất liền",
        "D": "Tách quốc phòng khỏi phát triển kinh tế"
      },
      "answer": "B"
    },
    {
      "question": "Đại hội đại biểu toàn quốc lần thứ XIV của Đảng diễn ra tại:",
      "options": {
        "A": "Thành phố Hồ Chí Minh",
        "B": "Thủ đô Hà Nội",
        "C": "Đà Nẵng",
        "D": "Hải Phòng"
      },
      "answer": "B"
    },
    {
      "question": "Khi tiếp xúc với Nhân dân, quân nhân cần:",
      "options": {
        "A": "Giữ thái độ hách dịch để thể hiện uy quyền",
        "B": "Tôn trọng, lễ phép, gần gũi, giúp đỡ Nhân dân và bảo vệ uy tín Quân đội",
        "C": "Đòi hỏi ưu tiên cá nhân",
        "D": "Tự ý sử dụng tài sản của người dân"
      },
      "answer": "B"
    },
    {
      "question": "Trong quan hệ đồng chí, đồng đội, chuẩn mực phù hợp là:",
      "options": {
        "A": "Đoàn kết, tôn trọng, giúp đỡ lẫn nhau, trung thực, bình đẳng, nghĩa tình",
        "B": "Che giấu mọi sai phạm của đồng đội",
        "C": "Nói xấu, cô lập người có khuyết điểm",
        "D": "Chỉ hợp tác khi có lợi ích cá nhân"
      },
      "answer": "A"
    },
    {
      "question": "“2 đẩy mạnh” trong chỉ đạo “2 kiên định, 2 đẩy mạnh, 2 ngăn ngừa” gồm:",
      "options": {
        "A": "Xây dựng Quân đội cách mạng, chính quy, tinh nhuệ, hiện đại và hội nhập quốc tế, đối ngoại quốc phòng",
        "B": "Tăng quân số và tăng thời gian nghỉ",
        "C": "Đẩy mạnh sản xuất và kinh doanh",
        "D": "Đẩy mạnh tuyển quân và mở rộng doanh trại"
      },
      "answer": "A"
    },
    {
      "question": "Đối với hạ sĩ quan, binh sĩ, hình thức kỷ luật nào sau đây được quy định?",
      "options": {
        "A": "Hạ bậc lương",
        "B": "Tước quân hàm sĩ quan",
        "C": "Giáng cấp bậc quân hàm",
        "D": "Buộc thôi việc"
      },
      "answer": "C"
    },
    {
      "question": "Nhiệm vụ tăng cường quốc phòng, an ninh và đẩy mạnh đối ngoại, hội nhập quốc tế được xác định là:",
      "options": {
        "A": "Trung tâm",
        "B": "Nền tảng",
        "C": "Then chốt",
        "D": "Trọng yếu, thường xuyên"
      },
      "answer": "D"
    }
  ],
  "7": [
    {
      "question": "Một biểu hiện của phẩm chất “Bộ đội Cụ Hồ” thời kỳ mới theo Nghị quyết 847 là:",
      "options": {
        "A": "Đặt lợi ích cá nhân lên trên tập thể",
        "B": "Nói đi đôi với làm, đặt lợi ích tập thể lên trên lợi ích cá nhân",
        "C": "Ngại học tập, ngại đổi mới",
        "D": "Chỉ hoàn thành nhiệm vụ khi được khen thưởng"
      },
      "answer": "B"
    },
    {
      "question": "Cấp trên ứng xử với cấp dưới cần chú trọng điều gì?",
      "options": {
        "A": "Gây áp lực bằng xúc phạm danh dự",
        "B": "Gương mẫu, gần gũi, thương yêu, giúp đỡ và tôn trọng danh dự, nhân phẩm cấp dưới",
        "C": "Chỉ quan tâm kết quả, không cần quan tâm con người",
        "D": "Phân biệt đối xử giữa các quân nhân"
      },
      "answer": "B"
    },
    {
      "question": "Nghị quyết Đại hội XIV xác định mục tiêu đến năm 2030, Việt Nam phấn đấu trở thành nước nào?",
      "options": {
        "A": "Nước phát triển, thu nhập cao",
        "B": "Nước đang phát triển có công nghiệp hiện đại, thu nhập trung bình cao",
        "C": "Nước công nghiệp mới, thu nhập thấp",
        "D": "Nước có nền kinh tế đứng đầu châu Á"
      },
      "answer": "B"
    },
    {
      "question": "Tầm nhìn đến năm 2045 được Nghị quyết Đại hội XIV xác định là:",
      "options": {
        "A": "Trở thành nước phát triển, thu nhập cao",
        "B": "Trở thành nước công nghiệp có thu nhập trung bình",
        "C": "Hoàn thành hiện đại hóa nông nghiệp",
        "D": "Trở thành trung tâm tài chính duy nhất của khu vực"
      },
      "answer": "A"
    },
    {
      "question": "Một chiến sĩ vận dụng tinh thần Nghị quyết Đại hội XIV và Nghị quyết Đảng bộ Quân đội XII thiết thực nhất bằng cách nào?",
      "options": {
        "A": "Chỉ quan tâm học lý thuyết, không cần rèn luyện",
        "B": "Chấp hành kỷ luật, tích cực học tập, huấn luyện, làm chủ kiến thức và hoàn thành nhiệm vụ",
        "C": "Chờ cán bộ nhắc mới thực hiện nhiệm vụ",
        "D": "Ưu tiên việc cá nhân hơn nhiệm vụ tập thể"
      },
      "answer": "B"
    },
    {
      "question": "Ứng xử của cấp dưới đối với cấp trên cần thể hiện như thế nào?",
      "options": {
        "A": "Tùy ý lựa chọn mệnh lệnh để thực hiện",
        "B": "Tôn trọng, chấp hành nghiêm mệnh lệnh, kỷ luật và pháp luật; trung thực, thẳng thắn, có trách nhiệm",
        "C": "Chỉ chấp hành khi có mặt cấp trên",
        "D": "Được quyền công khai tranh cãi trên mạng xã hội"
      },
      "answer": "B"
    },
    {
      "question": "Bộ Quy tắc ứng xử trong Quân đội nhân dân Việt Nam được ban hành kèm theo quyết định nào?",
      "options": {
        "A": "Quyết định 5777/QĐ-BQP ngày 13/10/2026",
        "B": "Quyết định 143/2023/QĐ-BQP",
        "C": "Quyết định 438/QĐ-TCCT",
        "D": "Quyết định 847/QUTW"
      },
      "answer": "A"
    },
    {
      "question": "Thông tư 143/2023/TT-BQP có hiệu lực thi hành từ ngày nào?",
      "options": {
        "A": "27/12/2023",
        "B": "01/01/2024",
        "C": "15/02/2024",
        "D": "01/03/2024"
      },
      "answer": "C"
    },
    {
      "question": "Khi một quân nhân có từ hai hành vi vi phạm trở lên được xem xét xử lý cùng thời điểm, nguyên tắc chung là:",
      "options": {
        "A": "Bỏ qua hành vi nhẹ hơn",
        "B": "Kết luận từng hành vi và quyết định chung bằng hình thức cao nhất tương ứng",
        "C": "Cộng dồn các hình thức kỷ luật thành nhiều quyết định",
        "D": "Chỉ xử lý hành vi xảy ra sau cùng"
      },
      "answer": "B"
    },
    {
      "question": "“5 cùng” trong công tác dân vận gồm:",
      "options": {
        "A": "Cùng học, cùng thi, cùng trực, cùng nghỉ, cùng vui",
        "B": "Cùng ăn, cùng ở, cùng làm, cùng bàn, cùng khắc phục",
        "C": "Cùng nghe, cùng nói, cùng viết, cùng đọc, cùng xem",
        "D": "Cùng chỉ huy, cùng kiểm tra, cùng đánh giá, cùng khen thưởng, cùng xử lý"
      },
      "answer": "B"
    }
  ],
  "8": [
    {
      "question": "3 chế độ trong tuần gồm:",
      "options": {
        "A": "Chào cờ, duyệt đội ngũ; thông báo chính trị; tổng vệ sinh doanh trại",
        "B": "Thể dục sáng; học tập; ngủ nghỉ",
        "C": "Điểm danh; đọc báo; sinh hoạt tổ",
        "D": "Huấn luyện; kiểm tra; hội thao"
      },
      "answer": "A"
    },
    {
      "question": "Đại hội đại biểu Đảng bộ Quân đội lần thứ XII xác định nhiệm kỳ nào?",
      "options": {
        "A": "2020–2025",
        "B": "2024–2029",
        "C": "2025–2030",
        "D": "2026–2031"
      },
      "answer": "C"
    },
    {
      "question": "Theo Nghị quyết Đại hội XIV, xây dựng Đảng được xác định là:",
      "options": {
        "A": "Trung tâm",
        "B": "Then chốt",
        "C": "Nền tảng",
        "D": "Khâu đột phá duy nhất"
      },
      "answer": "B"
    },
    {
      "question": "Theo chỉ đạo “2 kiên định, 2 đẩy mạnh, 2 ngăn ngừa” được tài liệu giáo dục thường xuyên nêu, nội dung nào thuộc “2 kiên định”?",
      "options": {
        "A": "Kiên định đường lối quân sự, quốc phòng của Đảng và xây dựng Quân đội vững mạnh về chính trị",
        "B": "Kiên định tăng quân số và mở rộng biên chế",
        "C": "Kiên định phát triển kinh tế và hội nhập thương mại",
        "D": "Kiên định huấn luyện thể lực và hậu cần"
      },
      "answer": "A"
    },
    {
      "question": "Theo Nghị quyết Đại hội XIV, phát triển kinh tế, xã hội và bảo vệ môi trường được xác định là:",
      "options": {
        "A": "Nền tảng",
        "B": "Then chốt",
        "C": "Trung tâm",
        "D": "Trọng yếu, thường xuyên"
      },
      "answer": "C"
    },
    {
      "question": "Đồng chí cho biết kiểm tra nhận thức chính trị được tiến hành bằng những hình thức nào?",
      "options": {
        "A": "Chỉ trắc nghiệm",
        "B": "Vấn đáp, trắc nghiệm, viết, viết thu hoạch/chuyên đề",
        "C": "Chỉ vấn đáp và thực hành",
        "D": "Chỉ viết thu hoạch"
      },
      "answer": "B"
    },
    {
      "question": "Thông tư 143/2023/TT-BQP gồm:",
      "options": {
        "A": "3 chương, 20 điều",
        "B": "4 chương, 45 điều",
        "C": "5 chương, 59 điều",
        "D": "6 chương, 70 điều"
      },
      "answer": "C"
    },
    {
      "question": "Đột phá về khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số có vai trò gì trong định hướng phát triển đất nước theo Nghị quyết XIV?",
      "options": {
        "A": "Động lực chính của mô hình tăng trưởng mới",
        "B": "Nhiệm vụ chỉ thực hiện ở đô thị lớn",
        "C": "Nội dung thay thế nhiệm vụ quốc phòng",
        "D": "Hoạt động không liên quan phát triển kinh tế"
      },
      "answer": "A"
    },
    {
      "question": "Thông tư 143/2023/TT-BQP có hiệu lực thi hành từ ngày nào?",
      "options": {
        "A": "27/12/2023",
        "B": "01/01/2024",
        "C": "15/02/2024",
        "D": "01/03/2024"
      },
      "answer": "C"
    },
    {
      "question": "Nội dung nào sau đây thuộc nhóm nội dung quản lý tư tưởng quân nhân?",
      "options": {
        "A": "Biểu hiện về ý thức tổ chức, kỷ luật",
        "B": "Chỉ số tài chính cá nhân",
        "C": "Sở thích giải trí của gia đình",
        "D": "Kết quả kinh doanh ngoài đơn vị"
      },
      "answer": "A"
    }
  ],
  "9": [
    {
      "question": "Nghị quyết 847-NQ/QUTW xác định bao nhiêu đặc trưng phẩm chất “Bộ đội Cụ Hồ” thời kỳ mới?",
      "options": {
        "A": "3",
        "B": "4",
        "C": "5",
        "D": "7"
      },
      "answer": "C"
    },
    {
      "question": "Phương châm Đại hội Đảng bộ Quân đội lần thứ XII là:",
      "options": {
        "A": "Đoàn kết - Dân chủ - Kỷ cương - Kiên định - Đột phá - Phát triển",
        "B": "Đoàn kết - Dân chủ - Đổi mới - Phát triển",
        "C": "Đoàn kết - Kỷ cương - Sáng tạo - Quyết thắng",
        "D": "Dân chủ - Kỷ luật - Trách nhiệm - Phát triển"
      },
      "answer": "A"
    },
    {
      "question": "Theo chỉ đạo “2 kiên định, 2 đẩy mạnh, 2 ngăn ngừa” được tài liệu giáo dục thường xuyên nêu, nội dung nào thuộc “2 kiên định”?",
      "options": {
        "A": "Kiên định đường lối quân sự, quốc phòng của Đảng và xây dựng Quân đội vững mạnh về chính trị",
        "B": "Kiên định tăng quân số và mở rộng biên chế",
        "C": "Kiên định phát triển kinh tế và hội nhập thương mại",
        "D": "Kiên định huấn luyện thể lực và hậu cần"
      },
      "answer": "A"
    },
    {
      "question": "“5 cùng” trong công tác dân vận gồm:",
      "options": {
        "A": "Cùng học, cùng thi, cùng trực, cùng nghỉ, cùng vui",
        "B": "Cùng ăn, cùng ở, cùng làm, cùng bàn, cùng khắc phục",
        "C": "Cùng nghe, cùng nói, cùng viết, cùng đọc, cùng xem",
        "D": "Cùng chỉ huy, cùng kiểm tra, cùng đánh giá, cùng khen thưởng, cùng xử lý"
      },
      "answer": "B"
    },
    {
      "question": "Một chiến sĩ phát hiện bản thân chưa hiểu rõ nội dung nghị quyết và quy định của đơn vị. Cách làm phù hợp nhất là:",
      "options": {
        "A": "Tự suy diễn theo ý mình",
        "B": "Chủ động hỏi cán bộ, nghiên cứu tài liệu, trao đổi để hiểu đúng và thực hiện nghiêm",
        "C": "Bỏ qua vì không liên quan nhiệm vụ",
        "D": "Học thuộc đáp án nhưng không cần vận dụng"
      },
      "answer": "B"
    },
    {
      "question": "Phương châm công tác dân vận là:",
      "options": {
        "A": "Nghe dân nói, nói dân hiểu, làm dân tin",
        "B": "Gần dân, hiểu dân, quản lý dân",
        "C": "Dân biết, dân bàn, dân làm, dân kiểm tra",
        "D": "Đi từng ngõ, gõ từng nhà"
      },
      "answer": "A"
    },
    {
      "question": "Một chiến sĩ vận dụng tinh thần Nghị quyết Đại hội XIV và Nghị quyết Đảng bộ Quân đội XII thiết thực nhất bằng cách nào?",
      "options": {
        "A": "Chỉ quan tâm học lý thuyết, không cần rèn luyện",
        "B": "Chấp hành kỷ luật, tích cực học tập, huấn luyện, làm chủ kiến thức và hoàn thành nhiệm vụ",
        "C": "Chờ cán bộ nhắc mới thực hiện nhiệm vụ",
        "D": "Ưu tiên việc cá nhân hơn nhiệm vụ tập thể"
      },
      "answer": "B"
    },
    {
      "question": "Bộ Quy tắc có đề cập đến ứng xử trên môi trường nào ngoài hoạt động trực tiếp?",
      "options": {
        "A": "Môi trường số",
        "B": "Chỉ môi trường thao trường",
        "C": "Chỉ môi trường hội trường",
        "D": "Không đề cập môi trường khác"
      },
      "answer": "A"
    },
    {
      "question": "Thông tư 143/2023/TT-BQP quy định về nội dung gì?",
      "options": {
        "A": "Chế độ nghỉ phép của quân nhân",
        "B": "Xử lý kỷ luật trong Quân đội nhân dân Việt Nam",
        "C": "Tiêu chuẩn quân trang",
        "D": "Tổ chức huấn luyện chiến đấu"
      },
      "answer": "B"
    },
    {
      "question": "Đối tượng nào sau đây thuộc phạm vi áp dụng của Thông tư 143/2023/TT-BQP?",
      "options": {
        "A": "Chỉ sĩ quan",
        "B": "Chỉ hạ sĩ quan, binh sĩ",
        "C": "Sĩ quan, quân nhân chuyên nghiệp, hạ sĩ quan, binh sĩ và các đối tượng khác theo quy định",
        "D": "Chỉ quân nhân đã xuất ngũ"
      },
      "answer": "C"
    }
  ],
  "10": [
    {
      "question": "Phương châm Đại hội XIV của Đảng là:",
      "options": {
        "A": "Đoàn kết - Dân chủ - Kỷ cương - Đột phá - Phát triển",
        "B": "Đoàn kết - Dân chủ - Kỷ cương - Kiên định - Đột phá - Phát triển",
        "C": "Đoàn kết - Đổi mới - Sáng tạo - Quyết thắng",
        "D": "Dân chủ - Kỷ luật - Trách nhiệm - Phát triển"
      },
      "answer": "A"
    },
    {
      "question": "Theo nội dung được phổ biến, một nhóm quan hệ ứng xử được Bộ Quy tắc đề cập là:",
      "options": {
        "A": "Quân nhân với cấp trên, cấp dưới, đồng chí, đồng đội và Nhân dân",
        "B": "Chỉ quan hệ giữa quân nhân với cơ quan dân sự",
        "C": "Chỉ quan hệ trong gia đình",
        "D": "Chỉ quan hệ trong hội thao"
      },
      "answer": "A"
    },
    {
      "question": "Thông tư 143/2023/TT-BQP gồm:",
      "options": {
        "A": "3 chương, 20 điều",
        "B": "4 chương, 45 điều",
        "C": "5 chương, 59 điều",
        "D": "6 chương, 70 điều"
      },
      "answer": "C"
    },
    {
      "question": "Nghị quyết Đại hội XIV đặt yêu cầu bảo vệ Tổ quốc theo phương châm nào?",
      "options": {
        "A": "Chỉ bảo vệ khi có chiến tranh",
        "B": "Bảo vệ Tổ quốc từ sớm, từ xa",
        "C": "Chỉ tập trung bảo vệ biên giới đất liền",
        "D": "Tách quốc phòng khỏi phát triển kinh tế"
      },
      "answer": "B"
    },
    {
      "question": "Phương châm phòng, chống lụt bão gồm:",
      "options": {
        "A": "3 trước, 4 tại chỗ",
        "B": "4 trước, 3 tại chỗ",
        "C": "5 tại chỗ, 2 trước",
        "D": "Chỉ huy tập trung, bảo đảm từ trên"
      },
      "answer": "A"
    },
    {
      "question": "Nhiệm vụ tăng cường quốc phòng, an ninh và đẩy mạnh đối ngoại, hội nhập quốc tế được xác định là:",
      "options": {
        "A": "Trung tâm",
        "B": "Nền tảng",
        "C": "Then chốt",
        "D": "Trọng yếu, thường xuyên"
      },
      "answer": "D"
    },
    {
      "question": "Khi đăng tải, chia sẻ thông tin trên mạng xã hội, chiến sĩ cần lựa chọn cách làm nào?",
      "options": {
        "A": "Chia sẻ ngay mọi thông tin gây chú ý",
        "B": "Đăng hình ảnh, thông tin nội bộ tùy ý",
        "C": "Có trách nhiệm, đúng quy định, không làm lộ bí mật hoặc ảnh hưởng uy tín Quân đội",
        "D": "Dùng tài khoản ẩn danh để bình luận xúc phạm"
      },
      "answer": "C"
    },
    {
      "question": "Mục tiêu xây dựng Quân đội được Nghị quyết Đại hội Đảng bộ Quân đội XII nhấn mạnh là:",
      "options": {
        "A": "Cách mạng, chính quy, tinh nhuệ, hiện đại",
        "B": "Tinh gọn, nhẹ, chỉ chuyên trách chiến đấu",
        "C": "Hiện đại hóa riêng lực lượng kỹ thuật",
        "D": "Tập trung sản xuất, giảm nhiệm vụ huấn luyện"
      },
      "answer": "A"
    },
    {
      "question": "Đối tượng nào sau đây thuộc phạm vi áp dụng của Thông tư 143/2023/TT-BQP?",
      "options": {
        "A": "Chỉ sĩ quan",
        "B": "Chỉ hạ sĩ quan, binh sĩ",
        "C": "Sĩ quan, quân nhân chuyên nghiệp, hạ sĩ quan, binh sĩ và các đối tượng khác theo quy định",
        "D": "Chỉ quân nhân đã xuất ngũ"
      },
      "answer": "C"
    },
    {
      "question": "Theo thang điểm 10 kiểm tra nhận thức chính trị mức giỏi có số điểm:",
      "options": {
        "A": "Từ 5 đến dưới 6,6",
        "B": "Từ 6,6 đến dưới 8",
        "C": "Từ 8 đến 10",
        "D": "Dưới 5"
      },
      "answer": "C"
    }
  ]
};
