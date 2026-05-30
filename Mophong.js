// ==================== KHỞI TẠO TOÀN CỤC ====================
let animationFrames = {};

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
  themeToggle.innerText = document.body.classList.contains("light-mode")
    ? "☀️"
    : "🌙";
  localStorage.setItem(
    "theme",
    document.body.classList.contains("light-mode") ? "light" : "dark",
  );
});
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
  themeToggle.innerText = "☀️";
}

// ==================== TABS ====================
const tabs = document.querySelectorAll(".sim-tab");
const panes = document.querySelectorAll(".sim-tab-pane");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetId = tab.dataset.tab;
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    panes.forEach((pane) => {
      pane.classList.remove("active");
      if (pane.id === `tab-${targetId}`) pane.classList.add("active");
    });
  });
});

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
    if (!navLinks.contains(e.target) && !menuToggle.contains(e.target))
      navLinks.classList.remove("show");
  });
}

// ==================== LOADER ====================
window.addEventListener("load", () => {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) loader.classList.add("hidden");
  }, 800);
  // Khởi động tất cả animation
  startSpring();
  startPendulum();
  startProjectile();
  startCircular();
  startCoulomb();
  startElectron();
  startInduction();
  startRC();
  startWave();
  startDoppler();
  startYoung();
});

// ==================== 1. CON LẮC LÒ XO + NĂNG LƯỢNG ====================
const springCanvas = document.getElementById("springCanvas");
const ctxSpring = springCanvas.getContext("2d");
const energyCanvas = document.getElementById("energyCanvas");
const ctxEnergy = energyCanvas.getContext("2d");
let m = 0.2,
  k = 20,
  A = 0.1,
  timeSpring = 0;
let energyHistory = [];
let omegaSpring = Math.sqrt(k / m);
function updateSpring() {
  timeSpring += 0.03;
  const x = A * Math.cos(omegaSpring * timeSpring);
  const v = -omegaSpring * A * Math.sin(omegaSpring * timeSpring);
  const Wd = 0.5 * m * v * v;
  const Wt = 0.5 * k * x * x;
  energyHistory.push({ t: timeSpring, kin: Wd, pot: Wt });
  if (energyHistory.length > 120) energyHistory.shift();
  drawSpring(x, Wd, Wt);
}
function drawSpring(x, Wd, Wt) {
  ctxSpring.clearRect(0, 0, springCanvas.width, springCanvas.height);
  const baseX = springCanvas.width / 2,
    baseY = 70;
  const blockX = baseX + x * 150;
  ctxSpring.beginPath();
  ctxSpring.moveTo(baseX, baseY);
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const xi = baseX + (blockX - baseX) * t;
    const yi = baseY + (i % 2 === 0 ? 8 : -8) * Math.sin(t * Math.PI * 5);
    if (i === 0) ctxSpring.moveTo(xi, yi);
    else ctxSpring.lineTo(xi, yi);
  }
  ctxSpring.strokeStyle = "#cbd5e1";
  ctxSpring.lineWidth = 2;
  ctxSpring.stroke();
  ctxSpring.fillStyle = "#6366f1";
  ctxSpring.fillRect(blockX - 18, baseY - 18, 36, 36);
  ctxEnergy.clearRect(0, 0, energyCanvas.width, energyCanvas.height);
  if (energyHistory.length > 1) {
    ctxEnergy.beginPath();
    for (let i = 0; i < energyHistory.length; i++) {
      const xg = (i / energyHistory.length) * energyCanvas.width;
      const yk = energyCanvas.height - energyHistory[i].kin * 200;
      if (i === 0) ctxEnergy.moveTo(xg, yk);
      else ctxEnergy.lineTo(xg, yk);
    }
    ctxEnergy.strokeStyle = "#f59e0b";
    ctxEnergy.stroke();
    ctxEnergy.beginPath();
    for (let i = 0; i < energyHistory.length; i++) {
      const xg = (i / energyHistory.length) * energyCanvas.width;
      const yp = energyCanvas.height - energyHistory[i].pot * 200;
      if (i === 0) ctxEnergy.moveTo(xg, yp);
      else ctxEnergy.lineTo(xg, yp);
    }
    ctxEnergy.strokeStyle = "#14b8a6";
    ctxEnergy.stroke();
  }
  const T = 2 * Math.PI * Math.sqrt(m / k);
  const W = 0.5 * k * A * A;
  document.getElementById("springInfo").innerHTML =
    `T = ${T.toFixed(2)} s | W = ${W.toFixed(3)} J`;
}
function startSpring() {
  function loop() {
    updateSpring();
    requestAnimationFrame(loop);
  }
  loop();
}
document.getElementById("massSlider").addEventListener("input", (e) => {
  m = parseFloat(e.target.value) / 1000;
  omegaSpring = Math.sqrt(k / m);
  timeSpring = 0;
  energyHistory = [];
  document.getElementById("massVal").innerText = e.target.value;
});
document.getElementById("kSlider").addEventListener("input", (e) => {
  k = parseFloat(e.target.value);
  omegaSpring = Math.sqrt(k / m);
  timeSpring = 0;
  energyHistory = [];
  document.getElementById("kVal").innerText = e.target.value;
});
document.getElementById("ampSlider").addEventListener("input", (e) => {
  A = parseFloat(e.target.value) / 100;
  timeSpring = 0;
  energyHistory = [];
  document.getElementById("ampVal").innerText = e.target.value;
});

