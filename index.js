// ==================== LOADER ====================
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => {
      loader.classList.add("hidden");
    }, 800);
  }
});

// ==================== USER PROGRESS & STREAK ====================
let user = JSON.parse(localStorage.getItem("physicsUser")) || {
  name: "Học viên",
  xp: 0,
  quizzesCompleted: 0,
  avgScore: 0,
  streak: 0,
  lastLogin: null,
  completedTopics: [], // lưu id chủ đề đã hoàn thành (cho timeline)
};

// Cập nhật streak dựa trên ngày đăng nhập
const today = new Date().toDateString();
if (user.lastLogin !== today) {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const isConsecutive = user.lastLogin === yesterday.toDateString();
  user.streak = isConsecutive ? (user.streak || 0) + 1 : 1;
  user.lastLogin = today;
  localStorage.setItem("physicsUser", JSON.stringify(user));
}

// Hiển thị thông tin người dùng
document.getElementById("userName").innerText = user.name;
document.getElementById("streakBadge").innerHTML = `🔥 ${user.streak} ngày`;
document.getElementById("totalXP").innerText = user.xp;
document.getElementById("completedQuizzes").innerText = user.quizzesCompleted;
document.getElementById("avgScore").innerText = user.avgScore + "%";
document.getElementById("streakCount").innerText = user.streak + " ngày";

// Cập nhật vòng tròn tiến trình (dựa trên XP / 5000)
const xpPercent = Math.min(100, Math.floor((user.xp / 5000) * 100));
document.getElementById("progressPercent").innerText = xpPercent;
const ring = document.getElementById("progressRing");
if (ring) {
  const circumference = 2 * Math.PI * 54; // 339.292
  const offset = circumference - (xpPercent / 100) * circumference;
  ring.style.strokeDashoffset = offset;
}

// Cập nhật timeline (các chủ đề đã hoàn thành dựa trên completedTopics)
const topicStatusMap = {
  donghoc: "status1",
  dongluchoc: "status2",
  nangluong: "status3",
};
const topicNames = {
  donghoc: "Động học",
  dongluchoc: "Động lực học",
  nangluong: "Năng lượng & Công",
};
if (user.completedTopics && user.completedTopics.length) {
  user.completedTopics.forEach((topicId) => {
    const statusId = topicStatusMap[topicId];
    if (statusId) {
      const el = document.getElementById(statusId);
      if (el) {
        el.innerText = "✅ Hoàn thành";
        el.style.color = "var(--success)";
        el.style.background = "rgba(16, 185, 129, 0.15)";
      }
    }
  });
}

// ==================== RESET PROGRESS ====================
const resetBtn = document.getElementById("resetProgressBtn");
if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    if (
      confirm(
        "⚠️ Bạn có chắc muốn đặt lại toàn bộ tiến trình? Hành động này không thể hoàn tác.",
      )
    ) {
      localStorage.removeItem("physicsUser");
      localStorage.removeItem("leaderboard");
      localStorage.removeItem("readKnowledge");
      localStorage.removeItem("quizResults");
      location.reload();
    }
  });
}

// ==================== COUNTER ANIMATION (cho số liệu hero & global stats) ====================
const counters = document.querySelectorAll("[data-target]");
const animateCounter = (counter) => {
  const target = parseInt(counter.dataset.target);
  let current = 0;
  const increment = target / 60;
  const update = () => {
    current += increment;
    if (current < target) {
      counter.innerText = Math.floor(current);
      requestAnimationFrame(update);
    } else {
      counter.innerText = target;
    }
  };
  update();
};
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 },
);
counters.forEach((counter) => observer.observe(counter));

// ==================== AI CHAT (Physics Mentor) ====================
const aiInput = document.getElementById("aiInput");
const aiSendBtn = document.getElementById("aiSendBtn");
const aiMessageDiv = document.getElementById("aiMessage");
const typingIndicator = document.getElementById("typingIndicator");

// Hệ thống câu trả lời thông minh
const aiResponses = {
  "định luật 2 newton":
    "Định luật II Newton: Gia tốc của một vật cùng hướng với lực tác dụng lên vật. Độ lớn gia tốc tỉ lệ thuận với độ lớn của lực và tỉ lệ nghịch với khối lượng của vật. Công thức: **F = m.a**.",
  "định luật ii newton": "Định luật II Newton: F = m.a. Gia tốc a = F/m.",
  "động năng":
    "Động năng là năng lượng của vật do chuyển động. Công thức: **Wđ = ½.m.v²** (J).",
  "công thức động năng":
    "Wđ = ½.m.v², trong đó m là khối lượng (kg), v là vận tốc (m/s).",
  "dao động điều hòa":
    "Dao động điều hòa là dao động mà li độ của vật biến thiên theo hàm cos (hoặc sin) theo thời gian: x = A.cos(ωt + φ).",
  "con lắc lò xo":
    "Con lắc lò xo dao động điều hòa với chu kỳ T = 2π√(m/k), tần số góc ω = √(k/m).",
  "con lắc đơn": "Con lắc đơn dao động điều hòa với chu kỳ T = 2π√(l/g).",
  công: "Công cơ học: A = F.s.cosα (J).",
  "công suất": "Công suất: P = A/t = F.v (W).",
  "lực hướng tâm": "Lực hướng tâm: F_ht = m.v²/r = m.ω².r.",
  "cảm ứng từ":
    "Cảm ứng từ B (Tesla) đặc trưng cho từ trường. Công thức: F = B.I.l.sinα.",
  "suất điện động": "Suất điện động cảm ứng: e_c = -ΔΦ/Δt (V).",
  "nhiệt lượng": "Nhiệt lượng: Q = m.c.Δt (J).",
  "bảo toàn cơ năng":
    "Cơ năng được bảo toàn khi chỉ có trọng lực và lực đàn hồi tác dụng: W = Wđ + Wt = const.",
  chào: "Xin chào! Tôi là AI Physics Mentor. Bạn cần hỗ trợ gì về Vật lý hôm nay?",
  "cảm ơn": "Rất vui được giúp bạn! Hãy hỏi thêm nếu cần nhé.",
  ai: "Tôi là trợ lý AI chuyên về Vật lý. Hãy hỏi tôi bất cứ điều gì từ lý thuyết đến bài tập.",
  help: "Bạn có thể hỏi tôi về: định luật Newton, động năng, dao động, con lắc, công suất, cảm ứng từ, nhiệt lượng, bảo toàn cơ năng...",
};

