export interface ToolDefinition {
  type: 'function';
  function: {
    name: string;
    description: string;
    parameters: {
      type: 'object';
      properties: Record<string, unknown>;
      required?: string[];
    };
  };
}

export interface MechanicalTermEntry {
  kanji: string;
  reading: string;
  romaji: string;
  meaningVi: string;
  category: 'safety' | 'drawing' | 'measuring' | 'machining' | 'materials' | 'qc';
  factoryUsageJa: string;
  factoryUsageVi: string;
  examTip?: string;
}

export interface DrawingSymbolEntry {
  symbol: string;
  aliases: string[];
  nameJa: string;
  reading: string;
  nameVi: string;
  category: string;
  meaningVi: string;
  example: string;
  examTip: string;
}

export interface SafetyRuleEntry {
  id: string;
  keywords: string[];
  titleJa: string;
  reading: string;
  titleVi: string;
  riskLevel: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  ruleJa: string;
  ruleVi: string;
  doList: string[];
  dontList: string[];
  examTrap: string;
}

export interface PracticeQuestionEntry {
  id: string;
  category: 'safety' | 'drawing' | 'measuring' | 'machining' | 'materials' | 'qc';
  difficulty: 'basic' | 'standard' | 'hard';
  questionJa: string;
  questionVi: string;
  options: { ja: string; vi: string }[];
  correctIndex: number;
  explanationVi: string;
}

