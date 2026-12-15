/* ===== GANTI BAGIAN INI ===== */
const WA_NUMBER = "6281234567890"; // format 62..., tanpa 0 dan tanpa +
const MIN_ITEM = 1;               // minimal item per pesanan
/* ============================ */
// Gambar produk: simpan di images/menu/ sesuai nama file di bawah. Menu Buttermie = contoh, ubah sesuai konsepmu.
const MENU=[
{id:"b1",cat:"Buttermie",tag:"Kolaborasi",name:"Buttermie Rendang",oldPrice:49000,price:24500,img:"buttermie-original.png"},
{id:"b2",cat:"Buttermie",tag:"Kolaborasi",name:"Buttermie Internet",oldPrice:44000,price:22000,img:"buttermie-pistachio.png"},
{id:"b3",cat:"Buttermie",tag:"Kolaborasi",name:"Buttermie Night Time Cravings",oldPrice:125000,price:62500,img:"buttermie-choco.png"},
];
const cart={};let cat="Buttermie",now=true;
const $=s=>document.querySelector(s),rp=n=>"Rp"+n.toLocaleString("id-ID"),by=id=>MENU.find(m=>m.id===id);
const cnt=()=>Object.values(cart).reduce((a,b)=>a+b,0),tot=()=>Object.entries(cart).reduce((a,[i,q])=>a+by(i).price*q,0);
const th=m=>`<img src="images/menu/${m.img}" width="300" height="300" loading="lazy" alt="${m.name}" onerror="this.replaceWith('🍩')">`;
const qty=id=>`<div class="qty"><button data-d="-1" data-id="${id}" aria-label="Kurangi">−</button><span>${cart[id]}</span><button data-d="1" data-id="${id}" aria-label="Tambah">+</button></div>`;
function tabs(){$("#tabs").innerHTML=["Semua",...new Set(MENU.map(m=>m.cat))].map(c=>`<button class="tab ${c===cat?"on":""}" data-c="${c}">${c}</button>`).join("")}
function grid(){const l=MENU.filter(m=>cat==="Semua"||m.cat===cat);$("#count").textContent=l.length;
$("#grid").innerHTML=l.map(m=>`<article class="item">${m.tag?`<span class="tag">${m.tag}</span>`:""}${m.oldPrice?`<span class="disc-badge">Diskon 50%</span>`:""}<div class="ph">${th(m)}</div><h3>${m.name}</h3>${m.desc?`<p class="desc">${m.desc}</p>`:""}<div class="p">${m.oldPrice?`<s class="old-p">${rp(m.oldPrice)}</s> `:""}<b>${rp(m.price)}</b></div>${cart[m.id]?qty(m.id):`<button class="add" data-d="1" data-id="${m.id}">+ Tambah</button>`}</article>`).join("")}
function lines(){const ids=Object.keys(cart);
$("#lines").innerHTML=ids.length?ids.map(i=>{const m=by(i);return `<div class="line"><div class="th">${th(m)}</div><div class="nm">${m.name}<small>${rp(m.price)}</small></div>${qty(i)}</div>`}).join(""):`<p style="text-align:center;padding:1.5rem">Keranjang masih kosong.</p>`;
const w=$("#warn");if(ids.length&&cnt()<MIN_ITEM){w.style.display="block";w.textContent=`Minimal pesan ${MIN_ITEM} item. Tambah menu lagi ya kak.`}else w.style.display="none"}
function update(){grid();lines();const n=cnt();$("#bar").classList.toggle("show",n>0);$("#bi").textContent=n+" item";$("#bt").textContent=rp(tot());$("#total").textContent=rp(tot());if(!n)$("#ov").classList.remove("show")}
document.addEventListener("click",e=>{const b=e.target.closest("[data-d]");if(b){const i=b.dataset.id;cart[i]=(cart[i]||0)+ +b.dataset.d;if(cart[i]<=0)delete cart[i];update()}
const t=e.target.closest(".tab");if(t){cat=t.dataset.c;tabs();grid()}
if(e.target.id==="ov")$("#ov").classList.remove("show")});
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("#ov").classList.remove("show")});
$("#bar").onclick=()=>{lines();$("#ov").classList.add("show")};$("#x").onclick=()=>$("#ov").classList.remove("show");
$("#clear").onclick=()=>{for(const k in cart)delete cart[k];update()};
$("#now").onclick=()=>{now=true;$("#now").classList.add("on");$("#at").classList.remove("on");$("#jam").style.display="none"};
$("#at").onclick=()=>{now=false;$("#at").classList.add("on");$("#now").classList.remove("on");$("#jam").style.display="block"};
$("#wa").onclick=()=>{if(cnt()<MIN_ITEM){lines();return}const n=$("#nama").value.trim();if(!n){$("#nama").focus();$("#nama").placeholder="Isi nama dulu ya";return}
const r=Object.entries(cart).map(([i,q])=>`- ${by(i).name} x${q} = ${rp(by(i).price*q)}`).join("\n"),t=$("#telp").value.trim(),c=$("#cat").value.trim();
const code="BB-"+Date.now().toString(36).toUpperCase();
const msg=`Halo Butter Baby, saya mau pesan:\n\n${r}\n\nTotal: ${rp(tot())}\nNama: ${n}`+(t?`\nNo. WA: ${t}`:"")+`\nPickup: ${now?"Sekarang":($("#jam").value||"Belum diatur")}`+(c?`\nCatatan: ${c}`:"")+`\nKode pesanan: ${code}`;
const pick=now?"Sekarang":($("#jam").value||"Belum diatur");
sessionStorage.setItem("bbOrder",JSON.stringify({code,wa:WA_NUMBER,name:n,total:tot(),pickup:pick,items:Object.entries(cart).map(([i,q])=>({name:by(i).name,qty:q,price:by(i).price}))}));
// (opsional) event klik WhatsApp: fbq('track','Contact'); gtag('event','contact');
window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank");
location.hash="#terima-kasih"};
tabs();update();


