const AI_BOT_URL = "https://wild-pine-b3bchotlinedirdik.dirdik-up.workers.dev";

const servicesData = [
  {
    id: "dokkel-legalisir",
    title: "Legalisir, Ijazah & Transkrip",
    category: "Dokumen Kelulusan",
    sla: "Maks. 15 Hari Kerja",
    summary: "Pengajuan dokumen kelulusan, versi Bahasa Inggris, dan legalisir sesuai prosedur.",
    steps: [
      "Ajukan permohonan melalui kanal resmi (https://helpdesk.universitaspertamina.ac.id/) dan pastikan administrasi/pembayaran terkonfirmasi.",
      "Estimasi pengerjaan maksimal 15 hari kerja (tidak termasuk akhir pekan, libur nasional, dan cuti bersama).",
      "Pengambilan langsung wajib membawa identitas asli (KTP/KTM/SIM); jika diwakilkan wajib membawa Surat Kuasa asli bermeterai Rp10.000 fisik/basah."
    ]
  },
  {
    id: "pddikti-sscasn",
    title: "Koreksi / Sinkronisasi IPK & PDDikti",
    category: "Data & PDDikti",
    sla: "Proses Verifikasi",
    summary: "Panduan pengisian IPK di SSCASN dan proses Surat Keterangan keabsahan transkrip.",
    steps: [
      "Isi nilai IPK secara manual sesuai Transkrip Nilai resmi universitas yang sah dan valid.",
      "Siapkan tangkapan layar SSCASN/PDDikti, pindaian transkrip, serta konfirmasi riwayat pengulangan/cuci nilai bila diminta.",
      "Surat Keterangan keabsahan Transkrip diproses sebagai dokumen pendukung sebelum batas waktu pendaftaran berakhir."
    ]
  },
  {
    id: "jadwal-ujian",
    title: "Jadwal Perkuliahan, UAS & Libur",
    category: "Jadwal & Ujian",
    sla: "Kalender Resmi",
    summary: "Informasi periode UAS, ketentuan libur/cuti bersama, dan penggantian perkuliahan.",
    steps: [
      "Pantau jadwal UAS (11–22 Januari 2027) dan jadwal kelas secara berkala di SIUP serta Kalender Akademik.",
      "Ketentuan libur dan cuti bersama mengikuti SKB 3 Menteri serta surat edaran resmi yang berlaku.",
      "Perkuliahan yang dialihkan atau praktikum luring menyesuaikan ketentuan penggantian jadwal dan dosen pengampu."
    ]
  },
  {
    id: "cuti-masa-studi",
    title: "Cuti Kuliah & Masa Studi",
    category: "Cuti & Administrasi",
    sla: "Sesuai Ketentuan",
    summary: "Pengajuan cuti akademik, ketentuan masa studi program sarjana, dan surat perkiraan lulus normal.",
    steps: [
      "Ikuti jadwal dan ketentuan administrasi/pembayaran pada periode akademik berjalan di SIUP.",
      "Masa studi normal program sarjana adalah 8 semester (maksimal 16 semester atau 8 tahun sesuai Peraturan Akademik).",
      "Kebutuhan surat keterangan perkiraan lulus normal (expected graduation date) dikoordinasikan melalui Admin Fakultas."
    ]
  }
];

const calendarData = {
  ujian: [
    { badge: "Ujian Akhir", title: "Jadwal UAS", desc: "Dilaksanakan pada 11–22 Januari 2027; detail mata kuliah dicek di SIUP." },
    { badge: "Layanan Loket", title: "Senin–Jumat (08.00–16.00 WIB)", desc: "Pelayanan di Loket Direktorat Pendidikan, Gedung Rektorat Lantai 1." },
    { badge: "Koordinasi", title: "Cek SIUP & Dosen Pengampu", desc: "Pastikan pembaruan jadwal kelas dan ujian dipantau secara berkala." }
  ],
  libur: [
    { badge: "24 Des 2026", title: "Cuti Bersama", desc: "Perkuliahan tidak diperkenankan dan digantikan sesuai ketentuan penggantian jadwal." },
    { badge: "25 Des & 1 Jan", title: "Libur Nasional", desc: "Tidak ada perkuliahan reguler dan mengikuti jadwal penggantian yang berlaku." },
    { badge: "28–31 Des 2026", title: "Pengalihan / Daring", desc: "Dialihkan ke jadwal lain atau daring; praktikum/studio/bengkel yang sulit daring tetap luring di jadwal lain." }
  ],
  dokkel: [
    { badge: "15 Hari Kerja", title: "Estimasi Dokkel & Legalisir", desc: "Di luar akhir pekan, hari libur nasional, dan cuti bersama." },
    { badge: "Maks. 2 Tahun", title: "Batas Waktu Penyimpanan", desc: "Melewati batas penyimpanan, risiko kerusakan/kehilangan di luar tanggung jawab unit." },
    { badge: "8 Semester", title: "Masa Studi Normal S1", desc: "Batas maksimal masa studi 16 semester atau 8 tahun sesuai Peraturan Akademik." }
  ]
};