// ==================== 2. CON LẮC ĐƠN ====================
const pendCanvas = document.getElementById("pendulumCanvas");
const ctxPend = pendCanvas.getContext("2d");
let lengthPend = 1.0,
  gPend = 9.8,
  angle = Math.PI / 6,
  angleVel = 0,
  timePend = 0;
function updatePendulum() {
  const omega0 = Math.sqrt(gPend / lengthPend);
  const period = 2 * Math.PI * Math.sqrt(lengthPend / gPend);
  angle = (Math.PI / 6) * Math.cos(omega0 * timePend);
  timePend += 0.03;
  drawPendulum(period);
}
function drawPendulum(period) {
  ctxPend.clearRect(0, 0, pendCanvas.width, pendCanvas.height);
  const centerX = pendCanvas.width / 2,
    centerY = 80;
  const bobX = centerX + Math.sin(angle) * lengthPend * 100;
  const bobY = centerY + Math.cos(angle) * lengthPend * 100;
  ctxPend.beginPath();
  ctxPend.moveTo(centerX, centerY);
  ctxPend.lineTo(bobX, bobY);
  ctxPend.strokeStyle = "#cbd5e1";
  ctxPend.lineWidth = 2;
  ctxPend.stroke();
  ctxPend.beginPath();
  ctxPend.arc(bobX, bobY, 12, 0, 2 * Math.PI);
  ctxPend.fillStyle = "#6366f1";
  ctxPend.fill();
  const freq = 1 / period;
  document.getElementById("pendulumInfo").innerHTML =
    `T = ${period.toFixed(2)} s | f = ${freq.toFixed(2)} Hz`;
}
function startPendulum() {
  function loop() {
    updatePendulum();
    requestAnimationFrame(loop);
  }
  loop();
}
document.getElementById("lengthSlider").addEventListener("input", (e) => {
  lengthPend = parseFloat(e.target.value);
  timePend = 0;
  document.getElementById("lengthVal").innerText = e.target.value;
});
document.getElementById("gSlider").addEventListener("input", (e) => {
  gPend = parseFloat(e.target.value);
  timePend = 0;
  document.getElementById("gVal").innerText = e.target.value;
});

// ==================== 3. NÉM XIÊN ====================
const projCanvas = document.getElementById("projectileCanvas");
const ctxProj = projCanvas.getContext("2d");
let v0 = 20,
  angleDeg = 45,
  gProj = 9.8;
let tProj = 0,
  xProj = 0,
  yProj = 0;
