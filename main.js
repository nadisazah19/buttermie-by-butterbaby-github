/* ===== Animasi Scroll Modern ===== */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in"));
}

/* ===== Ulasan Pelanggan Interaktif ===== */
const DEFAULT_REVIEWS = [
  { nama: "Raka", kota: "Jakarta", bintang: 5, teks: "Donat selembut awan ketemu gurihnya Indomie—beneran nagih dan worth the hype!" },
  { nama: "Sinta", kota: "Tangerang", bintang: 5, teks: "Pesan lewat WhatsApp sat-set banget, pas diambil masih hangat dan empuk." },
  { nama: "Dimas", kota: "Depok", bintang: 5, teks: "Buttermie Rendang juara 10/10! Wajib coba buat yang suka rasa unik dan bold." }
];

function savedReviews() {
  try { return JSON.parse(localStorage.getItem("bbReviews")) || []; }
  catch (e) { return []; }
}

function reviewCard(r) {
  const f = document.createElement("figure");
  f.className = "rcard";
  if (r.bintang > 0) {
    const st = document.createElement("div");
    st.className = "stars";
    st.textContent = "★".repeat(r.bintang) + "☆".repeat(5 - r.bintang);
    st.setAttribute("aria-label", r.bintang + " dari 5 bintang");
    f.appendChild(st);
  }
  const b = document.createElement("blockquote");
  b.textContent = r.teks;
  f.appendChild(b);
  const c = document.createElement("figcaption");
  const av = document.createElement("span");
  const t = document.createElement("span");
  av.className = "av";
  av.textContent = (r.nama || "?").charAt(0).toUpperCase();
  t.textContent = r.nama + (r.kota ? ", " + r.kota : "");
  c.append(av, t);
  f.appendChild(c);
  return f;
}

function renderReviews() {
  const list = document.getElementById("revList");
  if (!list) return;
  list.replaceChildren(...savedReviews().map(reviewCard), ...DEFAULT_REVIEWS.map(reviewCard));
}

const revForm = document.getElementById("revForm");
if (revForm) {
  revForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const n = document.getElementById("rvNama").value.trim();
    const k = document.getElementById("rvKota").value.trim();
    const t = document.getElementById("rvTeks").value.trim();
    const b = +document.getElementById("rvStar").value;
    const msg = document.getElementById("rvMsg");
    if (!n || !t) {
      msg.textContent = "Isi nama dan ulasanmu dulu ya!";
      return;
    }
    const l = savedReviews();
    l.unshift({ nama: n, kota: k, bintang: b, teks: t });
    try { localStorage.setItem("bbReviews", JSON.stringify(l.slice(0, 20))); } catch (x) {}
    e.target.reset();
    msg.textContent = "Makasih! Ulasanmu udah tampil di atas.";
    renderReviews();
  });
}

renderReviews();
