/* PUREBLO — site davranışları */
{
  // ====== AYARLAR: gerçek bilgileri buraya yazın ======
  const PHONE = "905510516424";          // ülke koduyla, boşluksuz (WhatsApp ve arama için)
  const PHONE_TEXT = "0551 051 64 24"; // sitede görünen hali
  const EMAIL = "pureblo.ajans@gmail.com";
  // ====================================================

  document.documentElement.classList.add("js");
  const $ = s => document.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // iletişim bilgileri
  $("#phoneText").textContent = PHONE_TEXT;
  $("#callBig").href = "tel:+" + PHONE;
  for (const id of ["#waBtn", "#waFloat"]) $(id).href = "https://wa.me/" + PHONE;
  $("#mailBtn").href = "mailto:" + EMAIL;
  $("#mailBtn").textContent = EMAIL;
  $("#yr").textContent = new Date().getFullYear();

  // içerikler
  const services = [
    ["Sosyal medya yönetimi", "Instagram, TikTok ve Facebook hesaplarınızı planlı paylaşımlar, hikâyeler ve topluluk yönetimiyle canlı tutuyoruz."],
    ["Reklam kampanyaları", "Meta (Instagram, Facebook) ve Google reklamlarını doğru kitleye, doğru bütçeyle kuruyor ve her gün optimize ediyoruz."],
    ["Web sitesi tasarımı", "Hızlı, mobil uyumlu, müşteriyi harekete geçiren web siteleri ve kampanya sayfaları tasarlayıp yayına alıyoruz."],
    ["Foto ve video içerik", "Ürün çekimi, Reels ve tanıtım videolarıyla markanızı akışta durduran içerikler üretiyoruz."],
    ["Marka kimliği", "Logo, renk, yazı tipi ve tonu bir araya getirip her yerde aynı güçlü izlenimi bırakan bir kimlik oluşturuyoruz."],
    ["SEO ve Google haritalar", "Google'da ve haritalarda üst sıralara çıkmanız için sitenizi ve işletme profilinizi düzenliyoruz."]
  ];
  $("#svcList").innerHTML = services.map(([t, d]) =>
    `<div class="row reveal"><h3>${t}</h3><p>${d}</p><span class="go"></span></div>`).join("");

  const steps = [
    ["Keşif", "İşletmenizi, rakiplerinizi ve müşterinizi tanıyoruz. Hedefi birlikte netleştiriyoruz."],
    ["Strateji", "Hangi platformda, hangi mesajla, hangi bütçeyle ilerleyeceğimizi planlıyoruz."],
    ["Üretim", "Tasarım, metin, foto ve videoyu markanıza özel hazırlıyor, onayınıza sunuyoruz."],
    ["Yayın ve ölçüm", "Kampanyayı yayına alıyor, sonuçları takip edip düzenli rapor veriyoruz."]
  ];
  $("#steps").innerHTML = steps.map(([t, d], i) =>
    `<div class="step reveal" style="transition-delay:${i * 0.1}s"><span class="dotc">${i + 1}</span><h3>${t}</h3><p>${d}</p><span class="wk">${t[0]}</span></div>`).join("");

  const why = [
    ["Tek muhatap", "Tasarım, reklam ve sosyal medya için ayrı ayrı kişilerle uğraşmazsınız."],
    ["Şeffaf bütçe", "Reklam bütçenizin nereye harcandığını açık raporlarla görürsünüz."],
    ["Size özel fiyat", "Hazır paket dayatmayız; ihtiyacınız kadar hizmet, ihtiyacınıza göre fiyat."],
    ["Hızlı dönüş", "Mesajlarınıza aynı gün yanıt veririz."]
  ];
  $("#whyList").innerHTML = why.map(([t, d]) => `<li class="reveal"><b>${t}</b>${d}</li>`).join("");

  const chipNames = ["Sosyal medya", "Reklam", "Web sitesi", "Foto/video", "Logo/kimlik", "SEO"];
  $("#chips").innerHTML = chipNames.map((n, i) =>
    `<button type="button" class="chip" id="chip${i}" aria-pressed="false">${n}</button>`).join("");
  $("#chips").addEventListener("click", e => {
    const c = e.target.closest(".chip");
    if (c) c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") !== "true");
  });

  // başlıkları kelime kelime böl
  const wrapWords = node => {
    for (const ch of [...node.childNodes]) {
      if (ch.nodeType === 3) {
        const frag = document.createDocumentFragment();
        ch.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(" "); return; }
          const w = document.createElement("span"); w.className = "w";
          const s = document.createElement("span"); s.textContent = part;
          w.append(s); frag.append(w);
        });
        ch.replaceWith(frag);
      } else if (ch.nodeType === 1 && ch.tagName !== "BR") wrapWords(ch);
    }
  };
  document.querySelectorAll(".split").forEach(el => {
    wrapWords(el);
    el.querySelectorAll(".w>span").forEach((s, i) => s.style.transitionDelay = (i * 0.05) + "s");
  });

  // görünür olunca canlandır
  const io = new IntersectionObserver(entries => {
    for (const en of entries) if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
  const heroDelay = reduce ? 0 : 2100; // açılış animasyonu bitsin
  setTimeout(() => {
    document.querySelectorAll(".hero .reveal,.hero .split").forEach(el => el.classList.add("in"));
    document.querySelectorAll(".reveal:not(.in),.split:not(.in)").forEach(el => io.observe(el));
  }, heroDelay);

  // menü: kaydırınca katılaş, aşağı inerken gizlen
  const nav = $("#nav"); let lastY = 0;
  addEventListener("scroll", () => {
    const y = scrollY;
    nav.classList.toggle("solid", y > 40);
    nav.classList.toggle("hide", y > lastY && y > 400 && !$("#menu").classList.contains("open"));
    lastY = y;
  }, { passive: true });

  // mobil menü
  const burger = $("#burger"), menu = $("#menu");
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  menu.addEventListener("click", e => {
    if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); document.body.style.overflow = ""; }
  });

  // mıknatıslı butonlar
  if (matchMedia("(hover:hover)").matches && !reduce) {
    document.querySelectorAll(".mag").forEach(el => {
      el.addEventListener("mousemove", e => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      el.addEventListener("mouseleave", () => el.style.transform = "");
    });
    // sahne fareyle hafif dönsün
    const stage = $(".stage");
    addEventListener("mousemove", e => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      stage.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
  }

  // telefondaki beğeni sayacı (temsilî)
  const like = $("#likeNum"); let n = 1200;
  setInterval(() => { n += Math.floor(Math.random() * 9) + 1; like.textContent = n.toLocaleString("tr-TR"); }, 700);

  // form -> WhatsApp mesajı
  $("#form").addEventListener("submit", e => {
    e.preventDefault();
    const f = { name: $("#fName"), biz: $("#fBiz"), tel: $("#fPhone") };
    let ok = true;
    for (const k in f) { const bad = !f[k].value.trim(); f[k].classList.toggle("bad", bad); if (bad) ok = false; }
    const out = $("#formMsg");
    if (!ok) { out.textContent = "Lütfen ad, işletme ve telefon alanlarını doldurun."; return; }
    const picked = [...document.querySelectorAll('.chip[aria-pressed="true"]')].map(c => c.textContent);
    const text = `Merhaba PUREBLO,\nAd: ${f.name.value.trim()}\nİşletme: ${f.biz.value.trim()}\nTelefon: ${f.tel.value.trim()}` +
      (picked.length ? `\nHizmetler: ${picked.join(", ")}` : "") +
      ($("#fMsg").value.trim() ? `\nNot: ${$("#fMsg").value.trim()}` : "") + "\nFiyat bilgisi almak istiyorum.";
    const url = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text);
    const w = window.open(url, "_blank", "noopener");
    out.innerHTML = "";
    const a = document.createElement("a");
    a.href = url; a.target = "_blank"; a.rel = "noopener"; a.style.textDecoration = "underline";
    a.textContent = "WhatsApp açılmadıysa buraya dokunun.";
    out.append(w ? "Mesajınız WhatsApp'ta hazır. " : "", a);
  });
}
