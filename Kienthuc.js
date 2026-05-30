// ==================== KIẾN THỨC VẬT LÝ ĐẦY ĐỦ (LỚP 10, 11, 12, HSG) ====================
// Phiên bản hoàn chỉnh, đã sửa lỗi cú pháp

const knowledgeData = [
  // ==================== LỚP 10 ====================
  {
    grade: 10,
    title: "Chuyển động thẳng đều",
    desc: "Vận tốc không đổi, quãng đường tỉ lệ thuận với thời gian.",
    detail: `<div class="formula">v = \\frac{s}{t}</div>
             <div class="example"><strong>📌 Ví dụ:</strong> Một xe chạy 100m trong 10s → v = 10 m/s.</div>
             <div class="example"><strong>📌 Đồ thị:</strong> Đồ thị tọa độ - thời gian là đường thẳng xiên góc, đồ thị vận tốc - thời gian là đường thẳng song song trục Ot.</div>`,
    chapter: "Động học",
  },
  {
    grade: 10,
    title: "Chuyển động thẳng biến đổi đều",
    desc: "Gia tốc không đổi, vận tốc thay đổi đều theo thời gian.",
    detail: `<div class="formula">v = v_0 + at</div>
             <div class="formula">s = v_0t + \\frac{1}{2}at^2</div>
             <div class="formula">v^2 - v_0^2 = 2as</div>
             <div class="example"><strong>📌 Ví dụ:</strong> Vật từ v₀=2 m/s, a=0,5 m/s², sau 4s: v=4 m/s, s=12 m.</div>`,
    chapter: "Động học",
  },
  {
    grade: 10,
    title: "Phương trình chuyển động thẳng biến đổi đều",
    desc: "Tọa độ theo thời gian.",
    detail: `<div class="formula">x = x_0 + v_0t + \\frac{1}{2}at^2</div>`,
    chapter: "Động học",
  },
  {
    grade: 10,
    title: "Rơi tự do",
    desc: "Vật rơi chỉ dưới tác dụng của trọng lực, gia tốc g ≈ 9,8 m/s².",
    detail: `<div class="formula">v = gt</div>
             <div class="formula">h = \\frac{1}{2}gt^2</div>
             <div class="formula">v^2 = 2gh</div>
             <div class="example"><strong>📌 Ví dụ:</strong> Thả vật từ độ cao 20m (g=10), t = √(2h/g)=2s, v=20 m/s.</div>`,
    chapter: "Động học",
  },
  {
    grade: 10,
    title: "Chuyển động ném ngang",
    desc: "Ném vật theo phương ngang, quỹ đạo parabol.",
    detail: `<div class="formula">x = v_0 t</div>
             <div class="formula">y = \\frac{1}{2}gt^2</div>
             <div class="formula">\\text{Thời gian rơi: } t = \\sqrt{\\frac{2h}{g}}</div>
             <div class="formula">\\text{Tầm xa: } L = v_0\\sqrt{\\frac{2h}{g}}</div>`,
    chapter: "Động học",
  },
  {
    grade: 10,
    title: "Chuyển động ném xiên",
    desc: "Ném vật với góc α so với phương ngang.",
    detail: `<div class="formula">v_x = v_0\\cos\\alpha</div>
             <div class="formula">v_y = v_0\\sin\\alpha - gt</div>
             <div class="formula">x = (v_0\\cos\\alpha)t</div>
             <div class="formula">y = (v_0\\sin\\alpha)t - \\frac{1}{2}gt^2</div>
             <div class="formula">\\text{Tầm xa: } L = \\frac{v_0^2\\sin 2\\alpha}{g}</div>
             <div class="formula">\\text{Độ cao cực đại: } H = \\frac{v_0^2\\sin^2\\alpha}{2g}</div>`,
    chapter: "Động học",
  },
  {
    grade: 10,
    title: "Ba định luật Newton",
    desc: "Các định luật cơ bản về chuyển động và lực.",
    detail: `<strong>Định luật I:</strong> Vật giữ nguyên trạng thái đứng yên hoặc chuyển động thẳng đều nếu không có lực tác dụng (hoặc hợp lực bằng 0).<br>
             <strong>Định luật II:</strong> <div class="formula">\\vec{F} = m\\vec{a}</div><br>
             <strong>Định luật III:</strong> <div class="formula">\\vec{F}_{12} = -\\vec{F}_{21}</div>`,
    chapter: "Động lực học",
  },
  {
    grade: 10,
    title: "Lực ma sát trượt",
    desc: "Lực cản trở chuyển động trượt giữa hai bề mặt tiếp xúc.",
    detail: `<div class="formula">F_{ms} = \\mu N</div>
             <div class="example">μ: hệ số ma sát trượt, N: áp lực (phản lực pháp tuyến).</div>`,
    chapter: "Động lực học",
  },
  {
    grade: 10,
    title: "Lực ma sát nghỉ",
    desc: "Lực giữ vật không trượt, có giá trị cực đại.",
    detail: `<div class="formula">F_{msn\\ \\text{max}} = \\mu_n N</div>`,
    chapter: "Động lực học",
  },
  {
    grade: 10,
    title: "Lực hướng tâm",
    desc: "Lực tác dụng lên vật chuyển động tròn đều, hướng vào tâm quỹ đạo.",
    detail: `<div class="formula">F_{ht} = m a_{ht} = m\\frac{v^2}{r} = m\\omega^2 r</div>`,
    chapter: "Động lực học",
  },
  {
    grade: 10,
    title: "Moment lực",
    desc: "Đại lượng đặc trưng cho tác dụng làm quay của lực.",
    detail: `<div class="formula">M = F \\cdot d</div>
             <div class="example">d: cánh tay đòn (khoảng cách từ trục quay đến giá của lực).</div>`,
    chapter: "Động lực học",
  },
  {
    grade: 10,
    title: "Điều kiện cân bằng của vật rắn",
    desc: "Tổng các lực bằng 0, tổng các moment lực bằng 0.",
    detail: `<div class="formula">\\sum \\vec{F} = 0,\\quad \\sum M = 0</div>`,
    chapter: "Động lực học",
  },
  {
    grade: 10,
    title: "Công cơ học",
    desc: "Công của lực không đổi.",
    detail: `<div class="formula">A = F \\cdot s \\cdot \\cos\\alpha</div>
             <div class="example">α: góc giữa lực và phương chuyển động.</div>`,
    chapter: "Năng lượng",
  },
  {
    grade: 10,
    title: "Công suất",
    desc: "Tốc độ thực hiện công.",
    detail: `<div class="formula">P = \\frac{A}{t} = F \\cdot v</div>`,
    chapter: "Năng lượng",
  },
  {
    grade: 10,
    title: "Động năng",
    desc: "Năng lượng của vật do chuyển động.",
    detail: `<div class="formula">W_đ = \\frac{1}{2}mv^2</div>
             <div class="example">Định lý động năng: ΔW_đ = A (công của ngoại lực).</div>`,
    chapter: "Năng lượng",
  },
  {
    grade: 10,
    title: "Thế năng trọng trường",
    desc: "Năng lượng của vật do vị trí trong trọng trường.",
    detail: `<div class="formula">W_t = mgh</div>`,
    chapter: "Năng lượng",
  },
  {
    grade: 10,
    title: "Thế năng đàn hồi",
    desc: "Năng lượng của lò xo bị biến dạng.",
    detail: `<div class="formula">W_t = \\frac{1}{2}k(\\Delta l)^2</div>`,
    chapter: "Năng lượng",
  },
  {
    grade: 10,
    title: "Cơ năng",
    desc: "Tổng động năng và thế năng.",
    detail: `<div class="formula">W = W_đ + W_t</div>
             <div class="formula">\\text{Bảo toàn cơ năng: } W = \\text{const (khi chỉ có trọng lực và lực đàn hồi)}</div>`,
    chapter: "Năng lượng",
  },
  {
    grade: 10,
    title: "Hiệu suất",
    desc: "Tỉ số giữa công có ích và công toàn phần.",
    detail: `<div class="formula">H = \\frac{A_{ci}}{A_{tp}} \\times 100\\%</div>`,
    chapter: "Năng lượng",
  },
  {
    grade: 10,
    title: "Động lượng",
    desc: "Đại lượng đặc trưng cho chuyển động của vật.",
    detail: `<div class="formula">\\vec{p} = m\\vec{v}</div>`,
    chapter: "Động lượng",
  },
  {
    grade: 10,
    title: "Xung lượng của lực",
    desc: "Độ biến thiên động lượng.",
    detail: `<div class="formula">\\vec{F}\\Delta t = \\Delta\\vec{p}</div>`,
    chapter: "Động lượng",
  },
  {
    grade: 10,
    title: "Định luật bảo toàn động lượng",
    desc: "Tổng động lượng của hệ kín được bảo toàn.",
    detail: `<div class="formula">\\sum \\vec{p}_{\\text{trước}} = \\sum \\vec{p}_{\\text{sau}}</div>`,
    chapter: "Động lượng",
  },
  {
    grade: 10,
    title: "Va chạm mềm",
    desc: "Sau va chạm hai vật dính vào nhau.",
    detail: `<div class="formula">m_1v_1 + m_2v_2 = (m_1 + m_2)V</div>`,
    chapter: "Động lượng",
  },
  {
    grade: 10,
    title: "Va chạm đàn hồi",
    desc: "Động lượng và động năng được bảo toàn.",
    detail: `<div class="formula">m_1v_1 + m_2v_2 = m_1v_1' + m_2v_2'</div>
             <div class="formula">\\frac{1}{2}m_1v_1^2 + \\frac{1}{2}m_2v_2^2 = \\frac{1}{2}m_1v_1'^2 + \\frac{1}{2}m_2v_2'^2</div>`,
    chapter: "Động lượng",
  },
  {
    grade: 10,
    title: "Chuyển động tròn đều",
    desc: "Vận tốc góc không đổi.",
    detail: `<div class="formula">\\omega = \\frac{\\Delta\\alpha}{\\Delta t} = \\frac{2\\pi}{T} = 2\\pi f</div>
             <div class="formula">v = \\omega r</div>
             <div class="formula">a_{ht} = \\frac{v^2}{r} = \\omega^2 r</div>`,
    chapter: "Chuyển động tròn",
  },
  {
    grade: 10,
    title: "Định luật Hooke",
    desc: "Lực đàn hồi của lò xo tỉ lệ với độ biến dạng.",
    detail: `<div class="formula">F_{đh} = k |\\Delta l|</div>`,
    chapter: "Biến dạng",
  },
  {
    grade: 10,
    title: "Áp suất",
    desc: "Lực ép vuông góc trên một đơn vị diện tích.",
    detail: `<div class="formula">p = \\frac{F}{S}</div>`,
    chapter: "Áp suất",
  },
  {
    grade: 10,
    title: "Áp suất chất lỏng",
    desc: "Áp suất tại một điểm trong lòng chất lỏng.",
    detail: `<div class="formula">p = p_0 + \\rho g h</div>`,
    chapter: "Áp suất",
  },
  {
    grade: 10,
    title: "Lực đẩy Archimedes",
    desc: "Lực đẩy hướng lên tác dụng lên vật nhúng trong chất lỏng.",
    detail: `<div class="formula">F_A = \\rho g V</div>`,
    chapter: "Áp suất",
  },

  // ==================== LỚP 11 ====================
  {
    grade: 11,
    title: "Dao động điều hòa",
    desc: "Phương trình li độ, vận tốc, gia tốc.",
    detail: `<div class="formula">x = A\\cos(\\omega t + \\varphi)</div>
             <div class="formula">v = -\\omega A\\sin(\\omega t + \\varphi) = \\omega A\\cos(\\omega t + \\varphi + \\frac{\\pi}{2})</div>
             <div class="formula">a = -\\omega^2 x = \\omega^2 A\\cos(\\omega t + \\varphi + \\pi)</div>`,
    chapter: "Dao động cơ",
  },
  {
    grade: 11,
    title: "Con lắc lò xo",
    desc: "Tần số góc, chu kỳ, tần số.",
    detail: `<div class="formula">\\omega = \\sqrt{\\frac{k}{m}},\\quad T = 2\\pi\\sqrt{\\frac{m}{k}},\\quad f = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}</div>
             <div class="formula">\\text{Cơ năng: } W = \\frac{1}{2}kA^2 = \\frac{1}{2}m\\omega^2A^2</div>`,
    chapter: "Dao động cơ",
  },
  {
    grade: 11,
    title: "Con lắc đơn",
    desc: "Dao động điều hòa với biên độ góc nhỏ (α ≤ 10°).",
    detail: `<div class="formula">\\omega = \\sqrt{\\frac{g}{l}},\\quad T = 2\\pi\\sqrt{\\frac{l}{g}}</div>
             <div class="formula">\\text{Cơ năng: } W = mgl(1-\\cos\\alpha_0) \\approx \\frac{1}{2}mgl\\alpha_0^2</div>`,
    chapter: "Dao động cơ",
  },
  {
    grade: 11,
    title: "Năng lượng trong dao động điều hòa",
    desc: "Động năng và thế năng biến thiên tuần hoàn.",
    detail: `<div class="formula">W_đ = \\frac{1}{2}m\\omega^2A^2\\sin^2(\\omega t+\\varphi)</div>
             <div class="formula">W_t = \\frac{1}{2}m\\omega^2A^2\\cos^2(\\omega t+\\varphi)</div>
             <div class="formula">W = \\frac{1}{2}m\\omega^2A^2 = \\text{const}</div>`,
    chapter: "Dao động cơ",
  },
  {
    grade: 11,
    title: "Dao động tắt dần",
    desc: "Biên độ giảm dần do ma sát.",
    detail: `<div class="example">Nguyên nhân: lực cản môi trường. Ứng dụng: giảm xóc xe máy, ô tô.</div>`,
    chapter: "Dao động cơ",
  },
  {
    grade: 11,
    title: "Dao động cưỡng bức và cộng hưởng",
    desc: "Dao động dưới tác dụng của ngoại lực tuần hoàn.",
    detail: `<div class="formula">\\text{Cộng hưởng xảy ra khi } f_{cb} = f_0 \\text{ (tần số riêng)}</div>`,
    chapter: "Dao động cơ",
  },
  {
    grade: 11,
    title: "Sóng cơ",
    desc: "Sự lan truyền dao động cơ trong môi trường.",
    detail: `<div class="formula">\\lambda = vT = \\frac{v}{f}</div>
             <div class="formula">\\text{Phương trình sóng: } u = A\\cos\\left(\\omega t - \\frac{2\\pi x}{\\lambda}\\right)</div>`,
    chapter: "Sóng cơ",
  },
  {
    grade: 11,
    title: "Giao thoa sóng",
    desc: "Sự tổng hợp hai sóng kết hợp tạo ra vân giao thoa.",
    detail: `<div class="formula">\\text{Cực đại: } d_2 - d_1 = k\\lambda</div>
             <div class="formula">\\text{Cực tiểu: } d_2 - d_1 = (k + \\frac{1}{2})\\lambda</div>`,
    chapter: "Sóng cơ",
  },
  {
    grade: 11,
    title: "Sóng dừng",
    desc: "Sóng dừng trên dây có hai đầu cố định hoặc một đầu tự do.",
    detail: `<div class="formula">l = k\\frac{\\lambda}{2}\\quad (k\\in\\mathbb{N}^*)</div>
             <div class="formula">\\text{Khoảng cách giữa hai nút (hoặc hai bụng) liên tiếp: } \\frac{\\lambda}{2}</div>`,
    chapter: "Sóng cơ",
  },
  {
    grade: 11,
    title: "Sóng âm",
    desc: "Sóng cơ học dọc truyền trong môi trường khí, lỏng, rắn.",
    detail: `<div class="formula">I = \\frac{P}{S}\\ (\\text{W/m}^2)</div>
             <div class="formula">L = 10\\log\\frac{I}{I_0}\\ (\\text{dB}),\\ I_0 = 10^{-12}\\ \\text{W/m}^2</div>`,
    chapter: "Sóng âm",
  },
  {
    grade: 11,
    title: "Hiệu ứng Doppler",
    desc: "Tần số âm thay đổi khi nguồn và máy thu chuyển động tương đối.",
    detail: `<div class="formula">f' = f\\frac{v \\pm v_m}{v \\mp v_n}</div>`,
    chapter: "Sóng âm",
  },
  {
    grade: 11,
    title: "Định luật Coulomb",
    desc: "Lực tương tác giữa hai điện tích điểm.",
    detail: `<div class="formula">F = k\\frac{|q_1q_2|}{\\varepsilon r^2},\\quad k=9\\cdot10^9\\ \\text{Nm}^2/\\text{C}^2</div>`,
    chapter: "Điện trường",
  },
  {
    grade: 11,
    title: "Cường độ điện trường",
    desc: "Đại lượng đặc trưng cho điện trường tại một điểm.",
    detail: `<div class="formula">\\vec{E} = \\frac{\\vec{F}}{q}</div>
             <div class="formula">E = k\\frac{|Q|}{\\varepsilon r^2}</div>`,
    chapter: "Điện trường",
  },
  {
    grade: 11,
    title: "Đường sức điện",
    desc: "Hình ảnh của điện trường.",
    detail: `<div class="example">Qua mỗi điểm trong điện trường chỉ vẽ được một đường sức. Đường sức điện xuất phát từ điện tích dương, kết thúc ở điện tích âm.</div>`,
    chapter: "Điện trường",
  },
  {
    grade: 11,
    title: "Công của lực điện – Điện thế – Hiệu điện thế",
    desc: "Công của lực điện không phụ thuộc hình dạng đường đi.",
    detail: `<div class="formula">A = qEd\\quad (d\\text{ là hình chiếu của quãng đường lên phương điện trường})</div>
             <div class="formula">V = \\frac{A}{q},\\quad U_{MN} = V_M - V_N = \\frac{A_{MN}}{q}</div>`,
    chapter: "Điện trường",
  },
  {
    grade: 11,
    title: "Tụ điện",
    desc: "Hệ hai vật dẫn đặt gần nhau, ngăn cách bởi điện môi.",
    detail: `<div class="formula">C = \\frac{Q}{U}</div>
             <div class="formula">\\text{Tụ phẳng: } C = \\frac{\\varepsilon S}{4\\pi k d}</div>
             <div class="formula">\\text{Điện dung tương đương: } C_{nt} = \\frac{1}{C_1}+\\frac{1}{C_2}+\\cdots,\\ C_{ss}=C_1+C_2+\\cdots</div>
             <div class="formula">\\text{Năng lượng tụ: } W = \\frac{QU}{2} = \\frac{CU^2}{2} = \\frac{Q^2}{2C}</div>`,
    chapter: "Điện trường",
  },
  {
    grade: 11,
    title: "Dòng điện không đổi",
    desc: "Cường độ dòng điện không đổi.",
    detail: `<div class="formula">I = \\frac{q}{t}</div>
             <div class="formula">\\text{Suất điện động: } E = \\frac{A}{q}</div>`,
    chapter: "Dòng điện không đổi",
  },
  {
    grade: 11,
    title: "Định luật Ohm cho đoạn mạch thuần điện trở",
    desc: "Cường độ dòng điện tỉ lệ thuận với hiệu điện thế.",
    detail: `<div class="formula">I = \\frac{U}{R},\\quad R = \\rho\\frac{l}{S}</div>`,
    chapter: "Dòng điện không đổi",
  },
  {
    grade: 11,
    title: "Định luật Ohm cho toàn mạch",
    desc: "Mạch kín có nguồn điện và điện trở trong.",
    detail: `<div class="formula">I = \\frac{E}{R + r}</div>
             <div class="formula">U_{AB} = E - Ir\\quad (\\text{nguồn phát})</div>`,
    chapter: "Dòng điện không đổi",
  },
  {
    grade: 11,
    title: "Công suất điện – Năng lượng điện",
    desc: "Công suất tiêu thụ của mạch.",
    detail: `<div class="formula">P = UI = I^2R = \\frac{U^2}{R}</div>
             <div class="formula">A = Pt</div>`,
    chapter: "Dòng điện không đổi",
  },
  {
    grade: 11,
    title: "Định luật Joule – Lenz",
    desc: "Nhiệt lượng tỏa ra trên điện trở.",
    detail: `<div class="formula">Q = I^2Rt</div>`,
    chapter: "Dòng điện không đổi",
  },

  // ==================== LỚP 12 ====================
  {
    grade: 12,
    title: "Mạch dao động LC",
    desc: "Mạch gồm cuộn cảm L và tụ điện C, dao động điện từ tự do.",
    detail: `<div class="formula">\\omega = \\frac{1}{\\sqrt{LC}},\\quad T = 2\\pi\\sqrt{LC},\\quad f = \\frac{1}{2\\pi\\sqrt{LC}}</div>
             <div class="formula">q = Q_0\\cos(\\omega t + \\varphi)</div>
             <div class="formula">i = q' = -\\omega Q_0\\sin(\\omega t + \\varphi) = I_0\\cos(\\omega t + \\varphi + \\frac{\\pi}{2})</div>
             <div class="example">Năng lượng điện từ: W = W_C + W_L = \\frac{Q_0^2}{2C} = \\frac{LI_0^2}{2}</div>`,
    chapter: "Dao động điện từ",
  },
  {
    grade: 12,
    title: "Sóng điện từ",
    desc: "Điện trường biến thiên sinh ra từ trường xoáy và ngược lại.",
    detail: `<div class="formula">\\text{Sóng điện từ lan truyền trong chân không với tốc độ } c = 3.10^8 m/s</div>
             <div class="formula">\\lambda = \\frac{c}{f} = cT</div>
             <div class="example">Sóng điện từ là sóng ngang, mang năng lượng.</div>`,
    chapter: "Sóng điện từ",
  },
  {
    grade: 12,
    title: "Tán sắc ánh sáng",
    desc: "Hiện tượng chùm sáng trắng bị phân tách thành các màu khi qua lăng kính.",
    detail: `<div class="formula">\\text{Chiết suất của môi trường phụ thuộc vào bước sóng: } n = n(\\lambda)</div>`,
    chapter: "Sóng ánh sáng",
  },
  {
    grade: 12,
    title: "Giao thoa ánh sáng (Young)",
    desc: "Hai khe sáng hẹp tạo ra vân giao thoa.",
    detail: `<div class="formula">\\text{Vị trí vân sáng: } x_s = k\\frac{\\lambda D}{a}</div>
             <div class="formula">\\text{Vị trí vân tối: } x_t = (k+\\frac{1}{2})\\frac{\\lambda D}{a}</div>
             <div class="formula">\\text{Khoảng vân: } i = \\frac{\\lambda D}{a}</div>`,
    chapter: "Sóng ánh sáng",
  },
  {
    grade: 12,
    title: "Quang phổ",
    desc: "Các loại quang phổ: liên tục, vạch phát xạ, vạch hấp thụ.",
    detail: `<div class="example">Quang phổ vạch của nguyên tử hydro: \\frac{1}{\\lambda} = R_H\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)</div>`,
    chapter: "Sóng ánh sáng",
  },
  {
    grade: 12,
    title: "Hiện tượng quang điện ngoài",
    desc: "Electron bị bứt ra khỏi kim loại khi ánh sáng chiếu vào có tần số đủ lớn.",
    detail: `<div class="formula">\\text{Định luật Einstein: } \\varepsilon = hf = A + \\frac{1}{2}mv_{max}^2</div>
             <div class="formula">h = 6,625.10^{-34} J.s,\\quad A = hf_0</div>`,
    chapter: "Lượng tử ánh sáng",
  },
  {
    grade: 12,
    title: "Lưỡng tính sóng – hạt của ánh sáng",
    desc: "Ánh sáng vừa có tính chất sóng, vừa có tính chất hạt.",
    detail: `<div class="formula">\\lambda = \\frac{h}{p}</div>`,
    chapter: "Lượng tử ánh sáng",
  },
  {
    grade: 12,
    title: "Quang phổ vạch của nguyên tử hydro",
    desc: "Các dãy Lyman, Balmer, Paschen.",
    detail: `<div class="formula">\\frac{1}{\\lambda} = R_H\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right),\\ R_H = 1,097.10^7 m^{-1}</div>`,
    chapter: "Lượng tử ánh sáng",
  },
  {
    grade: 12,
    title: "Cấu tạo hạt nhân",
    desc: "Hạt nhân gồm proton và neutron (nucleon).",
    detail: `<div class="formula">\\text{Ký hiệu: } ^A_Z X,\\quad Z \\text{ là số proton, } A \\text{ là số khối}</div>
             <div class="formula">\\text{Độ hụt khối: } \\Delta m = [Zm_p + (A-Z)m_n] - m_{hn}</div>`,
    chapter: "Hạt nhân",
  },
  {
    grade: 12,
    title: "Năng lượng liên kết",
    desc: "Năng lượng cần cung cấp để tách hạt nhân thành các nucleon riêng lẻ.",
    detail: `<div class="formula">W_{lk} = \\Delta m c^2</div>`,
    chapter: "Hạt nhân",
  },
  {
    grade: 12,
    title: "Phóng xạ",
    desc: "Hiện tượng hạt nhân tự động phân rã phát ra tia α, β, γ.",
    detail: `<div class="formula">\\text{Định luật phóng xạ: } N = N_0 2^{-t/T} = N_0 e^{-\\lambda t}</div>
             <div class="formula">\\lambda = \\frac{\\ln 2}{T}</div>`,
    chapter: "Hạt nhân",
  },
  {
    grade: 12,
    title: "Phản ứng phân hạch",
    desc: "Hạt nhân nặng vỡ thành hai hạt nhân trung bình, kèm tỏa năng lượng.",
    detail: `<div class="example">Ví dụ: n + ^{235}U → ^{140}Xe + ^{94}Sr + 2n + 200MeV</div>`,
    chapter: "Hạt nhân",
  },
  {
    grade: 12,
    title: "Phản ứng nhiệt hạch",
    desc: "Hai hạt nhân nhẹ kết hợp thành hạt nhân nặng hơn, tỏa năng lượng.",
    detail: `<div class="example">Ví dụ: ^2H + ^3H → ^4He + n + 17,6MeV</div>`,
    chapter: "Hạt nhân",
  },
  {
    grade: 12,
    title: "Cảm ứng điện từ",
    desc: "Suất điện động cảm ứng xuất hiện khi từ thông qua mạch biến thiên.",
    detail: `<div class="formula">e_c = -\\frac{\\Delta\\Phi}{\\Delta t}</div>
             <div class="formula">\\text{Định luật Lenz: Dòng điện cảm ứng có chiều sao cho từ trường của nó chống lại nguyên nhân sinh ra nó.}</div>`,
    chapter: "Cảm ứng điện từ",
  },
  {
    grade: 12,
    title: "Dòng điện xoay chiều",
    desc: "Dòng điện biến thiên điều hòa theo thời gian.",
    detail: `<div class="formula">i = I_0\\cos(\\omega t + \\varphi)</div>
             <div class="formula">\\text{Giá trị hiệu dụng: } I = \\frac{I_0}{\\sqrt{2}},\\ U = \\frac{U_0}{\\sqrt{2}}</div>`,
    chapter: "Điện xoay chiều",
  },
  {
    grade: 12,
    title: "Mạch RLC nối tiếp",
    desc: "Tổng trở, độ lệch pha, cộng hưởng.",
    detail: `<div class="formula">Z = \\sqrt{R^2 + (Z_L - Z_C)^2}</div>
             <div class="formula">\\tan\\varphi = \\frac{Z_L - Z_C}{R}</div>
             <div class="formula">\\text{Cộng hưởng khi } Z_L = Z_C \\Leftrightarrow \\omega = \\frac{1}{\\sqrt{LC}} \\Rightarrow I_{max} = \\frac{U}{R}</div>`,
    chapter: "Điện xoay chiều",
  },
  {
    grade: 12,
    title: "Công suất dòng điện xoay chiều",
    desc: "P = UI cosφ",
    detail: `<div class="formula">P = UI\\cos\\varphi = I^2R</div>`,
    chapter: "Điện xoay chiều",
  },
  {
    grade: 12,
    title: "Máy biến áp",
    desc: "Thay đổi điện áp xoay chiều dựa trên hiện tượng cảm ứng.",
    detail: `<div class="formula">\\frac{U_1}{U_2} = \\frac{N_1}{N_2}</div>
             <div class="formula">\\frac{I_1}{I_2} = \\frac{N_2}{N_1}</div>`,
    chapter: "Điện xoay chiều",
  },
  {
    grade: 12,
    title: "Định luật I nhiệt động lực học",
    desc: "Độ biến thiên nội năng bằng tổng công và nhiệt lượng.",
    detail: `<div class="formula">\\Delta U = A + Q</div>`,
    chapter: "Nhiệt học",
  },
  {
    grade: 12,
    title: "Phương trình trạng thái khí lý tưởng",
    desc: "pV = nRT",
    detail: `<div class="formula">pV = nRT,\\quad R = 8,31 J/(mol.K)</div>`,
    chapter: "Nhiệt học",
  },

  // ==================== HSG (NÂNG CAO) ====================
  {
    grade: "hsg",
    title: "Cơ học vật rắn",
    desc: "Mô men quán tính, định lý Steiner, chuyển động quay.",
    detail: `<div class="formula">I = \\sum m_i r_i^2</div>
             <div class="formula">I = I_G + md^2 \\quad (\\text{Định lý Steiner})</div>
             <div class="formula">M = I\\gamma,\\quad L = I\\omega,\\quad \\text{Động năng quay: } W_đ = \\frac{1}{2}I\\omega^2</div>`,
    level: "HSG Tỉnh",
  },
  {
    grade: "hsg",
    title: "Dao động cơ nâng cao",
    desc: "Dao động tắt dần, dao động cưỡng bức, cộng hưởng, hệ nhiều bậc tự do.",
    detail: `<div class="formula">\\text{Phương trình dao động tắt dần: } \\ddot{x} + 2\\beta\\dot{x} + \\omega_0^2x = 0</div>
             <div class="example">Độ giảm loga: \\delta = \\ln\\frac{A_n}{A_{n+1}} = \\beta T</div>`,
    level: "HSG Quốc gia",
  },
  {
    grade: "hsg",
    title: "Hiệu ứng Doppler cho sóng âm và ánh sáng",
    desc: "Công thức Doppler với nguồn và máy thu chuyển động.",
    detail: `<div class="formula">f' = f\\frac{v \\pm v_m}{v \\mp v_n}</div>
             <div class="formula">\\text{Đối với ánh sáng: } \\frac{\\Delta\\lambda}{\\lambda} \\approx \\frac{v}{c}</div>`,
    level: "HSG",
  },
  {
    grade: "hsg",
    title: "Mạch điện phức tạp",
    desc: "Định luật Kirchhoff, biến đổi sao – tam giác, mạch cầu.",
    detail: `<div class="formula">\\sum I_{vào} = \\sum I_{ra}\\quad (\\text{Nút})</div>
             <div class="formula">\\sum E = \\sum IR\\quad (\\text{Vòng})</div>
             <div class="example">Mạch cầu cân bằng: \\frac{R_1}{R_2} = \\frac{R_3}{R_4}</div>`,
    level: "Chuyên Vật lý",
  },
  {
    grade: "hsg",
    title: "Dao động điện từ nâng cao",
    desc: "Mạch LC có điện trở, mạch ghép, dao động cưỡng bức.",
    detail: `<div class="formula">\\text{Phương trình: } LC\\ddot{q} + RC\\dot{q} + q = 0</div>`,
    level: "HSG",
  },
  {
    grade: "hsg",
    title: "Thuyết tương đối hẹp",
    desc: "Sự co ngắn chiều dài, giãn thời gian, năng lượng nghỉ.",
    detail: `<div class="formula">l = l_0\\sqrt{1-\\frac{v^2}{c^2}},\\quad \\Delta t = \\frac{\\Delta t_0}{\\sqrt{1-\\frac{v^2}{c^2}}}</div>
             <div class="formula">E = mc^2,\\quad p = \\frac{mv}{\\sqrt{1-\\frac{v^2}{c^2}}}</div>`,
    level: "HSG",
  },
  {
    grade: "hsg",
    title: "Vật lý hạt nhân nâng cao",
    desc: "Định luật phóng xạ, năng lượng phản ứng, phản ứng dây chuyền.",
    detail: `<div class="formula">\\text{Số hạt nhân còn lại: } N = N_0 e^{-\\lambda t}</div>
             <div class="formula">\\text{Độ phóng xạ: } H = \\lambda N = H_0 e^{-\\lambda t}</div>`,
    level: "HSG",
  },
  {
    grade: "hsg",
    title: "Mô men quán tính của các vật đặc biệt",
    desc: "Vành tròn, đĩa tròn, thanh mảnh, quả cầu đặc.",
    detail: `<div class="formula">I_{\\text{vành}} = mR^2,\\ I_{\\text{đĩa}} = \\frac{1}{2}mR^2,\\ I_{\\text{thanh giữa}} = \\frac{1}{12}mL^2,\\ I_{\\text{cầu đặc}} = \\frac{2}{5}mR^2</div>`,
    level: "HSG",
  },
  {
    grade: "hsg",
    title: "Chất lưu",
    desc: "Định luật Bernoulli, lực nâng, vận tốc chảy.",
    detail: `<div class="formula">p + \\frac{1}{2}\\rho v^2 + \\rho gh = \\text{const}</div>
             <div class="formula">\\text{Vận tốc chảy: } v = \\sqrt{2gh}\\quad (\\text{Toricelli})</div>`,
    level: "HSG",
  },
  {
    grade: "hsg",
    title: "Điện môi và từ môi",
    desc: "Véc tơ phân cực điện, từ hóa, hằng số điện môi, độ từ thẩm.",
    detail: `<div class="formula">\\vec{P} = \\varepsilon_0\\chi_e\\vec{E},\\quad \\vec{M} = \\chi_m\\vec{H}</div>`,
    level: "HSG",
  },
];