function getAIResponse(question) {
  const lower = question.toLowerCase().trim();
  // Tìm kiếm từ khóa phù hợp nhất
  for (let key in aiResponses) {
    if (lower.includes(key)) {
      return aiResponses[key];
    }
  }
  return "Tôi chưa hiểu rõ câu hỏi. Bạn có thể thử hỏi về: định luật 2 Newton, động năng, dao động điều hòa, con lắc lò xo, công suất, cảm ứng từ, nhiệt lượng,...";
}

// Hiệu ứng typing
function showTypingEffect(callback) {
  typingIndicator.style.display = "flex";
  setTimeout(() => {
    typingIndicator.style.display = "none";
    callback();
  }, 800);
}

// Gửi câu hỏi
function askAI() {
  const question = aiInput.value.trim();
  if (!question) return;

  showTypingEffect(() => {
    const answer = getAIResponse(question);
    aiMessageDiv.innerHTML = `🤖 ${answer}`;
  });
  aiInput.value = "";
}

aiSendBtn.addEventListener("click", askAI);
aiInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") askAI();
});

// Gợi ý nhanh (các nút suggest)
const suggestBtns = document.querySelectorAll(".suggest-btn");
suggestBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const question = btn.getAttribute("data-question");
    if (question) {
      aiInput.value = question;
      askAI();
    }
  });
});

// ==================== THEME TOGGLE (SÁNG/TỐI) ====================
const themeToggle = document.getElementById("themeToggle");
const setTheme = (isLight) => {
  if (isLight) {
    document.body.classList.add("light-mode");
    themeToggle.innerText = "☀️";
  } else {
    document.body.classList.remove("light-mode");
    themeToggle.innerText = "🌙";
  }
  localStorage.setItem("theme", isLight ? "light" : "dark");
};
// Khởi tạo theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  setTheme(true);
} else {
  setTheme(false);
}
themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.contains("light-mode");
  setTheme(!isLight);
});

// ==================== BACK TO TOP ====================
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ==================== MOBILE MENU ====================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    navLinks.classList.toggle("show");
  });
  // Đóng menu khi click ra ngoài
  document.addEventListener("click", (e) => {
    if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
      navLinks.classList.remove("show");
    }
  });
}

// ==================== 3D BACKGROUND CANVAS (HIỆU ỨNG HẠT) ====================
const bgCanvas = document.getElementById("bg3dCanvas");
if (bgCanvas) {
  const bgCtx = bgCanvas.getContext("2d");
  let bgParticles = [];
  let bgAnimationId = null;
  function resizeBgCanvas() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  resizeBgCanvas();
  window.addEventListener("resize", resizeBgCanvas);

  class BgParticle {
    constructor() {
      this.x = Math.random() * bgCanvas.width;
      this.y = Math.random() * bgCanvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.3 + 0.1;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0) this.x = bgCanvas.width;
      if (this.x > bgCanvas.width) this.x = 0;
      if (this.y < 0) this.y = bgCanvas.height;
      if (this.y > bgCanvas.height) this.y = 0;
    }
    draw() {
      bgCtx.beginPath();
      bgCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      bgCtx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
      bgCtx.fill();
    }
  }
  function initBgParticles() {
    bgParticles = [];
    for (let i = 0; i < 120; i++) {
      bgParticles.push(new BgParticle());
    }
  }
  function animateBg() {
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    bgParticles.forEach((p) => {
      p.update();
      p.draw();
    });
    bgAnimationId = requestAnimationFrame(animateBg);
  }
  initBgParticles();
  animateBg();
}

// ==================== TÍNH NĂNG BỔ SUNG: CẬP NHẬT TIMELINE TỪ BÀI TẬP (DÙNG CHO CÁC TRANG KHÁC) ====================
// Hàm này sẽ được gọi từ trang bài tập sau khi hoàn thành một chủ đề
// Để đồng bộ, ta lắng nghe sự kiện storage (nếu mở nhiều tab) hoặc gọi trực tiếp từ baitap.js
window.updateUserProgress = function (completedTopicId) {
  let user = JSON.parse(localStorage.getItem("physicsUser")) || {
    name: "Học viên",
    xp: 0,
    quizzesCompleted: 0,
    avgScore: 0,
    streak: 0,
    lastLogin: null,
    completedTopics: [],
  };
  if (!user.completedTopics.includes(completedTopicId)) {
    user.completedTopics.push(completedTopicId);
    localStorage.setItem("physicsUser", JSON.stringify(user));
    // Cập nhật giao diện timeline
    const statusId = topicStatusMap[completedTopicId];
    if (statusId) {
      const el = document.getElementById(statusId);
      if (el) {
        el.innerText = "✅ Hoàn thành";
        el.style.color = "var(--success)";
        el.style.background = "rgba(16, 185, 129, 0.15)";
      }
    }
  }
};
