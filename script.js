const AI_BOT_URL = "https://wild-pine-b3bchotlinedirdik.dirdik-up.workers.dev";
window.DIRDIK_AI_ENDPOINT = AI_BOT_URL;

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
    topic: "IPK & SSCASN",
    q: "Bagaimana jika IPK di SSCASN/PDDikti berbeda dengan Transkrip Nilai?",
    a: "Silakan isi nilai IPK secara manual pada SSCASN sesuai Transkrip Nilai resmi universitas yang sah dan valid, serta siapkan bukti pendukung (screenshot SSCASN/PDDikti, pindaian transkrip, serta konfirmasi riwayat pengulangan/cuci nilai bila diminta) untuk penerbitan Surat Keterangan keabsahan Transkrip Nilai."
  },
  {
    topic: "Layanan & Jadwal",
    q: "Kapan jadwal UAS, bagaimana aturan libur Nataru, dan apa yang perlu disertakan saat chat Hotline?",
    a: "Jadwal UAS adalah 11–22 Januari 2027 (pantau detail di SIUP). Untuk Nataru, tidak ada libur 11 hari berturut-turut: 24 Des cuti bersama, 25 Des & 1 Jan libur nasional, dan 28–31 Des dialihkan/daring. Saat menghubungi Hotline, sertakan Nama lengkap, NIM, Program Studi, serta bukti pendukung bila ada."
  }
];

const quickGuides = [
  "Menyiapkan berkas & ambil Dokkel",
  "Mengatasi selisih IPK saat daftar SSCASN",
  "Mengecek jadwal UAS & ketentuan libur"
];

let activeServiceCategory = "Semua";
let activeFaqTopic = "Semua";
const aiHistory = [];

function onClick(id, handler) {
  const el = document.getElementById(id);
  if (el) el.addEventListener("click", handler);
}

function getChatContainer() {
  return document.getElementById("chat-messages") || document.getElementById("ai-messages");
}

function getChatPanel() {
  return document.getElementById("chat-drawer") || document.getElementById("ai-panel");
}

function openDrawer() {
  const panel = getChatPanel();
  const btn = document.getElementById("ai-toggle-btn") || document.getElementById("fab-chat-btn");
  if (!panel) return;
  panel.classList.remove("hidden");
  panel.classList.add("open");
  panel.setAttribute("aria-hidden", "false");
  if (btn) btn.setAttribute("aria-expanded", "true");
  (document.getElementById("ai-input") || document.getElementById("chat-input"))?.focus();
}

function closeDrawer() {
  const panel = getChatPanel();
  const btn = document.getElementById("ai-toggle-btn") || document.getElementById("fab-chat-btn");
  if (!panel) return;
  panel.classList.add("hidden");
  panel.classList.remove("open");
  panel.setAttribute("aria-hidden", "true");
  if (btn) btn.setAttribute("aria-expanded", "false");
}

function toggleBot(force) {
  const panel = getChatPanel();
  if (!panel) return;
  const isHidden = panel.classList.contains("hidden") && !panel.classList.contains("open");
  const shouldOpen = typeof force === "boolean" ? force : isHidden;
  if (shouldOpen) openDrawer();
  else closeDrawer();
}

function appendChat(text, sender = "bot") {
  const box = getChatContainer();
  if (!box) return null;
  const div = document.createElement("div");
  if (box.id === "ai-messages") {
    div.className = sender === "user"
      ? "ml-auto max-w-[85%] px-3 py-2 rounded-xl bg-[#0F2B5B] text-white whitespace-pre-line"
      : "max-w-[90%] px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 whitespace-pre-line";
  } else {
    div.className = `chat-msg ${sender}`;
  }
  div.textContent = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  return div;
}

function fallbackReply(question) {
  const q = question.toLowerCase();
  if (q.includes("ipk") || q.includes("sscasn") || q.includes("pddikti")) {
    return "Silakan isi IPK secara manual sesuai Transkrip Nilai resmi, siapkan bukti pendukung (screenshot SSCASN/PDDikti, transkrip, serta konfirmasi riwayat pengulangan/cuci nilai bila diminta).";
  }
  if (q.includes("dokkel") || q.includes("legalisir") || q.includes("ijazah") || q.includes("kuasa")) {
    return "Estimasi Dokkel/legalisir maksimal 15 hari kerja di luar akhir pekan & hari libur. Pengambilan langsung membawa identitas asli; jika diwakilkan wajib Surat Kuasa asli bermeterai Rp10.000 fisik/basah.";
  }
  if (q.includes("uas") || q.includes("libur") || q.includes("nataru") || q.includes("jadwal")) {
    return "Jadwal UAS 11–22 Januari 2027. Libur & cuti bersama mengikuti SKB 3 Menteri (24 Des cuti bersama, 25 Des & 1 Jan libur nasional, 28–31 Des dialihkan/daring).";
  }
  if (q.includes("studi") || q.includes("lulus") || q.includes("graduation")) {
    return "Masa studi normal program sarjana adalah 8 semester (maksimal 16 semester / 8 tahun). Surat perkiraan lulus normal dikoordinasikan ke Admin Fakultas.";
  }
  return "Untuk tindak lanjut lebih rinci, hubungi kanal resmi Direktorat Pendidikan dengan mencantumkan Nama, NIM, dan Program Studi.";
}