console.log(
  "Đã tải " + knowledgeData.length + " kiến thức (Lớp 10, 11, 12, HSG)",
);

// ==================== TRẠNG THÁI VÀ BIẾN TOÀN CỤC ====================
let currentFilter = "all";
let searchTerm = "";
let readStatus = JSON.parse(localStorage.getItem("readKnowledge")) || {};
let allData = knowledgeData;

// ==================== HÀM RENDER CARD ====================
function renderCards() {
  const grid = document.getElementById("knowledgeGrid");
  const noResultsDiv = document.getElementById("noResults");
  if (!grid) return;

  const filtered = allData.filter((item) => {
    const gradeMatch = currentFilter === "all" || item.grade == currentFilter;
    const searchMatch =
      searchTerm === "" ||
      item.title.toLowerCase().includes(searchTerm) ||
      item.desc.toLowerCase().includes(searchTerm) ||
      (item.chapter && item.chapter.toLowerCase().includes(searchTerm)) ||
      (item.level && item.level.toLowerCase().includes(searchTerm));
    return gradeMatch && searchMatch;
  });

  if (filtered.length === 0) {
    grid.style.display = "none";
    if (noResultsDiv) noResultsDiv.style.display = "block";
    return;
  }
  grid.style.display = "grid";
  if (noResultsDiv) noResultsDiv.style.display = "none";

  grid.innerHTML = filtered
    .map((item, idx) => {
      const key = `${item.grade}-${item.title}`;
      const isRead = readStatus[key];
      return `
      <div class="knowledge-card neon-hover" data-grade="${item.grade}" data-title="${item.title}" data-detail="${escapeHtml(item.detail)}" data-chapter="${item.chapter || item.level || "Kiến thức"}">
        <div class="card-badge">${item.chapter || item.level || "Kiến thức"}</div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <div class="read-status ${isRead ? "read" : ""}">${isRead ? "✅ Đã đọc" : "📖 Chưa đọc"}</div>
      </div>
    `;
    })
    .join("");
}

