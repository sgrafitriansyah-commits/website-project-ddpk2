// ===== DATA JURUSAN =====
const jurusan = [
  { id: "tm",  ikon: "⚙️",                      nama: "TM  – Teknik Mesin",              singkat: "Mesin industri & las",        apa: "Belajar mengoperasikan mesin industri seperti mesin bubut, frais, dan las.", fasilitas: "Bengkel mesin, mesin bubut, alat las." },
  { id: "tsm", ikon: "🏍️",                      nama: "TSM – Teknik Sepeda Motor",       singkat: "Servis & perawatan motor",    apa: "Belajar cara servis, perbaikan, dan perawatan sepeda motor.", fasilitas: "Bengkel motor, alat servis lengkap." },
  { id: "tkr", ikon: "🚗",                      nama: "TKR – Teknik Kendaraan Ringan",  singkat: "Mesin & perbaikan mobil",     apa: "Belajar tentang sistem mesin, kelistrikan, dan perbaikan mobil.", fasilitas: "Bengkel mobil, alat scanner, lift kendaraan." },
  { id: "rpl", ikon: "💻",                      nama: "RPL – Rekayasa Perangkat Lunak", singkat: "Coding & pembuatan aplikasi", apa: "Belajar pemrograman, desain web, dan pengembangan aplikasi.", fasilitas: "Lab komputer, koneksi internet, software coding." },
  { id: "tkj", ikon: "🌐",                      nama: "TKJ – Teknik Komputer & Jaringan", singkat: "Jaringan komputer",         apa: "Belajar memasang, mengkonfigurasi, dan merawat jaringan komputer.", fasilitas: "Lab jaringan, router, kabel UTP, switch." },
  { id: "mp",  ikon: "📊",                      nama: "MP  – Manajemen Perkantoran",     singkat: "Administrasi & bisnis",       apa: "Belajar administrasi perkantoran, surat-menyurat, dan manajemen bisnis.", fasilitas: "Lab kantor, komputer, mesin fotokopi." },
];

// Emoji untuk sidebar (tidak pakai gambar supaya tidak besar)
const ikonSidebar = {
  tm: "⚙️", tsm: "🏍️", tkr: "🚗", rpl: "💻", tkj: "🌐", mp: "📊"
};

// ===== RENDER SIDEBAR =====
function renderSidebar() {
  const ul = document.getElementById("sidebarList");
  ul.innerHTML = `<li><a onclick="tampilHalaman('home')" id="nav-home" class="aktif">🏠 Home</a></li>`;
  jurusan.forEach(j => {
    // Sidebar pakai ikonSidebar (emoji), BUKAN j.ikon (yang bisa berupa <img>)
    ul.innerHTML += `<li><a onclick="tampilHalaman('${j.id}')" id="nav-${j.id}">${ikonSidebar[j.id]} ${j.id.toUpperCase()}</a></li>`;
  });
}

// ===== RENDER KARTU HOME =====
function renderKartu() {
  const grid = document.getElementById("gridJurusan");
  grid.innerHTML = jurusan.map(j => `
    <div class="kartu">
      <div class="ikon">${j.ikon}</div>
      <h3>${j.nama}</h3>
      <p>${j.singkat}</p>
      <button class="btn-detail" onclick="tampilHalaman('${j.id}')">Lihat Detail →</button>
    </div>
  `).join("");
}

// ===== RENDER HALAMAN DETAIL =====
function renderDetail() {
  const area = document.getElementById("detailArea");
  area.innerHTML = jurusan.map(j => `
    <div class="page" id="page-${j.id}">
      <button class="btn-back" onclick="tampilHalaman('home')">← Kembali</button>
      <div class="detail-header">
        <div class="detail-ikon">${j.ikon}</div>
        <div>
          <h2>${j.nama}</h2>
          <p>${j.singkat}</p>
        </div>
      </div>
      <div class="info-box">
        <h4>📖 Apa yang Dipelajari?</h4>
        <p>${j.apa}</p>
      </div>
      <div class="info-box">
        <h4>🏫 Fasilitas</h4>
        <p>${j.fasilitas}</p>
      </div>
    </div>
  `).join("");
}

// ===== GANTI HALAMAN =====
function tampilHalaman(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("aktif"));
  const target = document.getElementById("page-" + id);
  if (target) target.classList.add("aktif");

  document.querySelectorAll(".sidebar-box ul li a").forEach(a => a.classList.remove("aktif"));
  const navItem = document.getElementById("nav-" + id);
  if (navItem) navItem.classList.add("aktif");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===== DARK MODE =====
const btnDark = document.getElementById("btnDark");
btnDark.addEventListener("click", () => {
  const isDark = document.body.getAttribute("data-theme") === "dark";
  if (isDark) {
    document.body.removeAttribute("data-theme");
    btnDark.textContent = "🌙";
  } else {
    document.body.setAttribute("data-theme", "dark");
    btnDark.textContent = "☀️";
  }
});

// ===== INIT =====
renderSidebar();
renderKartu();
renderDetail();
tampilHalaman("home");