async function replyBot(question) {
  const statusEl = document.getElementById("ai-status");
  const endpoint = window.DIRDIK_AI_ENDPOINT || AI_BOT_URL;
  if (!endpoint) {
    if (statusEl) statusEl.textContent = "Mode FAQ lokal";
    return fallbackReply(question);
  }
  try {
    if (statusEl) statusEl.textContent = "Menghubungkan ke AI...";
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: question, messages: aiHistory.slice(-8) })
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const reply = data.reply || data.message;
    if (!reply) throw new Error("Empty reply");
    if (statusEl) statusEl.textContent = "Terhubung ke AI";
    return reply;
  } catch (_) {
    if (statusEl) statusEl.textContent = "Fallback lokal (cek CORS/Worker)";
    return fallbackReply(question);
  }
}

async function handleUserQuestion(question) {
  appendChat(question, "user");
  aiHistory.push({ role: "user", content: question });
  const loadingBubble = appendChat("Sedang mengetik jawaban...", "bot");
  const answer = await replyBot(question);
  if (loadingBubble) {
    loadingBubble.textContent = answer;
    const box = getChatContainer();
    if (box) box.scrollTop = box.scrollHeight;
  } else {
    appendChat(answer, "bot");
  }
  aiHistory.push({ role: "assistant", content: answer });
}

function renderServices(keyword = "") {
  const grid = document.getElementById("services-grid");
  if (!grid) return;
  const q = keyword.trim().toLowerCase();
  const filtered = servicesData.filter((item) => {
    const matchCat = activeServiceCategory === "Semua" || item.category === activeServiceCategory;
    const matchText = !q || item.title.toLowerCase().includes(q) || item.summary.toLowerCase().includes(q);
    return matchCat && matchText;
  });
  grid.innerHTML = filtered.map((item) => `
    <article class="card">
      <div>
        <div class="card-top"><span class="pill-tag">${item.category}</span><span class="badge-sla">${item.sla}</span></div>
        <h3>${item.title}</h3>
        <p class="muted">${item.summary}</p>
      </div>
      <button type="button" class="card-link" data-service-id="${item.id}">Lihat alur & ketentuan →</button>
    </article>
  `).join("");
  grid.querySelectorAll("[data-service-id]").forEach((btn) => {
    btn.addEventListener("click", () => openServiceModal(btn.dataset.serviceId));
  });
}

function renderCalendar(tabKey = "ujian") {
  const grid = document.getElementById("calendar-grid");
  if (!grid) return;
  const items = calendarData[tabKey] || [];
  grid.innerHTML = items.map((item) => `
    <article class="card"><div><div class="card-top"><span class="badge-sla">${item.badge}</span></div><h3>${item.title}</h3><p class="muted">${item.desc}</p></div></article>
  `).join("");
}

function renderFaq(keyword = "") {
  const list = document.getElementById("faq-list");
  if (!list) return;
  const q = keyword.trim().toLowerCase();
  const filtered = faqData.filter((item) => {
    const matchTopic = activeFaqTopic === "Semua" || item.topic === activeFaqTopic;
    const matchText = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
    return matchTopic && matchText;
  });
  list.innerHTML = filtered.map((item, idx) => `
    <div class="accordion-item ${idx === 0 ? "open" : ""}">
      <button type="button" class="accordion-trigger"><span>${item.q}</span><span class="accordion-icon">+</span></button>
      <div class="accordion-panel">${item.a}</div>
    </div>
  `).join("");
  list.querySelectorAll(".accordion-trigger").forEach((t) => t.addEventListener("click", () => t.parentElement.classList.toggle("open")));
}

function renderQuickGuides() {
  const list = document.getElementById("quick-guide-list");
  if (!list) return;
  list.innerHTML = quickGuides.map((text) => `<button type="button" class="guide-step-btn" data-guide="${text}">${text} →</button>`).join("");
  list.querySelectorAll("[data-guide]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      openDrawer();
      await handleUserQuestion(btn.dataset.guide);
    });
  });
}

function openServiceModal(id) {
  const modal = document.getElementById("service-modal");
  const item = servicesData.find((s) => s.id === id);
  if (!item || !modal) return;
  document.getElementById("modal-category")?.replaceChildren(item.category);
  document.getElementById("modal-title")?.replaceChildren(item.title);
  document.getElementById("modal-desc")?.replaceChildren(item.summary);
  const stepsEl = document.getElementById("modal-steps");
  if (stepsEl) stepsEl.innerHTML = item.steps.map((st) => `<li>${st}</li>`).join("");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeServiceModal() {
  const modal = document.getElementById("service-modal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

document.addEventListener("DOMContentLoaded", () => {
  onClick("close-modal-btn", closeServiceModal);
  onClick("modal-close-secondary", closeServiceModal);
  onClick("modal-ask-hotline", () => { closeServiceModal(); openDrawer(); });
  onClick("fab-chat-btn", () => toggleBot());
  onClick("ai-toggle-btn", () => toggleBot());
  onClick("close-drawer-btn", closeDrawer);
  onClick("open-hotline-btn", openDrawer);
  onClick("hero-assistant-btn", openDrawer);
  onClick("open-hotline-from-guide", openDrawer);
  onClick("footer-hotline-btn", openDrawer);

  const form = document.getElementById("ai-form") || document.getElementById("chat-form");
  if (form && !form.dataset.bound) {
    form.dataset.bound = "true";
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const input = document.getElementById("ai-input") || document.getElementById("chat-input");
      const val = input ? input.value.trim() : "";
      if (!val) return;
      input.value = "";
      await handleUserQuestion(val);
    });
  }

  const searchInput = document.getElementById("global-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      renderServices(e.target.value);
      renderFaq(e.target.value);
    });
  }

  const statusEl = document.getElementById("ai-status");
  if (statusEl && (window.DIRDIK_AI_ENDPOINT || AI_BOT_URL)) {
    statusEl.textContent = "Siap terhubung ke AI";
  }

  renderServices();
  renderCalendar("ujian");
  renderFaq();
  renderQuickGuides();
});
