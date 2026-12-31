import type { KytScenario } from '../types/tokutei';

export const KYT_SCENARIOS: KytScenario[] = [
  {
    id: 'kyt-lathe-operation',
    titleVi: 'Vận hành máy tiện vạn năng (汎用旋盤作業)',
    titleJa: '汎用旋盤での切削作業',
    machineOrArea: 'Máy tiện vạn năng (汎用旋盤 — はんようせんばん)',
    descriptionVi:
      'Một công nhân đang chuẩn bị tiện trục thép S45C đường kính Ø40mm trên máy tiện vạn năng với tốc độ quay trục chính 900 vòng/phút. Hãy quan sát các hành động và tình trạng xung quanh máy để nhận diện đâu là MỐI NGUY HIỂM THỰC SỰ cần loại bỏ ngay lập tức.',
    hazards: [
      {
        id: 'kyt-lathe-h1',
        labelVi: 'Đeo găng tay vải (軍手) khi đứng máy tiện để tránh trầy tay',
        labelJa: '軍手を着用して旋盤を操作している',
        isRealHazard: true,
        explanationVi:
          'NGUY HIỂM NGHIÊM TRỌNG (巻き込まれ): Tuyệt đối CẤM đeo găng tay vải/găng tay len khi vận hành máy có trục quay như máy tiện, máy khoan, máy phay vì sợi vải dễ bị cuốn vào mâm cặp hoặc phôi đang quay, kéo đứt ngón tay hoặc cánh tay.',
      },
      {
        id: 'kyt-lathe-h2',
        labelVi: 'Quên tháo chìa khóa mâm cặp (チャックハンドル) sau khi kẹp phôi',
        labelJa: 'チャックハンドルを差し込んだまま放置している',
        isRealHazard: true,
        explanationVi:
          'NGUY HIỂM NGHIÊM TRỌNG (飛来・落下): Nếu bật máy khi chìa khóa mâm cặp còn cắm trên mâm cặp, lực ly tâm sẽ bắn văng chìa khóa với tốc độ cực lớn vào mặt hoặc ngực người vận hành, có thể gây tử vong.',
      },
      {
        id: 'kyt-lathe-h3',
        labelVi: 'Đeo kính bảo hộ chống va đập (保護めがね) suốt quá trình cắt gọt',
        labelJa: '切削作業中に保護めがねを着用している',
        isRealHazard: false,
        explanationVi:
          'Đây là thao tác AN TOÀN ĐÚNG QUY ĐỊNH. Kính bảo hộ giúp chắn phoi kim loại nóng và dầu tưới nguội bắn vào mắt.',
      },
      {
        id: 'kyt-lathe-h4',
        labelVi: 'Dùng tay không kéo dải phoi dây dài đang quấn quanh dao tiện khi trục chính còn quay',
        labelJa: '回転中に素手で長い切りくずを引っ張って取り除こうとしている',
        isRealHazard: true,
        explanationVi:
          'NGUY HIỂM NGHIÊM TRỌNG (切れ・こすれ & 巻き込まれ): Phoi tiện cực kỳ sắc và nóng, vừa có thể cắt sâu vào tay vừa có thể cuốn tay vào phôi đang quay. Phải dừng máy hoàn toàn rồi dùng móc kéo phoi (切りくずフック).',
      },
      {
        id: 'kyt-lathe-h5',
        labelVi: 'Cài gọn cúc cổ tay áo bảo hộ và không đeo đồng hồ hay nhẫn',
        labelJa: '作業服の袖口ボタンを留め、腕時計や指輪を外している',
        isRealHazard: false,
        explanationVi:
          'Đây là thao tác AN TOÀN ĐÚNG QUY ĐỊNH giúp loại bỏ nguy cơ vướng quần áo hoặc trang sức vào bộ phận quay.',
      },
      {
        id: 'kyt-lathe-h6',
        labelVi: 'Đo kích thước trục bằng thước cặp trong lúc trục chính mới tắt nhưng vẫn đang quay theo quán tính',
        labelJa: '主軸が慣性で回転している間にノギスで外径を測定している',
        isRealHazard: true,
        explanationVi:
          'NGUY HIỂM (巻き込まれ・飛来): Chỉ được đo sau khi trục chính đã DỪNG HẲN (完全停止). Đo khi phôi còn quay sẽ làm gãy/văng thước cặp và gây chấn thương tay.',
      },
    ],
    countermeasuresVi: [
      'Tháo bỏ hoàn toàn găng tay vải (軍手) trước khi vận hành máy tiện; làm việc bằng tay trần sạch sẽ.',
      'Tập thói quen rút chìa khóa mâm cặp (チャックハンドル) ngay lập tức và đặt vào giá đỡ cố định ngay sau khi siết xong, không rời tay khỏi chìa khóa khi đang cắm.',
      'Chỉ gỡ phoi sau khi trục chính dừng hẳn và luôn dùng móc kéo phoi hoặc kìm, tuyệt đối không dùng tay không.',
      'Chờ trục chính dừng hoàn toàn mới tiến hành đo kiểm bằng thước cặp hoặc panme.',
    ],
  },
  {
    id: 'kyt-drill-press',
    titleVi: 'Khoan lỗ trên máy khoan bàn (ボール盤作業)',
    titleJa: 'ボール盤での穴あけ作業',
    machineOrArea: 'Máy khoan bàn / máy khoan đứng (ボール盤 — ぼーるばん)',
    descriptionVi:
      'Công nhân đang khoan lỗ Ø12mm xuyên qua tấm thép mỏng SS400 dày 6mm trên máy khoan bàn. Hãy xác định các hành động tiềm ẩn tai nạn lao động trong tình huống này.',
    hazards: [
      {
        id: 'kyt-drill-h1',
        labelVi: 'Giữ trực tiếp tấm thép nhỏ bằng tay trái mà không kẹp vào ê-tô (バイス)',
        labelJa: '小さな鋼板をバイスで固定せず、左手で直接押さえて穴あけしている',
        isRealHazard: true,
        explanationVi:
          'NGUY HIỂM NGHIÊM TRỌNG (共回り・切れ): Khi mũi khoan sắp xuyên qua tấm thép, mô-men xoắn tăng đột ngột khiến phôi bị xoay tít theo mũi khoan (共回り — ともまわり), chém nát tay người giữ.',
      },
      {
        id: 'kyt-drill-h2',
        labelVi: 'Đeo găng tay vải khi cầm cần gạt khoan và giữ phôi',
        labelJa: '軍手をはめてボール盤作業を行っている',
        isRealHazard: true,
        explanationVi:
          'NGUY HIỂM NGHIÊM TRỌNG (巻き込まれ): Mũi khoan quay với tốc độ cao rất dễ quấn sợi vải của găng tay, gây gãy xương hoặc đứt lìa ngón tay.',
      },
      {
        id: 'kyt-drill-h3',
        labelVi: 'Dùng miệng thổi mạnh phoi khoan trên bàn máy để nhìn rõ dấu tâm',
        labelJa: 'けがき線を見るために、口で息を吹きかけて切りくずを飛ばしている',
        isRealHazard: true,
        explanationVi:
          'NGUY HIỂM (飛来・目への異物混入): Thổi phoi bằng miệng hoặc súng hơi áp lực cao dễ làm mạt sắt nhỏ bay ngược vào mắt. Phải dùng chổi quét (刷毛 — はけ) sau khi dừng máy.',
      },
      {
        id: 'kyt-drill-h4',
        labelVi: 'Kẹp chặt ê-tô xuống bàn máy hoặc tựa chắc vào trụ máy trước khi khoan',
        labelJa: 'マシンバイスに工作物を確実に固定して作業している',
        isRealHazard: false,
        explanationVi:
          'Đây là thao tác AN TOÀN ĐÚNG QUY ĐỊNH giúp chống hiện tượng phôi xoay theo mũi khoan.',
      },
      {
        id: 'kyt-drill-h5',
        labelVi: 'Mở nắp hộp dây đai chữ V (Vベルトカバー) để đổi tốc độ khi chưa tắt công tắc nguồn chính',
        labelJa: '主電源を切らずにベルトカバーを開けて回転数を変えようとしている',
        isRealHazard: true,
        explanationVi:
          'NGUY HIỂM (挟まれ・巻き込まれ): Nếu máy vô tình khởi động trong khi tay đang chỉnh dây đai, ngón tay sẽ bị kẹp đứt giữa puly và dây đai. Luôn tắt nguồn chính và khóa LOTO trước khi chỉnh.',
      },
      {
        id: 'kyt-drill-h6',
        labelVi: 'Giảm lực ấn tay khi mũi khoan sắp xuyên qua mặt dưới của phôi',
        labelJa: 'ドリルが貫通する直前に送り力を弱めている',
        isRealHazard: false,
        explanationVi:
          'Đây là kỹ thuật AN TOÀN ĐÚNG QUY ĐỊNH giúp tránh kẹt mũi khoan, gãy mũi khoan và hiện tượng giật phôi khi xuyên thủng.',
      },
    ],
    countermeasuresVi: [
      'Luôn kẹp phôi chắc chắn bằng ê-tô máy (マシンバイス) hoặc đồ gá kẹp (クランプ), tuyệt đối không giữ phôi nhỏ bằng tay không.',
      'Cấm đeo găng tay vải (軍手) khi đứng máy khoan; buộc gọn tóc dài dưới mũ bảo hộ.',
      'Dùng chổi quét phoi (刷毛) sau khi dừng máy, không thổi bằng miệng hoặc xịt khí nén bừa bãi.',
      'Ngắt hoàn toàn nguồn điện chính trước khi mở nắp hộp dây đai để thay đổi tốc độ quay.',
    ],
  },
  {
    id: 'kyt-overhead-crane',
    titleVi: 'Vận chuyển phôi nặng bằng cẩu trục (クレーン玉掛け作業)',
    titleJa: '天井クレーンによる重量物の玉掛け・運搬作業',
    machineOrArea: 'Khu vực cẩu trục & lối đi nhà xưởng (天井クレーン・通路)',
    descriptionVi:
      'Hai công nhân đang dùng cẩu trục trần (天井クレーン) để nâng khối phôi thép nặng 800kg từ pallet sang bàn máy phay CNC. Hãy phát hiện tất cả các lỗi vi phạm an toàn cẩu móc (玉掛け — たまかけ).',
    hazards: [
      {
        id: 'kyt-crane-h1',
        labelVi: 'Đi bộ băng qua ngay phía dưới khối phôi đang được treo lơ lửng',
        labelJa: '吊り荷の真下に入って歩行・作業している',
        isRealHazard: true,
        explanationVi:
          'NGUY HIỂM CHẾT NGƯỜI (落下・挟まれ): Quy tắc vàng của cẩu trục là TUYỆT ĐỐI KHÔNG ĐI VÀO DƯỚI TẢI TREO (吊り荷の下に入るな). Nếu đứt cáp hoặc tuột móc, hậu quả sẽ gây tử vong ngay lập tức.',
      },
      {
        id: 'kyt-crane-h2',
        labelVi: 'Nâng tải thẳng đứng một mạch lên cao 2m mà không dừng kiểm tra thăng bằng (地切り)',
        labelJa: '地切り確認をせず、一気に高さ2mまで巻き上げている',
        isRealHazard: true,
        explanationVi:
          'NGUY HIỂM (荷崩れ・落下): Bắt buộc phải thực hiện thao tác nâng thử cách mặt đất 10–30cm (地切り — じぎり), dừng lại kiểm tra độ cân bằng, độ bám dây cáp và phanh cẩu rồi mới nâng tiếp.',
      },
      {
        id: 'kyt-crane-h3',
        labelVi: 'Móc dây cáp thép trực tiếp vào cạnh sắc của khối phôi mà không lót miếng đệm bảo vệ (当て物)',
        labelJa: '鋼材の鋭利な角に当て物（あてもの）をせずワイヤロープを掛けている',
        isRealHazard: true,
        explanationVi:
          'NGUY HIỂM (切断・落下): Cạnh sắc của phôi thép sẽ cắt đứt sợi cáp thép hoặc dây bẹ vải (スリングベルト) khi chịu tải nặng. Bắt buộc phải đặt miếng lót góc (当て物).',
      },
      {
        id: 'kyt-crane-h4',
        labelVi: 'Đội mũ bảo hộ (ヘルメット) có cài quai cằm và đi giày bảo hộ mũi thép (安全靴)',
        labelJa: 'あご紐を締めたヘルメットと安全靴を着用している',
        isRealHazard: false,
        explanationVi:
          'Đây là trang bị bảo hộ AN TOÀN BẮT BUỘC trong khu vực cẩu trục và vận chuyển vật nặng.',
      },
      {
        id: 'kyt-crane-h5',
        labelVi: 'Kéo xiên dây cáp để lôi phôi từ góc khuất ra ngoài (斜め引き)',
        labelJa: 'クレーンのフックを真上に置かず斜め引きしている',
        isRealHazard: true,
        explanationVi:
          'NGUY HIỂM (激突・荷振れ): Kéo xiên (斜め引き) khiến vật nặng văng mạnh sang một bên khi rời mặt đất, có thể va đập vào công nhân hoặc làm hỏng tang cuốn cáp.',
      },
      {
        id: 'kyt-crane-h6',
        labelVi: 'Xác nhận chốt chống tuột trên móc cẩu (外れ止め装置) đã đóng kín trước khi nâng',
        labelJa: 'フックの外れ止め装置が正常に閉じていることを確認している',
        isRealHazard: false,
        explanationVi:
          'Đây là bước kiểm tra AN TOÀN ĐÚNG QUY ĐỊNH giúp ngăn dây cáp bật ra khỏi móc cẩu.',
      },
    ],
    countermeasuresVi: [
      'Tuyệt đối không đứng hoặc đi qua phía dưới tải treo; phát tín hiệu cảnh báo cho người xung quanh trước khi di chuyển.',
      'Luôn đặt móc cẩu thẳng đứng ngay trên trọng tâm tải (真上), cấm kéo xiên (斜め引き).',
      'Thực hiện đúng bước nâng thử 地切り (cách sàn 10–30cm), dừng lại kiểm tra cân bằng và phanh trước khi đưa tải lên cao.',
      'Sử dụng miếng lót bảo vệ góc (当て物) khi móc cáp vào cạnh sắc của kim loại và kiểm tra chứng chỉ móc cáp (玉掛け技能講習) của người thực hiện.',
    ],
  },
  {
    id: 'kyt-cnc-cleaning',
    titleVi: 'Vệ sinh máy CNC, dọn phoi & bảo trì cuối ca (CNC清掃・点検)',
    titleJa: 'マシニングセンタの切りくず清掃・保守点検',
    machineOrArea: 'Trung tâm gia công phay CNC (マシニングセンタ)',
    descriptionVi:
      'Cuối ca làm việc, công nhân tiến hành mở cửa buồng máy phay CNC để dọn phoi nhôm/thép và kiểm tra bầu kẹp dao. Hãy nhận diện các mối nguy hiểm tiềm ẩn trong thao tác vệ sinh và bảo trì.',
    hazards: [
      {
        id: 'kyt-cnc-h1',
        labelVi: 'Mở cửa và chui nửa người vào trong buồng máy để sửa cảm biến nhưng không bấm dừng khẩn cấp hay khóa nguồn (LOTO)',
        labelJa: '非常停止やロックアウト（LOTO）をせず機内に体を乗り出して点検している',
        isRealHazard: true,
        explanationVi:
          'NGUY HIỂM CHẾT NGƯỜI (挟まれ・激突): Nếu đồng nghiệp vô tình bấm nút khởi động chu trình (サイクルスタート) hoặc máy tự động thay dao (ATC), người bên trong sẽ bị trục máy ép chết. Phải tắt nguồn chính, khóa LOTO và treo biển đang bảo trì.',
      },
      {
        id: 'kyt-cnc-h2',
        labelVi: 'Dùng súng xịt khí nén (エアブロー) thổi mạnh trực tiếp lên quần áo bảo hộ để phủi bụi phoi',
        labelJa: 'エアーガンで作業服に付いた切りくずや埃を吹き飛ばしている',
        isRealHazard: true,
        explanationVi:
          'NGUY HIỂM NGHIÊM TRỌNG: Cấm tuyệt đối dùng súng hơi xịt vào cơ thể hoặc quần áo! Khí nén áp suất cao có thể bắn mạt kim loại vào mắt, thủng màng nhĩ, hoặc xuyên qua vết xước da gây thuyên tắc khí trong mạch máu.',
      },
      {
        id: 'kyt-cnc-h3',
        labelVi: 'Bỏ qua vết dầu tưới nguội (切削油) bị rò rỉ đọng thành vũng trước cửa máy CNC',
        labelJa: '機械の前の床にこぼれた切削油を拭かずに放置している',
        isRealHazard: true,
        explanationVi:
          'NGUY HIỂM (転倒): Tai nạn trượt ngã (転倒災害) chiếm tỷ lệ cao nhất trong nhà máy Nhật Bản. Dầu cắt gọt trên sàn trơn trượt dễ khiến công nhân ngã đập đầu vào góc máy.',
      },
      {
        id: 'kyt-cnc-h4',
        labelVi: 'Đeo găng tay chống cắt (耐切創手袋) khi hốt phoi kim loại sau khi máy đã tắt nguồn hoàn toàn',
        labelJa: '主電源を完全に切った後、耐切創手袋を着用して切りくずを回収している',
        isRealHazard: false,
        explanationVi:
          'Đây là thao tác AN TOÀN ĐÚNG QUY ĐỊNH. Khác với lúc máy đang chạy (cấm găng tay), khi máy ĐÃ TẮT NGUỒN HOÀN TOÀN để dọn phoi sắc nhọn thì NÊN đeo găng tay chống cắt và dùng xẻng/chổi.',
      },
      {
        id: 'kyt-cnc-h5',
        labelVi: 'Tự ý đấu tắt công tắc khóa liên động cửa máy (インターロック) để mở cửa vừa chạy vừa ngắm',
        labelJa: '加工の様子を見るためドアインターロックを無効化している',
        isRealHazard: true,
        explanationVi:
          'NGUY HIỂM NGHIÊM TRỌNG: Khóa liên động cửa (ドアインターロック) là thiết bị an toàn ngăn phoi nóng, dao gãy văng ra ngoài và ngăn tay người thò vào vùng cắt. Tự ý vô hiệu hóa thiết bị an toàn là vi phạm nghiêm trọng luật an toàn vệ sinh lao động Nhật Bản.',
      },
      {
        id: 'kyt-cnc-h6',
        labelVi: 'Phân loại riêng phoi thép, phoi nhôm và giẻ lau dính dầu vào đúng thùng quy định',
        labelJa: '鉄・アルミの切りくずと油付きウエスを所定容器に分別廃棄している',
        isRealHazard: false,
        explanationVi:
          'Đây là thực hành 5S và phòng cháy chữa cháy AN TOÀN ĐÚNG QUY ĐỊNH (giẻ dính dầu để lẫn dễ tự bốc cháy do oxy hóa).',
      },
    ],
    countermeasuresVi: [
      'Áp dụng nghiêm ngặt LOTO (Lockout / Tagout — khóa nguồn chính và treo thẻ tên người thao tác) trước khi đưa người vào bên trong buồng máy bảo trì.',
      'Tuyệt đối không dùng súng xịt khí nén thổi vào người hay quần áo; chỉ xịt nhẹ phoi trong buồng máy khi đã đeo kính bảo hộ kín.',
      'Lau sạch ngay lập tức mọi vết dầu tưới nguội rơi vãi trên sàn bằng giẻ lau (ウエス) hoặc bột thấm dầu để chống trượt ngã (転倒防止).',
      'Không bao giờ vô hiệu hóa công tắc an toàn hay khóa liên động cửa máy (インターロック).',
    ],
  },
];