let shooting = true;
function updateProjectile() {
  if (!shooting) return;
  tProj += 0.05;
  const rad = (angleDeg * Math.PI) / 180;
  xProj = v0 * Math.cos(rad) * tProj;
  yProj = v0 * Math.sin(rad) * tProj - 0.5 * gProj * tProj * tProj;
  if (yProj < 0) {
    shooting = false;
    tProj = 0;
    xProj = 0;
    yProj = 0;
  }
  drawProjectile();
}
function drawProjectile() {
  ctxProj.clearRect(0, 0, projCanvas.width, projCanvas.height);
  const scaleX = 3.5;
  const scaleY = 7;
  const groundY = projCanvas.height - 30;
  ctxProj.fillStyle = "#475569";
  ctxProj.fillRect(0, groundY, projCanvas.width, 5);
  const px = xProj * scaleX;
  const py = groundY - yProj * scaleY;
  if (px > 0 && px < projCanvas.width && py > 0 && py < groundY) {
    ctxProj.beginPath();
    ctxProj.arc(px, py, 6, 0, 2 * Math.PI);
    ctxProj.fillStyle = "#f59e0b";
    ctxProj.fill();
  }
  const rad = (angleDeg * Math.PI) / 180;
  const L = (v0 * v0 * Math.sin(2 * rad)) / gProj;
  const H = (v0 * v0 * Math.sin(rad) * Math.sin(rad)) / (2 * gProj);
  document.getElementById("projectileInfo").innerHTML =
    `Tầm xa L = ${L.toFixed(1)} m | Độ cao max H = ${H.toFixed(1)} m`;
}
function startProjectile() {
  function loop() {
    updateProjectile();
    requestAnimationFrame(loop);
  }
  loop();
}
document.getElementById("v0Slider").addEventListener("input", (e) => {
  v0 = parseFloat(e.target.value);
  shooting = true;
  tProj = 0;
  document.getElementById("v0Val").innerText = e.target.value;
});
document.getElementById("angleSlider").addEventListener("input", (e) => {
  angleDeg = parseFloat(e.target.value);
  shooting = true;
  tProj = 0;
  document.getElementById("angleVal").innerText = e.target.value + "°";
});
document.getElementById("resetProjBtn").addEventListener("click", () => {
  shooting = true;
  tProj = 0;
});

// ==================== 4. CHUYỂN ĐỘNG TRÒN ĐỀU ====================
const circCanvas = document.getElementById("circularCanvas");
const ctxCirc = circCanvas.getContext("2d");
let circV = 8,
  circR = 70,
  circAngle = 0;
function updateCircular() {
  circAngle += 0.03;
  drawCircular();
}
function drawCircular() {
  ctxCirc.clearRect(0, 0, circCanvas.width, circCanvas.height);
  const centerX = circCanvas.width / 2,
    centerY = circCanvas.height / 2;
  ctxCirc.beginPath();
  ctxCirc.arc(centerX, centerY, circR, 0, 2 * Math.PI);
  ctxCirc.strokeStyle = "#475569";
  ctxCirc.stroke();
  const px = centerX + circR * Math.cos(circAngle);
  const py = centerY + circR * Math.sin(circAngle);
  ctxCirc.beginPath();
  ctxCirc.arc(px, py, 10, 0, 2 * Math.PI);
  ctxCirc.fillStyle = "#6366f1";
  ctxCirc.fill();
  const omega = circV / (circR / 50);
  const a_ht = (circV * circV) / (circR / 50);
  document.getElementById("circularInfo").innerHTML =
    `ω = ${omega.toFixed(2)} rad/s | a<sub>ht</sub> = ${a_ht.toFixed(2)} m/s²`;
}
function startCircular() {
  function loop() {
    updateCircular();
    requestAnimationFrame(loop);
  }
  loop();
}
document.getElementById("circVSlider").addEventListener("input", (e) => {
  circV = parseFloat(e.target.value);
  document.getElementById("circVVal").innerText = e.target.value;
});
document.getElementById("circRSlider").addEventListener("input", (e) => {
  circR = parseFloat(e.target.value);
  document.getElementById("circRVal").innerText = e.target.value;
});

// ==================== 5. ĐỊNH LUẬT COULOMB ====================
const coulCanvas = document.getElementById("coulombCanvas");
const ctxCoul = coulCanvas.getContext("2d");
let q1 = 12,
  q2 = -8,
  distC = 140;
