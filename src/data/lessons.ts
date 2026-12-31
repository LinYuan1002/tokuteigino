import type { Lesson } from '../types/tokutei';

export const LESSONS: Lesson[] = [
  // =========================================================================
  // LESSON 1: Safety — 5S & Basic Workshop Safety
  // =========================================================================
  {
    id: 'safety-01-5s-basic',
    category: 'safety',
    order: 1,
    titleVi: '5S & An toàn cơ bản trong xưởng cơ khí',
    titleJa: '5S活動と工場の基本安全',
    reading: 'ごえすかつどうとこうじょうのきほんあんぜん',
    estimatedMinutes: 15,
    summary:
      'Nắm vững ý nghĩa chuẩn xác của 5S tại nhà máy Nhật Bản, định luật Heinrich 1:29:300, quy tắc đi lại trong xưởng và phòng chống tai nạn trượt ngã, cháy nổ.',
    sections: [
      {
        heading: '1. Ý nghĩa chính xác của 5S (5S活動)',
        content:
          '5S là nền tảng cốt lõi của mọi nhà máy cơ khí tại Nhật Bản nhằm đảm bảo an toàn lao động (安全), nâng cao chất lượng (品質) và hiệu suất làm việc (生産性). Trong đề thi Tokutei, thí sinh thường bị bẫy nhầm giữa 整理 (Seiri) và 整頓 (Seiton).',
        table: {
          headers: ['Chữ S', 'Tiếng Nhật', 'Nghĩa cốt lõi', 'Ví dụ tại xưởng cơ khí'],
          rows: [
            ['S1', '整理 (せいり)', 'Sàng lọc: Phân biệt đồ cần và không cần, loại bỏ đồ không cần.', 'Bỏ mũi khoan gãy, dao mòn hết tuổi thọ, bản vẽ phiên bản cũ.'],
            ['S2', '整頓 (せいとん)', 'Sắp xếp: Đặt đồ cần dùng đúng chỗ, có dán nhãn để ai cũng tìm thấy ngay.', 'Treo cờ-lê lên bảng hình bóng (姿置き), kẻ vạch vị trí pallet.'],
            ['S3', '清掃 (せいそう)', 'Sạch sẽ: Vệ sinh kết hợp kiểm tra bất thường của máy móc (清掃は点検).', 'Quét phoi, lau dầu rò rỉ trên sàn để phát hiện sớm rò ống dầu.'],
            ['S4', '清潔 (せいけつ)', 'Săn sóc: Duy trì liên tục trạng thái tốt của 3S đầu tiên.', 'Lập lịch trực nhật 5S và bảng kiểm tra hàng tuần.'],
            ['S5', '躾 (しつけ)', 'Sẵn sàng (Kỷ luật): Hình thành thói quen tự giác tuân thủ mọi nội quy.', 'Luôn đeo kính bảo hộ, chỉ tay hô xác nhận (指差呼称) không cần nhắc.'],
          ],
        },
        tip: 'Mẹo nhớ thi: 整理 = Vứt bỏ (捨てる); 整頓 = Đặt đúng chỗ dễ lấy (決められた場所に戻す); 清掃 = Vệ sinh kiêm kiểm tra máy.',
      },
      {
        heading: '2. Định luật Heinrich (ハインリッヒの法則) & Hiyari-hatto',
        content:
          'Định luật Heinrich (1 : 29 : 300) chỉ ra rằng đằng sau 1 vụ tai nạn lao động nghiêm trọng (重大災害) luôn tồn tại 29 vụ tai nạn nhẹ (軽微な災害) và 300 sự cố suýt xảy ra tai nạn (ヒヤリハット — những tình huống giật mình hú vía nhưng may mắn chưa bị thương).',
        keyPoints: [
          'Báo cáo và chia sẻ ngay các tình huống ヒヤリハット giúp triệt tiêu nguy cơ trước khi tai nạn thật xảy ra.',
          'Tai nạn trượt ngã (転倒 — てんとう) do sàn dính dầu cắt gọt hoặc vướng dây điện là loại tai nạn phổ biến nhất trong xưởng.',
          'Luôn đi đúng lối đi dành cho người đi bộ (安全通路 — màu xanh lá), dừng lại và chỉ tay hô xác nhận "左右よし！" (Trái phải an toàn!) tại các ngã tư có xe nâng.',
        ],
        warning:
          'Giẻ lau thấm dầu cắt gọt hoặc dung môi (油付きウエス) KHÔNG được vứt lẫn vào rác thường mà phải bỏ vào thùng kim loại có nắp đậy kín để phòng tự bốc cháy (自然発火).',
      },
      {
        heading: '3. Phân biệt màu sắc an toàn (安全色彩 — JIS Z 9103)',
        content:
          'Nhà máy Nhật Bản quy định màu sắc rất nghiêm ngặt để công nhân nhận diện trạng thái nguy hiểm ngay lập tức mà không cần đọc nhiều chữ.',
        table: {
          headers: ['Màu sắc', 'Tiếng Nhật', 'Ý nghĩa chuẩn JIS', 'Ứng dụng thực tế'],
          rows: [
            ['Đỏ', '赤 (あか)', 'Cấm, dừng khẩn cấp, thiết bị chữa cháy', 'Nút dừng khẩn cấp (非常停止), bình chữa cháy, thùng hàng NG.'],
            ['Vàng / Vàng-Đen', '黄 (き)', 'Cảnh báo nguy hiểm, chú ý va chạm', 'Thanh chắn cẩu trục, bậc thang, khu vực đầu máy di chuyển.'],
            ['Xanh lá', '緑 (みどり)', 'An toàn, lối thoát hiểm, cứu thương', 'Lối đi an toàn (安全通路), biển lối thoát hiểm, tủ sơ cứu.'],
            ['Xanh dương', '青 (あお)', 'Bắt buộc thực hiện, chỉ thị an toàn', 'Biển bắt buộc đeo kính bảo hộ, mũ bảo hộ, nút tai chống ồn.'],
          ],
        },
      },
    ],
    quickCheck: [
      {
        question: 'Trong 5S, hành động phân loại đồ cần thiết và vứt bỏ đồ không cần thiết là chữ S nào?',
        options: ['整頓 (Seiton)', '整理 (Seiri)', '清掃 (Seisou)', '清潔 (Seiketsu)'],
        correctIndex: 1,
        explanation: '整理 (Seiri - Sàng lọc) là loại bỏ những thứ không cần thiết khỏi nơi làm việc.',
      },
      {
        question: 'Theo định luật Heinrich (1 : 29 : 300), con số 300 đại diện cho điều gì?',
        options: [
          '300 ngày làm việc an toàn liên tiếp',
          '300 sự cố suýt xảy ra tai nạn (ヒヤリハット)',
          '300 quy tắc an toàn trong nhà máy',
          '300 lần kiểm tra máy mỗi năm',
        ],
        correctIndex: 1,
        explanation: '1 tai nạn nặng : 29 tai nạn nhẹ : 300 sự cố suýt xảy ra (ヒヤリハット).',
      },
    ],
  },

  // =========================================================================
  // LESSON 2: Safety — KYT, PPE, Rotating Machines & LOTO
  // =========================================================================
  {
    id: 'safety-02-kyt-ppe-loto',
    category: 'safety',
    order: 2,
    titleVi: 'KYT, Đồ bảo hộ PPE, Quy tắc máy quay & LOTO',
    titleJa: 'KYT・保護具・回転機械の安全とLOTO',
    reading: 'けいわいてぃー・ほごぐ・かいてんきかいのあんぜんとろと',
    estimatedMinutes: 18,
    summary:
      'Hiểu rõ phương pháp dự đoán nguy hiểm KYT 4 vòng, trang bị bảo hộ chuẩn (PPE), quy tắc sống còn "Cấm găng tay vải với máy quay" và khóa nguồn an toàn LOTO.',
    sections: [
      {
        heading: '1. Huấn luyện dự đoán nguy hiểm KYT (危険予知訓練)',
        content:
          'KYT (Kiken Yochi Training) là hoạt động cả nhóm cùng xem tranh minh họa hoặc hiện trường thực tế trước khi làm việc để dự đoán trước "mối nguy hiểm nào đang ẩn giấu?" và thống nhất biện pháp phòng tránh.',
        keyPoints: [
          'Vòng 1 (現状把握 — Nắm hiện trạng): Tìm ra tất cả mối nguy hiểm tiềm ẩn ("Nếu làm X thì sẽ bị Y").',
          'Vòng 2 (本質追求 — Tìm trọng tâm): Chọn ra 1–2 mối nguy hiểm nghiêm trọng nhất (đánh dấu ◎).',
          'Vòng 3 (対策樹立 — Lập đối sách): Đưa ra biện pháp cụ thể, khả thi để loại bỏ nguy hiểm.',
          'Vòng 4 (目標設定 — Đặt mục tiêu hành động): Thống nhất khẩu hiệu hành động ngắn gọn và cùng hô Chỉ tay xác nhận (指差呼称).',
        ],
      },
      {
        heading: '2. Quy tắc SỐNG CÒN với máy quay (回転機械の安全)',
        content:
          'Trong ngành gia công cơ khí, tai nạn bị cuốn vào trục quay (巻き込まれ災害 — まきこまれさいがい) là nguyên nhân hàng đầu gây đứt ngón tay, gãy tay và tử vong.',
        warning:
          'TUYỆT ĐỐI CẤM ĐEO GĂNG TAY VẢI / GĂNG TAY LEN (軍手 — ぐんて) khi vận hành máy tiện (旋盤), máy khoan (ボール盤), máy phay (フライス盤), máy mài (研削盤)! Sợi vải rất dễ bị mũi khoan, phôi hoặc mâm cặp cuốn chặt và kéo cả bàn tay vào máy.',
        keyPoints: [
          'Trang phục bảo hộ (作業服): Cài kín cúc cổ tay áo, không mặc áo rộng thùng thình, không đeo khăn cổ, đồng hồ, nhẫn.',
          'Đồ bảo hộ bắt buộc (PPE): Kính bảo hộ (保護めがね — chống phoi nóng và dầu cắt), giày bảo hộ mũi thép (安全靴 — không đạp gót), mũ bảo hộ (ヘルメット — cài quai cằm khi có cẩu trục), nút tai chống ồn (耳栓 — khu vực tiếng ồn ≥ 85 dB).',
          'Máy tiện: Rút chìa khóa mâm cặp (チャックハンドル) ngay sau khi kẹp phôi; chỉ gỡ phoi bằng móc (フック) khi máy đã dừng hẳn.',
          'Máy khoan: Luôn kẹp phôi bằng ê-tô (バイス), tuyệt đối không giữ phôi mỏng bằng tay không để tránh phôi quay tít (共回り).',
        ],
      },
      {
        heading: '3. Khóa nguồn an toàn LOTO (ロックアウト・タグアウト)',
        content:
          'Khi cần đưa tay hoặc cơ thể vào bên trong máy CNC, máy ép, băng tải để sửa chữa, vệ sinh hay thay dao, việc chỉ bấm nút dừng thường là KHÔNG ĐỦ an toàn vì người khác có thể bấm chạy lại.',
        table: {
          headers: ['Bước LOTO', 'Tiếng Nhật', 'Thao tác bắt buộc'],
          rows: [
            ['1. Ngắt nguồn', 'エネルギー遮断', 'Tắt công tắc nguồn chính (主電源) và khóa van khí nén/thủy lực.'],
            ['2. Lockout', 'ロックアウト（施錠）', 'Khóa công tắc nguồn bằng ổ khóa cá nhân (chìa khóa do chính người sửa giữ).'],
            ['3. Tagout', 'タグアウト（表示）', 'Treo thẻ cảnh báo "Đang bảo trì — Cấm đóng điện" có ghi rõ họ tên.'],
            ['4. Kiểm tra 0 năng lượng', '残圧・動作確認', 'Bấm thử nút khởi động để chắc chắn máy không chạy và xả hết áp suất dư.'],
          ],
        },
        tip: 'Câu hỏi thi rất hay gặp: Khi phát hiện bất thường trên máy đang chạy, thứ tự chuẩn là ① Bấm nút dừng khẩn cấp (非常停止) → ② Báo cấp trên (上司に報告) → ③ Chờ chỉ thị.',
      },
    ],
    quickCheck: [
      {
        question: 'Tại sao nghiêm cấm đeo găng tay vải (軍手) khi vận hành máy khoan bàn và máy tiện?',
        options: [
          'Vì găng tay vải dễ bị bẩn dầu cắt gọt',
          'Vì găng tay vải dễ bị cuốn vào trục/dao đang quay gây tai nạn 巻き込まれ',
          'Vì găng tay vải làm giảm tốc độ cắt của máy',
          'Vì găng tay vải quá đắt tiền',
        ],
        correctIndex: 1,
        explanation: 'Sợi vải rất dễ mắc vào mũi khoan hoặc phôi quay, kéo cả bàn tay vào máy (巻き込まれ災害).',
      },
      {
        question: 'Trước khi chui vào bên trong máy CNC sửa chữa, biện pháp nào đảm bảo người khác không bật điện nhầm?',
        options: [
          'Nhờ bạn đứng cạnh canh giúp',
          'Chỉ cần mở cửa máy',
          'Ngắt nguồn chính, khóa ổ khóa cá nhân (Lockout) và treo thẻ tên (Tagout)',
          'Dán tờ giấy nhớ lên màn hình điều khiển',
        ],
        correctIndex: 2,
        explanation: 'LOTO (Lockout + Tagout) là quy chuẩn bắt buộc để ngăn khởi động ngoài ý muốn.',
      },
    ],
  },

  // =========================================================================
  // LESSON 3: Drawing — JIS Third-Angle Projection & Line Types
  // =========================================================================
  {
    id: 'drawing-01-jis-projection-lines',
    category: 'drawing',
    order: 3,
    titleVi: 'Đọc bản vẽ JIS: Hình chiếu góc thứ 3 & Các loại đường nét',
    titleJa: 'JIS製図：第三角法と線の種類',
    reading: 'じすせいず：だいさんかくほうとせんのしゅるい',
    estimatedMinutes: 16,
    summary:
      'Làm chủ phương pháp chiếu góc thứ ba (第三角法) chuẩn JIS B 0001, cách nhận diện 6 loại đường nét cơ bản và các ký hiệu kích thước Ø, R, C, M, t.',
    sections: [
      {
        heading: '1. Hình chiếu góc thứ ba (第三角法 — だいさんかくほう)',
        content:
          'Bản vẽ kỹ thuật cơ khí Nhật Bản (JIS) sử dụng hình chiếu góc thứ 3 (第三角法). Nguyên tắc cực kỳ trực quan: lấy Hình chiếu đứng (正面図 — しょうめんず) làm trung tâm; nhìn vật thể từ hướng nào thì vẽ hình chiếu đặt ngay ở phía đó.',
        table: {
          headers: ['Vị trí so với 正面図', 'Tên hình chiếu (Tiếng Nhật)', 'Tên Tiếng Việt', 'Hướng nhìn'],
          rows: [
            ['Trung tâm', '正面図 (しょうめんず)', 'Hình chiếu đứng', 'Nhìn thẳng từ mặt trước (thể hiện rõ nhất hình dáng)'],
            ['Phía trên', '平面図 (へいめんず)', 'Hình chiếu bằng', 'Nhìn thẳng từ trên xuống'],
            ['Bên phải', '右側面図 (みぎそくめんず)', 'Hình chiếu cạnh phải', 'Nhìn từ phía bên phải vào'],
            ['Bên trái', '左側面図 (ひだりそくめんず)', 'Hình chiếu cạnh trái', 'Nhìn từ phía bên trái vào'],
            ['Phía dưới', '下面図 (かめんず)', 'Hình chiếu từ dưới', 'Nhìn từ phía dưới lên'],
          ],
        },
        tip: 'Ký hiệu góc thứ 3 ở khung tên bản vẽ (表題欄): Hình tròn đồng tâm nằm BÊN TRÁI, hình thang cân (đáy nhỏ hướng về phía hình tròn) nằm BÊN PHẢI.',
      },
      {
        heading: '2. Các loại đường nét chuẩn JIS (線の種類と用途)',
        content:
          'Mỗi loại đường nét trên bản vẽ mang một ý nghĩa riêng biệt. Nhận diện sai đường nét sẽ dẫn đến gia công nhầm kích thước hoặc hiểu sai kết cấu lỗ bên trong.',
        table: {
          headers: ['Loại nét', 'Tiếng Nhật', 'Công dụng chính'],
          rows: [
            ['Nét liền đậm', '太い実線 (ふといじっせん)', 'Đường bao thấy (外形線 — がいけいせん) của chi tiết.'],
            ['Nét liền mảnh', '細い実線 (ほそいじっせん)', 'Đường kích thước (寸法線), đường gióng (寸法補助線), gạch mặt cắt (ハッチング).'],
            ['Nét đứt', '破線 (はせん)', 'Đường khuất (かくれ線) — biểu diễn lỗ, rãnh ẩn bên trong.'],
            ['Nét chấm gạch mảnh', '細い一点鎖線', 'Đường tâm đường tròn, trục đối xứng (中心線 — ちゅうしんせん).'],
            ['Nét hai chấm gạch mảnh', '細い二点鎖線', 'Đường tưởng tượng (想像線 — vị trí chuyển động của chi tiết).'],
          ],
        },
      },
      {
        heading: '3. Ký hiệu kích thước thường gặp trên bản vẽ cơ khí',
        content:
          'Đơn vị kích thước mặc định trên bản vẽ cơ khí Nhật Bản là milimet (mm) nên không ghi chữ "mm" sau các con số.',
        keyPoints: [
          'Ø (ファイ — Phi): Đường kính đường tròn hoặc trụ (ví dụ: Ø20 = đường kính 20mm).',
          'R (アール): Bán kính cung tròn hoặc bo góc (ví dụ: R5 = bán kính 5mm).',
          'C (シー): Vát mép góc 45° (ví dụ: C2 = vát mép 2mm × 45°).',
          't (ティー): Độ dày của tấm kim loại (ví dụ: t=3.2 = tấm dày 3.2mm).',
          'M (エム): Ren hệ mét (ví dụ: M10×1.5 = ren ngoài/trong đường kính danh nghĩa 10mm, bước ren 1.5mm).',
          '□ (かく): Tiết diện hình vuông (ví dụ: □20 = hình vuông cạnh 20×20mm).',
        ],
        warning:
          'Đừng nhầm C2 (vát phẳng 2mm góc 45°) với R2 (bo tròn cung bán kính 2mm)! Đây là câu hỏi xuất hiện rất thường xuyên trong đề thi Tokutei.',
      },
    ],
    quickCheck: [
      {
        question: 'Theo chuẩn JIS 第三角法, hình chiếu nhìn từ trên xuống (平面図) được vẽ ở vị trí nào so với hình chiếu đứng (正面図)?',
        options: ['Bên dưới', 'Bên trên', 'Bên phải', 'Bên trái'],
        correctIndex: 1,
        explanation: 'Trong hình chiếu góc thứ 3, nhìn từ trên xuống thì đặt hình chiếu bằng (平面図) ở PHÍA TRÊN hình chiếu đứng.',
      },
      {
        question: 'Đường tâm đường tròn (中心線) được biểu diễn bằng loại nét nào?',
        options: ['Nét liền đậm (太い実線)', 'Nét đứt (破線)', 'Nét chấm gạch mảnh (細い一点鎖線)', 'Nét lượn sóng'],
        correctIndex: 2,
        explanation: 'Đường tâm (中心線) luôn dùng nét chấm gạch đơn mảnh (細い一点鎖線).',
      },
    ],
  },

  // =========================================================================
  // LESSON 4: Drawing — Dimensional Tolerance, Fits, Roughness & GD&T
  // =========================================================================
  {
    id: 'drawing-02-tolerance-roughness-gdt',
    category: 'drawing',
    order: 4,
    titleVi: 'Dung sai kích thước, Lắp ghép H7/g6, Độ nhám Ra & Dung sai hình học',
    titleJa: '寸法公差・はめあい・表面粗さ・幾何公差',
    reading: 'すんぽうこうさ・はめあい・ひょうめんあらさ・きかこうさ',
    estimatedMinutes: 20,
    summary:
      'Tính toán chính xác giới hạn kích thước trên/dưới, phân biệt 3 chế độ lắp ghép (H7/g6, H7/js6, H7/p6), đọc giá trị độ nhám bề mặt Ra và các ký hiệu dung sai hình học GD&T.',
    sections: [
      {
        heading: '1. Dung sai kích thước (寸法公差 — すんぽうこうさ)',
        content:
          'Trong gia công cơ khí không thể tạo ra kích thước tuyệt đối chính xác 100%, vì vậy bản vẽ quy định một khoảng sai lệch cho phép gọi là dung sai kích thước.',
        keyPoints: [
          'Ví dụ: 50 +0.03 / -0.01 → Kích thước lớn nhất (最大許容寸法) = 50.03 mm; Kích thước nhỏ nhất (最小許容寸法) = 49.99 mm.',
          'Độ rộng dung sai (寸法公差) = Kích thước lớn nhất − Kích thước nhỏ nhất = 50.03 − 49.99 = 0.04 mm.',
          'Những kích thước không ghi dung sai riêng sẽ áp dụng Dung sai chung (普通公差 — JIS B 0405) ghi ở khung tên bản vẽ.',
        ],
      },
      {
        heading: '2. Chế độ lắp ghép (はめあい — JIS B 0401)',
        content:
          'Khi lắp một trục (軸) vào một lỗ (穴), người ta dùng ký hiệu chữ cái + cấp chính xác (ví dụ Ø20 H7/g6). Quy tắc bất di bất dịch: CHỮ IN HOA là LỖ (穴), chữ thường là TRỤC (軸).',
        table: {
          headers: ['Loại lắp ghép', 'Tiếng Nhật', 'Ví dụ điển hình', 'Đặc điểm vật lý'],
          rows: [
            ['Lắp lỏng', 'すきまばめ', 'H7/g6, H7/f7', 'Lỗ luôn lớn hơn trục → có khe hở (すきま), trục xoay hoặc trượt nhẹ nhàng.'],
            ['Lắp trung gian', '中間ばめ', 'H7/js6, H7/k6', 'Tùy kích thước thực tế có thể hơi lỏng hoặc hơi chặt → dùng cho định vị chính xác.'],
            ['Lắp chặt (lắp dôi)', 'しまりばめ', 'H7/p6, H7/s6', 'Trục luôn lớn hơn lỗ → có độ dôi (しめしろ), phải ép thủy lực hoặc lắp nóng.'],
          ],
        },
        tip: 'Mẹo nhớ cực nhanh: Lỗ chuẩn H7 đứng yên; trục chữ cái đầu bảng (a..h) → lắp LỎNG; giữa (j..n) → TRUNG GIAN; cuối (p..z) → lắp CHẶT.',
      },
      {
        heading: '3. Độ nhám bề mặt (表面粗さ — Ra) & Dung sai hình học (幾何公差)',
        content:
          'Độ nhám bề mặt thường biểu thị bằng Ra (算術平均粗さ — đơn vị µm). Giá trị Ra càng NHỎ thì bề mặt càng MỊN và chi phí gia công càng cao.',
        table: {
          headers: ['Ký hiệu', 'Tên Tiếng Nhật', 'Nghĩa Tiếng Việt', 'Ý nghĩa kỹ thuật'],
          rows: [
            ['Ra 12.5 ~ 6.3', '粗加工〜中仕上げ', 'Gia công thô / bán tinh', 'Bề mặt không lắp ghép, tiện/phay thông thường.'],
            ['Ra 3.2 ~ 1.6', '仕上げ加工', 'Gia công tinh', 'Bề mặt lắp ghép tiêu chuẩn, mặt tựa bu-lông.'],
            ['Ra 0.8 ~ 0.2', '精密仕上げ（研削）', 'Gia công mài tinh', 'Bề mặt trục trượt, cổ trục lắp vòng bi.'],
            ['◯', '真円度 (しんえんど)', 'Độ tròn', 'Mức độ tròn đều của mặt cắt trụ.'],
            ['∥', '平行度 (へいこうど)', 'Độ song song', 'Độ song song của mặt/trục so với chuẩn (データム).'],
            ['⊥', '直角度 (ちょっかくど)', 'Độ vuông góc', 'Độ vuông góc 90° so với mặt chuẩn (データム).'],
            ['◎', '同軸度 (どうじくど)', 'Độ đồng trục', 'Hai trục hình trụ có cùng đường tâm hay không.'],
            ['↗', '円周振れ (ふれ)', 'Độ đảo hướng kính', 'Độ lắc của trục khi xoay quanh tâm chuẩn.'],
          ],
        },
        warning:
          'Ký hiệu mũi tên tam giác có dấu vòng tròn (○) trên ký hiệu nhám nghĩa là "Không được cắt gọt bỏ vật liệu" (除去加工をしない — giữ nguyên bề mặt đúc/cán).',
      },
    ],
    quickCheck: [
      {
        question: 'Với kích thước bản vẽ 40 ± 0.05 mm, độ rộng dung sai (寸法公差) là bao nhiêu?',
        options: ['0.05 mm', '0.10 mm', '39.95 mm', '40.05 mm'],
        correctIndex: 1,
        explanation: 'Giới hạn từ 39.95 đến 40.05 mm → độ rộng dung sai = 40.05 − 39.95 = 0.10 mm.',
      },
      {
        question: 'Ký hiệu lắp ghép H7/g6 thuộc kiểu lắp ghép nào?',
        options: ['Lắp chặt (しまりばめ)', 'Lắp lỏng (すきまばめ)', 'Lắp trung gian (中間ばめ)', 'Không lắp được'],
        correctIndex: 1,
        explanation: 'Lỗ H7 lắp với trục g6 luôn tạo khe hở dương → lắp lỏng (すきまばめ).',
      },
      {
        question: 'Ký hiệu dung sai hình học "⊥" biểu thị chỉ tiêu nào?',
        options: ['Độ song song (平行度)', 'Độ phẳng (平面度)', 'Độ vuông góc (直角度)', 'Độ tròn (真円度)'],
        correctIndex: 2,
        explanation: 'Ký hiệu ⊥ là 直角度 (độ vuông góc), ∥ là 平行度 (độ song song).',
      },
    ],
  },

  // =========================================================================
  // LESSON 5: Measuring — Vernier Caliper (Nogisu)
  // =========================================================================
  {
    id: 'measuring-01-vernier-caliper',
    category: 'measuring',
    order: 5,
    titleVi: 'Thước cặp (ノギス): Cấu tạo & Cách đọc du xích 0.05mm / 0.02mm',
    titleJa: 'ノギスの構造と読み方（0.05mm / 0.02mm）',
    reading: 'のぎすのこうぞうとよみかた',
    estimatedMinutes: 16,
    summary:
      'Nắm vững cấu tạo 4 chức năng đo của thước cặp (ノギス), công thức đọc chính xác du xích 0.05mm và 0.02mm không bị sai số thị sai, và cách bảo quản chuẩn nhà máy Nhật.',
    sections: [
      {
        heading: '1. Cấu tạo & 4 chức năng đo của thước cặp (ノギス)',
        content:
          'Thước cặp (ノギス — Vernier Caliper) là dụng cụ đo phổ biến nhất trong xưởng cơ khí nhờ tính đa năng và thao tác nhanh. Thước cặp tiêu chuẩn (M形ノギス) đo được đúng 4 loại kích thước.',
        table: {
          headers: ['Chức năng đo', 'Tiếng Nhật', 'Bộ phận sử dụng trên thước'],
          rows: [
            ['Đo ngoài (đường kính trục, chiều rộng)', '外側測定 (外径)', 'Mỏ đo ngoài (外側用ジョウ — cặp mỏ lớn phía dưới).'],
            ['Đo trong (đường kính lỗ, độ rộng rãnh)', '内側測定 (内径)', 'Mỏ đo trong (内側用くちばし — cặp mỏ nhỏ phía trên).'],
            ['Đo độ sâu (lỗ bít, rãnh sâu)', '深さ測定', 'Thanh đo sâu (デプスバー) thò ra ở đuôi thước.'],
            ['Đo chiều cao bậc', '段差測定', 'Mặt đầu bậc (段差測定面) ở đầu mỏ đo trong.'],
          ],
        },
      },
      {
        heading: '2. Cách đọc thước cặp du xích 0.05mm và 0.02mm',
        content:
          'Nguyên lý đọc thước cặp gồm 2 bước: ① Đọc phần nguyên (mm) trên thước chính (本尺 — ほんしゃく) ngay bên TRÁI vạch 0 của du xích (バーニヤ); ② Tìm vạch trên du xích trùng thẳng hàng nhất với một vạch bất kỳ trên thước chính để đọc phần thập phân.',
        keyPoints: [
          'Loại 0.05 mm (phổ biến nhất ở Nhật): Du xích chia 20 khoảng bằng nhau (dài 19mm hoặc 39mm). Các số 0, 1, 2...9 tương ứng 0.00, 0.10, 0.20...0.90 mm; mỗi vạch nhỏ ở giữa là +0.05 mm.',
          'Ví dụ 0.05 mm: Vạch 0 du xích qua 23 mm thước chính; vạch giữa số 6 và số 7 trùng thẳng hàng → 23 + 0.65 = 23.65 mm.',
          'Loại 0.02 mm: Du xích chia 50 khoảng (dài 49mm). Giữa hai số liên tiếp có 5 khoảng nhỏ, mỗi vạch nhỏ = 0.02 mm (0.02, 0.04, 0.06, 0.08).',
          'Ví dụ 0.02 mm: Vạch 0 du xích qua 15 mm; vạch nhỏ thứ 2 sau số 3 trùng thẳng hàng → 15 + 0.34 = 15.34 mm.',
        ],
        tip: 'Khi đọc mắt phải nhìn THẲNG GÓC (真上から見る) vào vạch chia để tránh sai số thị sai (視差 — しさ).',
      },
      {
        heading: '3. Lưu ý an toàn & bảo quản thước cặp',
        content:
          'Thước cặp là dụng cụ chính xác cao, chỉ cần một va đập nhỏ hoặc kẹp mạnh tay cũng làm cong mỏ đo gây sai số toàn bộ lô sản phẩm.',
        keyPoints: [
          'Trước khi đo: Lau sạch phoi/dầu trên mặt đo và khép mỏ kiểm tra điểm 0 (零点確認 — xem có lọt ánh sáng khe hở không).',
          'Khi đo ngoài: Đưa chi tiết vào SÂU sát gốc mỏ đo (không kẹp ở đầu chót mỏ), tác dụng lực đo vừa phải.',
          'Khi đo lỗ (đo trong): Đưa mỏ vào vuông góc với trục lỗ và tìm giá trị LỚN NHẤT.',
          'Sau khi dùng: Lau sạch, bôi lớp dầu chống gỉ mỏng, để hở mỏ đo một chút (không ép chặt) rồi cất vào hộp.',
        ],
        warning:
          'TUYỆT ĐỐI KHÔNG dùng thước cặp đo phôi khi máy đang quay (phá hỏng thước và gây tai nạn), không dùng mỏ thước cặp làm mũi vạch dấu (けがき)!',
      },
    ],
    quickCheck: [
      {
        question: 'Thước cặp 0.05mm có vạch 0 du xích nằm qua 18mm thước chính, vạch nhỏ nằm giữa số 2 và số 3 trùng khớp với thước chính. Kết quả là bao nhiêu?',
        options: ['18.20 mm', '18.25 mm', '18.30 mm', '18.025 mm'],
        correctIndex: 1,
        explanation: 'Số 2 là 0.20mm, vạch giữa số 2 và số 3 là 0.25mm → 18 + 0.25 = 18.25 mm.',
      },
      {
        question: 'Khi đo đường kính ngoài của trục bằng thước cặp, vị trí đặt trục đúng là ở đâu?',
        options: [
          'Ở sát đầu nhọn ngoài cùng của mỏ đo',
          'Sâu sát vào phần gốc của mỏ đo và vuông góc với trục',
          'Đặt nghiêng 45 độ để dễ nhìn vạch',
          'Kẹp thật mạnh hết sức để trục không trượt',
        ],
        correctIndex: 1,
        explanation: 'Đặt sâu gần gốc mỏ đo giúp giảm sai số do độ rơ (nguyên lý Abbe) và giữ thước vuông góc với chi tiết.',
      },
    ],
  },

  // =========================================================================
  // LESSON 6: Measuring — Micrometer, Dial Gauge & Limit Gauges
  // =========================================================================
  {
    id: 'measuring-02-micrometer-dial-gauge',
    category: 'measuring',
    order: 6,
    titleVi: 'Panme (マイクロメータ 0.01mm), Đồng hồ so & Dưỡng kiểm',
    titleJa: 'マイクロメータ・ダイヤルゲージ・限界ゲージ',
    reading: 'まいくろめーた・だいやるげーじ・げんかいげーじ',
    estimatedMinutes: 18,
    summary:
      'Đọc thành thạo panme 0.01mm (không nhầm vạch 0.5mm), hiểu công dụng núm cóc trượt ratchet stop, đồng hồ so kiểm tra độ đảo và nguyên lý Go/No-Go của dưỡng kiểm giới hạn.',
    sections: [
      {
        heading: '1. Panme đo ngoài (外側マイクロメータ — 0.01mm)',
        content:
          'Khi dung sai bản vẽ chặt hơn ±0.05mm (ví dụ ±0.02mm), thước cặp không đủ chính xác mà bắt buộc phải dùng Panme (マイクロメータ) với độ chia nhỏ nhất 0.01mm (10 µm).',
        keyPoints: [
          'Cấu tạo chính: Khung chữ U có miếng cách nhiệt (防熱板 — chống giãn nở do nhiệt tay), đe cố định (アンビル), trục đo (スピンドル), ống cố định (スリーブ), ống xoay (シンブル), núm giới hạn lực (ラチェットストップ).',
          'Nguyên lý bước ren: Xoay ống đo 1 vòng = trục đo tiến 0.5 mm. Vòng ống xoay chia 50 vạch → 1 vạch = 0.01 mm.',
          'Cách đọc: Trên ống cố định (スリーブ), vạch phía TRÊN cách nhau 1.0 mm, vạch phía DƯỚI nằm giữa là +0.5 mm. Cộng thêm số vạch trên ống xoay (× 0.01 mm).',
          'Ví dụ: Thấy vạch 7 mm ở trên VÀ thấy thêm vạch 0.5 mm ở dưới, đường chuẩn trùng vạch 28 trên ống xoay → 7 + 0.5 + 0.28 = 7.78 mm.',
        ],
        warning:
          'LỖI HAY MẮC NHẤT KHI ĐỌC PANME: Quên cộng vạch 0.5 mm ở hàng dưới (ví dụ đọc 7.28 thay vì 7.78)! Và luôn xoay ラチェットストップ nghe 2–3 tiếng "tách" để giữ lực đo không đổi.',
      },
      {
        heading: '2. Đồng hồ so (ダイヤルゲージ) & Dưỡng kiểm giới hạn (限界ゲージ)',
        content:
          'Ngoài đo kích thước tuyệt đối, xưởng cơ khí Nhật sử dụng rộng rãi đồng hồ so để đo so sánh/độ đảo và dưỡng kiểm giới hạn để kiểm tra nhanh hàng loạt.',
        table: {
          headers: ['Dụng cụ', 'Tiếng Nhật', 'Công dụng cốt lõi', 'Lưu ý quan trọng khi dùng'],
          rows: [
            ['Đồng hồ so', 'ダイヤルゲージ', 'Đo độ đảo trục (振れ), độ phẳng, độ song song ê-tô.', 'Gắn chặt lên đế từ, đặt đầu đo vuông góc với bề mặt, cho kim có độ nén ban đầu (1–2mm).'],
            ['Dưỡng nút giới hạn', '限界プラグゲージ', 'Kiểm tra nhanh đường kính LỖ sản xuất hàng loạt.', 'Đạt (合格) khi: Đầu 通り (GO) LỌT nhẹ nhàng & đầu 止まり (NO-GO) KHÔNG LỌT.'],
            ['Dưỡng hàm giới hạn', '限界はさみゲージ', 'Kiểm tra nhanh đường kính TRỤC sản xuất hàng loạt.', 'Đạt (合格) khi: Trục lọt qua khe 通り (GO) và kẹt lại ở khe 止まり (NO-GO).'],
            ['Thước lá khe hở', 'すきまゲージ', 'Đo khe hở nhỏ giữa 2 chi tiết lắp ghép.', 'Không bẻ cong lá thép mỏng, lau sạch dầu sau khi đo.'],
          ],
        },
        tip: 'Với Panme dải 25–50mm, 50–75mm..., trước khi đo phải dùng thanh chuẩn kiểm (基準棒 — きじゅんぼう) để kiểm tra điểm 0 (零点確認).',
      },
    ],
    quickCheck: [
      {
        question: 'Trên panme 0–25mm, ống cố định hiện rõ vạch 12mm ở trên và vạch 0.5mm ở dưới; ống xoay chỉ vạch 15. Kết quả đo là bao nhiêu?',
        options: ['12.15 mm', '12.65 mm', '12.515 mm', '13.15 mm'],
        correctIndex: 1,
        explanation: '12.0 + 0.5 + 0.15 = 12.65 mm.',
      },
      {
        question: 'Khi kiểm tra lỗ bằng dưỡng nút giới hạn (限界プラグゲージ), nếu CẢ HAI ĐẦU 通り và 止まり đều lọt vào lỗ thì sản phẩm đó như thế nào?',
        options: [
          'Đạt chuẩn tuyệt đối (合格)',
          'Hàng lỗi NG — Lỗ bị khoan/doa quá RỘNG so với dung sai',
          'Hàng lỗi NG — Lỗ bị quá NHỎ so với dung sai',
          'Có thể sửa lại bằng cách mài thêm',
        ],
        correctIndex: 1,
        explanation: 'Đầu 止まり (NO-GO) có đường kính bằng giới hạn trên mà vẫn lọt vào nghĩa là lỗ đã vượt quá kích thước lớn nhất cho phép (hàng NG, không sửa được).',
      },
    ],
  },

  // =========================================================================
  // LESSON 7: Machining — Conventional Machine Tools
  // =========================================================================
  {
    id: 'machining-01-machine-tools',
    category: 'machining',
    order: 7,
    titleVi: 'Máy tiện (旋盤), Máy phay (フライス盤), Máy khoan & Máy mài',
    titleJa: '旋盤・フライス盤・ボール盤・研削盤',
    reading: 'せんばん・ふらいすばん・ぼーるばん・けんさくばん',
    estimatedMinutes: 18,
    summary:
      'Phân biệt nguyên lý cắt gọt của 4 dòng máy công cụ nền tảng, các loại dao cắt chính, phay thuận vs phay nghịch, hiện tượng lẹo dao và quy định chạy thử máy mài.',
    sections: [
      {
        heading: '1. So sánh 4 loại máy công cụ cơ bản (工作機械)',
        content:
          'Đề thi Tokutei thường kiểm tra sự khác biệt giữa bộ phận quay (主運動) và chuyển động tiến dao (送り運動) của từng loại máy.',
        table: {
          headers: ['Máy công cụ', 'Tiếng Nhật', 'Bộ phận quay', 'Dao cắt chính', 'Gia công điển hình'],
          rows: [
            ['Máy tiện', '旋盤 (せんばん)', 'Phôi quay (工作物)', 'Dao tiện (バイト)', 'Trục tròn, mặt đầu, lỗ tròn, cắt ren ngoài/trong, cắt đứt.'],
            ['Máy phay', 'フライス盤', 'Dao quay (工具)', 'Dao phay mặt (フェイスミル), dao phay ngón (エンドミル)', 'Mặt phẳng, rãnh then, bậc, biên dạng phức tạp.'],
            ['Máy khoan', 'ボール盤', 'Dao quay (工具)', 'Mũi khoan (ドリル), mũi doa (リーマ), mũi ta-rô (タップ)', 'Khoan lỗ, khoét bậc, doa tinh lỗ, cắt ren trong.'],
            ['Máy mài', '研削盤 (けんさくばん)', 'Đá mài quay cực nhanh', 'Đá mài (研削といし)', 'Gia công tinh đạt Ra thấp, mài thép cứng sau nhiệt luyện.'],
          ],
        },
      },
      {
        heading: '2. Phay thuận (ダウンカット) vs Phay nghịch (アップカット)',
        content:
          'Trên máy phay, hướng quay của dao phay so với hướng chạy của bàn máy chia làm 2 phương pháp:',
        keyPoints: [
          'Phay thuận (ダウンカット — Climb milling): Chiều quay lưỡi cắt CÙNG CHIỀU tiến phôi. Bề mặt gia công mịn đẹp, ít mòn dao, nhưng đòi hỏi máy không có độ rơ trục vitme → tiêu chuẩn trên máy phay CNC.',
          'Phay nghịch (アップカット — Conventional milling): Chiều quay lưỡi cắt NGƯỢC CHIỀU tiến phôi. Cắt từ mỏng đến dày, an toàn trên máy phay cơ cũ có độ rơ vitme, tránh giật phôi.',
        ],
      },
      {
        heading: '3. Dầu cắt gọt, Lẹo dao & Quy tắc an toàn máy mài',
        content:
          'Kiểm soát nhiệt cắt và phoi là yếu tố quyết định tuổi thọ dao và chất lượng bề mặt.',
        keyPoints: [
          '3 vai trò của dầu tưới nguội (切削油): Làm mát (冷却), Bôi trơn (潤滑), Đẩy trôi phoi & chống gỉ (切りくず排出・洗浄).',
          'Lẹo dao (構成刃先 — こうせいはさき): Khi cắt thép mềm ở tốc độ thấp, kim loại phôi hàn dính lên mũi dao làm bề mặt xấu đi. Cách khắc phục: TĂNG tốc độ cắt, dùng dầu cắt gọt tốt.',
          'Quy định máy mài (研削盤): Trước khi lắp đá mài mới phải gõ kiểm tra âm thanh (打音検査 — phát hiện vết nứt). Chạy thử không tải (試運転): ít nhất 1 phút trước mỗi ca làm việc, và ít nhất 3 phút sau khi thay đá mài mới.',
        ],
        warning:
          'Khi chạy thử đá mài (試運転), TUYỆT ĐỐI KHÔNG đứng trực diện theo hướng quay của đá mài mà phải đứng lệch sang bên cạnh để phòng đá vỡ bắn văng!',
      },
    ],
    quickCheck: [
      {
        question: 'Trong 4 loại máy công cụ cơ bản, máy nào làm QUAY PHÔI (工作物が回転) còn dao đứng yên/tịnh tiến?',
        options: ['Máy phay (フライス盤)', 'Máy khoan (ボール盤)', 'Máy tiện (旋盤)', 'Máy mài phẳng (平面研削盤)'],
        correctIndex: 2,
        explanation: 'Máy tiện (旋盤) làm quay phôi trên mâm cặp, còn dao tiện (バイト) kẹp trên đài dao chuyển động tịnh tiến.',
      },
      {
        question: 'Để khắc phục hiện tượng lẹo dao (構成刃先) khi tiện thép carbon, biện pháp nào hiệu quả nhất?',
        options: [
          'Giảm tốc độ cắt xuống thật thấp',
          'Tăng tốc độ cắt và sử dụng dầu cắt gọt phù hợp',
          'Tắt hoàn toàn dầu tưới nguội',
          'Dùng dao cùn hơn',
        ],
        correctIndex: 1,
        explanation: 'Lẹo dao sinh ra ở vùng tốc độ cắt thấp/trung bình; tăng tốc độ cắt giúp nhiệt độ vùng cắt vượt ngưỡng kết dính, loại bỏ lẹo dao.',
      },
    ],
  },

  // =========================================================================
  // LESSON 8: Machining — CNC Basics, G/M Codes & Cutting Speed Formula
  // =========================================================================
  {
    id: 'machining-02-cnc-gcode-formula',
    category: 'machining',
    order: 8,
    titleVi: 'Gia công CNC cơ bản: Hệ tọa độ, G/M-code & Công thức tốc độ cắt',
    titleJa: 'CNC加工の基礎・G/Mコード・切削条件の計算',
    reading: 'しーえぬしーかこうのきそ・じーえむこーど・せっさくじょうけんのけいさん',
    estimatedMinutes: 20,
    summary:
      'Hiểu hệ tọa độ máy CNC (X, Y, Z), nắm thuộc lòng các mã G-code & M-code hay ra thi nhất và tính toán nhanh tốc độ cắt V = πDN/1000.',
    sections: [
      {
        heading: '1. Hệ tọa độ & Điểm gốc máy CNC',
        content:
          'Máy CNC (NC工作機械) điều khiển chuyển động dao theo hệ tọa độ Đề-các vuông góc (quy tắc bàn tay phải). Trục Z luôn là trục song song với TRỤC CHÍNH (主軸 — しゅじく).',
        keyPoints: [
          'Máy phay CNC (マシニングセンタ đứng): X là trái–phải, Y là trước–sau, Z là lên–xuống (+Z đi lên thoát dao an toàn, −Z đi xuống cắt phôi).',
          'Máy tiện CNC (NC旋盤): Chỉ có 2 trục chính là Z (dọc theo tâm trục chính) và X (theo đường kính hướng kính).',
          'Gốc máy (機械原点): Điểm gốc cố định do nhà sản xuất thiết lập — phải chạy 原点復帰 (G28) ngay khi bật nguồn.',
          'Gốc phôi (ワーク原点 — G54..G59): Điểm 0 do người vận hành rà gá trên chi tiết để lập trình.',
        ],
      },
      {
        heading: '2. Bảng mã G-code & M-code BẮT BUỘC NHỚ cho kỳ thi',
        content:
          'G-code (準備機能) điều khiển hình học đường chạy dao; M-code (補助機能) điều khiển thiết bị phụ trợ như trục chính, dầu tưới nguội, thay dao.',
        table: {
          headers: ['Mã lệnh', 'Tên Tiếng Nhật', 'Chức năng chính'],
          rows: [
            ['G00', '位置決め（早送り）', 'Chạy dao nhanh định vị (không cắt gọt).'],
            ['G01', '直線補間', 'Chạy cắt theo đường thẳng với tốc độ tiến F.'],
            ['G02', '円弧補間（時計回り）', 'Cắt cung tròn cùng chiều kim đồng hồ (CW).'],
            ['G03', '円弧補間（反時計回り）', 'Cắt cung tròn ngược chiều kim đồng hồ (CCW).'],
            ['G28', '原点復帰', 'Đưa trục về điểm gốc máy (Machine Home).'],
            ['G90 / G91', '絶対指令 / 増分指令', 'Tọa độ tuyệt đối (G90) / Tọa độ tương đối (G91).'],
            ['M03 / M04', '主軸正転 / 逆転', 'Quay trục chính thuận (CW) / nghịch (CCW).'],
            ['M05', '主軸停止', 'Dừng quay trục chính.'],
            ['M06', '工具交換', 'Thay dao tự động (ATC trên Machining Center).'],
            ['M08 / M09', '切削油 ON / OFF', 'Bật / Tắt dầu tưới nguội (coolant).'],
            ['M30', 'プログラム終了・巻戻し', 'Kết thúc chương trình và quay về đầu chương trình.'],
          ],
        },
      },
      {
        heading: '3. Công thức tính Tốc độ cắt (切削速度) & Số vòng quay',
        content:
          'Đây là công thức tính toán QUAN TRỌNG NHẤT trong toàn bộ chương trình thi Tokutei Cơ khí. Hãy thuộc lòng cả 2 dạng xuôi và ngược:',
        keyPoints: [
          'Tính tốc độ cắt V (m/min): V = (π × D × N) / 1000',
          'Tính số vòng quay N (min⁻¹ hay rpm): N = (1000 × V) / (π × D)',
          'Trong đó: D = đường kính phôi (máy tiện) hoặc đường kính dao (máy phay/khoan) tính bằng mm; π ≈ 3.14.',
          'Ví dụ thực tế: Phay bằng dao đường kính D = 20 mm với tốc độ cắt V = 62.8 m/min → N = (1000 × 62.8) / (3.14 × 20) = 62800 / 62.8 = 1000 vòng/phút.',
        ],
        tip: 'Mẹo nhẩm nhanh trong phòng thi: Khi thấy V = 62.8 hoặc 94.2 hoặc 125.6 → chia cho 3.14 sẽ ra số cực đẹp (20, 30, 40)!',
      },
    ],
    quickCheck: [
      {
        question: 'Mã lệnh G-code nào dùng để nội suy cung tròn NGƯỢC chiều kim đồng hồ (CCW)?',
        options: ['G00', 'G01', 'G02', 'G03'],
        correctIndex: 3,
        explanation: 'G02 = cung tròn thuận kim đồng hồ (CW); G03 = cung tròn ngược kim đồng hồ (CCW).',
      },
      {
        question: 'Khoan lỗ bằng mũi khoan D = 10mm với tốc độ cắt V = 31.4 m/min (lấy π = 3.14). Số vòng quay trục chính N là bao nhiêu?',
        options: ['100 vòng/phút', '500 vòng/phút', '1000 vòng/phút', '3140 vòng/phút'],
        correctIndex: 2,
        explanation: 'N = (1000 × 31.4) / (3.14 × 10) = 31400 / 31.4 = 1000 min⁻¹ (vòng/phút).',
      },
    ],
  },

  // =========================================================================
  // LESSON 9: Materials — Engineering Metals (JIS Codes)
  // =========================================================================
  {
    id: 'materials-01-metals-jis',
    category: 'materials',
    order: 9,
    titleVi: 'Vật liệu kim loại cơ khí chuẩn JIS (SS400, S45C, SUS304, FC, A5052, C3604)',
    titleJa: '機械材料とJIS記号（鉄鋼・非鉄金属）',
    reading: 'きかいざいりょうとじすきごう',
    estimatedMinutes: 18,
    summary:
      'Giải mã chuẩn xác các ký hiệu vật liệu JIS phổ biến nhất trong xưởng cơ khí Nhật: thép kết cấu, thép carbon, inox, gang và kim loại màu (nhôm, đồng).',
    sections: [
      {
        heading: '1. Nhóm Thép & Gang (鉄鋼材料 — てっこうざいりょう)',
        content:
          'Hợp kim sắt–carbon được chia theo hàm lượng carbon: Thép (鋼 — はがね) chứa dưới 2.1% C (thực tế 0.02–1.5% C), còn Gang (鋳鉄 — ちゅうてつ) chứa trên 2.1% C (thường 2.5–4.0% C).',
        table: {
          headers: ['Ký hiệu JIS', 'Tên Tiếng Nhật', 'Đặc trưng cốt lõi', 'Ứng dụng điển hình'],
          rows: [
            ['SS400', '一般構造用圧延鋼材', 'Số 400 = độ bền kéo tối thiểu 400 N/mm². Dễ hàn, dễ cắt, KHÔNG dùng để tôi cứng.', 'Khung máy, giá đỡ, kết cấu thép, tấm đế.'],
            ['S45C', '機械構造用炭素鋼', 'Chứa ~0.45% Carbon. Có thể tôi cứng (焼入れ) để tăng bền & chống mòn.', 'Trục truyền động, bánh răng, chốt định vị.'],
            ['SUS304', 'オーステナイト系ステンレス鋼', '18% Cr – 8% Ni. Chống gỉ tuyệt vời, phi từ tính, khó cắt (dễ hóa bền, dẫn nhiệt kém).', 'Máy thực phẩm, y tế, bu-lông chống gỉ.'],
            ['FC200', 'ねずみ鋳鉄 (Gang xám)', 'Độ bền kéo ≥ 200 N/mm². Giòn, dễ đúc, hấp thụ rung động cực tốt, phoi vụn.', 'Thân bệ máy tiện, máy phay, bàn máp.'],
            ['FCD450', '球状黒鉛鋳鉄 (Gang cầu)', 'Graphit dạng cầu nên bền dẻo gần bằng thép, chịu va đập tốt hơn FC.', 'Trục khuỷu, vỏ hộp số, chi tiết ô tô.'],
          ],
        },
        warning:
          'Cạm bẫy thi cực phổ biến: "400" trong SS400 là ĐỘ BỀN KÉO (引張強さ 400 MPa), còn "45" trong S45C là HÀM LƯỢNG CARBON (0.45% C). Đừng bao giờ nhầm hai loại này!',
      },
      {
        heading: '2. Nhóm Kim loại màu (非鉄金属 — ひてつきんぞく)',
        content:
          'Kim loại màu không chứa sắt làm thành phần chính, nổi bật nhờ nhẹ, dẫn điện/nhiệt tốt hoặc dễ cắt gọt tốc độ cao.',
        table: {
          headers: ['Ký hiệu JIS', 'Nhóm vật liệu', 'Đặc tính nổi bật', 'Ứng dụng'],
          rows: [
            ['A5052', 'Hợp kim nhôm (アルミ合金)', 'Nhẹ (≈ 2.7 g/cm³, nhẹ gấp 3 lần thép), chống ăn mòn tốt, dễ uốn/hàn.', 'Vỏ che máy, khung nhẹ, đồ gá.'],
            ['A7075', 'Nhôm siêu cứng (超々ジュラルミン)', 'Độ bền cực cao trong họ nhôm, dùng nhiều trong hàng không.', 'Chi tiết chịu lực nhẹ, khuôn mẫu.'],
            ['C3604', 'Đồng thau dễ cắt (快削黄銅)', 'Hợp kim Cu–Zn có thêm chì (Pb), cắt gọt cực mượt, phoi gãy vụn.', 'Đầu nối khí nén, ốc vít đồng, linh kiện chính xác.'],
            ['C1100', 'Đồng đỏ nguyên chất (タフピッチ銅)', 'Dẫn điện và dẫn nhiệt cực tốt, rất mềm dẻo.', 'Thanh cái điện, điện cực gia công tia lửa điện EDM.'],
          ],
        },
        tip: 'Ký hiệu chữ cái đầu theo JIS: S = Steel (Thép), F = Ferrous/Cast Iron (Gang), A = Aluminum (Nhôm), C = Copper (Đồng).',
      },
    ],
    quickCheck: [
      {
        question: 'Tại sao thân bệ máy tiện, máy phay thường được đúc bằng gang xám (FC)?',
        options: [
          'Vì gang xám nhẹ hơn nhôm',
          'Vì gang xám có khả năng hấp thụ rung động (制振性) và tính đúc rất tốt',
          'Vì gang xám không bao giờ bị gỉ',
          'Vì gang xám rất mềm và dễ uốn cong',
        ],
        correctIndex: 1,
        explanation: 'Graphit dạng tấm trong gang xám (FC) hấp thụ rung động khi cắt gọt cực kỳ hiệu quả, giúp máy chạy êm và chính xác.',
      },
      {
        question: 'Vật liệu nào sau đây thuộc nhóm kim loại màu (非鉄金属)?',
        options: ['S45C', 'SUS304', 'FCD450', 'A5052'],
        correctIndex: 3,
        explanation: 'A5052 là hợp kim nhôm (kim loại màu). S45C, SUS304 và FCD450 đều là hợp kim nền sắt (鉄鋼材料).',
      },
    ],
  },

  // =========================================================================
  // LESSON 10: Materials — Heat Treatment & Surface Treatment
  // =========================================================================
  {
    id: 'materials-02-heat-surface-treatment',
    category: 'materials',
    order: 10,
    titleVi: 'Xử lý nhiệt (Tôi, Ram, Ủ, Thường hóa) & Xử lý bề mặt',
    titleJa: '熱処理（焼入れ・焼戻し・焼なまし・焼ならし）と表面処理',
    reading: 'ねつしょりとひょうめんしょり',
    estimatedMinutes: 17,
    summary:
      'Phân biệt rõ 4 phương pháp nhiệt luyện thép cơ bản theo tốc độ làm nguội và mục đích sử dụng, cùng các công nghệ tôi bề mặt, mạ và anod hóa nhôm.',
    sections: [
      {
        heading: '1. 4 phương pháp Xử lý nhiệt tổng thể (全体熱処理)',
        content:
          'Xử lý nhiệt (熱処理) là quá trình nung nóng thép lên nhiệt độ xác định, giữ nhiệt rồi làm nguội theo tốc độ kiểm soát để thay đổi cơ tính (độ cứng, độ dai, độ dễ cắt) mà không thay đổi hình dáng chi tiết.',
        table: {
          headers: ['Phương pháp', 'Tiếng Nhật', 'Cách làm nguội', 'Mục đích & Kết quả'],
          rows: [
            ['Tôi', '焼入れ (やきいれ)', 'Nguội RẤT NHANH (急冷 — nước hoặc dầu)', 'Tăng mạnh độ cứng (硬さ) & độ bền mòn, nhưng làm thép GIÒN (脆い).'],
            ['Ram', '焼戻し (やきもどし)', 'Nung lại nhiệt độ thấp hơn rồi nguội', 'Bắt buộc làm SAU KHI TÔI để khử ứng suất dư và tăng độ dai (靭性).'],
            ['Ủ', '焼なまし (やきなまし)', 'Nguội CỰC CHẬM trong lò (炉冷)', 'Làm MỀM thép, khử ứng suất nội, giúp dễ cắt gọt và dập nguội.'],
            ['Thường hóa', '焼ならし (やきならし)', 'Nguội trong không khí tĩnh (空冷)', 'Làm mịn và đồng đều tổ chức hạt tinh thể (組織の微細化・均一化) sau khi rèn/đúc.'],
          ],
        },
        tip: 'Thứ tự tốc độ làm nguội từ NHANH đến CHẬM: 焼入れ (nước/dầu) > 焼ならし (không khí) > 焼なまし (trong lò).',
      },
      {
        heading: '2. Tôi bề mặt (表面硬化) & Xử lý bề mặt (表面処理)',
        content:
          'Nhiều chi tiết như bánh răng hay trục cam cần BỀ MẶT thật cứng để chống mài mòn, nhưng LÕI bên trong vẫn phải dẻo dai để chịu va đập không bị gãy.',
        keyPoints: [
          'Tôi cao tần (高周波焼入れ): Dùng dòng điện cảm ứng nung nóng tức thời chỉ lớp bề mặt thép trung bình carbon (như S45C) rồi phun nước làm nguội.',
          'Thấm carbon (浸炭焼入れ): Đưa thêm carbon vào bề mặt thép ít carbon rồi tôi → bề mặt cực cứng, lõi mềm dai.',
          'Thấm nitơ (窒化処理): Thực hiện ở nhiệt độ thấp (~500°C) nên biến dạng nhiệt cực nhỏ, dùng cho trục chính xác cao.',
          'Mạ kim loại (めっき): Mạ kẽm (亜鉛めっき — chống gỉ rẻ tiền), Mạ crom cứng (硬質クロムめっき — chống mòn cho trục xi-lanh).',
          'Nhuộm đen (黒染め / 四三酸化鉄皮膜): Tạo lớp oxit màu đen chống gỉ nhẹ, không làm thay đổi kích thước chi tiết.',
          'Anod hóa nhôm (アルマイト処理 / 陽極酸化処理): Tạo lớp màng oxit cứng chống ăn mòn và tăng thẩm mỹ chuyên dùng cho nhôm.',
        ],
        warning:
          'Sau khi Tôi (焼入れ), chi tiết có thể bị biến dạng nhẹ do ứng suất nhiệt; vì vậy các bề mặt chính xác cao sẽ được chừa lượng dư để MÀI TINH (研削) sau khi nhiệt luyện.',
      },
    ],
    quickCheck: [
      {
        question: 'Sắp xếp 3 phương pháp nhiệt luyện theo tốc độ làm nguội từ NHANH NHẤT đến CHẬM NHẤT:',
        options: [
          '焼なまし → 焼ならし → 焼入れ',
          '焼入れ → 焼ならし → 焼なまし',
          '焼ならし → 焼入れ → 焼なまし',
          '焼入れ → 焼なまし → 焼ならし',
        ],
        correctIndex: 1,
        explanation: '焼入れ (nguội nhanh trong nước/dầu) > 焼ならし (nguội ngoài không khí) > 焼なまし (nguội cực chậm trong lò).',
      },
      {
        question: 'Phương pháp xử lý bề mặt nào chuyên dùng cho hợp kim nhôm để tạo lớp màng oxit chống ăn mòn?',
        options: ['浸炭処理 (Thấm carbon)', 'アルマイト処理 (Anod hóa)', '黒染め (Nhuộm đen thép)', '高周波焼入れ (Tôi cao tần)'],
        correctIndex: 1,
        explanation: 'アルマイト処理 (陽極酸化処理 — Anodizing) là công nghệ đặc trưng của nhôm.',
      },
    ],
  },

  // =========================================================================
  // LESSON 11: QC — Quality Control, 7 QC Tools & NG Handling
  // =========================================================================
  {
    id: 'qc-01-7tools-ng-handling',
    category: 'qc',
    order: 11,
    titleVi: 'Quản lý chất lượng QC, 7 công cụ QC & Xử lý hàng NG',
    titleJa: '品質管理・QC7つ道具・不良品対応',
    reading: 'ひんしつかんり・きゅーしーななつどうぐ・ふりょうひんたいおう',
    estimatedMinutes: 17,
    summary:
      'Nắm vững triết lý quản lý chất lượng Nhật Bản, phân biệt chính xác công dụng của 7 công cụ QC (QC7つ道具), Poka-yoke và quy trình xử lý khi phát hiện hàng lỗi NG.',
    sections: [
      {
        heading: '1. 7 công cụ QC cơ bản (QC7つ道具)',
        content:
          'Để cải thiện chất lượng dựa trên dữ liệu thực tế (事実に基づく管理) thay vì cảm tính, nhà máy Nhật sử dụng 7 công cụ thống kê trực quan sau:',
        table: {
          headers: ['STT', 'Tên Tiếng Nhật', 'Tên Tiếng Việt', 'Mục đích sử dụng chính'],
          rows: [
            ['1', 'パレート図', 'Biểu đồ Pareto', 'Xếp lỗi giảm dần + đường tích lũy để tìm lỗi chiếm tỷ trọng lớn nhất (quy tắc 80/20).'],
            ['2', '特性要因図', 'Biểu đồ xương cá (Ishikawa)', 'Phân tích nguyên nhân gốc rễ theo 4M (Người, Máy, Vật liệu, Phương pháp).'],
            ['3', 'ヒストグラム', 'Biểu đồ tần suất', 'Quan sát hình dạng phân bố và độ phân tán (ばらつき) của kích thước so với dung sai.'],
            ['4', '管理図', 'Biểu đồ kiểm soát', 'Theo dõi quá trình theo thời gian với đường giới hạn UCL/LCL để phát hiện bất thường sớm.'],
            ['5', 'チェックシート', 'Phiếu kiểm tra', 'Thu thập dữ liệu nhanh bằng dấu gạch đếm (正) và tránh bỏ sót hạng mục.'],
            ['6', '散布図', 'Biểu đồ phân tán', 'Xem mối tương quan (相関関係) giữa 2 đại lượng (ví dụ: tốc độ cắt và độ nhám).'],
            ['7', '層別（グラフ）', 'Phân tầng dữ liệu', 'Tách dữ liệu theo từng máy, từng ca, từng lô vật liệu để khoanh vùng nguồn lỗi.'],
          ],
        },
        tip: 'Câu hỏi thi hay hỏi nhất là 4 công cụ đầu: パレート図 (tìm trọng tâm), 特性要因図 (tìm nguyên nhân 4M), ヒストグラム (xem độ phân tán), 管理図 (theo dõi UCL/LCL theo thời gian).',
      },
      {
        heading: '2. Quy trình xử lý hàng lỗi (不良品 — NG品) & Poka-yoke',
        content:
          'Trong nhà máy Nhật, nguyên tắc chất lượng bất di bất dịch là "3 KHÔNG": Không nhận hàng lỗi (受け取らない), Không tạo hàng lỗi (作らない), Không chuyển hàng lỗi sang công đoạn sau (流さない).',
        keyPoints: [
          'Khi phát hiện hàng NG: ① Dừng máy ngay (止める) → ② Cách ly hàng NG vào thùng đỏ/khu vực riêng (赤箱に隔離) để tuyệt đối không lẫn vào hàng đạt (良品) → ③ Báo cáo ngay cho quản lý (呼ぶ) → ④ Chờ chỉ thị & kiểm tra ngược các sản phẩm vừa làm trước đó.',
          'Kiểm tra 100% (全数検査): Kiểm tra từng chiếc một, áp dụng cho chi tiết an toàn trọng yếu hoặc khi vừa phát sinh lỗi.',
          'Kiểm tra lấy mẫu (抜き取り検査): Lấy ngẫu nhiên mẫu đại diện cho lô hàng lớn (hoặc kiểm tra phá hủy như thử kéo đứt).',
          'Poka-yoke (ポカヨケ): Thiết kế đồ gá/cảm biến chống lỗi bất cẩn (ví dụ chốt định vị để không thể gá ngược phôi).',
        ],
        warning:
          'TUYỆT ĐỐI KHÔNG giấu hàng lỗi, tự ý vứt vào thùng rác hay lén sửa lại khi chưa báo cáo! Che giấu hàng lỗi là sai phạm nghiêm trọng nhất trong nhà máy Nhật.',
      },
    ],
    quickCheck: [
      {
        question: 'Để xem độ phân tán (ばらつき) của kích thước trục gia công so với giới hạn dung sai, ta dùng công cụ QC nào?',
        options: ['特性要因図 (Xương cá)', 'ヒストグラム (Biểu đồ tần suất)', 'チェックシート (Phiếu kiểm tra)', '散布図 (Biểu đồ phân tán)'],
        correctIndex: 1,
        explanation: 'ヒストグラム (Histogram) biểu diễn phân bố tần suất giúp thấy rõ độ phân tán và độ lệch tâm kích thước.',
      },
      {
        question: 'Vì sao phải bỏ hàng lỗi (不良品) vào thùng màu đỏ riêng biệt ngay khi phát hiện?',
        options: [
          'Để dễ đem đi vứt cuối ngày',
          'Để tránh trộn lẫn với hàng đạt (良品との混入防止) và phục vụ điều tra nguyên nhân',
          'Vì thùng đỏ đựng được nhiều hơn',
          'Để che giấu khỏi công đoạn sau',
        ],
        correctIndex: 1,
        explanation: 'Cách ly ngay vào thùng đỏ (赤箱) nhằm ngăn hàng NG lọt sang công đoạn sau và giữ lại làm bằng chứng tìm nguyên nhân gốc.',
      },
    ],
  },

  // =========================================================================
  // LESSON 12: QC — Horenso, PDCA & Japanese Factory Mindset
  // =========================================================================
  {
    id: 'qc-02-horenso-pdca-mindset',
    category: 'qc',
    order: 12,
    titleVi: 'Horenso (報連相), Chu trình PDCA & Tác phong nhà máy Nhật',
    titleJa: '報連相・PDCAサイクル・日本の職場マナー',
    reading: 'ほうれんそう・ぴーでぃーしーえーさいくる・にほんのしょくばまなー',
    estimatedMinutes: 15,
    summary:
      'Thực hành đúng chuẩn Horenso (Báo cáo – Liên lạc – Thảo luận), vận dụng vòng tròn cải tiến liên tục PDCA, quy tắc 5W1H và văn hóa làm việc tại xưởng cơ khí Nhật Bản.',
    sections: [
      {
        heading: '1. Nguyên tắc giao tiếp vàng: Horenso (報連相)',
        content:
          '報連相 là từ ghép của 3 chữ đầu: 報告 (Báo cáo) — 連絡 (Liên lạc) — 相談 (Thảo luận). Đây là mạch máu giúp nhà máy Nhật vận hành chính xác và ngăn sự cố lan rộng.',
        table: {
          headers: ['Yếu tố', 'Tiếng Nhật', 'Đối tượng & Hướng', 'Thời điểm thực hiện'],
          rows: [
            ['Báo cáo', '報告 (ほうこく)', 'Cấp dưới → Cấp trên', 'Khi hoàn thành việc được giao, báo cáo tiến độ giữa chừng, hoặc NGAY LẬP TỨC khi có lỗi/sự cố.'],
            ['Liên lạc', '連絡 (れんらく)', 'Đồng nghiệp, ca sau, bộ phận liên quan', 'Chia sẻ sự thật khách quan (lịch đổi dao, số lượng phôi còn lại, bàn giao ca).'],
            ['Thảo luận', '相談 (そうだん)', 'Cấp trên hoặc tiền bối (先輩)', 'Khi phân vân chưa rõ quy trình, gặp khó khăn hoặc muốn đề xuất cách làm tốt hơn.'],
          ],
        },
        tip: 'Quy tắc báo cáo chuẩn Nhật: ① Nói KẾT LUẬN trước (結論から先に言う), ② Tách bạch sự thật và suy đoán, ③ Thông tin xấu càng phải báo sớm (悪い報告ほど早く)!',
      },
      {
        heading: '2. Chu trình cải tiến PDCA & Phương pháp 5W1H',
        content:
          'Để duy trì và nâng cao chất lượng liên tục (改善 — Kaizen), mọi hoạt động sản xuất đều xoay quanh vòng tròn PDCA (vòng tròn Deming).',
        keyPoints: [
          'P — Plan (計画): Lập kế hoạch mục tiêu và phương pháp thực hiện dựa trên dữ liệu.',
          'D — Do (実行): Triển khai thực hiện đúng theo kế hoạch và bảng tiêu chuẩn thao tác (作業標準書).',
          'C — Check (評価・確認): Kiểm tra, đo lường và so sánh kết quả thực tế với mục tiêu ban đầu.',
          'A — Act (改善・処置): Nếu tốt thì tiêu chuẩn hóa để duy trì; nếu chưa đạt thì tìm nguyên nhân khắc phục và quay lại vòng P mới.',
          '5W1H để truyền đạt rõ ràng không hiểu nhầm: When (いつ), Where (どこで), Who (誰が), What (何を), Why (なぜ), How (どのように).',
        ],
      },
      {
        heading: '3. Tác phong & Kỷ luật tại xưởng cơ khí Nhật Bản',
        content:
          'Ngoài tay nghề, thái độ tuân thủ quy định (ルール遵守) được đánh giá rất cao trong cả kỳ thi Tokutei lẫn môi trường làm việc thực tế.',
        keyPoints: [
          'Tuân thủ tuyệt đối Bảng tiêu chuẩn thao tác (作業標準書): Không tự ý bỏ bớt bước hay sáng chế cách làm tắt khi chưa được duyệt.',
          'Quy tắc "5 phút trước giờ" (5分前行動): Có mặt sẵn sàng tại vị trí trước giờ họp đầu ca (朝礼) hoặc trước khi đổi ca.',
          'Nguyên tắc 3 Hiện (三現主義 — さんげんしゅぎ): Khi có sự cố phải đến Hiện trường (現場), xem Hiện vật (現物) và nắm Hiện thực/số liệu thực tế (現実).',
        ],
        warning:
          'Nếu không hiểu rõ chỉ thị bằng tiếng Nhật của quản lý, TUYỆT ĐỐI KHÔNG gật đầu nói "はい、わかりました" cho qua chuyện! Hãy mạnh dạn hỏi lại ngay ("もう一度お願いできますか？") để tránh làm hỏng cả lô hàng đắt tiền.',
      },
    ],
    quickCheck: [
      {
        question: 'Trong nguyên tắc Horenso, khi có sự cố hoặc làm hỏng sản phẩm, thái độ nào là ĐÚNG NHẤT?',
        options: [
          'Chờ đến cuối buổi họp chiều mới báo cáo',
          'Tự mình sửa âm thầm không cho ai biết',
          'Báo cáo ngay lập tức cho cấp trên, nói rõ kết luận sự việc trước',
          'Nhờ đồng nghiệp ca sau xử lý giúp',
        ],
        correctIndex: 2,
        explanation: 'Thông tin xấu càng phải báo sớm (悪い報告ほど早く) để khoanh vùng sự cố và ngăn thiệt hại lan rộng.',
      },
      {
        question: 'Trong chu trình PDCA, bước "A" (Act) có ý nghĩa là gì?',
        options: [
          'Bắt đầu chạy máy sản xuất hàng loạt',
          'Đánh giá kết quả so với kế hoạch',
          'Thực hiện hành động khắc phục, cải tiến và tiêu chuẩn hóa quy trình',
          'Lập kế hoạch mục tiêu mới từ đầu',
        ],
        correctIndex: 2,
        explanation: 'Plan (Lập kế hoạch) → Do (Thực hiện) → Check (Kiểm tra) → Act (Cải tiến / Khắc phục / Tiêu chuẩn hóa).',
      },
    ],
  },
];
