// دالة التنقل بين الصفحات
function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.remove("active");
  });
  document.getElementById(screenId).classList.add("active");
}

// 1. التحقق من كلمة المرور
function checkPassword() {
  const input = document
    .getElementById("password-input")
    .value.trim()
    .toLowerCase();
  const errorMsg = document.getElementById("error-msg");

  if (input === "i love you") {
    errorMsg.textContent = "";
    showScreen("screen-fingerprint");
  } else {
    errorMsg.textContent = "كلمة المرور غير صحيحة! حاول مرة أخرى ❤️";
  }
}

// السماح بالضغط على زر Enter في لوحة المفاتيح
document
  .getElementById("password-input")
  .addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      checkPassword();
    }
  });

// 2. برمجة البصمة (تعمل بالماوس أو اللمس على الموبايل)
const fpBtn = document.getElementById("fingerprint-btn");
const fpStatus = document.getElementById("fp-status");
let scanTimer;

function startScan(e) {
  e.preventDefault();
  fpBtn.classList.add("scanning");
  fpStatus.textContent = "جاري فحص البصمة...";

  scanTimer = setTimeout(() => {
    fpStatus.textContent = "تم التأكيد بنجاح! ✅";
    setTimeout(() => {
      showScreen("screen-ready");
    }, 600);
  }, 1500); // مدة الضغط المطلوبة: ثانية ونصف
}

function stopScan() {
  clearTimeout(scanTimer);
  fpBtn.classList.remove("scanning");
  if (fpStatus.textContent !== "تم التأكيد بنجاح! ✅") {
    fpStatus.textContent = "استمر بالضغط حتى يكتمل الفحص";
  }
}

// أحداث الماوس واللمس للبصمة
fpBtn.addEventListener("mousedown", startScan);
fpBtn.addEventListener("mouseup", stopScan);
fpBtn.addEventListener("mouseleave", stopScan);
fpBtn.addEventListener("touchstart", startScan);
fpBtn.addEventListener("touchend", stopScan);

// 3. الانتقال لصفحة القلب وتكوينه بجميع اللغات
function goToHeart() {
  showScreen("screen-heart");
  createHeartWords();
}

function createHeartWords() {
  const container = document.getElementById("heart-container");

  // قائمة "أحبك" بـ 36 لغة مختلفة
  const languages = [
    "أحبك",
    "I love you",
    "Je t'aime",
    "Te amo",
    "Ti amo",
    "Ich liebe dich",
    "Seni seviyorum",
    "愛してる",
    "사랑해",
    "我爱你",
    "Я тебя люблю",
    "Σ'αγαπώ",
    "Eu te amo",
    "Ik hou van jou",
    "Jag älskar dig",
    "Kocham Cię",
    "Szeretlek",
    "Te iubesc",
    "Miluji tě",
    "Jeg elsker dig",
    "Rakastan sinua",
    "मैं तुमसे प्यार करता हूँ",
    "دوستت دارم",
    "Nakupenda",
    "Mahal kita",
    "ฉันรักคุณ",
    "Anh yêu em",
    "Aku cinta kamu",
    "Ngiyakuthanda",
    "Volim te",
    "Ljubim te",
    "Mīlu tevi",
    "Aš tave myliu",
    "Ma armastan sind",
    "Ég elska þig",
    "Is breá liom tú",
  ];

  const totalWords = languages.length;
  // تحديد حجم القلب ليتناسب مع شاشة الموبايل أو الكمبيوتر
  const scale = window.innerWidth < 500 ? 10 : 16;

  languages.forEach((word, index) => {
    // معادلة رياضية لرسم شكل القلب بدقة
    const t = (index / totalWords) * 2 * Math.PI;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t)
    );

    const span = document.createElement("span");
    span.className = "love-word";
    span.textContent = word;

    // وضع الكلمة في إحداثيات القلب مع تأخير بسيط لتظهر بالتدريج
    span.style.left = `calc(50% + ${x * scale}px)`;
    span.style.top = `calc(50% + ${y * scale}px)`;
    span.style.transform = "translate(-50%, -50%)";
    span.style.animationDelay = `${index * 0.05}s`;

    container.appendChild(span);
  });
}