function escapeHtml(str) {
  return str
    .replace(/[&<>]/g, function (m) {
      if (m === "&") return "&amp;";
      if (m === "<") return "&lt;";
      if (m === ">") return "&gt;";
      return m;
    })
    .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, function (c) {
      return c;
    });
}

// ==================== MODAL ====================
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.querySelector(".close-modal");
const markReadBtn = document.getElementById("markReadBtn");
let currentCardData = null;

function openModal(grade, title, detail, chapter) {
  modalBody.innerHTML = `
    <h2>${title}</h2>
    <div class="card-badge">${chapter}</div>
    <div style="margin: 1rem 0;">${detail}</div>
    <hr>
    <p><strong>💡 Mẹo học:</strong> Hãy kết hợp lý thuyết với bài tập để nhớ lâu hơn.</p>
  `;
  modal.classList.add("active");
  currentCardData = { grade, title };
}

closeModal.addEventListener("click", () => modal.classList.remove("active"));
markReadBtn.addEventListener("click", () => {
  if (currentCardData) {
    const key = `${currentCardData.grade}-${currentCardData.title}`;
    readStatus[key] = true;
    localStorage.setItem("readKnowledge", JSON.stringify(readStatus));
    renderCards();
    modal.classList.remove("active");
  }
});

// Event delegation cho card
document.getElementById("knowledgeGrid")?.addEventListener("click", (e) => {
  const card = e.target.closest(".knowledge-card");
  if (!card) return;
  const grade = card.dataset.grade;
  const title = card.dataset.title;
  const detail = card.dataset.detail;
  const chapter = card.dataset.chapter;
  openModal(grade, title, detail, chapter);
});

