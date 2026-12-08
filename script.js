// 1. MENU MOBILE (TAMPILAN HP)
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// 2. DATA & INTERAKSI TAB FAKTA MENARIK BEI
const factsData = [
  {
    badge: "Fakta #1",
    title: "Bisa Mulai Beli Saham dari Rp100 Ribuan",
    desc: "Dulu orang mengira investasi saham butuh puluhan juta rupiah. Sekarang, pembelian minimal di BEI adalah 1 lot (100 lembar saham). Banyak saham perusahaan besar yang harga 1 lot-nya di bawah Rp100.000.",
    note: "Intinya: Pelajar dan mahasiswa pun sudah bisa belajar berinvestasi secara legal."
  },
  {
    badge: "Fakta #2",
    title: "Sejarahnya Sudah Ada Sejak Tahun 1912",
    desc: "Pasar modal di Indonesia ternyata lebih tua dari kemerdekaan RI. Bursa efek pertama didirikan di Batavia (Jakarta) pada Desember 1912 oleh pemerintah Hindia Belanda untuk kepentingan perkebunan.",
    note: "Intinya: BEI merupakan hasil penggabungan Bursa Efek Jakarta (BEJ) dan Bursa Efek Surabaya (BES) pada tahun 2007."
  },
  {
    badge: "Fakta #3",
    title: "IHSG adalah 'Rapor' Kesehatan Pasar Saham",
    desc: "Kamu pasti sering mendengar berita tentang IHSG naik atau turun. IHSG (Indeks Harga Saham Gabungan) adalah angka rata-rata yang mengukur pergerakan harga seluruh saham yang tercatat di BEI.",
    note: "Intinya: Jika IHSG cenderung naik, artinya mayoritas harga saham di Indonesia sedang menguat."
  },
  {
    badge: "Fakta #4",
    title: "Punya Jam Buka & Tutup Seperti Kantor",
    desc: "Berbeda dengan aset kripto yang buka 24 jam, perdagangan di BEI hanya berlangsung pada hari kerja (Senin–Jumat) dalam dua sesi: Sesi I (09.00–12.00 WIB) dan Sesi II (13.30–16.00 WIB).",
    note: "Intinya: Hari Sabtu, Minggu, dan tanggal merah nasional bursa libur."
  }
];

const tabButtons = document.querySelectorAll(".tab-btn");
const factBadge = document.getElementById("factBadge");
const factTitle = document.getElementById("factTitle");
const factDesc = document.getElementById("factDesc");
const factNote = document.getElementById("factNote");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Hapus status aktif dari semua tombol
    tabButtons.forEach((btn) => btn.classList.remove("active"));
    // Tambahkan status aktif ke tombol yang diklik
    button.classList.add("active");

    // Ambil data sesuai urutan tombol
    const index = button.getAttribute("data-fact");
    const selectedFact = factsData[index];

    // Ubah teks di halaman
    factBadge.textContent = selectedFact.badge;
    factTitle.textContent = selectedFact.title;
    factDesc.textContent = selectedFact.desc;
    factNote.textContent = selectedFact.note;
  });
});

// 3. KUIS SINGKAT INTERAKTIF
const quizQuestions = [
  {
    question: "1. Berapa jumlah lembar saham dalam 1 lot di Bursa Efek Indonesia?",
    options: ["10 lembar", "50 lembar", "100 lembar"],
    answer: 2,
    explanation: "Tepat! Sejak tahun 2014, BEI menetapkan 1 lot sama dengan 100 lembar saham agar lebih terjangkau."
  },
  {
    question: "2. Lembaga negara apa yang bertugas mengawasi kegiatan di BEI?",
    options: ["OJK (Otoritas Jasa Keuangan)", "Kementerian Perhubungan", "BPOM"],
    answer: 0,
    explanation: "Benar! Seluruh transaksi pasar modal diawasi ketat oleh OJK demi melindungi investor."
  },
  {
    question: "3. Apa kepanjangan dari IHSG?",
    options: [
      "Indeks Harian Saham Global",
      "Indeks Harga Saham Gabungan",
      "Ikatan Himpunan Saham Gabungan"
    ],
    answer: 1,
    explanation: "Mantap! IHSG adalah Indeks Harga Saham Gabungan yang mencerminkan kinerja pasar saham Indonesia."
  }
];

let currentQuestion = 0;
let score = 0;
const quizContainer = document.getElementById("quizContainer");

function loadQuiz() {
  const q = quizQuestions[currentQuestion];
  quizContainer.innerHTML = `
    <p class="quiz-question">${q.question}</p>
    <div class="quiz-options">
      ${q.options
        .map(
          (opt, idx) =>
            `<button class="option-btn" onclick="checkAnswer(${idx}, this)">${opt}</button>`
        )
        .join("")}
    </div>
    <p class="quiz-feedback" id="quizFeedback"></p>
    <button class="btn btn-primary" id="nextBtn" style="display:none;" onclick="nextQuestion()">Lanjut</button>
  `;
}

function checkAnswer(selectedIndex, btnElement) {
  const q = quizQuestions[currentQuestion];
  const allOptions = document.querySelectorAll(".option-btn");
  const feedback = document.getElementById("quizFeedback");
  const nextBtn = document.getElementById("nextBtn");

  // Matikan semua tombol pilihan setelah menjawab
  allOptions.forEach((btn) => (btn.disabled = true));

  if (selectedIndex === q.answer) {
    btnElement.classList.add("correct");
    score++;
    feedback.textContent = q.explanation;
  } else {
    btnElement.classList.add("wrong");
    allOptions[q.answer].classList.add("correct");
    feedback.textContent = "Kurang tepat. " + q.explanation;
  }

  nextBtn.style.display = "inline-block";
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < quizQuestions.length) {
    loadQuiz();
  } else {
    quizContainer.innerHTML = `
      <p class="quiz-question">Kuis Selesai!</p>
      <p class="quiz-feedback">Skor kamu: <strong>${score} dari ${quizQuestions.length}</strong> soal benar.</p>
      <button class="btn btn-outline" onclick="restartQuiz()">Ulangi Kuis</button>
    `;
  }
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  loadQuiz();
}

// Jalankan kuis pertama kali saat halaman dibuka
loadQuiz();