// ==================== NGÂN HÀNG CÂU HỎI VẬT LÝ (10 CHỦ ĐỀ) ====================
const QUESTION_BANK = {
  donghoc: {
    label: "📐 Động học",
    level: "Lớp 10",
    time: 15,
    questions: [
      {
        text: "Một vật chuyển động thẳng đều với vận tốc 10 m/s. Quãng đường vật đi được sau 5 giây là?",
        options: ["50 m", "20 m", "15 m", "2 m"],
        correct: 0,
        explanation: "s = v.t = 10 × 5 = 50 m.",
      },
      {
        text: "Gia tốc của vật chuyển động thẳng biến đổi đều được tính bằng công thức nào?",
        options: ["a = Δv/Δt", "a = v/t", "a = s/t", "a = v²/s"],
        correct: 0,
        explanation:
          "Gia tốc là độ biến thiên vận tốc trong một đơn vị thời gian.",
      },
      {
        text: "Một vật rơi tự do từ độ cao 45 m. Lấy g = 10 m/s². Thời gian rơi là?",
        options: ["3 s", "4.5 s", "2 s", "5 s"],
        correct: 0,
        explanation: "t = √(2h/g) = √(90/10) = 3 s.",
      },
      {
        text: "Chuyển động nào sau đây có gia tốc hướng vào tâm quỹ đạo?",
        options: [
          "Chuyển động thẳng đều",
          "Chuyển động thẳng biến đổi đều",
          "Chuyển động tròn đều",
          "Rơi tự do",
        ],
        correct: 2,
        explanation: "Chuyển động tròn đều có gia tốc hướng tâm.",
      },
      {
        text: "Một xe máy đang chạy với vận tốc 10 m/s thì tăng tốc với gia tốc 0,5 m/s². Sau 10 giây vận tốc của xe là?",
        options: ["15 m/s", "20 m/s", "12 m/s", "10.5 m/s"],
        correct: 0,
        explanation: "v = v₀ + at = 10 + 0,5×10 = 15 m/s.",
      },
      {
        text: "Đồ thị vận tốc - thời gian của chuyển động thẳng đều có dạng?",
        options: [
          "Đường thẳng song song với trục Ot",
          "Đường thẳng qua gốc tọa độ",
          "Đường parabol",
          "Đường thẳng xiên góc",
        ],
        correct: 0,
        explanation:
          "Vận tốc không đổi nên đồ thị là đường thẳng song song trục thời gian.",
      },
      {
        text: "Công thức liên hệ giữa vận tốc, gia tốc và quãng đường trong chuyển động thẳng biến đổi đều là?",
        options: ["v² - v₀² = 2as", "v = v₀ + at", "s = v₀t + ½at²", "v = s/t"],
        correct: 0,
        explanation: "v² - v₀² = 2as là công thức độc lập với thời gian.",
      },
      {
        text: "Một ô tô đang chạy với vận tốc 72 km/h thì hãm phanh, chuyển động chậm dần đều với gia tốc 2 m/s². Quãng đường ô tô đi được từ lúc hãm đến khi dừng là?",
        options: ["100 m", "200 m", "50 m", "150 m"],
        correct: 0,
        explanation:
          "v₀ = 20 m/s, v = 0, a = -2 m/s² → s = (v² - v₀²)/(2a) = (0 - 400)/(-4) = 100 m.",
      },
    ],
  },
  dongluchoc: {
    label: "⚖️ Động lực học",
    level: "Lớp 10",
    time: 20,
    questions: [
      {
        text: "Theo định luật II Newton, gia tốc của vật tỉ lệ thuận với?",
        options: ["Lực tác dụng", "Khối lượng", "Vận tốc", "Quãng đường"],
        correct: 0,
        explanation: "a = F/m, gia tốc tỉ lệ thuận với lực.",
      },
      {
        text: "Một vật có khối lượng 2 kg chịu tác dụng lực 10 N. Gia tốc vật thu được là?",
        options: ["5 m/s²", "20 m/s²", "0.2 m/s²", "12 m/s²"],
        correct: 0,
        explanation: "a = F/m = 10/2 = 5 m/s².",
      },
      {
        text: "Lực ma sát trượt phụ thuộc vào yếu tố nào?",
        options: [
          "Diện tích tiếp xúc",
          "Vật liệu và áp lực",
          "Vận tốc trượt",
          "Nhiệt độ",
        ],
        correct: 1,
        explanation: "Fms = μN, phụ thuộc vào hệ số ma sát và áp lực.",
      },
      {
        text: "Một ô tô khối lượng 1 tấn đang chuyển động với vận tốc 36 km/h thì tắt máy và hãm phanh. Biết lực hãm là 2000 N. Quãng đường ô tô đi được từ khi hãm đến khi dừng là?",
        options: ["25 m", "50 m", "12.5 m", "100 m"],
        correct: 0,
        explanation:
          "a = F/m = -2000/1000 = -2 m/s², v₀=10m/s, v²-v₀²=2as → s = 100/4 = 25m.",
      },
      {
        text: "Một lực không đổi tác dụng vào vật có khối lượng m gây ra gia tốc 2 m/s². Nếu tác dụng lực đó vào vật có khối lượng m/2 thì gia tốc là?",
        options: ["4 m/s²", "2 m/s²", "1 m/s²", "0.5 m/s²"],
        correct: 0,
        explanation: "a' = F/(m/2) = 2F/m = 2×2 = 4 m/s².",
      },
      {
        text: "Định luật III Newton phát biểu:",
        options: [
          "Lực và phản lực cùng phương, ngược chiều, cùng độ lớn",
          "Lực và phản lực cân bằng nhau",
          "Lực và phản lực xuất hiện và mất đi cùng lúc",
          "Cả A và C",
        ],
        correct: 3,
        explanation:
          "Lực và phản lực luôn xuất hiện đồng thời, cùng độ lớn, cùng phương, ngược chiều nhưng không cân bằng vì tác dụng lên hai vật khác nhau.",
      },
    ],
  },
  nangluong: {
    label: "⚡ Năng lượng & Công",
    level: "Lớp 10",
    time: 20,
    questions: [
      {
        text: "Công thức tính công cơ học là?",
        options: ["A = F.s", "A = F.s.cosα", "A = mgh", "A = F.t"],
        correct: 1,
        explanation:
          "Công A = F.s.cosα, với α là góc giữa lực và phương chuyển động.",
      },
      {
        text: "Động năng của vật phụ thuộc vào?",
        options: [
          "Khối lượng và độ cao",
          "Khối lượng và vận tốc",
          "Vận tốc và gia tốc",
          "Lực và thời gian",
        ],
        correct: 1,
        explanation: "Wđ = ½mv², phụ thuộc khối lượng và vận tốc.",
      },
      {
        text: "Một vật có khối lượng 2 kg rơi tự do từ độ cao 5 m. Lấy g=10 m/s². Động năng của vật khi chạm đất là?",
        options: ["100 J", "50 J", "20 J", "10 J"],
        correct: 0,
        explanation: "Bảo toàn cơ năng: Wđ = mgh = 2×10×5 = 100 J.",
      },
      {
        text: "Một người kéo một thùng nước 10 kg từ giếng sâu 10 m lên đều trong 20 s. Công suất của người đó là (g=10 m/s²)?",
        options: ["50 W", "100 W", "5 W", "500 W"],
        correct: 0,
        explanation: "A = mgh = 10×10×10 = 1000 J, P = A/t = 1000/20 = 50 W.",
      },
      {
        text: "Thế năng trọng trường của một vật phụ thuộc vào?",
        options: [
          "Khối lượng và vận tốc",
          "Khối lượng và độ cao",
          "Vận tốc và độ cao",
          "Khối lượng và gia tốc",
        ],
        correct: 1,
        explanation:
          "Wt = mgh, phụ thuộc khối lượng, gia tốc trọng trường và độ cao.",
      },
    ],
  },
  daodong: {
    label: "📈 Dao động",
    level: "Lớp 11",
    time: 20,
    questions: [
      {
        text: "Chu kỳ dao động của con lắc lò xo phụ thuộc vào?",
        options: [
          "Khối lượng và độ cứng lò xo",
          "Biên độ",
          "Gia tốc trọng trường",
          "Cả A và C",
        ],
        correct: 0,
        explanation: "T = 2π√(m/k), phụ thuộc m và k.",
      },
      {
        text: "Trong dao động điều hòa, gia tốc biến đổi:",
        options: [
          "Cùng pha với li độ",
          "Ngược pha với li độ",
          "Sớm pha π/2 so với li độ",
          "Trễ pha π/2 so với li độ",
        ],
        correct: 1,
        explanation: "a = -ω²x, ngược pha với li độ.",
      },
      {
        text: "Một con lắc lò xo dao động điều hòa với biên độ 5 cm, độ cứng lò xo 100 N/m. Cơ năng của con lắc là?",
        options: ["0.125 J", "0.25 J", "1.25 J", "12.5 J"],
        correct: 0,
        explanation: "W = ½kA² = 0.5×100×0.05² = 0.125 J.",
      },
      {
        text: "Con lắc đơn có chiều dài 1 m, dao động tại nơi có g = π² m/s². Chu kỳ dao động là?",
        options: ["2 s", "1 s", "4 s", "0.5 s"],
        correct: 0,
        explanation: "T = 2π√(l/g) = 2π√(1/π²) = 2 s.",
      },
      {
        text: "Hiện tượng cộng hưởng xảy ra khi?",
        options: [
          "Tần số ngoại lực bằng tần số riêng",
          "Tần số ngoại lực lớn hơn tần số riêng",
          "Tần số ngoại lực nhỏ hơn tần số riêng",
          "Biên độ ngoại lực lớn",
        ],
        correct: 0,
        explanation:
          "Cộng hưởng xảy ra khi tần số của ngoại lực cưỡng bức bằng tần số riêng của hệ.",
      },
    ],
  },
  songco: {
    label: "🌊 Sóng cơ",
    level: "Lớp 11",
    time: 20,
    questions: [
      {
        text: "Bước sóng là quãng đường sóng truyền được trong?",
        options: ["1 chu kỳ", "1 giây", "1 phút", "1/2 chu kỳ"],
        correct: 0,
        explanation: "λ = vT = v/f.",
      },
      {
        text: "Hiện tượng giao thoa sóng xảy ra khi hai sóng kết hợp gặp nhau. Điều kiện hai nguồn kết hợp là?",
        options: [
          "Cùng tần số, cùng biên độ",
          "Cùng tần số, độ lệch pha không đổi",
          "Cùng biên độ, cùng pha",
          "Cùng phương, cùng tần số",
        ],
        correct: 1,
        explanation:
          "Hai nguồn kết hợp có cùng tần số và độ lệch pha không đổi theo thời gian.",
      },
      {
        text: "Một sóng cơ có tần số 50 Hz, tốc độ truyền sóng 100 m/s. Bước sóng là?",
        options: ["2 m", "0.5 m", "5 m", "0.2 m"],
        correct: 0,
        explanation: "λ = v/f = 100/50 = 2 m.",
      },
      {
        text: "Trong sóng dừng trên dây với hai đầu cố định, khoảng cách giữa hai nút liên tiếp bằng?",
        options: ["λ/2", "λ/4", "λ", "2λ"],
        correct: 0,
        explanation: "Hai nút liên tiếp cách nhau λ/2.",
      },
    ],
  },
  dientruong: {
    label: "🔌 Điện trường",
    level: "Lớp 11",
    time: 20,
    questions: [
      {
        text: "Công thức tính lực tương tác giữa hai điện tích điểm trong chân không là?",
        options: [
          "F = k|q1q2|/r",
          "F = k|q1q2|/r²",
          "F = kq1q2/r",
          "F = q1q2/(4πε₀r)",
        ],
        correct: 1,
        explanation: "Định luật Coulomb: F = k|q1q2|/r², k=9.10⁹ Nm²/C².",
      },
      {
        text: "Cường độ điện trường tại một điểm là đại lượng:",
        options: [
          "Vectơ",
          "Vô hướng",
          "Có hướng phụ thuộc điện tích thử",
          "Cả A và C",
        ],
        correct: 0,
        explanation: "Cường độ điện trường là đại lượng vectơ.",
      },
      {
        text: "Đơn vị của cường độ điện trường là?",
        options: ["V/m", "N/C", "Cả A và B", "J/C"],
        correct: 2,
        explanation: "1 V/m = 1 N/C.",
      },
      {
        text: "Một điện tích q = 2.10⁻⁶ C đặt tại điểm có cường độ điện trường 5000 V/m. Lực điện tác dụng lên điện tích là?",
        options: ["0.01 N", "0.02 N", "0.001 N", "0.002 N"],
        correct: 0,
        explanation: "F = qE = 2.10⁻⁶ × 5000 = 0.01 N.",
      },
    ],
  },
  nhiet: {
    label: "🌡️ Nhiệt học",
    level: "Lớp 12",
    time: 20,
    questions: [
      {
        text: "Định luật I nhiệt động lực học có biểu thức:",
        options: ["ΔU = A + Q", "ΔU = A - Q", "ΔU = Q - A", "U = A + Q"],
        correct: 0,
        explanation: "ΔU = A + Q, với quy ước dấu phù hợp.",
      },
      {
        text: "Nhiệt dung riêng của một chất là nhiệt lượng cần cung cấp cho 1 kg chất đó để?",
        options: ["Tăng nhiệt độ 1°C", "Hóa hơi", "Nóng chảy", "Tăng thể tích"],
        correct: 0,
        explanation: "c = Q/(mΔt).",
      },
      {
        text: "Nhiệt lượng cần cung cấp để làm tan 2 kg nước đá ở 0°C (λ = 3,4.10⁵ J/kg) là?",
        options: ["6,8.10⁵ J", "3,4.10⁵ J", "1,7.10⁵ J", "6,8.10⁴ J"],
        correct: 0,
        explanation: "Q = λm = 3,4.10⁵ × 2 = 6,8.10⁵ J.",
      },
      {
        text: "Một lượng khí nhận nhiệt 1000 J và thực hiện công 500 J. Độ biến thiên nội năng là?",
        options: ["500 J", "1500 J", "-500 J", "1000 J"],
        correct: 0,
        explanation:
          "ΔU = A + Q = -500 + 1000 = 500 J (khí thực hiện công nên A < 0).",
      },
    ],
  },
  tutruong: {
    label: "🧲 Từ trường",
    level: "Lớp 12",
    time: 20,
    questions: [
      {
        text: "Lực từ tác dụng lên đoạn dây dẫn mang dòng điện đặt trong từ trường đều được tính bằng?",
        options: ["F = BIl", "F = BIl sinα", "F = Bqv", "F = qvB sinα"],
        correct: 1,
        explanation: "F = BIL sinα, với α là góc giữa dây dẫn và cảm ứng từ.",
      },
      {
        text: "Hiện tượng cảm ứng điện từ là hiện tượng xuất hiện suất điện động cảm ứng khi:",
        options: [
          "Từ thông qua mạch kín biến thiên",
          "Có dòng điện chạy qua mạch",
          "Mạch chuyển động trong từ trường",
          "Cả A và C",
        ],
        correct: 0,
        explanation:
          "Theo định luật Faraday, suất điện động xuất hiện khi từ thông biến thiên.",
      },
      {
        text: "Đơn vị của cảm ứng từ là?",
        options: ["Tesla (T)", "Weber (Wb)", "Henry (H)", "Fara (F)"],
        correct: 0,
        explanation: "Tesla là đơn vị đo cảm ứng từ.",
      },
    ],
  },
  hatnhan: {
    label: "⚛️ Hạt nhân",
    level: "Lớp 12",
    time: 20,
    questions: [
      {
        text: "Công thức liên hệ giữa năng lượng và khối lượng theo thuyết tương đối là?",
        options: ["E = mc", "E = mc²", "E = ½mv²", "E = mgh"],
        correct: 1,
        explanation: "E = mc², với c là vận tốc ánh sáng.",
      },
      {
        text: "Chu kỳ bán rã của một chất phóng xạ là thời gian để:",
        options: [
          "Một nửa số hạt nhân phân rã",
          "Tất cả hạt nhân phân rã",
          "Khối lượng chất giảm một nửa",
          "Cả A và C",
        ],
        correct: 0,
        explanation: "Sau thời gian T, số hạt nhân còn lại N = N₀/2.",
      },
      {
        text: "Một chất phóng xạ có chu kỳ bán rã 10 ngày. Sau 20 ngày, tỷ lệ phần trăm số hạt nhân còn lại là?",
        options: ["25%", "50%", "12.5%", "6.25%"],
        correct: 0,
        explanation: "N/N₀ = 2⁻² = 1/4 = 25%.",
      },
      {
        text: "Hạt nhân ²³⁸U có bao nhiêu neutron?",
        options: ["146", "92", "238", "119"],
        correct: 0,
        explanation: "N = A - Z = 238 - 92 = 146.",
      },
    ],
  },
  hsg: {
    label: "🏆 HSG Vật lý",
    level: "Nâng cao",
    time: 30,
    questions: [
      {
        text: "Một vật dao động điều hòa với biên độ A, cơ năng W. Khi động năng bằng 3 lần thế năng thì li độ của vật là:",
        options: ["x = ±A/2", "x = ±A/√2", "x = ±A√3/2", "x = ±A/4"],
        correct: 0,
        explanation:
          "Wđ = 3Wt → W = 4Wt → ½kA² = 4.½kx² → x² = A²/4 → x = ±A/2.",
      },
      {
        text: "Một con lắc đơn có chiều dài l, dao động tại nơi có g. Nếu tăng chiều dài lên 4 lần thì chu kỳ dao động thay đổi thế nào?",
        options: ["Tăng 2 lần", "Giảm 2 lần", "Tăng 4 lần", "Không đổi"],
        correct: 0,
        explanation: "T = 2π√(l/g) → l tăng 4 lần thì T tăng 2 lần.",
      },
      {
        text: "Trong mạch dao động LC lí tưởng, nếu tăng điện dung tụ lên 4 lần và giảm độ tự cảm xuống 4 lần thì tần số dao động riêng thay đổi thế nào?",
        options: ["Không đổi", "Tăng 4 lần", "Giảm 4 lần", "Tăng 2 lần"],
        correct: 0,
        explanation: "f = 1/(2π√(LC)) → tích LC không đổi nên f không đổi.",
      },
      {
        text: "Một ống dây có hệ số tự cảm L, cường độ dòng điện qua ống tăng đều từ 0 đến I trong thời gian Δt. Suất điện động tự cảm xuất hiện là?",
        options: ["e = L.I/Δt", "e = L.Δt/I", "e = L.I.Δt", "e = I/Δt.L"],
        correct: 0,
        explanation: "e = -L.Δi/Δt, độ lớn e = L.I/Δt.",
      },
      {
        text: "Một vật tham gia đồng thời hai dao động điều hòa cùng phương, cùng tần số: x₁ = A₁ cos(ωt + φ₁) và x₂ = A₂ cos(ωt + φ₂). Biên độ dao động tổng hợp được tính bằng?",
        options: [
          "A = √(A₁² + A₂² + 2A₁A₂ cos(φ₂ - φ₁))",
          "A = A₁ + A₂",
          "A = |A₁ - A₂|",
          "A = √(A₁² + A₂²)",
        ],
        correct: 0,
        explanation:
          "Biên độ tổng hợp theo công thức biên độ của dao động tổng hợp.",
      },
    ],
  },
};