// ============================================================================
// 1. BUILT-IN DICTIONARY (45+ Tokutei Mechanical Terms)
// ============================================================================
const MECHANICAL_TERMS: MechanicalTermEntry[] = [
  // Measuring
  {
    kanji: 'ノギス',
    reading: 'のぎす',
    romaji: 'nogisu',
    meaningVi: 'Thước cặp (thước kẹp cơ khí)',
    category: 'measuring',
    factoryUsageJa: 'ノギスで外径・内径・段差・深さを測定します。',
    factoryUsageVi: 'Dùng thước cặp để đo đường kính ngoài, đường kính trong, bậc và chiều sâu.',
    examTip: 'Độ chia phổ biến của thước cặp cơ (バーニアノギス) là 0.05 mm; đọc vạch trùng giữa thước chính và du xích.',
  },
  {
    kanji: 'マイクロメータ',
    reading: 'まいくろめーた',
    romaji: 'maikuromeeta',
    meaningVi: 'Thước panme (Micrometer)',
    category: 'measuring',
    factoryUsageJa: '外側マイクロメータはラチェットストップを使って一定の測定圧で測ります。',
    factoryUsageVi: 'Panme đo ngoài dùng núm vặn cóc (ラチェットストップ) để giữ lực đo ổn định.',
    examTip: 'Độ chia chuẩn là 0.01 mm (1 vòng ống xoay = 0.5 mm, chia 50 vạch). Luôn kiểm tra điểm 0 (零点確認) trước khi đo.',
  },
  {
    kanji: 'ダイヤルゲージ',
    reading: 'だいやるげーじ',
    romaji: 'daiyarugeeji',
    meaningVi: 'Đồng hồ so',
    category: 'measuring',
    factoryUsageJa: 'ダイヤルゲージで軸の振れや平面度を測定します。',
    factoryUsageVi: 'Dùng đồng hồ so để đo độ đảo của trục và độ phẳng bề mặt.',
    examTip: 'Đồng hồ so là dụng cụ đo so sánh (比較測定器), cần gá lên đế từ (マグネットスタンド) chắc chắn.',
  },
  {
    kanji: 'シリンダゲージ',
    reading: 'しりんだげーじ',
    romaji: 'shirindageeji',
    meaningVi: 'Đồng hồ đo lỗ (Cylinder gauge)',
    category: 'measuring',
    factoryUsageJa: 'シリンダゲージで穴の内径と真円度を確認します。',
    factoryUsageVi: 'Dùng đồng hồ đo lỗ kiểm tra đường kính trong và độ tròn của lỗ.',
    examTip: 'Khi đo lỗ, lắc nhẹ cán đo và đọc giá trị NHỎ NHẤT (最小値) tại điểm vuông góc với trục lỗ.',
  },
  {
    kanji: '限界ゲージ',
    reading: 'げんかいげーじ',
    romaji: 'genkai geeji',
    meaningVi: 'Ca-líp giới hạn (dưỡng kiểm Go / No-Go)',
    category: 'measuring',
    factoryUsageJa: '通り側が通り、止まり側が入らなければ合格です。',
    factoryUsageVi: 'Đầu qua (通り側 - GO) lọt qua và đầu không qua (止まり側 - NO-GO) không lọt là đạt.',
    examTip: 'Phân biệt rõ 通り側 (GO - qua) và 止まり側 (NOT GO - dừng). Dùng nhiều trong kiểm tra hàng loạt.',
  },
  {
    kanji: 'ハイトゲージ',
    reading: 'はいとげーじ',
    romaji: 'haitogeeji',
    meaningVi: 'Thước đo cao',
    category: 'measuring',
    factoryUsageJa: '定盤の上でハイトゲージを使ってけがき作業を行います。',
    factoryUsageVi: 'Dùng thước đo cao trên bàn rà phẳng để lấy dấu (vạch dấu).',
    examTip: 'Luôn lau sạch mặt bàn rà (定盤 - じょうばん) trước khi đặt thước đo cao.',
  },
  {
    kanji: 'すきまゲージ',
    reading: 'すきまげーじ',
    romaji: 'sukima geeji',
    meaningVi: 'Thước lá đo khe hở (Feeler gauge)',
    category: 'measuring',
    factoryUsageJa: 'すきまゲージで部品間の隙間を確認します。',
    factoryUsageVi: 'Dùng thước lá kiểm tra khe hở giữa các chi tiết.',
  },
  {
    kanji: '定盤',
    reading: 'じょうばん',
    romaji: 'jouban',
    meaningVi: 'Bàn rà phẳng / bàn map chuẩn',
    category: 'measuring',
    factoryUsageJa: '定盤の上に工具や重いものを乱暴に置かないこと。',
    factoryUsageVi: 'Không đặt mạnh dụng cụ hay vật nặng lên mặt bàn rà phẳng.',
  },
  // Machining
  {
    kanji: '旋盤',
    reading: 'せんばん',
    romaji: 'senban',
    meaningVi: 'Máy tiện',
    category: 'machining',
    factoryUsageJa: '旋盤で丸棒の外径削りと端面削りを行います。',
    factoryUsageVi: 'Dùng máy tiện để tiện trụ ngoài và tiện mặt đầu thanh tròn.',
    examTip: 'CẤM tuyệt đối đeo găng tay vải (軍手) khi vận hành máy tiện vì dễ bị cuốn vào mâm cặp (チャック).',
  },
  {
    kanji: 'フライス盤',
    reading: 'ふらいすばん',
    romaji: 'furaisuban',
    meaningVi: 'Máy phay',
    category: 'machining',
    factoryUsageJa: '立フライス盤で溝加工と平面加工を行います。',
    factoryUsageVi: 'Gia công rãnh và gia công mặt phẳng trên máy phay đứng.',
    examTip: 'Phân biệt phay thuận (ダウンカット) và phay nghịch (アップカット).',
  },
  {
    kanji: 'ボール盤',
    reading: 'ぼーるばん',
    romaji: 'booruban',
    meaningVi: 'Máy khoan bàn / máy khoan đứng',
    category: 'machining',
    factoryUsageJa: 'ボール盤作業では必ずワークをバイスで固定し、手袋を外します。',
    factoryUsageVi: 'Khi khoan phải kẹp chặt phôi bằng ê-tô và tháo găng tay.',
    examTip: 'Không được giữ phôi nhỏ bằng tay không khi khoan vì mũi khoan có thể làm xoay phôi gây đứt tay.',
  },
  {
    kanji: '研削盤',
    reading: 'けんさくばん',
    romaji: 'kensakuban',
    meaningVi: 'Máy mài',
    category: 'machining',
    factoryUsageJa: '研削盤を使う前に、砥石の割れ確認と試運転（1分以上）を行います。',
    factoryUsageVi: 'Trước khi dùng máy mài phải kiểm tra nứt đá và chạy thử không tải (từ 1 phút trở lên).',
    examTip: 'Đá mới thay phải chạy thử 3 phút trở lên; đứng lệch sang bên khi khởi động, không đứng trực diện đá mài.',
  },
  {
    kanji: 'マシニングセンタ',
    reading: 'ましにんぐせんた',
    romaji: 'mashiningu senta',
    meaningVi: 'Trung tâm gia công CNC (Machining Center)',
    category: 'machining',
    factoryUsageJa: 'マシニングセンタはATC（自動工具交換装置）を備えています。',
    factoryUsageVi: 'Trung tâm gia công CNC có bộ thay dao tự động ATC.',
    examTip: 'Đóng kín cửa bảo vệ (安全扉) và kiểm tra khóa liên động (インターロック) khi chạy tự động.',
  },
  {
    kanji: '切削速度',
    reading: 'せっさくそくど',
    romaji: 'sessaku sokudo',
    meaningVi: 'Tốc độ cắt (V, đơn vị m/min)',
    category: 'machining',
    factoryUsageJa: '切削速度 V = πDN / 1000 で計算します。',
    factoryUsageVi: 'Tính tốc độ cắt theo công thức V = πDN / 1000.',
    examTip: 'Công thức hay ra thi nhất trong phần gia công! Nhớ đơn vị D là mm, N là rpm (min⁻¹), V là m/min.',
  },
  {
    kanji: '送り速度',
    reading: 'おくりそくど',
    romaji: 'okuri sokudo',
    meaningVi: 'Tốc độ tiến dao (Vf, đơn vị mm/min)',
    category: 'machining',
    factoryUsageJa: '送り速度が速すぎると仕上げ面が粗くなります。',
    factoryUsageVi: 'Tốc độ tiến dao quá nhanh sẽ làm bề mặt gia công bị nhám.',
  },
  {
    kanji: '切りくず',
    reading: 'きりくず',
    romaji: 'kirikuzu',
    meaningVi: 'Phoi cắt (mạt kim loại)',
    category: 'machining',
    factoryUsageJa: '切りくずは素手で触らず、ブラシやフックで取り除きます。',
    factoryUsageVi: 'Không chạm tay trần vào phoi cắt, phải dùng chổi hoặc móc gạt phoi.',
    examTip: 'Cấm thổi khí nén (エアブロー) bừa bãi vì phoi bay vào mắt hoặc vào băng máy.',
  },
  {
    kanji: '切削油',
    reading: 'せっさくゆ',
    romaji: 'sessakuyu',
    meaningVi: 'Dầu cắt gọt / dung dịch tưới nguội (Coolant)',
    category: 'machining',
    factoryUsageJa: '切削油には冷却・潤滑・切りくず排出の3つの役割があります。',
    factoryUsageVi: 'Dầu cắt gọt có 3 vai trò chính: làm mát, bôi trơn và đẩy phoi.',
    examTip: 'Câu hỏi tủ: 3 tác dụng của 切削油 là 冷却 (làm mát), 潤滑 (bôi trơn), 切りくず排出 (thoát phoi).',
  },
  {
    kanji: 'チャック',
    reading: 'ちゃっく',
    romaji: 'chakku',
    meaningVi: 'Mâm cặp (máy tiện)',
    category: 'machining',
    factoryUsageJa: 'チャックハンドルを差し込んだまま機械を起動してはいけません。',
    factoryUsageVi: 'Tuyệt đối không khởi động máy khi còn cắm chìa vặn mâm cặp.',
    examTip: 'Quên rút チャックハンドル là lỗi tai nạn nghiêm trọng thường gặp trong đề thi KYT.',
  },
  {
    kanji: 'バイト',
    reading: 'ばいと',
    romaji: 'baito',
    meaningVi: 'Dao tiện',
    category: 'machining',
    factoryUsageJa: 'バイトの刃先はワークの中心高さ（芯高）に合わせます。',
    factoryUsageVi: 'Mũi dao tiện phải gá đúng tầm tâm (độ cao tâm) của phôi.',
  },
  {
    kanji: 'バリ取り',
    reading: 'ばりとり',
    romaji: 'baritori',
    meaningVi: 'Làm sạch ba-via (Deburring)',
    category: 'machining',
    factoryUsageJa: '加工後にやすりや面取りカッターでバリ取りを行います。',
    factoryUsageVi: 'Sau gia công dùng dũa hoặc dao vát mép để làm sạch ba-via.',
  },
  {
    kanji: '面取り',
    reading: 'めんとり',
    romaji: 'mentori',
    meaningVi: 'Vát mép (Chamfering)',
    category: 'machining',
    factoryUsageJa: '図面にC2とあれば、45度で2mmの面取りを行います。',
    factoryUsageVi: 'Bản vẽ ghi C2 nghĩa là vát mép 45 độ kích thước 2 mm.',
  },
  {
    kanji: 'タップ',
    reading: 'たっぷ',
    romaji: 'tappu',
    meaningVi: 'Mũi ta-rô (tạo ren trong)',
    category: 'machining',
    factoryUsageJa: '下穴をあけてからタップでめねじを切ります。',
    factoryUsageVi: 'Khoan lỗ dẫn trước rồi dùng mũi ta-rô cắt ren trong.',
    examTip: 'Đường kính lỗ khoan dẫn (下穴径) gần đúng = đường kính danh nghĩa - bước ren (D - P). Ví dụ M10x1.5 -> lỗ ~8.5 mm.',
  },
  {
    kanji: 'リーマ',
    reading: 'りーま',
    romaji: 'riima',
    meaningVi: 'Dao doa lỗ (Reamer)',
    category: 'machining',
    factoryUsageJa: 'ドリル加工後にリーマで穴を精密に仕上げます。',
    factoryUsageVi: 'Sau khi khoan thì dùng dao doa để tinh chỉnh lỗ chính xác.',
    examTip: 'Khi rút dao doa ra khỏi lỗ, KHÔNG được quay ngược chiều (逆回転禁止) vì sẽ làm hỏng lưỡi dao và xước lỗ.',
  },
  // Drawing
  {
    kanji: '第三角法',
    reading: 'だいさんかくほう',
    romaji: 'daisankakuhou',
    meaningVi: 'Phương pháp chiếu góc thứ ba (chuẩn JIS Nhật Bản)',
    category: 'drawing',
    factoryUsageJa: '日本のJIS機械製図では原則として第三角法を使います。',
    factoryUsageVi: 'Bản vẽ cơ khí JIS của Nhật về nguyên tắc dùng phương pháp chiếu góc thứ ba.',
    examTip: 'Trong góc chiếu thứ ba: nhìn từ trên -> vẽ ở trên (平面図); nhìn từ phải -> vẽ bên phải (右側面図).',
  },
  {
    kanji: '公差',
    reading: 'こうさ',
    romaji: 'kousa',
    meaningVi: 'Dung sai (Tolerance)',
    category: 'drawing',
    factoryUsageJa: '寸法公差の範囲内に収まっているか検査します。',
    factoryUsageVi: 'Kiểm tra xem kích thước có nằm trong phạm vi dung sai cho phép hay không.',
    examTip: 'Dung sai = Giới hạn lớn nhất (最大許容寸法) - Giới hạn nhỏ nhất (最小許容寸法).',
  },
  {
    kanji: 'はめあい',
    reading: 'はめあい',
    romaji: 'hameai',
    meaningVi: 'Lắp ghép (trục và lỗ)',
    category: 'drawing',
    factoryUsageJa: 'すきまばめ・中間ばめ・しまりばめの3種類があります。',
    factoryUsageVi: 'Có 3 loại lắp ghép: lắp lỏng (すきまばめ), lắp trung gian (中間ばめ), lắp chặt (しまりばめ).',
    examTip: 'Chữ in HOA là lỗ (ví dụ H7), chữ thường là trục (ví dụ g6).',
  },
  {
    kanji: '表面粗さ',
    reading: 'ひょうめんあらさ',
    romaji: 'hyoumen arasa',
    meaningVi: 'Độ nhám bề mặt (Surface roughness)',
    category: 'drawing',
    factoryUsageJa: 'Ra 1.6 は Ra 6.3 より表面が滑らかです。',
    factoryUsageVi: 'Ra 1.6 có bề mặt mịn hơn Ra 6.3.',
    examTip: 'Giá trị Ra càng NHỎ thì bề mặt càng MỊN (nhẵn bóng).',
  },
  {
    kanji: '幾何公差',
    reading: 'きかこうさ',
    romaji: 'kika kousa',
    meaningVi: 'Dung sai hình học (GD&T)',
    category: 'drawing',
    factoryUsageJa: '平面度・真円度・平行度・直角度などが幾何公差です。',
    factoryUsageVi: 'Độ phẳng, độ tròn, độ song song, độ vuông góc là các dung sai hình học.',
  },
  {
    kanji: '断面図',
    reading: 'だんめんず',
    romaji: 'danmenzu',
    meaningVi: 'Hình cắt (Section view)',
    category: 'drawing',
    factoryUsageJa: '内部構造を分かりやすく示すために断面図にハッチングを描きます。',
    factoryUsageVi: 'Vẽ gạch mặt cắt (hatching 45°) trên hình cắt để thể hiện rõ kết cấu bên trong.',
  },
  // Safety
  {
    kanji: '危険予知トレーニング',
    reading: 'きけんよちとれーにんぐ',
    romaji: 'kiken yochi toreeningu (KYT)',
    meaningVi: 'Đào tạo dự đoán nguy hiểm (KYT)',
    category: 'safety',
    factoryUsageJa: '作業前にチームでKYTを行い、潜在的な危険を洗い出します。',
    factoryUsageVi: 'Trước khi làm việc cả nhóm thực hiện KYT để tìm ra các mối nguy tiềm ẩn.',
    examTip: '4 bước KYT: 1R Nắm hiện trạng -> 2R Tìm bản chất nguy hiểm -> 3R Đề ra đối sách -> 4R Đặt mục tiêu hành động.',
  },
  {
    kanji: 'ヒヤリハット',
    reading: 'ひやりはっと',
    romaji: 'hiyari hatto',
    meaningVi: 'Sự cố suýt xảy ra (Near-miss)',
    category: 'safety',
    factoryUsageJa: '重大事故を防ぐために、ヒヤリハットを必ず報告します。',
    factoryUsageVi: 'Luôn báo cáo các tình huống suýt gây tai nạn để phòng tránh tai nạn nghiêm trọng.',
    examTip: 'Định luật Heinrich (ハインリッヒの法則): 1 tai nạn nặng : 29 tai nạn nhẹ : 300 Hiyari-Hatto.',
  },
  {
    kanji: '5S活動',
    reading: 'ごえすかつどう',
    romaji: 'go-esu katsudou',
    meaningVi: 'Hoạt động 5S (Sàng lọc - Sắp xếp - Sạch sẽ - Săn sóc - Sẵn sàng)',
    category: 'safety',
    factoryUsageJa: '整理・整頓・清掃・清潔・躾（しつけ）が5Sです。',
    factoryUsageVi: '5S gồm Seiri (Sàng lọc), Seiton (Sắp xếp), Seisou (Sạch sẽ), Seiketsu (Săn sóc), Shitsuke (Kỷ luật/Sẵn sàng).',
    examTip: 'Hay nhầm giữa 整理 (bỏ đồ không cần thiết) và 整頓 (đặt đồ cần thiết đúng chỗ dễ lấy).',
  },
  {
    kanji: '保護メガネ',
    reading: 'ほごめがね',
    romaji: 'hogo megane',
    meaningVi: 'Kính bảo hộ',
    category: 'safety',
    factoryUsageJa: '切削や研削作業では必ず保護メガネを着用します。',
    factoryUsageVi: 'Khi cắt gọt hoặc mài bắt buộc phải đeo kính bảo hộ.',
  },
  {
    kanji: '軍手',
    reading: 'ぐんて',
    romaji: 'gunte',
    meaningVi: 'Găng tay vải bảo hộ',
    category: 'safety',
    factoryUsageJa: '旋盤やボール盤など回転機械では軍手の使用が禁止されています。',
    factoryUsageVi: 'Cấm dùng găng tay vải khi vận hành máy quay như máy tiện, máy khoan.',
    examTip: 'CÂU HỎI TỦ 100% RA THI: Máy quay (回転体) -> CẤM đeo 軍手 để tránh bị cuốn tay (巻き込まれ災害).',
  },
  {
    kanji: '玉掛け',
    reading: 'たまかけ',
    romaji: 'tamakake',
    meaningVi: 'Móc cáp / treo buộc tải cho cần trục',
    category: 'safety',
    factoryUsageJa: '吊り荷の下には絶対に入ってはいけません。',
    factoryUsageVi: 'Tuyệt đối không đi vào dưới vật đang được cẩu.',
    examTip: 'Công việc 玉掛け cho cầu trục trên 1 tấn bắt buộc phải có chứng chỉ hành nghề (玉掛け技能講習).',
  },
  {
    kanji: '指差呼称',
    reading: 'しさこしょう',
    romaji: 'shisa koshou',
    meaningVi: 'Chỉ tay gọi tên xác nhận (Pointing and Calling)',
    category: 'safety',
    factoryUsageJa: 'スイッチ操作の前に「電源オフ、ヨシ！」と指差呼称します。',
    factoryUsageVi: 'Trước khi thao tác công tắc hãy chỉ tay hô to "Nguồn OFF, OK!".',
  },
  {
    kanji: '非常停止ボタン',
    reading: 'ひじょうていしぼたん',
    romaji: 'hijou teishi botan',
    meaningVi: 'Nút dừng khẩn cấp (E-Stop)',
    category: 'safety',
    factoryUsageJa: '異常を感じたらすぐに非常停止ボタンを押してください。',
    factoryUsageVi: 'Nếu thấy bất thường hãy nhấn ngay nút dừng khẩn cấp.',
  },
  // Materials & Heat Treatment
  {
    kanji: '焼き入れ',
    reading: 'やきいれ',
    romaji: 'yakiire',
    meaningVi: 'Tôi thép (Quenching — làm tăng độ cứng)',
    category: 'materials',
    factoryUsageJa: '鋼を高温に加熱して急冷する焼き入れで硬さを高めます。',
    factoryUsageVi: 'Nung thép đến nhiệt độ cao rồi làm nguội nhanh để tăng độ cứng.',
    examTip: 'Sau khi 焼き入れ (cứng nhưng giòn), thường phải 焼き戻し (ram) để tăng độ dai.',
  },
  {
    kanji: '焼き戻し',
    reading: 'やきもどし',
    romaji: 'yakimodoshi',
    meaningVi: 'Ram thép (Tempering — giảm giòn, tăng độ dai)',
    category: 'materials',
    factoryUsageJa: '焼き入れ後に焼き戻しを行い、粘り強さ（靭性）を与えます。',
    factoryUsageVi: 'Thực hiện ram sau khi tôi để tạo độ dai (靭性) và khử ứng suất dư.',
  },
  {
    kanji: '焼きなまし',
    reading: 'やきなまし',
    romaji: 'yakinamashi',
    meaningVi: 'Ủ thép (Annealing — làm mềm dễ gia công)',
    category: 'materials',
    factoryUsageJa: '炉の中でゆっくり冷却する焼きなましで材料を軟化させます。',
    factoryUsageVi: 'Làm nguội chậm trong lò (ủ) để làm mềm vật liệu, dễ cắt gọt.',
  },
  {
    kanji: 'ステンレス鋼',
    reading: 'すてんれすこう',
    romaji: 'sutenresukou',
    meaningVi: 'Thép không gỉ (Inox, ví dụ SUS304)',
    category: 'materials',
    factoryUsageJa: 'SUS304は錆びにくいが、加工硬化しやすく難削材です。',
    factoryUsageVi: 'SUS304 chống gỉ tốt nhưng dễ bị hóa bền khi cắt nên thuộc nhóm vật liệu khó gia công.',
  },
  {
    kanji: '炭素鋼',
    reading: 'たんそこう',
    romaji: 'tansokou',
    meaningVi: 'Thép cacbon (ví dụ S45C)',
    category: 'materials',
    factoryUsageJa: 'S45Cは炭素含有量が約0.45%の機械構造用炭素鋼です。',
    factoryUsageVi: 'S45C là thép cacbon kết cấu máy có hàm lượng cacbon khoảng 0.45%.',
    examTip: 'Số 45 trong S45C biểu thị hàm lượng Cacbon ~0.45%. SS400: 400 là giới hạn bền kéo tối thiểu 400 N/mm² (MPa).',
  },
  // QC
  {
    kanji: '不適合品',
    reading: 'ふてきごうひん',
    romaji: 'futekigouhin',
    meaningVi: 'Sản phẩm không phù hợp / hàng lỗi (NG)',
    category: 'qc',
    factoryUsageJa: '不適合品は赤い箱に隔離し、良品と混ざらないようにします。',
    factoryUsageVi: 'Hàng lỗi phải cách ly vào thùng đỏ để không bị lẫn với hàng đạt (良品).',
    examTip: 'Không tự ý sửa hay giấu hàng NG — phải cách ly (隔離), dán nhãn nhận diện và báo cáo quản lý (報連相).',
  },
  {
    kanji: 'ポカヨケ',
    reading: 'ぽかよけ',
    romaji: 'pokayoke',
    meaningVi: 'Cơ cấu chống sai sót do con người (Mistake-proofing)',
    category: 'qc',
    factoryUsageJa: '逆向きにセットできない治具はポカヨケの一例です。',
    factoryUsageVi: 'Đồ gá thiết kế không thể đặt ngược phôi là một ví dụ về Poka-Yoke.',
  },
  {
    kanji: '報連相',
    reading: 'ほうれんそう',
    romaji: 'hourensou',
    meaningVi: 'Báo cáo - Liên lạc - Thảo luận (報告・連絡・相談)',
    category: 'qc',
    factoryUsageJa: '異常が起きたらすぐに上司へ報連相を行います。',
    factoryUsageVi: 'Khi xảy ra bất thường phải thực hiện Hou-Ren-Sou ngay cho cấp trên.',
  },
  {
    kanji: '標準作業書',
    reading: 'ひょうじゅんさぎょうしょ',
    romaji: 'hyoujun sagyousho',
    meaningVi: 'Bảng tiêu chuẩn thao tác (SOP)',
    category: 'qc',
    factoryUsageJa: '必ず標準作業書の手順通りに作業を行います。',
    factoryUsageVi: 'Luôn làm việc đúng theo trình tự trong bảng tiêu chuẩn thao tác.',
  },
];

