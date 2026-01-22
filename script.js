const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const face = new Image();
face.src = "face.png";

let score = 0;
let nextTriggerScore = 100;

let showCry = false;
let showCool = false;
let showChoice = false;
let locked = false;

let faceObj = {
  x: 200,
  y: 250,
  r: 45,
  vx: 2,
  vy: 2,
  angle: 0
};

// ===== VẼ MẶT HÌNH TRÒN =====
function drawFace() {
  ctx.save();
  ctx.translate(faceObj.x, faceObj.y);
  ctx.rotate(faceObj.angle);

  ctx.beginPath();
  ctx.arc(0, 0, faceObj.r, 0, Math.PI * 2);
  ctx.clip();

  ctx.drawImage(face, -faceObj.r, -faceObj.r, faceObj.r * 2, faceObj.r * 2);
  ctx.restore();
}

// ===== DI CHUYỂN MẶT =====
function moveFace() {
  faceObj.x += faceObj.vx;
  faceObj.y += faceObj.vy;
  faceObj.angle += 0.05;

  if (faceObj.x < faceObj.r || faceObj.x > canvas.width - faceObj.r)
    faceObj.vx *= -1;
  if (faceObj.y < faceObj.r || faceObj.y > canvas.height - faceObj.r)
    faceObj.vy *= -1;
}

// ===== VẼ ICON + CHỮ =====
function drawEmotion() {
  ctx.textAlign = "center";
  ctx.fillStyle = "black";

  if (showCry) {
    ctx.font = "60px serif";
    ctx.fillText("😭", canvas.width / 2, 180);
    ctx.font = "18px Arial";
    ctx.fillText("Huhu, đau anh", canvas.width / 2, 220);
  }

  if (showCool) {
    ctx.font = "60px serif";
    ctx.fillText("😎", canvas.width / 2, 180);
    ctx.font = "18px Arial";
    ctx.fillText("Bé hạ hỏa chưa", canvas.width / 2, 220);
  }

  if (showChoice) {
    ctx.fillStyle = "#fff";
    ctx.fillRect(80, 260, 240, 80);
    ctx.strokeStyle = "#000";
    ctx.strokeRect(80, 260, 240, 80);

    ctx.fillStyle = "#000";
    ctx.font = "18px Arial";
    ctx.fillText("Tiếp tục đập chứ?", canvas.width / 2, 290);
    ctx.font = "16px Arial";
    ctx.fillText("👉 Bấm để tiếp tục", canvas.width / 2, 315);
  }
}

// ===== CLICK / ĐẬP =====
canvas.addEventListener("click", (e) => {
  const rect = canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;

  // Nếu đang hiện khung chọn → bấm để tiếp tục
  if (showChoice) {
    showChoice = false;
    locked = false;
    return;
  }

  if (locked) return;

  const dx = mx - faceObj.x;
  const dy = my - faceObj.y;
  const dist = Math.sqrt(dx * dx + dy * dy);

  ctx.font = "40px serif";
  ctx.fillText("🔨", mx - 20, my + 20);

  if (dist < faceObj.r) {
    score += Math.max(1, Math.floor(faceObj.r - dist));
    document.getElementById("score").innerText = "Điểm: " + score;

    faceObj.vx = (Math.random() - 0.5) * 8;
    faceObj.vy = (Math.random() - 0.5) * 8;

    // ===== ĐẠT MỖI 100 ĐIỂM =====
    if (score >= nextTriggerScore) {
      locked = true;
      showCry = true;

      setTimeout(() => {
        showCry = false;
        showCool = true;
      }, 3000);

      setTimeout(() => {
        showCool = false;
        showChoice = true;
      }, 5000);

      nextTriggerScore += 100;
    }
  }
});

// ===== VÒNG LẶP GAME =====
function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!locked) moveFace();
  drawFace();
  drawEmotion();

  requestAnimationFrame(loop);
}

face.onload = loop;