const kC = 8.99e9;
function drawCoulomb() {
  ctxCoul.clearRect(0, 0, coulCanvas.width, coulCanvas.height);
  const centerY = coulCanvas.height / 2;
  const x1 = coulCanvas.width / 2 - distC / 2;
  const x2 = coulCanvas.width / 2 + distC / 2;
  ctxCoul.fillStyle = q1 > 0 ? "#ef4444" : "#3b82f6";
  ctxCoul.beginPath();
  ctxCoul.arc(x1, centerY, 24, 0, 2 * Math.PI);
  ctxCoul.fill();
  ctxCoul.fillStyle = "white";
  ctxCoul.font = "bold 18px Inter";
  ctxCoul.fillText(q1 > 0 ? "+" : "-", x1 - 8, centerY + 6);
  ctxCoul.fillStyle = q2 > 0 ? "#ef4444" : "#3b82f6";
  ctxCoul.beginPath();
  ctxCoul.arc(x2, centerY, 24, 0, 2 * Math.PI);
  ctxCoul.fill();
  ctxCoul.fillText(q2 > 0 ? "+" : "-", x2 - 8, centerY + 6);
  ctxCoul.beginPath();
  ctxCoul.moveTo(x1 + 24, centerY);
  ctxCoul.lineTo(x2 - 24, centerY);
  ctxCoul.setLineDash([6, 8]);
  ctxCoul.strokeStyle = "#a78bfa";
  ctxCoul.stroke();
  ctxCoul.setLineDash([]);
  const r_m = (distC / 50) * 0.05;
  const F = (kC * Math.abs(q1 * q2) * 1e-18) / (r_m * r_m);
  const isAttract = q1 * q2 < 0;
  document.getElementById("coulombInfo").innerHTML =
    `Lực: ${(F * 1000).toFixed(2)} mN (${isAttract ? "hút" : "đẩy"}) | r = ${(r_m * 100).toFixed(1)} cm`;
}
function startCoulomb() {
  drawCoulomb();
}
document.getElementById("q1Slider").addEventListener("input", (e) => {
  q1 = parseInt(e.target.value);
  document.getElementById("q1Val").innerText = q1 > 0 ? `+${q1}` : q1;
  drawCoulomb();
});
document.getElementById("q2Slider").addEventListener("input", (e) => {
  q2 = parseInt(e.target.value);
  document.getElementById("q2Val").innerText = q2 > 0 ? `+${q2}` : q2;
  drawCoulomb();
});
document.getElementById("distSliderC").addEventListener("input", (e) => {
  distC = parseInt(e.target.value);
  document.getElementById("distVal").innerText = distC;
  drawCoulomb();
});
startCoulomb();

// ==================== 6. ELECTRON TRONG ĐIỆN TRƯỜNG ====================
const eCanvas = document.getElementById("electronCanvas");
const ctxE = eCanvas.getContext("2d");
let eX = 50,
  eY = 150,
  eVx = 2e7,
  eVy = 0,
  eField = 12,
  eFlying = true;
const eMass = 9.1e-31,
  eCharge = 1.6e-19;
function updateElectron() {
  if (!eFlying) return;
  const ay = (eCharge * eField * 1000) / eMass;
  eVy += ay * 0.0005;
  eX += eVx * 0.0005 * 50;
  eY += eVy * 0.0005 * 50;
  if (eX > eCanvas.width || eY > eCanvas.height || eY < 0) eFlying = false;
}
function drawElectron() {
  ctxE.clearRect(0, 0, eCanvas.width, eCanvas.height);
  ctxE.fillStyle = "#475569";
  ctxE.fillRect(0, 0, eCanvas.width, 75);
  ctxE.fillRect(0, eCanvas.height - 75, eCanvas.width, 75);
  ctxE.fillStyle = "#94a3b8";
  ctxE.fillRect(0, 75, eCanvas.width, 4);
  ctxE.fillRect(0, eCanvas.height - 79, eCanvas.width, 4);
  ctxE.fillStyle = "#06b6d4";
  ctxE.font = "12px Inter";
  ctxE.fillText("+", 20, 50);
  ctxE.fillText("-", 20, eCanvas.height - 40);
  ctxE.beginPath();
  ctxE.arc(eX, eY, 7, 0, 2 * Math.PI);
  ctxE.fillStyle = "#f59e0b";
  ctxE.fill();
  const defY = eY - 150;
  const v = Math.sqrt(eVx * eVx + eVy * eVy);
  document.getElementById("electronInfo").innerHTML =
    `Độ lệch: ${defY.toFixed(1)} px | Vận tốc: ${(v / 1e6).toFixed(2)}×10⁶ m/s`;
}
function startElectron() {
  function loop() {
    updateElectron();
    drawElectron();
    requestAnimationFrame(loop);
  }
  loop();
}
document.getElementById("efieldSlider").addEventListener("input", (e) => {
  eField = parseFloat(e.target.value);
  document.getElementById("eFieldVal").innerText = e.target.value;
});
document.getElementById("resetElectron").addEventListener("click", () => {
  eX = 50;
  eY = 150;
  eVx = 2e7;
  eVy = 0;
  eFlying = true;
});
startElectron();