// ============================================================================
// 2. JIS DRAWING SYMBOLS DICTIONARY
// ============================================================================
const DRAWING_SYMBOLS: DrawingSymbolEntry[] = [
  {
    symbol: '第三角法',
    aliases: ['third angle', 'góc chiếu thứ 3', 'góc chiếu thứ ba', 'daisankakuhou', 'chiếu góc 3'],
    nameJa: '第三角法',
    reading: 'だいさんかくほう',
    nameVi: 'Phương pháp chiếu góc thứ ba',
    category: 'Phương pháp chiếu (投影法)',
    meaningVi:
      'Tiêu chuẩn vẽ bản vẽ cơ khí JIS tại Nhật. Hình chiếu đặt cùng phía với hướng nhìn: nhìn từ trên vẽ phía trên (平面図), nhìn từ phải vẽ bên phải (右側面図).',
    example: 'Ký hiệu biểu tượng: hình nón cụt nằm bên trái, hai vòng tròn đồng tâm nằm bên phải.',
    examTip: 'Nhớ mẹo: "Nhìn phía nào đặt phía đó". Khác với góc chiếu thứ nhất (第一角法 - châu Âu).',
  },
  {
    symbol: 'Ø (φ)',
    aliases: ['ø', 'φ', 'phi', 'đường kính', 'duong kinh', 'diameter', 'まる'],
    nameJa: '直径記号（まる・ファイ）',
    reading: 'ちょっけいきごう',
    nameVi: 'Ký hiệu đường kính',
    category: 'Kích thước hình học (寸法記号)',
    meaningVi: 'Biểu thị đường kính của mặt trụ tròn hoặc lỗ tròn, đặt trước con số kích thước.',
    example: 'Ø20 = Đường kính 20 mm; 4-Ø8 = 4 lỗ đường kính 8 mm.',
    examTip: 'SØ (hoặc SR) là đường kính (bán kính) hình cầu (球の直径・半径).',
  },
  {
    symbol: 'R',
    aliases: ['r', 'bán kính', 'ban kinh', 'radius', 'bo góc'],
    nameJa: '半径記号（アール）',
    reading: 'はんけいきごう',
    nameVi: 'Ký hiệu bán kính',
    category: 'Kích thước hình học (寸法記号)',
    meaningVi: 'Biểu thị bán kính của cung tròn hoặc góc bo tròn, đặt trước giá trị số.',
    example: 'R5 = Bo tròn bán kính 5 mm; CR5 = Bán kính được kiểm soát chặt.',
    examTip: 'Khi vẽ cung tròn hoàn chỉnh (cả vòng tròn) phải ghi Ø, chỉ ghi R cho cung tròn không khép kín hoặc góc bo.',
  },
  {
    symbol: 'C',
    aliases: ['c', 'chamfer', 'vát mép', 'vat mep', '面取り'],
    nameJa: '45度面取り記号（シー）',
    reading: 'めんとりきごう',
    nameVi: 'Ký hiệu vát mép 45°',
    category: 'Gia công mép (面取り)',
    meaningVi: 'Biểu thị vát mép góc 45 độ với chiều rộng cạnh vát bằng con số theo sau.',
    example: 'C2 = Vát mép 2 mm × 45°. Nếu góc khác 45° phải ghi rõ, ví dụ 2×30°.',
    examTip: 'Ký hiệu C CHỈ dùng cho góc 45 độ. Không dùng C cho góc 30° hay 60°.',
  },
  {
    symbol: 'M',
    aliases: ['m', 'ren', 'metric', 'ねじ', 'thread', 'm8', 'm10'],
    nameJa: 'メートルねじ記号',
    reading: 'めーとるねじきごう',
    nameVi: 'Ký hiệu ren hệ mét (ISO Metric Thread)',
    category: 'Ren (ねじ)',
    meaningVi: 'Biểu thị ren hệ mét với đường kính danh nghĩa theo sau. Nếu là ren bước mịn (細目ねじ) sẽ ghi thêm × bước ren.',
    example: 'M10 = Ren mét đường kính 10 mm bước thô (P=1.5); M10×1.25 = Ren bước mịn P=1.25 mm.',
    examTip: 'Lỗ khoan dẫn (下穴径) trước khi ta-rô tính xấp xỉ: Đường kính danh nghĩa - Bước ren (ví dụ M8×1.25 -> khoan Ø6.8 mm).',
  },
  {
    symbol: 'Ra',
    aliases: ['ra', 'rz', 'độ nhám', 'do nham', 'nhám', 'roughness', '表面粗さ'],
    nameJa: '算術平均粗さ（表面性状）',
    reading: 'さんじゅつへいきんあらさ',
    nameVi: 'Độ nhám trung bình số học Ra (µm)',
    category: 'Độ nhám bề mặt (表面粗さ)',
    meaningVi:
      'Chỉ số tiêu chuẩn JIS biểu thị độ nhám bề mặt theo đơn vị micromet (µm). Giá trị Ra càng nhỏ thì bề mặt càng mịn và yêu cầu gia công tinh (tiện tinh, mài) càng cao.',
    example: 'Ra 12.5 (gia công thô), Ra 3.2 (gia công trung bình), Ra 1.6 (gia công tinh), Ra 0.4 (mài tinh).',
    examTip: 'Cẩn thận bẫy thi: Ra 1.6 MỊN HƠN Ra 6.3. Nếu có vòng tròn nhỏ trong dấu căn (○) nghĩa là KHÔNG được cắt gọt (除去加工しない).',
  },
  {
    symbol: '▽▽▽',
    aliases: ['▽', '▽▽', '▽▽▽', 'tam giác', 'tam giac', 'sankaku', '仕上げ記号'],
    nameJa: '旧仕上げ記号（三角記号）',
    reading: 'きゅうしあげきごう',
    nameVi: 'Ký hiệu độ nhám cũ (hình tam giác)',
    category: 'Độ nhám bề mặt (旧JIS)',
    meaningVi:
      'Ký hiệu JIS cũ vẫn gặp trên nhiều bản vẽ nhà máy Nhật: ▽ (thô ~Ra 25), ▽▽ (bán tinh ~Ra 6.3), ▽▽▽ (tinh ~Ra 1.6), ▽▽▽▽ (siêu tinh ~Ra 0.2).',
    example: 'Nhiều dấu ▽ hơn = bề mặt mịn hơn.',
    examTip: 'Đề thi Tokutei rất hay quy đổi: ▽▽ ≈ Ra 6.3, ▽▽▽ ≈ Ra 1.6.',
  },
  {
    symbol: 'H7/g6',
    aliases: ['h7', 'g6', 'h7/g6', 'dung sai', 'lắp ghép', 'lap ghep', 'はめあい', 'fit', 'tolerance'],
    nameJa: 'はめあい公差（穴基準すきまばめ）',
    reading: 'はめあいこうさ',
    nameVi: 'Dung sai lắp ghép theo hệ thống lỗ (lắp lỏng)',
    category: 'Dung sai & Lắp ghép (公差・はめあい)',
    meaningVi:
      'Chữ IN HOA (H7) biểu thị dung sai LỖ (穴), chữ THƯỜNG (g6) biểu thị dung sai TRỤC (軸). Số 7, 6 là cấp chính xác IT (số càng nhỏ càng chính xác). H7/g6 là lắp lỏng chính xác (すきまばめ).',
    example: 'Ø20 H7/g6: Lỗ 20 (+0.021 / 0), Trục 20 (-0.007 / -0.020) -> luôn có khe hở nhỏ để trượt êm.',
    examTip: 'Mẹo nhớ cực nhanh: HOA = Lỗ (H7), thường = Trục (g6). Số IT càng nhỏ dung sai càng hẹp (IT6 chính xác hơn IT7).',
  },
  {
    symbol: '⊥',
    aliases: ['⊥', 'vuông góc', 'vuong goc', 'perpendicularity', '直角度'],
    nameJa: '直角度',
    reading: 'ちょっかくど',
    nameVi: 'Độ vuông góc (Perpendicularity)',
    category: 'Dung sai hình học — Định hướng (姿勢公差)',
    meaningVi: 'Quy định sai lệch cho phép về góc 90° của một mặt hoặc đường tâm so với chuẩn (Datum A).',
    example: '[ ⊥ | 0.02 | A ] = Mặt này phải vuông góc với chuẩn A trong phạm vi 0.02 mm.',
    examTip: 'Độ vuông góc BẮT BUỘC phải có mặt chuẩn (データム - Datum như A, B).',
  },
  {
    symbol: '//',
    aliases: ['//', '∥', 'song song', 'parallelism', '平行度'],
    nameJa: '平行度',
    reading: 'へいこうど',
    nameVi: 'Độ song song (Parallelism)',
    category: 'Dung sai hình học — Định hướng (姿勢公差)',
    meaningVi: 'Quy định sai lệch song song cho phép giữa bề mặt hoặc trục được chỉ định với chuẩn Datum.',
    example: '[ // | 0.05 | A ] = Bề mặt phải nằm giữa hai mặt phẳng song song với chuẩn A cách nhau 0.05 mm.',
    examTip: 'Luôn đi kèm Datum (chuẩn). Đo kiểm thường dùng đồng hồ so (ダイヤルゲージ) trên bàn rà phẳng.',
  },
  {
    symbol: '◎',
    aliases: ['◎', 'đồng tâm', 'dong tam', 'concentricity', '同軸度', '同心度'],
    nameJa: '同心度・同軸度',
    reading: 'どうしんど・どうじくど',
    nameVi: 'Độ đồng tâm / Độ đồng trục',
    category: 'Dung sai hình học — Vị trí (位置公差)',
    meaningVi: 'Quy định độ lệch cho phép giữa tâm đường tròn (hoặc đường trục) so với trục chuẩn Datum.',
    example: '[ ◎ | Ø0.03 | A ] = Trục bậc nhỏ phải đồng trục với trục chuẩn A trong hình trụ đường kính 0.03 mm.',
    examTip: 'Luôn cần Datum. Phân biệt với độ đảo tròn (↗ 円周振れ) vốn đo dễ hơn bằng đồng hồ so khi quay trục.',
  },
  {
    symbol: '◯',
    aliases: ['◯', '○', 'độ tròn', 'do tron', 'roundness', 'circularity', '真円度'],
    nameJa: '真円度',
    reading: 'しんえんど',
    nameVi: 'Độ tròn (Circularity / Roundness)',
    category: 'Dung sai hình học — Hình dạng (形状公差)',
    meaningVi: 'Quy định mức độ sai lệch của mặt cắt ngang hình tròn so với đường tròn hình học lý tưởng.',
    example: '[ ◯ | 0.01 ] = Mặt cắt tròn phải nằm giữa 2 đường tròn đồng tâm cách nhau 0.01 mm.',
    examTip: 'Độ tròn (◯) và Độ phẳng (⏥) là dung sai HÌNH DẠNG nên KHÔNG có Datum chuẩn.',
  },
  {
    symbol: '⏥',
    aliases: ['⏥', 'độ phẳng', 'do phang', 'flatness', '平面度'],
    nameJa: '平面度',
    reading: 'へいめんど',
    nameVi: 'Độ phẳng (Flatness)',
    category: 'Dung sai hình học — Hình dạng (形状公差)',
    meaningVi: 'Quy định độ lồi lõm tối đa cho phép của một bề mặt phẳng so với mặt phẳng lý tưởng.',
    example: '[ ⏥ | 0.02 ] = Toàn bộ bề mặt nằm giữa 2 mặt phẳng song song cách nhau 0.02 mm.',
    examTip: 'Không cần Datum vì chỉ đánh giá hình dạng của chính bề mặt đó.',
  },
  {
    symbol: '↗',
    aliases: ['↗', 'độ đảo', 'do dao', 'runout', '振れ', '円周振れ'],
    nameJa: '円周振れ',
    reading: 'えんしゅうぶれ',
    nameVi: 'Độ đảo hướng kính / độ đảo tròn (Circular Runout)',
    category: 'Dung sai hình học — Độ đảo (振れ公差)',
    meaningVi: 'Sai lệch dao động tối đa trên đồng hồ so khi quay chi tiết 1 vòng quanh trục chuẩn Datum.',
    example: '[ ↗ | 0.03 | A ] = Khi quay quanh trục A, kim đồng hồ so dao động tối đa 0.03 mm.',
    examTip: 'Ký hiệu 1 mũi tên (↗) là độ đảo tròn (円周振れ); 2 mũi tên (↗↗) là độ đảo toàn phần (全振れ).',
  },
  {
    symbol: '□',
    aliases: ['□', 'hình vuông', 'hinh vuong', 'square', '正方形'],
    nameJa: '正方形の辺記号',
    reading: 'せいほうけいのへんきごう',
    nameVi: 'Ký hiệu cạnh hình vuông',
    category: 'Kích thước hình học (寸法記号)',
    meaningVi: 'Biểu thị mặt cắt là hình vuông có chiều dài mỗi cạnh bằng số phía sau.',
    example: '□20 = Mặt cắt vuông 20 mm × 20 mm.',
    examTip: 'Giúp giảm bớt một hình chiếu khi thể hiện thanh vuông hoặc đầu trục vuông.',
  },
  {
    symbol: 't',
    aliases: ['t', 'độ dày', 'do day', 'thickness', '板厚'],
    nameJa: '板厚記号（ティー）',
    reading: 'いたあつきごう',
    nameVi: 'Ký hiệu độ dày tấm (Thickness)',
    category: 'Kích thước hình học (寸法記号)',
    meaningVi: 'Biểu thị chiều dày của chi tiết dạng tấm phẳng.',
    example: 't=3.2 hoặc t3.2 = Tấm kim loại dày 3.2 mm.',
    examTip: 'Thường ghi bên cạnh hình chiếu chính hoặc trong khung chú thích để không cần vẽ thêm hình chiếu cạnh.',
  },
];

