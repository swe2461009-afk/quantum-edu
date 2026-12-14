const lessons = [
  {
    id: 1,
    subject: "math",
    grade: "6",
    title: "Энгийн ба аравтын бутархай",
    desc: "Бутархайг хураах, ижил хуваарьтай болгох болон үйлдэл гүйцэтгэх арга.",
    formula: "a/b + c/d = (ad + bc) / bd",
    question: "3/4 + 1/2 хэдтэй тэнцүү вэ?",
    options: ["4/6", "5/4 (буюу 1.25)", "3/8"],
    answer: 1
  },
  {
    id: 2,
    subject: "physics",
    grade: "6",
    title: "Биеийн нягт ба масс",
    desc: "Бодисын нягт, эзлэхүүн, массын хамаарлыг хэмжих ба бодлого бодох.",
    formula: "ρ = m / V   (кг/м³)",
    question: "Масс нь 200 кг, эзлэхүүн нь 0.2 м³ биеийн нягт хэд вэ?",
    options: ["40 кг/м³", "1000 кг/м³", "200 кг/м³"],
    answer: 1
  },
  {
    id: 3,
    subject: "math",
    grade: "7",
    title: "Шугаман тэгшитгэл ба функц",
    desc: "Нэг хувьсагчтай шугаман тэгшитгэл бодох ба координатын хавтгайд график байгуулах.",
    formula: "y = kx + b",
    question: "2x - 6 = 10 тэгшитгэлийн шийд хэд вэ?",
    options: ["x = 2", "x = 8", "x = 4"],
    answer: 1
  },
  {
    id: 4,
    subject: "physics",
    grade: "7",
    title: "Хүч ба Даралт (Паскалийн хууль)",
    desc: "Хатуу бие, шингэн, хийн даралтыг тооцоолох үндсэн ойлголтууд.",
    formula: "P = F / S   (Па)",
    question: "Талбайг 2 дахин багасгахад даралт хэрхэн өөрчлөгдөх вэ?",
    options: ["2 дахин ихэснэ", "2 дахин багасна", "Өөрчлөгдөхгүй"],
    answer: 0
  },
  {
    id: 5,
    subject: "math",
    grade: "8",
    title: "Пифагорын теорем ба Язгуур",
    desc: "Тэгш өнцөгт гурвалжны талуудын хамаарал ба квадрат язгуур гаргах.",
    formula: "a² + b² = c²",
    question: "Катетууд нь 6 см ба 8 см бол гипотенуз хэдэн см вэ?",
    options: ["14 см", "10 см", "12 см"],
    answer: 1
  },
  {
    id: 6,
    subject: "physics",
    grade: "8",
    title: "Дулааны үзэгдэл ба Хувийн дулаан",
    desc: "Биеийг халаахад шаардагдах дулааны тоо хэмжээг тооцоолох.",
    formula: "Q = c · m · Δt",
    question: "Дулааны тоо хэмжээг ямар нэгжээр хэмждэг вэ?",
    options: ["Ватт (Вт)", "Жоуль (Ж)", "Ньютон (Н)"],
    answer: 1
  },
  {
    id: 7,
    subject: "math",
    grade: "9",
    title: "Квадрат тэгшитгэл ба Виетийн теорем",
    desc: "Дискриминант ашиглан квадрат тэгшитгэлийн язгууруудыг олох.",
    formula: "D = b² - 4ac,   x₁ + x₂ = -b/a",
    question: "x² - 7x + 12 = 0 тэгшитгэлийн язгууруудын нийлбэр хэд вэ?",
    options: ["-7", "7", "12"],
    answer: 1
  },
  {
    id: 8,
    subject: "physics",
    grade: "9",
    title: "Цахилгаан гүйдэл ба Омын хууль",
    desc: "Цахилгаан хэлхээний гүйдлийн хүч, хүчдэл, эсэргүүцлийн хамаарал.",
    formula: "I = U / R",
    question: "24 В хүчдэлтэй хэлхээний эсэргүүцэл 6 Ом бол гүйдлийн хүч хэд вэ?",
    options: ["4 А", "144 А", "0.25 А"],
    answer: 0
  },
  {
    id: 9,
    subject: "math",
    grade: "10",
    title: "Тригонометрийн үндсэн адилтгал",
    desc: "Синус, косинус, тангенс функцүүд ба өнцгийн радиан хэмжүүр.",
    formula: "sin²α + cos²α = 1",
    question: "sin(30°) хэдтэй тэнцүү вэ?",
    options: ["1", "0.5 (1/2)", "√3 / 2"],
    answer: 1
  },
  {
    id: 10,
    subject: "physics",
    grade: "10",
    title: "Ньютоны хуулиуд ба Динамик",
    desc: "Хүч, масс, хурдатгалын хамаарал ба үрэлтийн хүчний тооцоолол.",
    formula: "F = m · a",
    question: "5 кг масстай биед 20 Н хүч үйлчлэхэд ямар хурдатгал авах вэ?",
    options: ["4 м/с²", "100 м/с²", "0.25 м/с²"],
    answer: 0
  },
  {
    id: 11,
    subject: "math",
    grade: "11",
    title: "Функцийн уламжлал ба Шинжилгээ",
    desc: "Олон гишүүнтийн уламжлал олох, функцийн өсөх буурах завсар тогтоох.",
    formula: "(xⁿ)' = n · xⁿ⁻¹",
    question: "f(x) = 3x² + 5x функцийн уламжлал аль нь вэ?",
    options: ["6x + 5", "3x + 5", "6x²"],
    answer: 0
  },
  {
    id: 12,
    subject: "physics",
    grade: "11",
    title: "Соронзон орон ба Цахилгаан соронзон индукц",
    desc: "Фарадейн индукцийн хууль ба Лоренцийн хүчний чиглэл тодорхойлох.",
    formula: "F = B · I · l · sinα",
    question: "Соронзон индукцийн векторын нэгж юу вэ?",
    options: ["Тесла (Тл)", "Вебер (Вб)", "Генри (Гн)"],
    answer: 0
  },
  {
    id: 13,
    subject: "math",
    grade: "12",
    title: "ЭЕШ: Интеграл ба Талбай олох",
    desc: "Тодорхой интеграл ашиглан муруй шугаман трапецийн талбай тооцоолох.",
    formula: "∫ xⁿ dx = xⁿ⁺¹ / (n + 1) + C",
    question: "∫ 2x dx интегралын хариу аль нь вэ?",
    options: ["x² + C", "2 + C", "2x² + C"],
    answer: 0
  },
  {
    id: 14,
    subject: "physics",
    grade: "12",
    title: "ЭЕШ: Квант физик ба Фотоэффект",
    desc: "Фотоны энерги, Планкийн тогтмол ба Эйнштейний тэгшитгэл.",
    formula: "E = h · ν = A_гар + E_к",
    question: "Гэрлийн квант бөөмийг юу гэж нэрлэдэг вэ?",
    options: ["Электрон", "Фотон", "Протон"],
    answer: 1
  }
];