/* ===== ULASAN ===== */
// Edit isi ulasan di sini. Pakai testimoni ASLI seizin pelanggan. bintang:0 = tanpa bintang.
const REVIEWS=[
{nama:"Nama depan",kota:"Kota",bintang:0,teks:"Tulis 1-2 kalimat ulasan asli pelanggan di sini."},
{nama:"Nama depan",kota:"Kota",bintang:0,teks:"Tulis 1-2 kalimat ulasan asli pelanggan di sini."},
{nama:"Nama depan",kota:"Kota",bintang:0,teks:"Tulis 1-2 kalimat ulasan asli pelanggan di sini."}];
function savedReviews(){try{return JSON.parse(localStorage.getItem("bbReviews"))||[]}catch(e){return[]}}
function reviewCard(r){const f=document.createElement("figure");f.className="rcard";
 if(r.bintang>0){const st=document.createElement("div");st.className="stars";st.textContent="★".repeat(r.bintang)+"☆".repeat(5-r.bintang);st.setAttribute("aria-label",r.bintang+" dari 5 bintang");f.appendChild(st)}
 const b=document.createElement("blockquote");b.textContent=r.teks;f.appendChild(b);
 const c=document.createElement("figcaption"),av=document.createElement("span"),t=document.createElement("span");
 av.className="av";av.textContent=(r.nama||"?").charAt(0).toUpperCase();t.textContent=r.nama+(r.kota?", "+r.kota:"");
 c.append(av,t);f.appendChild(c);return f}
function renderReviews(){$("#revList").replaceChildren(...savedReviews().map(reviewCard),...REVIEWS.map(reviewCard))}
$("#revForm").addEventListener("submit",e=>{e.preventDefault();
 const n=$("#rvNama").value.trim(),k=$("#rvKota").value.trim(),t=$("#rvTeks").value.trim(),b=+$("#rvStar").value;
 if(!n||!t){$("#rvMsg").textContent="Isi nama dan ulasanmu dulu ya.";return}
 const l=savedReviews();l.unshift({nama:n,kota:k,bintang:b,teks:t});
 try{localStorage.setItem("bbReviews",JSON.stringify(l.slice(0,20)))}catch(x){}
 e.target.reset();$("#rvMsg").textContent="Terima kasih! Ulasanmu sudah tampil.";renderReviews()});
renderReviews();

/* ===== ROUTER: 1 file, banyak "halaman" lewat hash ===== */
const VIEWS={home:"v-home",menu:"v-menu","menu-buttermie":"v-menu","terima-kasih":"v-ty",privasi:"v-priv",syarat:"v-terms"};
function renderTY(){
  let o=null;try{o=JSON.parse(sessionStorage.getItem("bbOrder"))}catch(e){}
  if(!o)return;
  let h=`<p><b>Kode pesanan:</b> ${o.code}</p><ul>`;
  o.items.forEach(i=>{h+=`<li><span>${i.name} x${i.qty}</span><b>${rp(i.price*i.qty)}</b></li>`});
  h+=`</ul><p class="tot"><span>Total</span><b>${rp(o.total)}</b></p><p>Atas nama: ${o.name} · Pickup: ${o.pickup}</p>`;
  $("#sumbox").innerHTML=h;
  $("#waBtn").href="https://wa.me/"+o.wa+"?text="+encodeURIComponent("Halo Butter Baby, saya mau konfirmasi pesanan "+o.code);
  // EVENT KONVERSI: tempel fbq/gtag di sini (dijalankan saat halaman terima kasih tampil). Contoh: fbq('track','Lead',{content_ids:['BUTTERMIE']}); gtag('event','generate_lead',{transaction_id:o.code});
}
function route(){
  const h=decodeURIComponent(location.hash.slice(1))||"home";
  let view=VIEWS[h],target=null;
  if(!view){target=document.getElementById(h);const v=target&&target.closest(".view");view=v?v.id:"v-home"}
  if(view==="v-ty"&&!sessionStorage.getItem("bbOrder")){location.replace("#home");return}
  if(h==="menu-buttermie")cat="Buttermie";else if(h==="menu")cat="Semua";
  if(h==="menu-buttermie"||h==="menu"){tabs();grid()}
  document.querySelectorAll(".view").forEach(e=>e.classList.toggle("active",e.id===view));
  document.body.dataset.v=view;$("#ov").classList.remove("show");
  if(view==="v-ty")renderTY();
  if(target)target.scrollIntoView();else window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);route();

const orderNow=$("#orderNow");
if(orderNow)orderNow.addEventListener("click",e=>{e.preventDefault();cat="Buttermie";tabs();grid();$("#tabs").scrollIntoView({behavior:"smooth"})});