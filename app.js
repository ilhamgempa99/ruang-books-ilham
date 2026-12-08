(() => {
  const cfg = window.RBI_CONFIG || {};
  const ready = cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY &&
    !cfg.SUPABASE_URL.includes("PASTE_") && !cfg.SUPABASE_ANON_KEY.includes("PASTE_");
  const client = ready && window.supabase ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY) : null;
  const grid = document.getElementById("bookGrid"), empty = document.getElementById("emptyState");
  const search = document.getElementById("searchInput"), count = document.getElementById("resultCount");
  const dialog = document.getElementById("bookDialog"), dialogContent = document.getElementById("dialogContent");
  let books = [], activeCategory = "Semua";

  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const safeUrl = value => { try { const u = new URL(value); return ["https:","http:"].includes(u.protocol) ? u.href : ""; } catch { return ""; } };
  function render() {
    const term = search.value.trim().toLowerCase();
    const shown = books.filter(b => b.published && (activeCategory === "Semua" || b.category === activeCategory) &&
      [b.title,b.author,b.description,b.category].join(" ").toLowerCase().includes(term));
    count.textContent = `${shown.length} buku ditemukan`;
    document.getElementById("clearFilter").hidden = activeCategory === "Semua" && !term;
    grid.innerHTML = "";
    empty.hidden = shown.length !== 0;
    shown.forEach(b => {
      const cover = safeUrl(b.cover_url);
      const card = document.createElement("article"); card.className = "book-card";
      card.innerHTML = `<button class="cover-trigger" type="button" aria-label="Lihat detail ${esc(b.title)}"><div class="cover-wrap">${cover ? `<img loading="lazy" src="${esc(cover)}" alt="Cover ${esc(b.title)}">` : `<div class="cover-placeholder">${esc(b.title)}</div>`}</div></button>
        <span class="book-category">${esc(b.category)}</span><h3>${esc(b.title)}</h3><p class="book-author">${esc(b.author || "Penulis tidak dicantumkan")}</p>`;
      card.querySelector(".cover-trigger").addEventListener("click", () => openReview(b));
      card.querySelector("h3").addEventListener("click", () => openReview(b));
      card.querySelector("h3").classList.add("book-title-trigger");
      grid.appendChild(card);
    });
  }
  function openReview(b) {
    const cover = safeUrl(b.cover_url);
    dialogContent.innerHTML = `<div class="dialog-layout">${cover ? `<img class="dialog-cover" src="${esc(cover)}" alt="Cover ${esc(b.title)}">` : `<div class="dialog-cover cover-placeholder">${esc(b.title)}</div>`}
      <div><span class="book-category">${esc(b.category)}</span><h2>${esc(b.title)}</h2><p class="book-author">${esc(b.author || "")}</p>
      <h3>Deskripsi buku</h3><p>${esc(b.description || "Belum ada deskripsi untuk buku ini.")}</p><h3>Review Ilham</h3><p class="dialog-review">${esc(b.review || "Review buku ini akan segera ditambahkan.")}</p>
      <a class="button button-dark dialog-buy" href="${esc(safeUrl(b.affiliate_url) || "#")}" ${safeUrl(b.affiliate_url) ? 'target="_blank" rel="noopener noreferrer"' : 'aria-disabled="true"'}>Lihat produk di TikTok Shop ↗</a></div></div>`;
    dialog.showModal();
  }
  document.getElementById("closeDialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  search.addEventListener("input", render);
  document.getElementById("clearFilter").addEventListener("click", () => { activeCategory="Semua"; search.value=""; renderCategories(); render(); });
  document.getElementById("categoryGrid").addEventListener("click", e => { const btn=e.target.closest("[data-category]"); if(!btn)return; activeCategory=btn.dataset.category; renderCategories(); render(); });
  function renderCategories() {
    const categories = [...new Set(books.filter(b => b.published).map(b => b.category).filter(Boolean))].sort((a,b) => a.localeCompare(b, "id"));
    const items = [{name:"Semua", icon:"✳", desc:"Lihat seluruh koleksi"}, ...categories.map(name => ({name, icon:"◇", desc:"Jelajahi genre ini"}))];
    document.getElementById("categoryGrid").innerHTML = items.map(item => `<button class="category-card ${activeCategory === item.name ? "active" : ""}" data-category="${esc(item.name)}"><span>${item.icon}</span><b>${esc(item.name === "Semua" ? "Semua buku" : item.name)}</b><small>${esc(item.desc)}</small></button>`).join("");
  }
  async function load() {
    if (!client) { count.textContent = "Koleksi contoh"; books = demoBooks; renderCategories(); render(); return; }
    const {data,error}=await client.from("books").select("*").eq("published",true).order("sort_order",{ascending:true}).order("created_at",{ascending:false});
    if(error){grid.innerHTML=`<div class="empty-state">Koleksi belum dapat dimuat. Silakan coba beberapa saat lagi.</div>`;count.textContent="";return;}
    books=data||[]; renderCategories(); render();
  }
  const demoBooks = [
    {id:"demo1",title:"The Psychology of Money",author:"Morgan Housel",category:"Keuangan",description:"Tentang bagaimana perilaku dan emosi membentuk keputusan finansial.",review:"Buku ini mengajak pembaca melihat bahwa keputusan uang tidak selalu soal angka. Pengalaman, kesabaran, dan cara seseorang memandang risiko ikut menentukan hasilnya.",affiliate_url:"",cover_url:"",published:true},
    {id:"demo2",title:"Atomic Habits",author:"James Clear",category:"Pengembangan Diri",description:"Panduan membangun kebiasaan melalui perubahan kecil yang konsisten.",review:"Cocok untuk pembaca yang ingin membangun sistem dan rutinitas, bukan hanya mengandalkan motivasi sesaat.",affiliate_url:"",cover_url:"",published:true},
    {id:"demo3",title:"Filosofi Teras",author:"Henry Manampiring",category:"Filosofi",description:"Pengenalan Stoisisme dan cara merespons hal-hal di luar kendali.",review:"Bacaan pengantar yang membantu kita membedakan hal yang bisa dikendalikan dan yang perlu diterima.",affiliate_url:"",cover_url:"",published:true}
  ];
  load();
})();