const faqData = [
  {
    topic: "Dokkel",
    q: "Berapa lama estimasi proses Dokkel / legalisir dan apakah bisa diambil di luar jadwal prodi?",
    a: "Estimasi pengerjaan Dokkel/legalisir maksimal 15 hari kerja (tidak termasuk akhir pekan, hari libur nasional, dan cuti bersama). Pengambilan tidak bisa lebih awal dari jadwal prodi; pengambilan menyusul dilayani setelah seluruh jadwal reguler semua prodi selesai di Loket Dirdik (Gedung Rektorat Lantai 1, Senin–Jumat pukul 08.00–16.00 WIB) dengan membawa identitas asli (KTP/KTM/SIM). Batas penyimpanan maksimal 2 tahun."
  },
  {
    topic: "Dokkel",
    q: "Bagaimana syarat pengambilan dokumen jika diwakilkan, dan apakah tersedia softfile / scan?",
    a: "Pengambilan yang diwakilkan wajib membawa Surat Kuasa asli bermeterai Rp10.000 fisik/basah (bukan scan maupun e-materai) dengan tanda tangan basah pemberi dan penerima kuasa (format di bit.ly/dokumensuratkuasa), fotokopi identitas kedua pihak, serta identitas asli penerima kuasa. Untuk layanan reguler, kami tidak menyediakan pengiriman softfile/scan."
  },
  {
    topic: "Dokkel",
    q: "Bagaimana jika dokumen kelulusan asli hilang atau butuh segera untuk keperluan mendesak?",
    a: "Dokumen asli tidak dapat dicetak ulang secara instan; kasus kehilangan memerlukan surat keterangan kepolisian serta koordinasi dengan pihak terkait/LLDIKTI (dan dapat mempertimbangkan pengajuan dokumen resmi versi Bahasa Inggris melalui Helpdesk sesuai kebutuhan). Untuk permohonan percepatan/diskresi, pemrosesan diupayakan namun kepastian waktunya bergantung pada alur verifikasi dan tanda tangan pimpinan."
  },
  {
    topic: "IPK & SSCASN",
    q: "Bagaimana jika IPK di SSCASN/PDDikti berbeda dengan Transkrip Nilai?",
    a: "Silakan isi nilai IPK secara manual pada SSCASN sesuai Transkrip Nilai resmi universitas yang sah dan valid, serta siapkan bukti pendukung (screenshot SSCASN/PDDikti, pindaian transkrip, serta konfirmasi riwayat pengulangan/cuci nilai bila diminta) untuk penerbitan Surat Keterangan keabsahan Transkrip Nilai sebelum batas waktu pendaftaran berakhir."
  },
  {
    topic: "Layanan & Jadwal",
    q: "Bagaimana aturan verifikasi draf ijazah, pengajuan cuti, presensi sebelum KSM disetujui, dan masa studi?",
    a: "Jika sudah terlanjur TTD draf ijazah tanpa centang atau draf tidak lagi tampil karena sudah terkonfirmasi, data yang terkonfirmasi aman selama sudah dicek benar (atau menunggu jadwal verifikasi susulan bila terlewat). Pengajuan cuti dikoordinasikan melalui Admin Prodi; presensi sebelum KSM disetujui tercatat 'Kosong' dan tidak memotong persentase kehadiran setelah KSM disetujui. Masa studi normal S1 adalah 8 semester (maksimal 16 semester / 8 tahun), dan surat perkiraan lulus normal dikoordinasikan ke Admin Fakultas."
  },
  {
    topic: "Layanan & Jadwal",
    q: "Kapan jadwal UAS, bagaimana aturan libur Nataru, dan apa yang perlu disertakan saat chat Hotline?",
    a: "Jadwal UAS adalah 11–22 Januari 2027 (pantau detail di SIUP). Untuk Nataru, tidak ada libur 11 hari berturut-turut: 24 Des cuti bersama, 25 Des & 1 Jan libur nasional, dan 28–31 Des dialihkan/daring (praktikum/studio/bengkel yang sulit daring tetap luring di jadwal lain). Saat menghubungi Hotline, sertakan Nama lengkap, NIM, Program Studi, serta bukti pendukung bila ada."
  }
];

const quickGuides = [
  "Menyiapkan berkas & ambil Dokkel",
  "Mengatasi selisih IPK saat daftar SSCASN",
  "Mengecek jadwal UAS & ketentuan libur"
];