// ==================== TÌM KIẾM VÀ LỌC ====================
const searchInput = document.getElementById("searchInput");
searchInput?.addEventListener("input", (e) => {
  searchTerm = e.target.value.toLowerCase().trim();
  renderCards();
});

const filterBtns = document.querySelectorAll(".filter-btn");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.grade;
    renderCards();
  });
});

// ==================== USER DATA ====================
let user = JSON.parse(localStorage.getItem("physicsUser")) || {
  name: "Học viên",
  streak: 0,
};
document.getElementById("userName").innerText = user.name;
document.getElementById("streakBadge").innerHTML = `🔥 ${user.streak} ngày`;

// ==================== THEME TOGGLE ====================
const themeToggle = document.getElementById("themeToggle");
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

// ==================== BACK TO TOP ====================
const backBtn = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) backBtn.classList.add("visible");
  else backBtn.classList.remove("visible");
});
backBtn.addEventListener("click", () =>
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
    if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
      navLinks.classList.remove("show");
    }
  });
}

// ==================== LOADER ====================
window.addEventListener("load", () => {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) loader.classList.add("hidden");
  }, 600);
  renderCards();
});

// ==================== HIỆU ỨNG HẠT NỀN (PARTICLE CANVAS) ====================
const pCanvas = document.getElementById("particleCanvas");
if (pCanvas) {
  const pCtx = pCanvas.getContext("2d");
  let particles = [];
  let particleCount = 120;

  function resizeCanvas() {
    pCanvas.width = window.innerWidth;
    pCanvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  class Particle {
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
      pCtx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
      pCtx.fill();
    }
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) particles.push(new Particle());
  }
  initParticles();

  function animateParticles() {
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();
}