// ============================================================================
// 3. WORKSHOP SAFETY RULES DATABASE
// ============================================================================
const SAFETY_RULES: SafetyRuleEntry[] = [
  {
    id: 'gloves-rotating',
    keywords: ['găng tay', 'gang tay', 'máy tiện', 'may tien', 'máy khoan', 'may khoan', 'quay', 'cuốn', '手袋', '軍手', '旋盤', 'ボール盤', '回転'],
    titleJa: '回転機械での手袋（軍手）使用禁止',
    reading: 'かいてんきかいでのてぶくろ（ぐんて）しようきんし',
    titleVi: 'Quy tắc CẤM đeo găng tay vải khi vận hành máy quay (máy tiện, máy khoan, máy phay)',
    riskLevel: 'CRITICAL',
    ruleJa: '旋盤・ボール盤・フライス盤などの回転機械を操作するときは、巻き込まれ防止のため軍手・手袋を絶対に着用してはいけません。',
    ruleVi:
      'Tuyệt đối KHÔNG đeo găng tay vải (軍手) khi đứng máy tiện, máy khoan bàn, máy phay hoặc các thiết bị có trục quay để tránh tai nạn bị cuốn tay (巻き込まれ災害).',
    doList: [
      'Tháo bỏ găng tay vải, đồng hồ, nhẫn; cài gọn cổ tay áo trước khi bật máy.',
      'Kẹp chặt phôi bằng ê-tô (バイス) hoặc mâm cặp (チャック) chắc chắn.',
      'Chỉ đeo găng tay chống cắt khi vận chuyển phôi sắc hoặc lúc máy ĐÃ DỪNG HOÀN TOÀN.',
    ],
    dontList: [
      'Không đeo găng tay vải (軍手) chạm gần mâm cặp, mũi khoan, trục chính đang quay.',
      'Không dùng tay trần giữ phôi nhỏ khi khoan trên máy khoan bàn.',
      'Không mặc quần áo bảo hộ rộng thùng thình hoặc để tóc dài xõa.',
    ],
    examTrap: 'Đề thi Tokutei hay đánh bẫy: "Đeo găng tay vải khi khoan để tránh phoi nóng làm bỏng tay -> ĐÚNG hay SAI?" => Đáp án: SAI (×), tuyệt đối cấm đeo găng tay vải với máy quay!',
  },
  {
    id: 'chip-removal',
    keywords: ['phoi', 'mạt', 'mạt sắt', 'thổi khí', 'khí nén', '切りくず', 'エアブロー', 'ブラシ'],
    titleJa: '切りくず除去の安全ルール',
    reading: 'きりくずじょきょのあんぜんるーる',
    titleVi: 'Quy tắc an toàn khi dọn phoi cắt (切りくず)',
    riskLevel: 'HIGH',
    ruleJa: '切りくずは必ず機械を停止してから、ブラシや専用フックで除去します。素手やエアブローでの清掃は禁止です。',
    ruleVi:
      'Luôn DỪNG MÁY hoàn toàn rồi mới dọn phoi bằng chổi (ブラシ) hoặc móc kéo phoi (フック). Cấm dùng tay trần bốc phoi và hạn chế/cấm dùng súng khí nén (エアブロー) thổi phoi.',
    doList: [
      'Dừng trục chính hoàn toàn trước khi dọn phoi.',
      'Dùng chổi quét phoi, móc sắt chuyên dụng hoặc máy hút phoi.',
      'Đeo kính bảo hộ (保護メガネ) xuyên suốt quá trình gia công và vệ sinh.',
    ],
    dontList: [
      'Không dùng tay trần kéo phoi dài (phoi rất sắc và nóng, dễ cắt sâu vào tay).',
      'Không dọn phoi khi máy đang chạy.',
      'Không thổi khí nén vào người, quần áo hoặc làm phoi bắn vào mắt người khác và băng máy.',
    ],
    examTrap: 'Câu hỏi hay gặp: Dùng súng hơi (エアブロー) thổi bụi trên quần áo bảo hộ có được không? => CẤM (NG), khí nén có thể gây tổn thương mắt, tai hoặc lọt khí vào mạch máu qua vết xước.',
  },
  {
    id: 'eye-protection',
    keywords: ['kính', 'mắt', 'bảo hộ', '保護メガネ', 'めがね', 'bụi', 'mài', 'grinding', '研削'],
    titleJa: '保護メガネの着用と研削盤の安全',
    reading: 'ほごめがねのちゃくようとけんさくばんのあんぜん',
    titleVi: 'Quy tắc đeo kính bảo hộ & an toàn máy mài',
    riskLevel: 'HIGH',
    ruleJa: '切削・研削・エア作業では必ず保護メガネを着用し、研削盤は起動前に砥石の点検と試運転を行います。',
    ruleVi:
      'Bắt buộc đeo kính bảo hộ (保護メガネ) khi cắt gọt, mài, đánh ba-via. Với máy mài, phải kiểm tra vết nứt đá (打音検査), giữ khe hở giá đỡ phôi ≤ 3 mm và chạy thử trước khi dùng.',
    doList: [
      'Đeo kính bảo hộ ôm sát (保護メガネ) ngay cả khi đã đeo kính cận thông thường.',
      'Kiểm tra đá mài và chạy thử không tải ≥ 1 phút mỗi ngày (≥ 3 phút khi thay đá mới).',
      'Đứng lệch sang một bên khi nhấn nút khởi động máy mài.',
    ],
    dontList: [
      'Không dùng mặt bên (側面) của đá mài phẳng thông thường để mài phôi.',
      'Không đứng trực diện trước đá mài khi vừa khởi động.',
      'Không sử dụng đá mài đã quá hạn hoặc có tiếng kêu rè khi gõ kiểm tra.',
    ],
    examTrap: 'Nhớ 2 con số vàng của máy mài (研削盤): Chạy thử đầu ca ≥ 1 phút; chạy thử sau khi thay đá mới ≥ 3 phút.',
  },
  {
    id: 'loto',
    keywords: ['loto', 'lockout', 'bảo trì', 'sửa chữa', 'ngắt điện', 'khóa nguồn', 'ロックアウト', '電源', '点検', '清掃'],
    titleJa: '点検・清掃時の電源遮断とロックアウト（LOTO）',
    reading: 'てんけん・せいそうじのでんげんしゃだんとろっくあうと',
    titleVi: 'Quy tắc Ngắt nguồn & Khóa thẻ an toàn (LOTO) khi kiểm tra/bảo trì máy',
    riskLevel: 'CRITICAL',
    ruleJa: '機械の点検・修理・調整・内部清掃を行う際は、必ず主電源を切り、施錠（ロックアウト）と「作業中」の表示（タグアウト）を行います。',
    ruleVi:
      'Khi kiểm tra, sửa chữa, gỡ kẹt phôi hoặc vệ sinh bên trong máy, bắt buộc tắt nguồn chính (主電源OFF), khóa ổ khóa cá nhân (Lockout) và treo thẻ cảnh báo "Đang bảo trì - Cấm bật nguồn" (Tagout).',
    doList: [
      'Tắt máy, ngắt cầu dao chính và chờ mọi bộ phận dừng hẳn (kể cả khí nén, thủy lực).',
      'Gắn khóa cá nhân và treo biển 作業中・電源投入禁止.',
      'Thử nhấn nút khởi động (Zero-energy check) để xác nhận máy không thể chạy.',
    ],
    dontList: [
      'Không chỉ nhấn nút dừng tạm thời rồi thò tay vào vùng nguy hiểm.',
      'Không nhờ người khác giữ công tắc thay cho việc khóa LOTO.',
      'Không tự ý mở khóa của đồng nghiệp khác.',
    ],
    examTrap: 'Nhấn nút dừng khẩn cấp (非常停止) chưa đủ an toàn cho bảo trì sâu — bắt buộc phải ngắt nguồn chính (主電源遮断) và treo thẻ/khóa.',
  },
  {
    id: 'crane-slinging',
    keywords: ['cầu trục', 'cẩu', 'móc cáp', 'treo', 'nâng hạ', '玉掛け', 'クレーン', '吊り荷'],
    titleJa: 'クレーン・玉掛け作業の安全ルール',
    reading: 'くれーん・たまかけさぎょうのあんぜんるーる',
    titleVi: 'Quy tắc an toàn Cầu trục & Móc cáp (玉掛け)',
    riskLevel: 'CRITICAL',
    ruleJa: '吊り荷の下には絶対に入らない。地切り（じぎり）で安全を確認してから移動する。有資格者以外は玉掛け作業を行わない。',
    ruleVi:
      'Tuyệt đối không đứng hoặc đi qua dưới vật đang cẩu (吊り荷の下立入禁止). Phải nhấc thử cách mặt đất 10–30 cm (地切り - Jigiri) để kiểm tra cân bằng và phanh trước khi di chuyển.',
    doList: [
      'Chỉ người có chứng chỉ (玉掛け技能講習) mới được móc cáp cho cầu trục ≥ 1 tấn.',
      'Kiểm tra dây cáp (ワイヤロープ) không bị đứt sợi, xoắn, gỉ sét trước khi dùng.',
      'Thực hiện nhấc thử (地切り) dừng lại xác nhận trọng tâm và góc cáp (lý tưởng ≤ 60°).',
    ],
    dontList: [
      'Cấm đi qua hoặc đưa tay/chân vào dưới vật đang treo.',
      'Cấm cẩu xiên (斜め引き) hoặc vượt tải trọng định mức (定格荷重).',
      'Cấm vừa cẩu vừa dùng tay trần đỡ trực tiếp dưới đáy kiện hàng.',
    ],
    examTrap: 'Góc mở giữa 2 nhánh cáp (つり角度) càng lớn thì lực căng lên dây cáp càng tăng mạnh — tiêu chuẩn an toàn nên giữ ≤ 60°.',
  },
  {
    id: '5s-kyt',
    keywords: ['5s', 'kyt', 'sắp xếp', 'sàng lọc', 'an toàn', 'hiyari', '整理', '整頓', '清掃', '清潔', '躾', '安全'],
    titleJa: '5S活動とKYT（危険予知トレーニング）の基本',
    reading: 'ごえすかつどうとけいわいてぃーのきほん',
    titleVi: 'Quy tắc nền tảng 5S & Dự đoán nguy hiểm KYT trong xưởng cơ khí',
    riskLevel: 'MEDIUM',
    ruleJa: '5S（整理・整頓・清掃・清潔・躾）を徹底し、作業前にはKYTと指差呼称（しさこしょう）で安全確認を行います。',
    ruleVi:
      'Duy trì nghiêm ngặt 5S để loại bỏ nguy cơ trượt ngã, va chạm và nhầm lẫn; thực hiện KYT + Chỉ tay gọi tên (指差呼称) trước khi thao tác.',
    doList: [
      '整理 (Sàng lọc): Phân loại đồ cần và không cần, loại bỏ đồ không cần.',
      '整頓 (Sắp xếp): Đặt đồ cần thiết đúng vị trí quy định (定位置・定品・定量) để ai cũng lấy được ngay.',
      '清掃 (Sạch sẽ): Quét dọn phoi, lau sạch dầu cắt gọt đổ ra sàn ngay lập tức để tránh trượt ngã.',
      '清潔 (Săn sóc) & 躾 (Kỷ luật): Duy trì 3S đầu và biến thành thói quen tuân thủ nội quy.',
    ],
    dontList: [
      'Không để dây điện, ống hơi, dụng cụ vương vãi trên lối đi an toàn (通路).',
      'Không bỏ qua vết dầu loang trên sàn xưởng.',
      'Không giấu giếm sự cố suýt tai nạn (ヒヤリハット).',
    ],
    examTrap: 'Rất hay hỏi định nghĩa 整理 vs 整頓: 整理 = bỏ đồ không cần; 整頓 = sắp đồ cần gọn gàng đúng chỗ dễ tìm.',
  },
];