const topicList = [
  { id: "donghoc", label: "📐 Động học", level: "Lớp 10" },
  { id: "dongluchoc", label: "⚖️ Động lực học", level: "Lớp 10" },
  { id: "nangluong", label: "⚡ Năng lượng & Công", level: "Lớp 10" },
  { id: "daodong", label: "📈 Dao động", level: "Lớp 11" },
  { id: "songco", label: "🌊 Sóng cơ", level: "Lớp 11" },
  { id: "dientruong", label: "🔌 Điện trường", level: "Lớp 11" },
  { id: "nhiet", label: "🌡️ Nhiệt học", level: "Lớp 12" },
  { id: "tutruong", label: "🧲 Từ trường", level: "Lớp 12" },
  { id: "hatnhan", label: "⚛️ Hạt nhân", level: "Lớp 12" },
  { id: "hsg", label: "🏆 HSG Nâng cao", level: "Nâng cao" },
];

// ==================== BIẾN TOÀN CỤC ====================
let currentTopicId = "donghoc";
let currentQuestions = [];
let userAnswers = [];
let currentIndex = 0;
let timerInterval = null;
let timeLeft = 0;
let quizActive = true;

// ==================== LẤY DỮ LIỆU NGƯỜI DÙNG ====================
let user = JSON.parse(localStorage.getItem("physicsUser")) || {
  name: "Học viên",
  xp: 0,
  quizzesCompleted: 0,
  avgScore: 0,
  streak: 0,
  lastLogin: null,
  completedTopics: [],
};
function updateUserDisplay() {
  document.getElementById("userName").innerText = user.name;
  document.getElementById("streakBadge").innerHTML = `🔥 ${user.streak} ngày`;
  document.getElementById("headerXP").innerText = user.xp;
  document.getElementById("headerDone").innerText = user.quizzesCompleted;
  document.getElementById("headerAvg").innerText = user.avgScore + "%";
}
updateUserDisplay();