// DOM элементүүд
const courseGrid = document.getElementById("course-grid");
const subjectBtns = document.querySelectorAll(".filter-btn");
const gradeSelect = document.getElementById("grade-filter");

let currentSubject = "all";
let currentGrade = "all";

// Хичээлүүдийг дэлгэцэнд харуулах
function renderCourses() {
  const filtered = lessons.filter((item) => {
    const matchSub = currentSubject === "all" || item.subject === currentSubject;
    const matchGrade = currentGrade === "all" || item.grade === currentGrade;
    return matchSub && matchGrade;
  });

  if (filtered.length === 0) {
    courseGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;">Сонгосон шүүлтүүрт тохирох хичээл олдсонгүй.</p>`;
    return;
  }

  courseGrid.innerHTML = filtered
    .map(
      (item) => `
      <div class="course-card">
        <div>
          <div class="course-meta">
            <span class="${item.subject === "math" ? "badge-math" : "badge-physics"}">
              ${item.subject === "math" ? "📐 Математик" : "⚡ Физик"}
            </span>
            <span>${item.grade}-р анги</span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>
        <button class="btn btn-outline full-width" onclick="openLesson(${item.id})">
          Хичээл үзэх & Тест →
        </button>
      </div>
    `
    )
    .join("");
}

subjectBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    subjectBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentSubject = btn.dataset.subject;
    renderCourses();
  });
});

gradeSelect.addEventListener("change", (e) => {
  currentGrade = e.target.value;
  renderCourses();
});

// Хичээл үзэх Modal
const lessonModal = document.getElementById("lesson-modal");
window.openLesson = function (id) {
  const lesson = lessons.find((l) => l.id === id);
  if (!lesson) return;

  document.getElementById("modal-badge").textContent = `${lesson.grade}-р анги • ${
    lesson.subject === "math" ? "Математик" : "Физик"
  }`;
  document.getElementById("modal-title").textContent = lesson.title;
  document.getElementById("modal-video-text").textContent = `"${lesson.title}" видео хичээл тоглуулж байна (12:45)`;
  document.getElementById("modal-formula").textContent = lesson.formula;
  document.getElementById("modal-question").textContent = lesson.question;

  const feedback = document.getElementById("modal-quiz-feedback");
  feedback.textContent = "";

  const optionsDiv = document.getElementById("modal-options");
  optionsDiv.innerHTML = lesson.options
    .map(
      (opt, idx) =>
        `<button onclick="checkQuiz(${idx}, ${lesson.answer})">${idx + 1}. ${opt}</button>`
    )
    .join("");

  lessonModal.classList.remove("hidden");
};