// ============================================================================
// 4. PRACTICE QUESTION BANK (12 Authentic Questions across all 6 topics)
// ============================================================================
const PRACTICE_QUESTIONS: PracticeQuestionEntry[] = [
  {
    id: 'pq-safety-1',
    category: 'safety',
    difficulty: 'basic',
    questionJa: 'ボール盤で金属に穴あけ作業を行うときの服装・保護具として、最も適切なものはどれですか。',
    questionVi: 'Khi khoan lỗ kim loại bằng máy khoan bàn, trang phục/đồ bảo hộ nào là phù hợp nhất?',
    options: [
      { ja: '軍手を着用し、ワークを手でしっかり押さえる', vi: 'Đeo găng tay vải và dùng tay giữ chặt phôi' },
      { ja: '軍手は外し、保護メガネを着用してワークをバイスで固定する', vi: 'Tháo găng tay vải, đeo kính bảo hộ và kẹp chặt phôi bằng ê-tô' },
      { ja: '保護メガネは外し、袖をまくらずに作業する', vi: 'Không cần đeo kính bảo hộ và để tay áo thả lỏng' },
      { ja: 'ゴム手袋を二重にして作業する', vi: 'Đeo hai lớp găng tay cao su để làm việc' },
    ],
    correctIndex: 1,
    explanationVi:
      'Máy khoan bàn (ボール盤) có mũi khoan quay tốc độ cao: CẤM đeo găng tay vải (dễ bị cuốn tay), PHẢI đeo kính bảo hộ tránh phoi bắn vào mắt, và PHẢI kẹp phôi chắc chắn bằng ê-tô (バイス).',
  },
  {
    id: 'pq-safety-2',
    category: 'safety',
    difficulty: 'standard',
    questionJa: '研削盤（グラインダー）の砥石を新しく交換した直後の試運転時間として、労働安全衛生規則で定められているのはどれですか。',
    questionVi: 'Theo quy định an toàn lao động Nhật Bản, thời gian chạy thử máy mài ngay sau khi thay đá mài mới là bao lâu?',
    options: [
      { ja: '10秒以上', vi: 'Từ 10 giây trở lên' },
      { ja: '30秒以上', vi: 'Từ 30 giây trở lên' },
      { ja: '1分以上', vi: 'Từ 1 phút trở lên' },
      { ja: '3分以上', vi: 'Từ 3 phút trở lên' },
    ],
    correctIndex: 3,
    explanationVi:
      'Quy định an toàn máy mài: Đầu ca hàng ngày chạy thử ≥ 1 phút (1分以上); ngay sau khi thay đá mài mới (砥石交換後) phải chạy thử ≥ 3 phút (3分以上) và đứng lệch sang bên.',
  },
  {
    id: 'pq-drawing-1',
    category: 'drawing',
    difficulty: 'basic',
    questionJa: 'JIS機械製図の第三角法において、正面図の上側に配置される図面はどれですか。',
    questionVi: 'Trong phương pháp chiếu góc thứ ba chuẩn JIS, hình chiếu đặt ở phía TRÊN hình chiếu đứng (正面図) là hình nào?',
    options: [
      { ja: '平面図（上から見た図）', vi: 'Hình chiếu bằng (nhìn từ trên xuống)' },
      { ja: '下面図（下から見た図）', vi: 'Hình chiếu từ dưới lên' },
      { ja: '右側面図（右から見た図）', vi: 'Hình chiếu cạnh phải (nhìn từ phải)' },
      { ja: '背面図（後ろから見た図）', vi: 'Hình chiếu sau' },
    ],
    correctIndex: 0,
    explanationVi:
      'Trong góc chiếu thứ ba (第三角法), hướng nhìn ở phía nào thì đặt hình chiếu ở phía đó: nhìn từ trên xuống -> 平面図 đặt ngay phía trên 正面図.',
  },
  {
    id: 'pq-drawing-2',
    category: 'drawing',
    difficulty: 'standard',
    questionJa: '図面に「Ø30 H7/g6」と指示されている場合、正しい説明はどれですか。',
    questionVi: 'Khi bản vẽ ghi "Ø30 H7/g6", giải thích nào sau đây là ĐÚNG?',
    options: [
      { ja: 'H7は軸の公差、g6は穴の公差を示す', vi: 'H7 là dung sai trục, g6 là dung sai lỗ' },
      { ja: 'H7は穴の公差、g6は軸の公差を示し、すきまばめになる', vi: 'H7 là dung sai lỗ, g6 là dung sai trục, tạo thành lắp lỏng' },
      { ja: 'H7とg6はどちらも表面粗さを示す', vi: 'Cả H7 và g6 đều chỉ độ nhám bề mặt' },
      { ja: '7のほうが6より公差幅が狭く高精度である', vi: 'Cấp 7 có miền dung sai hẹp và chính xác hơn cấp 6' },
    ],
    correctIndex: 1,
    explanationVi:
      'Chữ IN HOA (H7) luôn là LỖ (穴), chữ thường (g6) luôn là TRỤC (軸). H7/g6 là kiểu lắp lỏng (すきまばめ). Ngoài ra IT6 chính xác hơn IT7.',
  },
  {
    id: 'pq-measuring-1',
    category: 'measuring',
    difficulty: 'basic',
    questionJa: '外側マイクロメータ（最小読取値0.01mm）で測定するとき、測定圧を一定に保つために回す部品はどれですか。',
    questionVi: 'Khi đo bằng thước panme đo ngoài (độ chia 0.01 mm), ta vặn bộ phận nào để giữ lực đo ổn định?',
    options: [
      { ja: 'スピンドル', vi: 'Trục đo (Spindle)' },
      { ja: 'アンビル', vi: 'Đe đo cố định (Anvil)' },
      { ja: 'ラチェットストップ', vi: 'Núm vặn cóc (Ratchet stop)' },
      { ja: 'クランプ', vi: 'Khóa trục (Clamp)' },
    ],
    correctIndex: 2,
    explanationVi:
      'Núm vặn cóc (ラチェットストップ) phát ra tiếng "tạch tạch" (2–3 tiếng) giúp lực ép lên vật đo luôn ổn định, tránh vặn quá chặt làm sai số hoặc hỏng thước.',
  },
  {
    id: 'pq-measuring-2',
    category: 'measuring',
    difficulty: 'standard',
    questionJa: '標準的な外側マイクロメータのシンブル（回転筒）を1回転させると、スピンドルは何mm移動しますか。',
    questionVi: 'Khi xoay ống xoay (Thimble) của panme đo ngoài tiêu chuẩn đúng 1 vòng, trục đo dịch chuyển bao nhiêu mm?',
    options: [
      { ja: '0.01 mm', vi: '0.01 mm' },
      { ja: '0.1 mm', vi: '0.1 mm' },
      { ja: '0.5 mm', vi: '0.5 mm' },
      { ja: '1.0 mm', vi: '1.0 mm' },
    ],
    correctIndex: 2,
    explanationVi:
      'Bước ren trục vít của panme chuẩn là 0.5 mm, nên xoay 1 vòng tiến 0.5 mm. Trên ống xoay chia 50 vạch => mỗi vạch = 0.5 / 50 = 0.01 mm.',
  },
  {
    id: 'pq-machining-1',
    category: 'machining',
    difficulty: 'standard',
    questionJa: '直径 D = 50 mm の丸棒を、切削速度 V = 100 m/min で旋削する場合、主軸回転数 N はおよそ何 rpm（min⁻¹）ですか。（π ≒ 3.14）',
    questionVi: 'Khi tiện thanh tròn đường kính D = 50 mm với tốc độ cắt V = 100 m/min, số vòng quay trục chính N xấp xỉ bao nhiêu rpm? (π ≈ 3.14)',
    options: [
      { ja: '約 318 rpm', vi: 'Khoảng 318 rpm' },
      { ja: '約 637 rpm', vi: 'Khoảng 637 rpm' },
      { ja: '約 1,274 rpm', vi: 'Khoảng 1,274 rpm' },
      { ja: '約 1,570 rpm', vi: 'Khoảng 1,570 rpm' },
    ],
    correctIndex: 1,
    explanationVi:
      'Áp dụng công thức N = (1000 × V) / (π × D) = (1000 × 100) / (3.1416 × 50) = 100,000 / 157.08 ≈ 637 rpm.',
  },
  {
    id: 'pq-machining-2',
    category: 'machining',
    difficulty: 'basic',
    questionJa: '機械加工で使用する切削油（クーラント）の主な3つの作用に含まれないものはどれですか。',
    questionVi: 'Trong các tác dụng sau, tác dụng nào KHÔNG nằm trong 3 vai trò chính của dầu cắt gọt (切削油)?',
    options: [
      { ja: '冷却作用（熱を下げる）', vi: 'Làm mát (giảm nhiệt cắt)' },
      { ja: '潤滑作用（摩擦を減らす）', vi: 'Bôi trơn (giảm ma sát)' },
      { ja: '切りくず排出作用（切りくずを洗い流す）', vi: 'Đẩy và rửa trôi phoi cắt' },
      { ja: 'ワークの硬度を焼き入れのように高める作用', vi: 'Làm tăng độ cứng vật liệu như nhiệt luyện tôi thép' },
    ],
    correctIndex: 3,
    explanationVi:
      '3 tác dụng chính của 切削油 là: 冷却 (làm mát), 潤滑 (bôi trơn), 切りくず排出 (thoát phoi). Dầu cắt gọt không có mục đích tôi cứng vật liệu.',
  },
  {
    id: 'pq-materials-1',
    category: 'materials',
    difficulty: 'basic',
    questionJa: '鋼を高温に加熱したあと急冷して硬さを高め、その後に再加熱して粘り強さ（靭性）を与える熱処理の組み合わせはどれですか。',
    questionVi: 'Tổ hợp nhiệt luyện nào gồm nung nóng thép rồi làm nguội nhanh để tăng cứng, sau đó nung lại để tăng độ dai?',
    options: [
      { ja: '焼き入れ → 焼き戻し', vi: 'Tôi (焼き入れ) → Ram (焼き戻し)' },
      { ja: '焼きなまし → 焼きならし', vi: 'Ủ (焼きなまし) → Thường hóa (焼きならし)' },
      { ja: '焼き戻し → 焼きなまし', vi: 'Ram (焼き戻し) → Ủ (焼きなまし)' },
      { ja: '浸炭 → 焼きなまし', vi: 'Thấm cacbon → Ủ' },
    ],
    correctIndex: 0,
    explanationVi:
      'Tôi (焼き入れ) làm thép cứng nhưng giòn; ngay sau đó phải Ram (焼き戻し) để giảm giòn và tạo độ dai (靭性).',
  },
  {
    id: 'pq-materials-2',
    category: 'materials',
    difficulty: 'standard',
    questionJa: 'JIS材料記号「S45C」の「45」が表しているものはどれですか。',
    questionVi: 'Con số "45" trong ký hiệu vật liệu JIS "S45C" biểu thị điều gì?',
    options: [
      { ja: '引張強さが450 MPaであること', vi: 'Độ bền kéo tối thiểu 450 MPa' },
      { ja: '炭素含有量が約0.45%であること', vi: 'Hàm lượng cacbon khoảng 0.45%' },
      { ja: '硬さがHRC 45であること', vi: 'Độ cứng HRC 45' },
      { ja: 'クロム含有量が4.5%であること', vi: 'Hàm lượng Crôm 4.5%' },
    ],
    correctIndex: 1,
    explanationVi:
      'Trong ký hiệu thép cacbon kết cấu máy SxxC (ví dụ S45C), hai chữ số giữa là hàm lượng cacbon trung bình × 100 (45 ≈ 0.45% C). Đừng nhầm với SS400 (400 là giới hạn bền kéo tối thiểu N/mm²).',
  },
  {
    id: 'pq-qc-1',
    category: 'qc',
    difficulty: 'basic',
    questionJa: '加工中に寸法外れの不適合品（NG品）を発見したとき、最初に取るべき正しい行動はどれですか。',
    questionVi: 'Khi phát hiện sản phẩm lỗi sai kích thước (不適合品) trong lúc gia công, hành động đúng đầu tiên là gì?',
    options: [
      { ja: 'そのまま良品箱に混ぜて作業を続ける', vi: 'Để lẫn vào thùng hàng đạt và tiếp tục làm việc' },
      { ja: '自分でこっそりゴミ箱に捨てる', vi: 'Tự ý vứt vào thùng rác mà không báo' },
      { ja: '機械を止め、不適合品を隔離（赤箱等）してすぐ上司に報告する', vi: 'Dừng máy, cách ly hàng lỗi (thùng đỏ) và báo ngay cho cấp trên' },
      { ja: '休憩時間まで待ってから報告する', vi: 'Chờ đến giờ nghỉ giải lao mới báo cáo' },
    ],
    correctIndex: 2,
    explanationVi:
      'Nguyên tắc vàng QC (止める・呼ぶ・待つ): Dừng máy để tránh sản xuất thêm hàng lỗi, cách ly hàng NG để không lẫn với hàng đạt (良品), và báo ngay (報連相) cho quản lý.',
  },
  {
    id: 'pq-qc-2',
    category: 'qc',
    difficulty: 'standard',
    questionJa: '作業者のうっかりミス（ヒューマンエラー）を物理的な仕組みで防ぐ工夫を何と呼びますか。',
    questionVi: 'Cơ cấu hoặc thiết kế giúp ngăn chặn sai sót do sơ suất của con người (Human Error) được gọi là gì?',
    options: [
      { ja: 'ヒヤリハット', vi: 'Hiyari-Hatto (suýt tai nạn)' },
      { ja: 'ポカヨケ', vi: 'Poka-Yoke (chống sai sót)' },
      { ja: 'ベンチマーク', vi: 'Benchmark' },
      { ja: 'サンプリング', vi: 'Lấy mẫu kiểm tra' },
    ],
    correctIndex: 1,
    explanationVi:
      'Poka-Yoke (ポカヨケ) là cơ cấu chống lỗi ngớ ngẩn, ví dụ chốt định vị khiến không thể gá ngược phôi hoặc cảm biến báo thiếu linh kiện.',
  },
];