// ==================== HÀM TIỆN ÍCH ====================
function escapeHtml(str) {
  return str.replace(/[&<>]/g, (m) =>
    m === "&" ? "&amp;" : m === "<" ? "&lt;" : "&gt;",
  );
}
function showToast(message, type = "success") {
  let toast = document.querySelector(".custom-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "custom-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.background =
    type === "success"
      ? "linear-gradient(135deg, #10b981, #059669)"
      : type === "warning"
        ? "linear-gradient(135deg, #f59e0b, #d97706)"
        : "linear-gradient(135deg, #ef4444, #dc2626)";
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}
function shootConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  let particles = [];
  const colors = [
    "#6366f1",
    "#14b8a6",
    "#f59e0b",
    "#ef4444",
    "#10b981",
    "#ec4899",
  ];
  for (let i = 0; i < 200; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: Math.random() * 8 + 3,
      speedY: Math.random() * 8 + 5,
      speedX: (Math.random() - 0.5) * 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
    });
  }
  let animationId = null;
  function drawConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let anyAlive = false;
    for (let p of particles) {
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += p.rotationSpeed;
      if (p.y < canvas.height) anyAlive = true;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size / 2);
      ctx.restore();
    }
    if (anyAlive) animationId = requestAnimationFrame(drawConfetti);
    else cancelAnimationFrame(animationId);
  }
  drawConfetti();
  setTimeout(() => {
    if (animationId) cancelAnimationFrame(animationId);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, 3000);
}