// ==================== 7. CẢM ỨNG ĐIỆN TỪ ====================
const indCanvas = document.getElementById("inductionCanvas");
const ctxInd = indCanvas.getContext("2d");
let magnetY = 30,
  magnetFalling = false,
  magnetV = 0;
let flux = 0,
  emf = 0;
const coilTop = 100,
  coilBottom = 240;
let lastFlux = 0;
function updateInduction() {
  if (magnetFalling) {
    magnetV += 9.8 * 0.05;
    magnetY += magnetV * 1.2;
    if (magnetY > coilTop && magnetY < coilBottom) {
      const tNorm = (magnetY - coilTop) / (coilBottom - coilTop);
      flux = Math.sin(tNorm * Math.PI) * 0.012;
      const dPhi = flux - lastFlux;
      emf = -dPhi / 0.05;
      lastFlux = flux;
    } else {
      flux = 0;
      emf = 0;
      lastFlux = 0;
    }
    if (magnetY > coilBottom + 60) magnetFalling = false;
  }
}
function drawInduction() {
  ctxInd.clearRect(0, 0, indCanvas.width, indCanvas.height);
  ctxInd.fillStyle = "#334155";
  ctxInd.fillRect(indCanvas.width / 2 - 35, coilTop, 70, coilBottom - coilTop);
  ctxInd.strokeStyle = "#cbd5e1";
  for (let i = 0; i < 12; i++) {
    ctxInd.beginPath();
    ctxInd.ellipse(
      indCanvas.width / 2,
      coilTop + ((coilBottom - coilTop) / 12) * i,
      45,
      12,
      0,
      0,
      2 * Math.PI,
    );
    ctxInd.stroke();
  }
  ctxInd.fillStyle = "#ef4444";
  ctxInd.fillRect(indCanvas.width / 2 - 14, magnetY - 18, 28, 18);
  ctxInd.fillStyle = "#3b82f6";
  ctxInd.fillRect(indCanvas.width / 2 - 14, magnetY, 28, 18);
  ctxInd.fillStyle = emf !== 0 ? "#10b981" : "#475569";
  ctxInd.beginPath();
  ctxInd.arc(indCanvas.width - 45, 45, 16, 0, 2 * Math.PI);
  ctxInd.fill();
  ctxInd.fillStyle = "white";
  ctxInd.font = "bold 12px Inter";
  ctxInd.fillText("LED", indCanvas.width - 52, 50);
  document.getElementById("inductionInfo").innerHTML =
    `Φ = ${flux.toFixed(4)} Wb | |e| = ${Math.abs(emf).toFixed(2)} V`;
}
function startInduction() {
  function loop() {
    updateInduction();
    drawInduction();
    requestAnimationFrame(loop);
  }
  loop();
}
document.getElementById("dropMagnet").addEventListener("click", () => {
  magnetY = 30;
  magnetV = 0;
  magnetFalling = true;
  flux = 0;
  emf = 0;
  lastFlux = 0;
});
document.getElementById("resetMagnet").addEventListener("click", () => {
  magnetY = 30;
  magnetV = 0;
  magnetFalling = false;
  flux = 0;
  emf = 0;
  lastFlux = 0;
});
startInduction();

// ==================== 8. MẠCH RC ====================
const rcCanvas = document.getElementById("rcCanvas");
const ctxRC = rcCanvas.getContext("2d");
let R = 10,
  C = 100,
  timeRC = 0,
  charging = true;
