const form = document.getElementById("admission-form");
const statusMsg = document.getElementById("status-msg");
const submitBtn = document.getElementById("submit-btn");
const formCard = document.getElementById("form-card");
const successCard = document.getElementById("success-card");
const levelToggle = document.getElementById("level-toggle");

levelToggle.addEventListener("change", () => {
  levelToggle.querySelectorAll("label").forEach((label) => {
    const input = label.querySelector("input");
    label.classList.toggle("active", input.checked);
  });
});

function digitsOnly(el, maxLen) {
  el.addEventListener("input", () => {
    el.value = el.value.replace(/[^0-9]/g, "").slice(0, maxLen);
  });
}
digitsOnly(document.getElementById("citizen_id"), 13);
digitsOnly(document.getElementById("student_phone"), 10);
digitsOnly(document.getElementById("guardian_phone"), 10);

function setStatus(text, type) {
  statusMsg.textContent = text;
  statusMsg.className = "status-msg" + (type ? " " + type : "");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  setStatus("", "");

  const data = Object.fromEntries(new FormData(form).entries());

  if (!data.level) {
    setStatus("กรุณาเลือกระดับที่สมัคร (ปวช./ปวส.)", "error");
    return;
  }
  if (data.citizen_id.length !== 13) {
    setStatus("เลขบัตรประชาชนต้องมี 13 หลัก", "error");
    return;
  }
  if (data.student_phone.length < 9 || data.guardian_phone.length < 9) {
    setStatus("กรุณากรอกเบอร์โทรให้ถูกต้อง", "error");
    return;
  }

  if (!CONFIG.API_URL) {
    setStatus("ระบบยังไม่พร้อมรับสมัคร (ยังไม่ได้ตั้งค่าปลายทางข้อมูล) กรุณาติดต่อเจ้าหน้าที่", "error");
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "กำลังส่ง...";

  try {
    await fetch(CONFIG.API_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ ...data, submittedAt: new Date().toISOString() }),
    });
    formCard.style.display = "none";
    successCard.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (err) {
    setStatus("ส่งใบสมัครไม่สำเร็จ กรุณาลองใหม่อีกครั้ง หรือติดต่อเจ้าหน้าที่", "error");
    submitBtn.disabled = false;
    submitBtn.textContent = "ส่งใบสมัคร";
  }
});