// ==================== RENDER CHỦ ĐỀ ====================
function renderTopicSelector() {
  const container = document.getElementById("topicSelector");
  if (!container) return;
  container.innerHTML = topicList
    .map(
      (t) =>
        `<button class="topic-btn ${t.id === currentTopicId ? "active" : ""}" data-topic="${t.id}">${t.label}</button>`,
    )
    .join("");
  document.querySelectorAll(".topic-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (timerInterval) clearInterval(timerInterval);
      currentTopicId = btn.dataset.topic;
      renderTopicSelector();
      loadTopic();
    });
  });
}

// ==================== LOAD CHỦ ĐỀ ====================
function loadTopic() {
  const data = QUESTION_BANK[currentTopicId];
  if (!data) return;
  currentQuestions = data.questions;
  userAnswers = new Array(currentQuestions.length).fill(null);
  currentIndex = 0;
  document.getElementById("quizTitle").innerText = data.label;
  document.getElementById("totalQuestions").innerText = currentQuestions.length;
  document.getElementById("topicBadge").innerHTML = data.level;
  timeLeft = data.time * 60;
  updateTimerDisplay();
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (!quizActive) return;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      submitQuiz(true);
    } else {
      timeLeft--;
      updateTimerDisplay();
    }
  }, 1000);
  renderQuestionNav();
  renderCurrentQuestion();
  document.getElementById("resultArea").style.display = "none";
  document.getElementById("quizPanel").style.display = "block";
  quizActive = true;
}
function updateTimerDisplay() {
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const td = document.getElementById("timeDisplay");
  if (td) {
    td.innerText = `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    if (timeLeft <= 60) td.classList.add("time-warning");
    else td.classList.remove("time-warning");
  }
}

// ==================== ĐIỀU HƯỚNG CÂU HỎI ====================
function renderQuestionNav() {
  const container = document.getElementById("questionNav");
  if (!container) return;
  container.innerHTML = currentQuestions
    .map(
      (_, idx) =>
        `<button class="nav-btn ${userAnswers[idx] !== null ? "answered" : ""} ${idx === currentIndex ? "active" : ""}" data-idx="${idx}">${idx + 1}</button>`,
    )
    .join("");
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentIndex = parseInt(btn.dataset.idx);
      renderQuestionNav();
      renderCurrentQuestion();
    });
  });
}

function renderCurrentQuestion() {
  const q = currentQuestions[currentIndex];
  const selected = userAnswers[currentIndex];
  const container = document.getElementById("currentQuestion");
  if (!container) return;
  container.innerHTML = `<div class="question-card"><div class="question-text">Câu ${currentIndex + 1}: ${q.text}</div><div class="options">${q.options.map((opt, i) => `<div class="option ${selected === i ? "selected" : ""}" data-opt="${i}"><input type="radio" name="question" value="${i}" ${selected === i ? "checked" : ""}><span>${String.fromCharCode(65 + i)}. ${opt}</span></div>`).join("")}</div></div>`;
  document.querySelectorAll(".option").forEach((opt) => {
    opt.addEventListener("click", (e) => {
      if (e.target.tagName === "INPUT") return;
      const optVal = parseInt(opt.dataset.opt);
      userAnswers[currentIndex] = optVal;
      renderQuestionNav();
      renderCurrentQuestion();
    });
    const radio = opt.querySelector("input");
    if (radio)
      radio.addEventListener("change", () => {
        userAnswers[currentIndex] = parseInt(radio.value);
        renderQuestionNav();
        renderCurrentQuestion();
      });
  });
}

// ==================== NỘP BÀI ====================
function submitQuiz(autoSubmit = false) {
  if (!quizActive) return;
  if (autoSubmit)
    showToast("⏰ Hết giờ! Bài làm sẽ được nộp tự động.", "warning");
  clearInterval(timerInterval);
  let score = currentQuestions.filter(
    (q, i) => userAnswers[i] === q.correct,
  ).length;
  const percent = Math.round((score / currentQuestions.length) * 100);
  const earnedXP = score * 10;
  user.xp += earnedXP;
  user.quizzesCompleted += 1;
  user.avgScore = Math.round(
    (user.avgScore * (user.quizzesCompleted - 1) + percent) /
      user.quizzesCompleted,
  );
  if (!user.completedTopics.includes(currentTopicId))
    user.completedTopics.push(currentTopicId);
  localStorage.setItem("physicsUser", JSON.stringify(user));
  updateUserDisplay();

  let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  leaderboard.push({
    name: user.name,
    score: percent,
    date: new Date().toLocaleDateString("vi-VN"),
    timestamp: Date.now(),
  });
  leaderboard.sort((a, b) => b.score - a.score);
  leaderboard = leaderboard.slice(0, 10);
  localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
  renderLeaderboard();
  if (percent === 100 || score >= currentQuestions.length - 1) shootConfetti();

  let resultHtml = `<h3>🎉 Kết quả bài làm</h3><div class="result-stats"><div class="result-stat"><div class="value">${score}/${currentQuestions.length}</div><p>Điểm số</p></div><div class="result-stat"><div class="value">${percent}%</div><p>Phần trăm</p></div><div class="result-stat"><div class="value">+${earnedXP}</div><p>XP nhận được</p></div></div><div class="result-detail"><h4>📋 Chi tiết từng câu</h4>`;
  currentQuestions.forEach((q, i) => {
    const isCorrect = userAnswers[i] === q.correct;
    const userAnswerText =
      userAnswers[i] !== null ? q.options[userAnswers[i]] : "Chưa chọn";
    resultHtml += `<div class="result-item"><strong>Câu ${i + 1}: ${q.text}</strong><br>Đáp án đúng: ${String.fromCharCode(65 + q.correct)}. ${q.options[q.correct]}<br>Bạn chọn: ${userAnswerText}<br><span class="${isCorrect ? "correct-answer" : "wrong-answer"}">${isCorrect ? "✅ Đúng" : "❌ Sai"}</span><span class="explanation-text">📖 ${q.explanation}</span></div>`;
  });
  resultHtml += `<button class="btn btn-primary" id="retryBtn" style="margin-top:1rem;">🔄 Làm lại bài này</button></div>`;
  document.getElementById("resultArea").innerHTML = resultHtml;
  document.getElementById("resultArea").style.display = "block";
  document.getElementById("quizPanel").style.display = "none";
  document
    .getElementById("retryBtn")
    ?.addEventListener("click", () => loadTopic());
  quizActive = false;

  saveQuizHistory(currentTopicId, score, currentQuestions.length, percent, [
    ...userAnswers,
  ]);
}

// ==================== BẢNG XẾP HẠNG ====================
function renderLeaderboard() {
  const list = document.getElementById("leaderboardList");
  if (!list) return;
  const lb = JSON.parse(localStorage.getItem("leaderboard")) || [];
  if (lb.length === 0) {
    list.innerHTML =
      '<div class="leaderboard-item">Chưa có dữ liệu. Hãy làm bài để lên bảng!</div>';
    return;
  }
  list.innerHTML = lb
    .map(
      (e, i) =>
        `<div class="leaderboard-item"><span class="leaderboard-rank">${i + 1}</span><span class="leaderboard-name">${escapeHtml(e.name)}</span><span class="leaderboard-score">${e.score}%</span></div>`,
    )
    .join("");
}

// ==================== LỊCH SỬ ====================
function saveQuizHistory(topicId, score, total, percent, answers) {
  let history = JSON.parse(localStorage.getItem("quizHistory")) || [];
  history.push({
    id: Date.now(),
    topicId,
    topicName: QUESTION_BANK[topicId].label,
    date: new Date().toLocaleString("vi-VN"),
    score,
    total,
    percent,
    answers,
  });
  if (history.length > 50) history = history.slice(-50);
  localStorage.setItem("quizHistory", JSON.stringify(history));
  renderHistory();
}
function renderHistory() {
  let historyDiv = document.getElementById("quizHistory");
  if (!historyDiv) {
    const container = document.querySelector(".container");
    if (!container) return;
    const panel = document.createElement("div");
    panel.className = "history-panel glass-deep";
    panel.innerHTML = `<div class="history-header"><h3>📜 Lịch sử làm bài</h3><button id="clearHistoryBtn">Xóa tất cả</button></div><div id="historyList" class="history-list"></div>`;
    container.appendChild(panel);
    historyDiv = document.getElementById("historyList");
    document
      .getElementById("clearHistoryBtn")
      ?.addEventListener("click", () => {
        if (confirm("Xóa lịch sử?")) {
          localStorage.removeItem("quizHistory");
          renderHistory();
          showToast("Đã xóa lịch sử", "info");
        }
      });
  }
  let history = JSON.parse(localStorage.getItem("quizHistory")) || [];
  if (history.length === 0) {
    historyDiv.innerHTML =
      '<div class="history-empty">Chưa có bài làm nào.</div>';
    return;
  }
  historyDiv.innerHTML = history
    .slice()
    .reverse()
    .map(
      (item) =>
        `<div class="history-item" data-id="${item.id}"><div class="history-info"><strong>${item.topicName}</strong><span>${item.date}</span></div><div class="history-score"><span class="${item.percent >= 80 ? "high" : item.percent >= 50 ? "medium" : "low"}">${item.score}/${item.total} (${item.percent}%)</span><button class="btn-review" data-id="${item.id}">🔍 Xem lại</button></div></div>`,
    )
    .join("");
  document.querySelectorAll(".btn-review").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      const id = parseInt(btn.dataset.id);
      const item = history.find((h) => h.id === id);
      if (item) showReviewModal(item);
    }),
  );
}
function showReviewModal(item) {
  let modal = document.getElementById("reviewModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "reviewModal";
    modal.className = "modal";
    modal.innerHTML = `<div class="modal-content glass-deep"><span class="close-modal">&times;</span><h2>Xem lại bài làm</h2><div id="reviewContent"></div><button class="btn-primary" id="closeReviewBtn">Đóng</button></div>`;
    document.body.appendChild(modal);
    modal
      .querySelector(".close-modal")
      .addEventListener("click", () => modal.classList.remove("active"));
    document
      .getElementById("closeReviewBtn")
      .addEventListener("click", () => modal.classList.remove("active"));
  }
  const topic = QUESTION_BANK[item.topicId];
  if (!topic) return;
  let html = `<p><strong>${topic.label}</strong> - ${item.date}</p>`;
  item.answers.forEach((ans, idx) => {
    const q = topic.questions[idx];
    const isCorrect = ans === q.correct;
    html += `<div class="review-item"><p><strong>Câu ${idx + 1}:</strong> ${q.text}</p><p>Đáp án bạn chọn: ${ans !== null ? q.options[ans] : "Chưa chọn"} ${isCorrect ? "✅" : "❌"}</p><p>Đáp án đúng: ${q.options[q.correct]}</p><p class="explanation-text">📖 ${q.explanation}</p></div>`;
  });
  document.getElementById("reviewContent").innerHTML = html;
  modal.classList.add("active");
}

// ==================== THỐNG KÊ ====================
function renderStatistics() {
  let statsDiv = document.getElementById("statsPanel");
  if (!statsDiv) {
    const container = document.querySelector(".container");
    if (!container) return;
    statsDiv = document.createElement("div");
    statsDiv.id = "statsPanel";
    statsDiv.className = "stats-panel glass-deep";
    statsDiv.innerHTML = `<div class="stats-header"><h3>📊 Thống kê học tập</h3><button id="refreshStatsBtn">🔄</button></div><div id="statsContent"></div>`;
    container.appendChild(statsDiv);
    document
      .getElementById("refreshStatsBtn")
      ?.addEventListener("click", renderStatistics);
  }
  const history = JSON.parse(localStorage.getItem("quizHistory")) || [];
  const topicStats = {};
  topicList.forEach(
    (t) => (topicStats[t.id] = { total: 0, count: 0, best: 0, last: null }),
  );
  history.forEach((item) => {
    const s = topicStats[item.topicId];
    if (s) {
      s.total += item.percent;
      s.count++;
      if (item.percent > s.best) s.best = item.percent;
      s.last = item.percent;
    }
  });
  let html = `<div class="stats-grid">`;
  topicList.forEach((t) => {
    const s = topicStats[t.id];
    const avg = s.count ? (s.total / s.count).toFixed(1) : 0;
    html += `<div class="stat-card"><h4>${t.label}</h4><p>📝 Số lần làm: ${s.count}</p><p>⭐ Điểm TB: ${avg}%</p><p>🏆 Cao nhất: ${s.best}%</p><p>🔄 Gần nhất: ${s.last !== null ? s.last + "%" : "Chưa làm"}</p></div>`;
  });
  html += `</div>`;
  document.getElementById("statsContent").innerHTML = html;
}
function addStatsButton() {
  const header = document.querySelector(".leaderboard-header");
  if (header && !document.getElementById("showStatsBtn")) {
    const btn = document.createElement("button");
    btn.id = "showStatsBtn";
    btn.innerHTML = "📊 Thống kê";
    btn.style.marginLeft = "1rem";
    btn.style.background = "rgba(255,255,255,0.1)";
    btn.style.border = "1px solid var(--border)";
    btn.style.borderRadius = "2rem";
    btn.style.padding = "0.2rem 0.8rem";
    btn.style.cursor = "pointer";
    btn.addEventListener("click", () => {
      renderStatistics();
      document
        .getElementById("statsPanel")
        ?.scrollIntoView({ behavior: "smooth" });
    });
    header.appendChild(btn);
  }
}

// ==================== ÔN TẬP CÂU SAI ====================
let wrongQuestions = [],
  wrongIndex = 0;
function startWrongMode() {
  const history = JSON.parse(localStorage.getItem("quizHistory")) || [];
  if (history.length === 0) {
    showToast("Chưa có lịch sử làm bài để ôn tập câu sai!", "warning");
    return;
  }
  const wrongs = [];
  history.forEach((item) => {
    const topic = QUESTION_BANK[item.topicId];
    if (topic) {
      item.answers.forEach((ans, idx) => {
        if (ans !== null && ans !== topic.questions[idx].correct)
          wrongs.push({
            topicId: item.topicId,
            question: topic.questions[idx],
            userAnswer: ans,
            correctAnswer: topic.questions[idx].correct,
          });
      });
    }
  });
  if (wrongs.length === 0) {
    showToast("Chúc mừng! Bạn không có câu sai nào.", "success");
    return;
  }
  wrongQuestions = wrongs;
  wrongIndex = 0;
  let panel = document.getElementById("wrongModePanel");
  if (!panel) {
    panel = document.createElement("div");
    panel.id = "wrongModePanel";
    panel.className = "quiz-panel glass-deep";
    panel.innerHTML = `<div class="wrong-header"><h3>📚 Ôn tập câu sai</h3><button id="exitWrongBtn">✖ Thoát</button></div><div id="wrongQuestion"></div><div class="quiz-controls"><button id="wrongPrevBtn" class="btn btn-secondary">◀ Trước</button><button id="wrongNextBtn" class="btn btn-secondary">Sau ▶</button></div>`;
    const container = document.querySelector(".container");
    container.insertBefore(panel, document.getElementById("quizPanel"));
    document
      .getElementById("exitWrongBtn")
      ?.addEventListener("click", exitWrongMode);
    document.getElementById("wrongPrevBtn")?.addEventListener("click", () => {
      if (wrongIndex > 0) {
        wrongIndex--;
        renderWrongQuestion();
      }
    });
    document.getElementById("wrongNextBtn")?.addEventListener("click", () => {
      if (wrongIndex < wrongQuestions.length - 1) {
        wrongIndex++;
        renderWrongQuestion();
      }
    });
  }
  renderWrongQuestion();
  panel.style.display = "block";
  document.getElementById("quizPanel").style.display = "none";
  document.getElementById("topicSelector").style.display = "none";
}
function renderWrongQuestion() {
  const w = wrongQuestions[wrongIndex];
  const container = document.getElementById("wrongQuestion");
  if (!container) return;
  container.innerHTML = `<div class="question-card"><div class="question-text">Câu ${wrongIndex + 1}/${wrongQuestions.length}: ${w.question.text}</div><div class="options">${w.question.options.map((opt, i) => `<div class="option ${w.userAnswer === i ? "selected" : ""}" data-opt="${i}"><span>${String.fromCharCode(65 + i)}. ${opt}</span>${i === w.correctAnswer ? '<span class="correct-badge"> ✓ Đáp án đúng</span>' : ""}${w.userAnswer === i && i !== w.correctAnswer ? '<span class="wrong-badge"> ✗ Bạn đã chọn</span>' : ""}</div>`).join("")}</div><div class="explanation-text">📖 ${w.question.explanation}</div></div>`;
}
function exitWrongMode() {
  const panel = document.getElementById("wrongModePanel");
  if (panel) panel.style.display = "none";
  document.getElementById("quizPanel").style.display = "block";
  document.getElementById("topicSelector").style.display = "flex";
}
function addWrongModeButton() {
  const header = document.querySelector(".leaderboard-header");
  if (header && !document.getElementById("wrongModeBtn")) {
    const btn = document.createElement("button");
    btn.id = "wrongModeBtn";
    btn.innerHTML = "📚 Ôn tập câu sai";
    btn.style.marginLeft = "1rem";
    btn.style.background = "rgba(245,158,11,0.2)";
    btn.style.border = "1px solid var(--accent)";
    btn.style.borderRadius = "2rem";
    btn.style.padding = "0.2rem 0.8rem";
    btn.style.cursor = "pointer";
    btn.style.color = "var(--accent)";
    btn.addEventListener("click", startWrongMode);
    header.appendChild(btn);
  }
}

// ==================== XUẤT PDF ====================
function exportToPDF() {
  const resultArea = document.getElementById("resultArea");
  if (!resultArea || resultArea.style.display !== "block") {
    showToast("Hãy làm bài và xem kết quả trước khi xuất PDF!", "warning");
    return;
  }
  const printWin = window.open("", "_blank");
  if (!printWin) {
    alert("Trình duyệt đã chặn cửa sổ bật lên.");
    return;
  }
  const topicName = document.getElementById("quizTitle").innerText;
  const scoreText =
    resultArea.querySelector(".result-stats .value")?.innerText || "0/0";
  const percentText =
    resultArea.querySelectorAll(".result-stats .value")[1]?.innerText || "0%";
  const detailHtml =
    resultArea.querySelector(".result-detail")?.innerHTML || "";
  printWin.document.write(
    `<!DOCTYPE html><html><head><title>Kết quả bài tập - Physics Lab</title><style>body{font-family:Arial,sans-serif;padding:20px}h1{color:#6366f1}.score{font-size:24px;margin:20px 0}.detail{margin-top:20px}.item{border-bottom:1px solid #ddd;padding:10px 0}.correct{color:green}.wrong{color:red}</style></head><body><h1>Physics Lab 7.1 - Kết quả bài tập</h1><p>Chủ đề: ${topicName}</p><p>Ngày làm: ${new Date().toLocaleString("vi-VN")}</p><div class="score">Điểm số: ${scoreText} (${percentText})</div><div class="detail">${detailHtml}</div></body></html>`,
  );
  printWin.document.close();
  printWin.print();
}
function addExportButton() {
  const observer = new MutationObserver(() => {
    const resultArea = document.getElementById("resultArea");
    if (
      resultArea &&
      resultArea.style.display === "block" &&
      !document.getElementById("exportPdfBtn")
    ) {
      const btn = document.createElement("button");
      btn.id = "exportPdfBtn";
      btn.className = "btn btn-secondary";
      btn.innerHTML = "📄 Xuất PDF";
      btn.style.marginLeft = "0.5rem";
      btn.addEventListener("click", exportToPDF);
      const retryBtn = document.getElementById("retryBtn");
      if (retryBtn) retryBtn.parentNode.insertBefore(btn, retryBtn.nextSibling);
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
}

// ==================== KHỞI TẠO SỰ KIỆN ====================
document.getElementById("prevBtn")?.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestionNav();
    renderCurrentQuestion();
  }
});
document.getElementById("nextBtn")?.addEventListener("click", () => {
  if (currentIndex < currentQuestions.length - 1) {
    currentIndex++;
    renderQuestionNav();
    renderCurrentQuestion();
  }
});
document
  .getElementById("submitQuizBtn")
  ?.addEventListener("click", () => submitQuiz(false));
document.getElementById("refreshLeaderboard")?.addEventListener("click", () => {
  renderLeaderboard();
  showToast("Đã làm mới bảng xếp hạng", "success");
});

// ==================== THEME ====================
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    const isLight = document.body.classList.contains("light-mode");
    themeToggle.innerText = isLight ? "☀️" : "🌙";
    localStorage.setItem("theme", isLight ? "light" : "dark");
  });
  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    themeToggle.innerText = "☀️";
  }
}

