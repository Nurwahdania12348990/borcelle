// ---- Data awal (dipakai hanya jika belum ada data tersimpan di browser) ----
const FALLBACK_IMG = "https://images.pexels.com/photos/34079/pexels-photo-34079.jpeg?auto=compress&cs=tinysrgb&w=500";

const DEFAULT_MENU = [
  { id: crypto.randomUUID(), nama: "Espresso Tunggal", harga: 18000, kategori: "Kopi", deskripsi: "Shot pendek, pekat, dan pahit manis.", gambar: "https://images.pexels.com/photos/942808/pexels-photo-942808.jpeg?auto=compress&cs=tinysrgb&w=500" },
  { id: crypto.randomUUID(), nama: "Cappuccino", harga: 22000, kategori: "Kopi", deskripsi: "Espresso dengan busa susu lembut dan sentuhan latte art.", gambar: "https://images.pexels.com/photos/186860/pexels-photo-186860.jpeg?auto=compress&cs=tinysrgb&w=500" },
  { id: crypto.randomUUID(), nama: "Es Kopi Susu Gula Aren", harga: 20000, kategori: "Kopi", deskripsi: "Kopi susu dingin dengan gula aren asli.", gambar: "https://images.pexels.com/photos/10320332/pexels-photo-10320332.jpeg?auto=compress&cs=tinysrgb&w=500" },
  { id: crypto.randomUUID(), nama: "Mocha", harga: 24000, kategori: "Kopi", deskripsi: "Perpaduan espresso, cokelat, dan susu creamy.", gambar: "https://images.pexels.com/photos/33486966/pexels-photo-33486966.jpeg?auto=compress&cs=tinysrgb&w=500" },
  { id: crypto.randomUUID(), nama: "Cokelat Panas", harga: 20000, kategori: "Non-Kopi", deskripsi: "Cokelat murni diseduh dengan susu segar.", gambar: "https://images.pexels.com/photos/2128025/pexels-photo-2128025.jpeg?auto=compress&cs=tinysrgb&w=500" },
  { id: crypto.randomUUID(), nama: "Biji Kopi 250gr", harga: 55000, kategori: "Non-Kopi", deskripsi: "Biji kopi pilihan, baru disangrai, untuk diseduh di rumah.", gambar: "https://images.pexels.com/photos/34079/pexels-photo-34079.jpeg?auto=compress&cs=tinysrgb&w=500" },
  { id: crypto.randomUUID(), nama: "Croissant", harga: 18000, kategori: "Camilan", deskripsi: "Croissant mentega, renyah di luar, lembut di dalam.", gambar: "https://images.pexels.com/photos/19296861/pexels-photo-19296861.jpeg?auto=compress&cs=tinysrgb&w=500" },
  { id: crypto.randomUUID(), nama: "Muffin Blueberry", harga: 17000, kategori: "Camilan", deskripsi: "Muffin lembut dengan potongan blueberry segar.", gambar: "https://images.pexels.com/photos/13054436/pexels-photo-13054436.jpeg?auto=compress&cs=tinysrgb&w=500" },
];

const STORAGE_KEY = "kedai-kopi-senja-menu";

function loadMenu() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try { return JSON.parse(saved); } catch (e) { /* fall through */ }
  }
  saveMenu(DEFAULT_MENU);
  return DEFAULT_MENU;
}

function saveMenu(menu) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(menu));
}

let menuData = loadMenu();
let activeCategory = "Semua";

const menuGrid = document.getElementById("menuGrid");
const emptyState = document.getElementById("emptyState");
const tabs = document.querySelectorAll(".tab");
const form = document.getElementById("menuForm");

function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

function renderMenu() {
  const filtered = activeCategory === "Semua"
    ? menuData
    : menuData.filter(item => item.kategori === activeCategory);

  menuGrid.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.hidden = false;
    return;
  }
  emptyState.hidden = true;

  const countEl = document.getElementById("resultCount");
  if (countEl) {
    countEl.textContent = activeCategory === "Semua"
      ? `Menampilkan semua ${filtered.length} menu`
      : `Menampilkan ${filtered.length} menu di kategori ${activeCategory}`;
  }

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "menu-card";
    card.innerHTML = `
      <img class="menu-card-img" src="${item.gambar || FALLBACK_IMG}" alt="${escapeHtml(item.nama)}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'">
      <div class="menu-card-body">
        <div class="menu-card-top">
          <div>
            <span class="cat-tag">${item.kategori}</span>
            <h3>${escapeHtml(item.nama)}</h3>
          </div>
        </div>
        <p class="desc">${escapeHtml(item.deskripsi || "")}</p>
        <div class="price">${formatRupiah(item.harga)}</div>
        <button class="remove-btn" data-id="${item.id}">Hapus menu</button>
      </div>
    `;
    menuGrid.appendChild(card);
  });

  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      menuData = menuData.filter(item => item.id !== id);
      saveMenu(menuData);
      renderMenu();
    });
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    activeCategory = tab.getAttribute("data-cat");
    renderMenu();
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const harga = document.getElementById("harga").value;
  const kategori = document.getElementById("kategori").value;
  const deskripsi = document.getElementById("deskripsi").value.trim();
  const gambarInput = document.getElementById("gambar");
  const gambar = gambarInput ? gambarInput.value.trim() : "";

  if (!nama || !harga) return;

  menuData.push({
    id: crypto.randomUUID(),
    nama,
    harga: Number(harga),
    kategori,
    deskripsi,
    gambar: gambar || FALLBACK_IMG,
  });

  saveMenu(menuData);
  form.reset();

  // Tampilkan kategori yang baru saja ditambahkan
  activeCategory = kategori;
  tabs.forEach(t => t.classList.toggle("active", t.getAttribute("data-cat") === kategori));

  renderMenu();
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("year").textContent = new Date().getFullYear();

renderMenu();