const servicesGrid = document.getElementById("services-grid");
const calendarGrid = document.getElementById("calendar-grid");
const faqList = document.getElementById("faq-list");
const quickGuideList = document.getElementById("quick-guide-list");
const searchInput = document.getElementById("global-search");

let activeServiceCategory = "Semua";
let activeFaqTopic = "Semua";

function onClick(id, handler) {
  const el = document.getElementById(id);
  if (el) el.addEventListener("click", handler);
}

function renderServices(keyword = "") {
  if (!servicesGrid) return;
  const q = keyword.trim().toLowerCase();
  const filtered = servicesData.filter((item) => {
    const matchCat = activeServiceCategory === "Semua" || item.category === activeServiceCategory;
    const matchText =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  servicesGrid.innerHTML = filtered.length
    ? filtered
        .map(
          (item) => `
      <article class="card">
        <div>
          <div class="card-top">
            <span class="pill-tag">${item.category}</span>
            <span class="badge-sla">${item.sla}</span>
          </div>
          <h3>${item.title}</h3>
          <p class="muted">${item.summary}</p>
        </div>
        <button type="button" class="card-link" data-service-id="${item.id}">Lihat alur & ketentuan →</button>
      </article>
    `
        )
        .join("")
    : `<p class="muted">Tidak ada layanan yang cocok dengan kata kunci "${keyword}".</p>`;

  document.querySelectorAll("[data-service-id]").forEach((btn) => {
    btn.addEventListener("click", () => openServiceModal(btn.dataset.serviceId));
  });
}

function renderCalendar(tabKey = "ujian") {
  if (!calendarGrid) return;
  const items = calendarData[tabKey] || [];
  calendarGrid.innerHTML = items
    .map(
      (item) => `
    <article class="card">
      <div>
        <div class="card-top">
          <span class="badge-sla">${item.badge}</span>
        </div>
        <h3>${item.title}</h3>
        <p class="muted">${item.desc}</p>
      </div>
    </article>
  `
    )
    .join("");
}

function renderFaq(keyword = "") {
  if (!faqList) return;
  const q = keyword.trim().toLowerCase();
  const filtered = faqData.filter((item) => {
    const matchTopic = activeFaqTopic === "Semua" || item.topic === activeFaqTopic;
    const matchText = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
    return matchTopic && matchText;
  });

  faqList.innerHTML = filtered
    .map(
      (item, idx) => `
    <div class="accordion-item ${idx === 0 ? "open" : ""}">
      <button type="button" class="accordion-trigger">
        <span>${item.q}</span>
        <span class="accordion-icon">+</span>
      </button>
      <div class="accordion-panel">${item.a}</div>
    </div>
  `
    )
    .join("");

  document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      trigger.parentElement.classList.toggle("open");
    });
  });
}

function renderQuickGuides() {
  if (!quickGuideList) return;
  quickGuideList.innerHTML = quickGuides
    .map((text) => `<button type="button" class="guide-step-btn" data-guide="${text}">${text} →</button>`)
    .join("");

  document.querySelectorAll("[data-guide]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      openDrawer();
      await handleUserQuestion(btn.dataset.guide);
    });
  });
}

// Modal Logic
const modal = document.getElementById("service-modal");
function openServiceModal(id) {
  const item = servicesData.find((s) => s.id === id);
  if (!item || !modal) return;
  const catEl = document.getElementById("modal-category");
  const titleEl = document.getElementById("modal-title");
  const descEl = document.getElementById("modal-desc");
  const metaEl = document.getElementById("modal-meta");
  const stepsEl = document.getElementById("modal-steps");

  if (catEl) catEl.textContent = item.category;
  if (titleEl) titleEl.textContent = item.title;
  if (descEl) descEl.textContent = item.summary;
  if (metaEl) metaEl.innerHTML = `<span>⏱ ${item.sla}</span>`;
  if (stepsEl) stepsEl.innerHTML = item.steps.map((st) => `<li>${st}</li>`).join("");

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeServiceModal() {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

onClick("close-modal-btn", closeServiceModal);
onClick("modal-close-secondary", closeServiceModal);
onClick("modal-ask-hotline", () => {
  closeServiceModal();
  openDrawer();
});

// Filter Tabs & Chips
document.querySelectorAll(".tab-btn[data-category]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn[data-category]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeServiceCategory = btn.dataset.category;
    renderServices(searchInput ? searchInput.value : "");
  });
});

document.querySelectorAll(".chip[data-filter]").forEach((chip) => {
  chip.addEventListener("click", () => {
    activeServiceCategory = chip.dataset.filter;
    document.querySelectorAll(".tab-btn[data-category]").forEach((b) => {
      b.classList.toggle("active", b.dataset.category === activeServiceCategory);
    });
    renderServices(searchInput ? searchInput.value : "");
    const layananEl = document.getElementById("layanan");
    if (layananEl) layananEl.scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelectorAll(".cal-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".cal-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    renderCalendar(tab.dataset.cal);
  });
});

document.querySelectorAll("#faq-topic-chips .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#faq-topic-chips .chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    activeFaqTopic = chip.dataset.faqTopic;
    renderFaq(searchInput ? searchInput.value : "");
  });
});

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    renderServices(e.target.value);
    renderFaq(e.target.value);
  });
}