// ==================== BACK TO TOP ====================
const backBtn = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) backBtn.classList.add("visible");
  else backBtn.classList.remove("visible");
});
backBtn?.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" }),
);

// ==================== MOBILE MENU ====================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    navLinks.classList.toggle("show");
  });
  document.addEventListener("click", (e) => {
    if (!navLinks.contains(e.target) && !menuToggle.contains(e.target))
      navLinks.classList.remove("show");
  });
}

// ==================== MODAL HƯỚNG DẪN ====================
const modal = document.getElementById("instructionModal");
const closeModal = document.querySelector("#instructionModal .close-modal");
const closeInstBtn = document.getElementById("closeInstructionBtn");
function openModal() {
  if (modal) modal.classList.add("active");
}
function closeModalFunc() {
  if (modal) modal.classList.remove("active");
}
if (!localStorage.getItem("seenInstruction")) {
  setTimeout(openModal, 1000);
  localStorage.setItem("seenInstruction", "true");
}
closeModal?.addEventListener("click", closeModalFunc);
closeInstBtn?.addEventListener("click", closeModalFunc);
modal?.addEventListener("click", (e) => {
  if (e.target === modal) closeModalFunc();
});

// ==================== LOADER & INIT ====================
window.addEventListener("load", () => {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) loader.classList.add("hidden");
  }, 800);
  renderTopicSelector();
  loadTopic();
  renderLeaderboard();
  renderHistory();
  setTimeout(addStatsButton, 500);
  setTimeout(addWrongModeButton, 500);
  addExportButton();
});