// ============================================================================
// UTILITY: Accent-insensitive normalization for Vietnamese search
// ============================================================================
function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

// ============================================================================
// TOOL HANDLERS
// ============================================================================

export function lookupMechanicalTerm(args: { query: string; limit?: number }) {
  const rawQuery = (args.query || '').trim();
  const limit = Math.min(Math.max(args.limit ?? 5, 1), 10);

  if (!rawQuery) {
    return {
      found: false,
      query: rawQuery,
      matches: [],
      message: 'Vui lòng nhập từ khóa tiếng Nhật (Kanji/Kana/Romaji) hoặc tiếng Việt cần tra.',
    };
  }

  const normQuery = normalizeText(rawQuery);
  const tokens = normQuery.split(/[\s,、・/]+/).filter((t) => t.length >= 2);

  const scored = MECHANICAL_TERMS.map((term) => {
    const fields = [
      term.kanji,
      term.reading,
      term.romaji,
      term.meaningVi,
      term.factoryUsageVi,
      term.factoryUsageJa,
    ];
    const normFields = fields.map(normalizeText);

    let score = 0;
    if (normFields[0] === normQuery || normFields[1] === normQuery || normFields[2] === normQuery) {
      score += 100;
    } else if (normFields[0].includes(normQuery) || normFields[1].includes(normQuery) || normFields[2].includes(normQuery)) {
      score += 70;
    } else if (normFields[3].includes(normQuery)) {
      score += 60;
    } else if (normQuery.includes(normFields[0]) && normFields[0].length >= 2) {
      score += 65;
    } else if (normQuery.includes(normFields[2]) && normFields[2].length >= 3) {
      score += 55;
    } else {
      for (const tok of tokens) {
        if (normFields.some((f) => f.includes(tok))) {
          score += 20;
        }
      }
    }
    return { term, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.term);

  return {
    found: scored.length > 0,
    query: rawQuery,
    totalDictionarySize: MECHANICAL_TERMS.length,
    matches: scored,
  };
}

export function explainDrawingSymbol(args: { symbol: string }) {
  const raw = (args.symbol || '').trim();
  const norm = normalizeText(raw);

  if (!raw) {
    return {
      found: false,
      symbol: raw,
      availableSymbols: DRAWING_SYMBOLS.map((s) => s.symbol),
      message: 'Vui lòng cung cấp ký hiệu bản vẽ JIS (ví dụ: Ra, H7/g6, Ø, R, C, M, ⊥, //, ◎, ◯, 第三角法).',
    };
  }

  const exact = DRAWING_SYMBOLS.find(
    (entry) =>
      normalizeText(entry.symbol) === norm ||
      entry.aliases.some((a) => normalizeText(a) === norm)
  );

  if (exact) {
    return { found: true, symbol: raw, entry: exact };
  }

  const partial = DRAWING_SYMBOLS.filter(
    (entry) =>
      normalizeText(entry.symbol).includes(norm) ||
      norm.includes(normalizeText(entry.symbol)) ||
      entry.aliases.some((a) => {
        const na = normalizeText(a);
        return (na.length >= 2 && (norm.includes(na) || na.includes(norm)));
      }) ||
      normalizeText(entry.nameVi).includes(norm) ||
      normalizeText(entry.nameJa).includes(norm)
  );

  if (partial.length > 0) {
    return { found: true, symbol: raw, entry: partial[0], related: partial.slice(1, 3) };
  }

  return {
    found: false,
    symbol: raw,
    availableSymbols: DRAWING_SYMBOLS.map((s) => s.symbol),
    message: `Chưa tìm thấy ký hiệu "${raw}" trong danh mục JIS cơ bản.`,
  };
}

export interface CalculateMachiningParamsArgs {
  target: 'V' | 'N' | 'Vf';
  D?: number; // Diameter in mm
  N?: number; // Spindle speed in rpm (min^-1)
  V?: number; // Cutting speed in m/min
  f?: number; // Feed per rev in mm/rev
  fz?: number; // Feed per tooth in mm/tooth
  z?: number; // Number of flutes/teeth
}

export function calculateMachiningParams(args: CalculateMachiningParamsArgs) {
  const { target, D, N, V, f, fz, z } = args;
  const PI = Math.PI;

  if (target === 'V') {
    if (!D || D <= 0 || !N || N <= 0) {
      return {
        ok: false,
        target,
        error: 'Để tính tốc độ cắt V (m/min), cần cung cấp đường kính D > 0 (mm) và số vòng quay N > 0 (rpm).',
        formula: 'V = (π × D × N) / 1000',
      };
    }
    const result = (PI * D * N) / 1000;
    const rounded = Math.round(result * 100) / 100;
    return {
      ok: true,
      target: 'V',
      nameJa: '切削速度 (せっさくそくど)',
      nameVi: 'Tốc độ cắt',
      result: rounded,
      unit: 'm/min',
      formula: 'V = (π × D × N) / 1000',
      steps: [
        `Công thức: V = (π × D × N) / 1000`,
        `Thay số: V = (3.1416 × ${D} × ${N}) / 1000`,
        `Tính toán: V = ${(PI * D * N).toFixed(2)} / 1000 = ${rounded} m/min`,
      ],
      noteVi:
        rounded > 250
          ? 'Tốc độ cắt khá cao — phù hợp dao hợp kim cứng (超硬) hoặc gia công nhôm; kiểm tra chế độ tưới nguội.'
          : 'Tốc độ cắt nằm trong dải phổ biến cho gia công thép bằng dao hợp kim cứng hoặc thép gió (HSS).',
    };
  }

  if (target === 'N') {
    if (!D || D <= 0 || !V || V <= 0) {
      return {
        ok: false,
        target,
        error: 'Để tính số vòng quay N (rpm), cần cung cấp tốc độ cắt V > 0 (m/min) và đường kính D > 0 (mm).',
        formula: 'N = (1000 × V) / (π × D)',
      };
    }
    const result = (1000 * V) / (PI * D);
    const rounded = Math.round(result);
    return {
      ok: true,
      target: 'N',
      nameJa: '主軸回転数 (しゅじくかいてんすう)',
      nameVi: 'Số vòng quay trục chính',
      result: rounded,
      exactResult: Math.round(result * 100) / 100,
      unit: 'rpm (min⁻¹)',
      formula: 'N = (1000 × V) / (π × D)',
      steps: [
        `Công thức: N = (1000 × V) / (π × D)`,
        `Thay số: N = (1000 × ${V}) / (3.1416 × ${D})`,
        `Tính toán: N = ${1000 * V} / ${(PI * D).toFixed(2)} ≈ ${rounded} rpm`,
      ],
      noteVi: `Trên máy cơ, chọn cấp tốc độ gần nhất không vượt quá giới hạn an toàn của mâm cặp/dao cắt (khoảng ${rounded} min⁻¹).`,
    };
  }

  if (target === 'Vf') {
    if (!N || N <= 0) {
      return {
        ok: false,
        target,
        error: 'Để tính tốc độ tiến dao Vf (mm/min), cần cung cấp số vòng quay N > 0 (rpm) và lượng chạy dao f (mm/rev) hoặc (fz & z).',
        formula: 'Vf = f × N (hoặc Vf = fz × z × N)',
      };
    }
    if (f && f > 0) {
      const result = f * N;
      const rounded = Math.round(result * 100) / 100;
      return {
        ok: true,
        target: 'Vf',
        nameJa: '送り速度 (おくりそくど)',
        nameVi: 'Tốc độ tiến dao',
        result: rounded,
        unit: 'mm/min',
        formula: 'Vf = f × N',
        steps: [
          `Công thức: Vf = f × N`,
          `Thay số: Vf = ${f} × ${N}`,
          `Kết quả: Vf = ${rounded} mm/min`,
        ],
        noteVi: 'Tăng lượng chạy dao f giúp giảm thời gian gia công nhưng sẽ làm tăng độ nhám bề mặt Ra.',
      };
    }
    if (fz && fz > 0 && z && z > 0) {
      const result = fz * z * N;
      const rounded = Math.round(result * 100) / 100;
      return {
        ok: true,
        target: 'Vf',
        nameJa: '送り速度 (おくりそくど・フライス加工)',
        nameVi: 'Tốc độ tiến dao phay',
        result: rounded,
        unit: 'mm/min',
        formula: 'Vf = fz × z × N',
        steps: [
          `Công thức: Vf = fz × z × N`,
          `Thay số: Vf = ${fz} × ${z} × ${N}`,
          `Kết quả: Vf = ${rounded} mm/min`,
        ],
        noteVi: `Với dao phay ${z} me cắt và lượng tiến mỗi răng fz = ${fz} mm/tooth.`,
      };
    }
    return {
      ok: false,
      target,
      error: 'Cần cung cấp lượng chạy dao mỗi vòng f (mm/rev) hoặc lượng chạy dao mỗi răng fz và số răng z.',
      formula: 'Vf = f × N (hoặc Vf = fz × z × N)',
    };
  }

  return {
    ok: false,
    target,
    error: 'Target không hợp lệ. Chỉ hỗ trợ "V", "N", hoặc "Vf".',
  };
}

export function checkSafetyRule(args: { scenario: string }) {
  const raw = (args.scenario || '').trim();
  const norm = normalizeText(raw);

  if (!raw) {
    return {
      found: false,
      scenario: raw,
      availableTopics: SAFETY_RULES.map((r) => r.titleVi),
    };
  }

  const scored = SAFETY_RULES.map((rule) => {
    let score = 0;
    for (const kw of rule.keywords) {
      if (norm.includes(normalizeText(kw))) {
        score += 25;
      }
    }
    if (normalizeText(rule.titleVi).includes(norm)) score += 30;
    return { rule, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length > 0) {
    return {
      found: true,
      scenario: raw,
      rule: scored[0].rule,
      relatedRules: scored.slice(1, 2).map((x) => ({
        id: x.rule.id,
        titleVi: x.rule.titleVi,
        titleJa: x.rule.titleJa,
      })),
    };
  }

  // Fallback to 5S/KYT general safety rule
  return {
    found: true,
    scenario: raw,
    rule: SAFETY_RULES[SAFETY_RULES.length - 1],
    note: 'Hiển thị quy tắc an toàn nền tảng 5S & KYT áp dụng chung cho xưởng cơ khí.',
  };
}

export function generatePracticeQuestion(args: {
  topic?: 'safety' | 'drawing' | 'measuring' | 'machining' | 'materials' | 'qc' | 'all';
  excludeIds?: string[];
}) {
  const topic = args.topic || 'all';
  const excludeSet = new Set(args.excludeIds || []);

  let pool =
    topic === 'all'
      ? PRACTICE_QUESTIONS
      : PRACTICE_QUESTIONS.filter((q) => q.category === topic);

  const filtered = pool.filter((q) => !excludeSet.has(q.id));
  if (filtered.length > 0) {
    pool = filtered;
  }
  if (pool.length === 0) {
    pool = PRACTICE_QUESTIONS;
  }

  const picked = pool[Math.floor(Math.random() * pool.length)];
  const labels = ['A', 'B', 'C', 'D'];

  return {
    id: picked.id,
    category: picked.category,
    difficulty: picked.difficulty,
    questionJa: picked.questionJa,
    questionVi: picked.questionVi,
    options: picked.options.map((opt, idx) => ({
      label: labels[idx],
      ja: opt.ja,
      vi: opt.vi,
    })),
    correctLabel: labels[picked.correctIndex],
    correctIndex: picked.correctIndex,
    explanationVi: picked.explanationVi,
  };
}

// ============================================================================
// TOOL SCHEMAS FOR OPENAI-COMPATIBLE FUNCTION CALLING
// ============================================================================
export const TOOL_DEFINITIONS: ToolDefinition[] = [
  {
    type: 'function',
    function: {
      name: 'lookupMechanicalTerm',
      description:
        'Look up Japanese or Vietnamese mechanical engineering terms for Tokutei Ginou (kanji, reading, romaji, Vietnamese meaning, factory usage, exam tips).',
      parameters: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: 'The Japanese (kanji/kana/romaji) or Vietnamese term to look up.',
          },
          limit: {
            type: 'number',
            description: 'Maximum number of matching terms to return (default 5).',
          },
        },
        required: ['query'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'explainDrawingSymbol',
      description:
        'Explain JIS mechanical engineering drawing symbols, tolerances, surface roughness, and GD&T (e.g. 第三角法, Ø, R, C, M, Ra, ⊥, //, ◎, ◯, H7/g6, ▽▽▽).',
      parameters: {
        type: 'object',
        properties: {
          symbol: {
            type: 'string',
            description: 'The symbol or name to explain (e.g. "Ra", "H7/g6", "Ø", "第三角法", "⊥").',
          },
        },
        required: ['symbol'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'calculateMachiningParams',
      description:
        'Calculate machining cutting parameters: cutting speed V = (π*D*N)/1000 (m/min), spindle speed N = (1000*V)/(π*D) (rpm), or feed speed Vf = f*N (mm/min).',
      parameters: {
        type: 'object',
        properties: {
          target: {
            type: 'string',
            enum: ['V', 'N', 'Vf'],
            description: 'Parameter to calculate: V (cutting speed), N (spindle speed), or Vf (feed speed).',
          },
          D: { type: 'number', description: 'Workpiece or tool diameter in mm.' },
          N: { type: 'number', description: 'Spindle speed in rpm (min^-1).' },
          V: { type: 'number', description: 'Cutting speed in m/min.' },
          f: { type: 'number', description: 'Feed per revolution in mm/rev.' },
          fz: { type: 'number', description: 'Feed per tooth in mm/tooth (for milling).' },
          z: { type: 'number', description: 'Number of teeth/flutes (for milling).' },
        },
        required: ['target'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'checkSafetyRule',
      description:
        'Check mechanical workshop safety rules for specific scenarios (gloves on rotating machines, chip removal, eye protection, LOTO, crane/slinging, 5S/KYT).',
      parameters: {
        type: 'object',
        properties: {
          scenario: {
            type: 'string',
            description: 'Description of the workshop safety scenario in Vietnamese or Japanese.',
          },
        },
        required: ['scenario'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'generatePracticeQuestion',
      description:
        'Generate a Tokutei Ginou Mechanical Engineering practice multiple-choice question with bilingual options and explanation.',
      parameters: {
        type: 'object',
        properties: {
          topic: {
            type: 'string',
            enum: ['safety', 'drawing', 'measuring', 'machining', 'materials', 'qc', 'all'],
            description: 'Optional topic filter for the practice question.',
          },
          excludeIds: {
            type: 'array',
            items: { type: 'string' },
            description: 'Optional list of question IDs to avoid repeating.',
          },
        },
      },
    },
  },
];

// ============================================================================
// UNIFIED TOOL EXECUTOR
// ============================================================================
export function executeTool(name: string, input: Record<string, unknown>): unknown {
  switch (name) {
    case 'lookupMechanicalTerm':
      return lookupMechanicalTerm({
        query: String(input.query ?? ''),
        limit: typeof input.limit === 'number' ? input.limit : undefined,
      });
    case 'explainDrawingSymbol':
      return explainDrawingSymbol({
        symbol: String(input.symbol ?? ''),
      });
    case 'calculateMachiningParams':
      return calculateMachiningParams({
        target: (input.target as 'V' | 'N' | 'Vf') ?? 'N',
        D: typeof input.D === 'number' ? input.D : undefined,
        N: typeof input.N === 'number' ? input.N : undefined,
        V: typeof input.V === 'number' ? input.V : undefined,
        f: typeof input.f === 'number' ? input.f : undefined,
        fz: typeof input.fz === 'number' ? input.fz : undefined,
        z: typeof input.z === 'number' ? input.z : undefined,
      });
    case 'checkSafetyRule':
      return checkSafetyRule({
        scenario: String(input.scenario ?? ''),
      });
    case 'generatePracticeQuestion':
      return generatePracticeQuestion({
        topic: (input.topic as 'safety' | 'drawing' | 'measuring' | 'machining' | 'materials' | 'qc' | 'all') ?? 'all',
        excludeIds: Array.isArray(input.excludeIds)
          ? input.excludeIds.map(String)
          : undefined,
      });
    default:
      return { error: `Unknown tool: ${name}` };
  }
}