onClick("search-btn", () => {
  const keyword = searchInput ? searchInput.value : "";
  renderServices(keyword);
  renderFaq(keyword);
  const layananEl = document.getElementById("layanan");
  if (layananEl) layananEl.scrollIntoView({ behavior: "smooth" });
});

// Drawer / Assistant Logic
const drawer = document.getElementById("chat-drawer");
const chatMessages = document.getElementById("chat-messages");

function openDrawer() {
  if (!drawer) return;
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  if (!drawer) return;
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

function appendChat(text, sender = "bot") {
  if (!chatMessages) return;
  const div = document.createElement("div");
  div.className = `chat-msg ${sender}`;
  div.textContent = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function fallbackReply(question) {
  const q = question.toLowerCase();
  if (q.includes("ipk") || q.includes("sscasn") || q.includes("pddikti")) {
    return "Silakan isi IPK secara manual sesuai Transkrip Nilai resmi, siapkan bukti pendukung (screenshot SSCASN/PDDikti, transkrip, serta konfirmasi riwayat pengulangan/cuci nilai bila diminta), dan Surat Keterangan keabsahan Transkrip diproses sebelum batas waktu pendaftaran.";
  }
  if (q.includes("dokkel") || q.includes("legalisir") || q.includes("ijazah") || q.includes("kuasa")) {
    return "Estimasi Dokkel/legalisir maksimal 15 hari kerja di luar akhir pekan & hari libur. Pengambilan langsung membawa identitas asli; jika diwakilkan wajib Surat Kuasa asli bermeterai Rp10.000 fisik/basah.";
  }
  if (q.includes("uas") || q.includes("libur") || q.includes("nataru") || q.includes("jadwal")) {
    return "Jadwal UAS 11–22 Januari 2027. Libur & cuti bersama mengikuti SKB 3 Menteri (24 Des cuti bersama, 25 Des & 1 Jan libur nasional, 28–31 Des dialihkan/daring).";
  }
  if (q.includes("studi") || q.includes("lulus") || q.includes("graduation")) {
    return "Masa studi normal program sarjana adalah 8 semester (maksimal 16 semester / 8 tahun). Kebutuhan surat keterangan perkiraan lulus normal dikoordinasikan ke Admin Fakultas.";
  }
  return "Terima kasih. Untuk tindak lanjut lebih rinci, silakan hubungi kanal resmi Direktorat Pendidikan dengan mencantumkan Nama, NIM, dan Program Studi.";
}

async function replyBot(question) {
  if (!AI_BOT_URL || AI_BOT_URL.includes("NAMA-WORKER-KAMU")) {
    return fallbackReply(question);
  }
  try {
    const res = await fetch(AI_BOT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: question })
    });
    if (!res.ok) throw new Error("Gagal menghubungi endpoint AI");
    const data = await res.json();
    return data.reply || fallbackReply(question);
  } catch (err) {
    return fallbackReply(question);
  }
}

async function handleUserQuestion(question) {
  appendChat(question, "user");
  appendChat("Sedang mengetik jawaban...", "bot");
  const loadingBubble = chatMessages ? chatMessages.lastElementChild : null;

  const answer = await replyBot(question);
  if (loadingBubble && chatMessages) {
    loadingBubble.textContent = answer;
    chatMessages.scrollTop = chatMessages.scrollHeight;
  } else {
    appendChat(answer, "bot");
  }
}

onClick("fab-chat-btn", () => {
  if (drawer) drawer.classList.toggle("open");
});
onClick("close-drawer-btn", closeDrawer);
onClick("open-hotline-btn", openDrawer);
onClick("hero-assistant-btn", openDrawer);
onClick("open-hotline-from-guide", openDrawer);
onClick("footer-hotline-btn", openDrawer);

["open-guide-btn", "footer-guide-btn"].forEach((id) => {
  onClick(id, () => {
    const faqEl = document.getElementById("faq");
    if (faqEl) faqEl.scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelectorAll(".reply-chip").forEach((chip) => {
  chip.addEventListener("click", async () => {
    await handleUserQuestion(chip.dataset.q);
  });
});

const chatForm = document.getElementById("chat-form");
if (chatForm) {
  chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = document.getElementById("chat-input");
    const val = input ? input.value.trim() : "";
    if (!val) return;
    input.value = "";
    await handleUserQuestion(val);
  });
}

// Init
renderServices();
renderCalendar("ujian");
renderFaq();
renderQuickGuides();