// ==================== BACKGROUND PARTICLES ====================
const pCanvas = document.getElementById("particleCanvas");
if (pCanvas) {
  const pCtx = pCanvas.getContext("2d");
  let particles = [];
  function resizeParticle() {
    pCanvas.width = window.innerWidth;
    pCanvas.height = window.innerHeight;
  }
  resizeParticle();
  window.addEventListener("resize", resizeParticle);
  class BgParticle {
    constructor() {
      this.x = Math.random() * pCanvas.width;
      this.y = Math.random() * pCanvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.3 + 0.1;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0) this.x = pCanvas.width;
      if (this.x > pCanvas.width) this.x = 0;
      if (this.y < 0) this.y = pCanvas.height;
      if (this.y > pCanvas.height) this.y = 0;
    }
    draw() {
      pCtx.beginPath();
      pCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      pCtx.fillStyle = `rgba(99,102,241,${this.opacity})`;
      pCtx.fill();
    }
  }
  for (let i = 0; i < 100; i++) particles.push(new BgParticle());
  function animateBg() {
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animateBg);
  }
  animateBg();
}

// ==================== TOAST STYLE ====================
if (!document.querySelector("#toast-style")) {
  const toastStyle = document.createElement("style");
  toastStyle.id = "toast-style";
  toastStyle.textContent = `.custom-toast{position:fixed;bottom:80px;left:50%;transform:translateX(-50%) scale(0.9);background:linear-gradient(135deg,#10b981,#059669);color:#fff;padding:0.8rem 1.5rem;border-radius:2rem;font-size:0.9rem;z-index:10001;opacity:0;visibility:hidden;transition:all 0.3s ease;white-space:nowrap}.custom-toast.show{opacity:1;visibility:visible;transform:translateX(-50%) scale(1)}@media(max-width:480px){.custom-toast{font-size:0.7rem;padding:0.5rem 1rem;white-space:normal;max-width:90%}}`;
  document.head.appendChild(toastStyle);
}
console.log("baitap.js đã sẵn sàng.");