let tau = (R * C) / 1000;
function updateRC() {
  if (!charging) return;
  timeRC += 0.02;
  const UC = 5 * (1 - Math.exp(-timeRC / tau));
  drawRC(UC);
  if (UC > 4.99) charging = false;
}
function drawRC(UC) {
  ctxRC.clearRect(0, 0, rcCanvas.width, rcCanvas.height);
  ctxRC.fillStyle = "#0a0f1f";
  ctxRC.fillRect(0, 0, rcCanvas.width, rcCanvas.height);
  const w = rcCanvas.width - 40;
  const h = (UC / 5) * (rcCanvas.height - 60);
  ctxRC.fillStyle = "#6366f1";
  ctxRC.fillRect(20, rcCanvas.height - 30 - h, w, h);
  ctxRC.fillStyle = "#cbd5e1";
  ctxRC.fillRect(20, rcCanvas.height - 30, w, 4);
  ctxRC.fillStyle = "white";
  ctxRC.font = "12px monospace";
  ctxRC.fillText(`${UC.toFixed(2)} V`, 25, rcCanvas.height - 35 - h);
  document.getElementById("rcInfo").innerHTML =
    `τ = ${tau.toFixed(2)} s | U<sub>C</sub> = ${UC.toFixed(2)} V`;
}
function startRC() {
  function loop() {
    updateRC();
    requestAnimationFrame(loop);
  }
  loop();
}
document.getElementById("rSlider").addEventListener("input", (e) => {
  R = parseFloat(e.target.value);
  tau = (R * C) / 1000;
  timeRC = 0;
  charging = true;
  document.getElementById("rVal").innerText = e.target.value;
});
document.getElementById("cSlider").addEventListener("input", (e) => {
  C = parseFloat(e.target.value);
  tau = (R * C) / 1000;
  timeRC = 0;
  charging = true;
  document.getElementById("cVal").innerText = e.target.value;
});
document.getElementById("resetRCBtn").addEventListener("click", () => {
  timeRC = 0;
  charging = true;
});
startRC();

// ==================== 9. SÓNG CƠ – GIAO THOA SÓNG NƯỚC ====================
const waveCanvas = document.getElementById("waveCanvas");
const ctxWave = waveCanvas.getContext("2d");
let waveFreq = 2.0,
  waveAmp = 15,
  waveRunning = true;
function drawWave() {
  if (!waveRunning) return;
  ctxWave.clearRect(0, 0, waveCanvas.width, waveCanvas.height);
  const centerX = waveCanvas.width / 2,
    centerY = waveCanvas.height / 2;
  const time = Date.now() / 1000;
  for (let x = 0; x < waveCanvas.width; x += 4) {
    for (let y = 0; y < waveCanvas.height; y += 4) {
      const dx = x - centerX,
        dy = y - centerY;
      const r = Math.sqrt(dx * dx + dy * dy);
      const amp = waveAmp * Math.sin(2 * Math.PI * waveFreq * time - r / 20);
      if (amp > 0) {
        ctxWave.fillStyle = `rgba(99, 102, 241, ${Math.min(0.6, amp / 30)})`;
        ctxWave.fillRect(x, y, 3, 3);
      }
    }
  }
  ctxWave.beginPath();
  ctxWave.arc(centerX, centerY, 12, 0, 2 * Math.PI);
  ctxWave.fillStyle = "#f59e0b";
  ctxWave.fill();
  const lambda = (20 / waveFreq) * 2;
  document.getElementById("waveInfo").innerHTML =
    `Bước sóng ≈ ${lambda.toFixed(1)} px | Lan truyền tròn`;
  requestAnimationFrame(drawWave);
}
function startWave() {
  drawWave();
}
document.getElementById("freqSlider").addEventListener("input", (e) => {
  waveFreq = parseFloat(e.target.value);
  document.getElementById("freqVal").innerText = waveFreq.toFixed(1);
});
document.getElementById("ampWaveSlider").addEventListener("input", (e) => {
  waveAmp = parseFloat(e.target.value);
  document.getElementById("ampWaveVal").innerText = e.target.value;
});
let wavePaused = false;
document.getElementById("pauseWaveBtn").addEventListener("click", () => {
  waveRunning = !waveRunning;
  if (waveRunning) drawWave();
});
startWave();