// Thêm class ripple-btn cho nút
document
  .querySelectorAll("button, .filter-btn, .knowledge-card, .back-to-top")
  .forEach((btn) => {
    btn.classList.add("ripple-btn");
  });

// ==================== TOOLTIP TỰ ĐỘNG ====================
document
  .querySelectorAll(
    ".filter-btn, .mark-read-btn, .close-modal, .theme-toggle, .back-to-top, .menu-toggle",
  )
  .forEach((el) => {
    if (!el.hasAttribute("data-tooltip")) {
      let tooltipText = "";
      if (el.classList.contains("filter-btn")) tooltipText = "Lọc theo lớp";
      else if (el.classList.contains("mark-read-btn"))
        tooltipText = "Đánh dấu đã đọc";
      else if (el.classList.contains("close-modal")) tooltipText = "Đóng";
      else if (el.classList.contains("theme-toggle"))
        tooltipText = "Chuyển chế độ sáng/tối";
      else if (el.classList.contains("back-to-top"))
        tooltipText = "Lên đầu trang";
      else if (el.classList.contains("menu-toggle")) tooltipText = "Menu";
      if (tooltipText) el.setAttribute("data-tooltip", tooltipText);
    }
  });

// ==================== LƯU VỊ TRÍ CUỘN KHI ĐÓNG MODAL ====================
let scrollPosition = 0;
const modalElement = document.getElementById("modal");
modalElement.addEventListener("open", () => {
  scrollPosition = window.scrollY;
  document.body.style.position = "fixed";
  document.body.style.top = `-${scrollPosition}px`;
  document.body.style.width = "100%";
});
closeModal.addEventListener("click", () => {
  modalElement.classList.remove("active");
  document.body.style.position = "";
  document.body.style.top = "";
  window.scrollTo(0, scrollPosition);
});
modalElement.addEventListener("click", (e) => {
  if (e.target === modalElement) {
    modalElement.classList.remove("active");
    document.body.style.position = "";
    document.body.style.top = "";
    window.scrollTo(0, scrollPosition);
  }
});

console.log("kienthuc.js đã sẵn sàng!");