window.checkQuiz = function (selected, correct) {
  const feedback = document.getElementById("modal-quiz-feedback");
  if (selected === correct) {
    feedback.style.color = "#10b981";
    feedback.textContent = "✅ Зөв хариуллаа! Сайн байна.";
  } else {
    feedback.style.color = "#ef4444";
    feedback.textContent = "❌ Буруу байна. Томьёогоо дахин хараад оролдоорой!";
  }
};

document.getElementById("close-lesson-modal").addEventListener("click", () => {
  lessonModal.classList.add("hidden");
});

// Квадрат тэгшитгэл бодогч
function solveQuadratic() {
  const a = parseFloat(document.getElementById("coef-a").value);
  const b = parseFloat(document.getElementById("coef-b").value);
  const c = parseFloat(document.getElementById("coef-c").value);
  const out = document.getElementById("quad-result");

  if (!a || a === 0) {
    out.textContent = "a коэффициент 0 байж болохгүй.";
    return;
  }

  const D = b * b - 4 * a * c;
  if (D > 0) {
    const x1 = ((-b + Math.sqrt(D)) / (2 * a)).toFixed(2);
    const x2 = ((-b - Math.sqrt(D)) / (2 * a)).toFixed(2);
    out.textContent = `D = ${D} > 0 тул 2 язгууртай: x₁ = ${x1},  x₂ = ${x2}`;
  } else if (D === 0) {
    const x = (-b / (2 * a)).toFixed(2);
    out.textContent = `D = 0 тул 1 давхардсан язгууртай: x = ${x}`;
  } else {
    out.textContent = `D = ${D} < 0 тул бодит язгуургүй.`;
  }
}

document.getElementById("solve-quad-btn").addEventListener("click", solveQuadratic);

// Омын хуулийн симулятор
const voltSlider = document.getElementById("volt-slider");
const resSlider = document.getElementById("res-slider");

function updateOhm() {
  const U = parseFloat(voltSlider.value);
  const R = parseFloat(resSlider.value);
  document.getElementById("volt-val").textContent = U;
  document.getElementById("res-val").textContent = R;

  const I = (U / R).toFixed(2);
  const P = (U * (U / R)).toFixed(1);
  document.getElementById("ohm-result").textContent = `Гүйдлийн хүч (I) = ${I} А  |  Чадал (P) = ${P} Вт`;
}

voltSlider.addEventListener("input", updateOhm);
resSlider.addEventListener("input", updateOhm);

// Бүртгүүлэх маягт
document.getElementById("enroll-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("student-name").value;
  const grade = document.getElementById("student-grade").value;
  document.getElementById("form-msg").textContent = `🎉 Баярлалаа, ${name}! (${grade}-р анги) Амжилттай бүртгэгдлээ.`;
  e.target.reset();
});

// Нүүр засах & Зураг солих
const editModal = document.getElementById("edit-modal");
document.getElementById("edit-btn").addEventListener("click", () => editModal.classList.remove("hidden"));
document.getElementById("cover-click-area").addEventListener("click", () => {
  if (!document.body.classList.contains("review-mode")) {
    editModal.classList.remove("hidden");
  }
});
document.getElementById("close-edit-modal").addEventListener("click", () => editModal.classList.add("hidden"));

document.getElementById("edit-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const newSite = document.getElementById("input-site-name").value;
  const newAuthor = document.getElementById("input-author-name").value;
  const newHeading = document.getElementById("input-heading").value;
  const fileInput = document.getElementById("input-cover-file");

  document.getElementById("site-title").textContent = newSite;
  document.getElementById("footer-site-name").textContent = newSite;
  document.getElementById("author-name").textContent = newAuthor;
  document.getElementById("hero-heading").textContent = newHeading;

  if (fileInput.files && fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = (ev) => {
      document.getElementById("cover-img").src = ev.target.result;
    };
    reader.readAsDataURL(fileInput.files[0]);
  }

  editModal.classList.add("hidden");
});

// Шалгуулах горим & Dark mode
const reviewBtn = document.getElementById("review-btn");
reviewBtn.addEventListener("click", () => {
  document.body.classList.toggle("review-mode");
  reviewBtn.textContent = document.body.classList.contains("review-mode")
    ? "🔓 Засах горим"
    : "🎓 Шалгуулах горим";
});

document.getElementById("theme-btn").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Эхлүүлэх
renderCourses();
solveQuadratic();
updateOhm();