// ==================== 10. HIỆU ỨNG DOPPLER ====================
const dopCanvas = document.getElementById("dopplerCanvas");
const ctxDop = dopCanvas.getContext("2d");
let vSource = 40,
  f0 = 440,
  vSound = 340;
let sourceX = 50,
  movingRight = true;
function updateDoppler() {
  if (movingRight) sourceX += 2;
  else sourceX -= 2;
  if (sourceX > dopCanvas.width - 50) movingRight = false;
  if (sourceX < 50) movingRight = true;
  drawDoppler();
}
function drawDoppler() {
  ctxDop.clearRect(0, 0, dopCanvas.width, dopCanvas.height);
  const listenerX = dopCanvas.width - 60,
    listenerY = dopCanvas.height / 2;
  ctxDop.fillStyle = "#6366f1";
  ctxDop.beginPath();
  ctxDop.arc(sourceX, dopCanvas.height / 2, 12, 0, 2 * Math.PI);
  ctxDop.fill();
  ctxDop.fillStyle = "#14b8a6";
  ctxDop.beginPath();
  ctxDop.arc(listenerX, listenerY, 12, 0, 2 * Math.PI);
  ctxDop.fill();
  const f_approach = (f0 * vSound) / (vSound - vSource);
  const f_recede = (f0 * vSound) / (vSound + vSource);
  document.getElementById("dopplerInfo").innerHTML =
    `f' lại gần: ${f_approach.toFixed(1)} Hz | f' ra xa: ${f_recede.toFixed(1)} Hz`;
}
function startDoppler() {
  function loop() {
    updateDoppler();
    requestAnimationFrame(loop);
  }
  loop();
}
document.getElementById("sourceSpeedSlider").addEventListener("input", (e) => {
  vSource = parseFloat(e.target.value);
  document.getElementById("sourceSpeedVal").innerText = e.target.value;
});
document.getElementById("f0Slider").addEventListener("input", (e) => {
  f0 = parseFloat(e.target.value);
  document.getElementById("f0Val").innerText = e.target.value;
});
startDoppler();

// ==================== 11. GIAO THOA ÁNH SÁNG (YOUNG) ====================
const youngCanvas = document.getElementById("youngCanvas");
const ctxYoung = youngCanvas.getContext("2d");
let lambda = 550,
  D = 2,
  a = 0.5; // D = 2m, a = 0.5mm
let scale = 2; // pixels per mm
function drawYoung() {
  ctxYoung.clearRect(0, 0, youngCanvas.width, youngCanvas.height);
  const centerX = youngCanvas.width / 2;
  const i = ((lambda * 1e-9 * D) / (a * 1e-3)) * 1000; // mm
  document.getElementById("iVal").innerHTML = i.toFixed(3) + " mm";
  document.getElementById("youngInfo").innerHTML =
    `i = ${i.toFixed(3)} mm | Vị trí vân sáng: k.i`;
  for (let k = -5; k <= 5; k++) {
    const x = centerX + k * i * scale;
    if (x > 0 && x < youngCanvas.width) {
      ctxYoung.fillStyle = "#6366f1";
      ctxYoung.fillRect(x - 2, 50, 4, 80);
    }
  }
  ctxYoung.fillStyle = "#cbd5e1";
  ctxYoung.fillRect(0, 130, youngCanvas.width, 2);
}
function startYoung() {
  drawYoung();
}
document.getElementById("lambdaSlider").addEventListener("input", (e) => {
  lambda = parseFloat(e.target.value);
  document.getElementById("lambdaVal").innerText = e.target.value;
  drawYoung();
});
startYoung();

// ==================== BACKGROUND PARTICLES ====================
const bgCanvas = document.getElementById("particleCanvas");
if (bgCanvas) {
  const bgCtx = bgCanvas.getContext("2d");
  let bgParticles = [];
  function resizeBg() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  resizeBg();
  window.addEventListener("resize", resizeBg);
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
  for (let i = 0; i < 100; i++) bgParticles.push(new BgParticle());
  function animateBg() {
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    bgParticles.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animateBg);
  }
  animateBg();
}

console.log("mophong.js - 11 mô phỏng đã sẵn sàng");
