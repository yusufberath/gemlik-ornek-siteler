// Duru Bungalov Bursa — Visually Verified Photo Gallery Catalog & Lightbox Engine
// Every title, caption, category, and lighting mood is mapped directly to visually inspected photos.

window.DURU_GALLERY_CATEGORIES = [
  { id: 'all',      tr: 'Tümü',                  en: 'All Photos' },
  { id: 'havuz',    tr: 'Isıtmalı Havuz & Bahçe', en: 'Heated Pool & Garden' },
  { id: 'mimari',   tr: 'Dış Mimari & Drone',     en: 'Architecture & Aerial' },
  { id: 'salon',    tr: 'Salon & Şömine',         en: 'Living & Fireplace' },
  { id: 'loft',     tr: 'Loft & Yatak Odaları',   en: 'Loft & Bedrooms' },
  { id: 'jakuzi',   tr: 'Jakuzi & Cam Cephe',     en: 'Jacuzzi & Glass Facade' },
  { id: 'kahvalti', tr: 'Kahvaltı & İkramlar',    en: 'Breakfast & Treats' }
];

window.DURU_GALLERY = [
  {
    id: 'hero-aframe-dusk',
    src: 'assets/images/hero-aframe-dusk.jpg',
    cat: 'mimari',
    mood: 'gece',
    orient: 'landscape',
    featured: true,
    spanClass: 'lg:col-span-8 lg:row-span-2 aspect-[16/10] lg:aspect-auto',
    titleTr: 'Gün Batımında A-Frame Bungalov',
    titleEn: 'A-Frame Bungalow at Dusk',
    descTr: 'Antrasit kenet çatı, doğal taş baca, tam boy cam cephe ve sıcak dış cephe aydınlatması.',
    descEn: 'Anthracite standing-seam roof, stacked stone chimney, full glass facade, and warm dusk lighting.'
  },
  {
    id: 'aerial-night-compound',
    src: 'assets/images/aerial-night-compound.jpg',
    cat: 'mimari',
    mood: 'gece',
    orient: 'portrait',
    featured: true,
    spanClass: 'lg:col-span-4 aspect-[4/5]',
    titleTr: 'Zeytinlik İçinde Gece Kuşbakışı',
    titleEn: 'Aerial Night View Over Olive Groves',
    descTr: 'Amber çevre aydınlatmaları ve turkuaz ısıtmalı havuzlarıyla muhafazakar yerleşke görünümü.',
    descEn: 'Gated compound bathed in amber uplighting and glowing turquoise heated pools among olive trees.'
  },
  {
    id: 'jacuzzi-night-led',
    src: 'assets/images/jacuzzi-night-led.jpg',
    cat: 'jakuzi',
    mood: 'gece',
    orient: 'portrait',
    featured: true,
    spanClass: 'lg:col-span-4 aspect-[4/5]',
    titleTr: 'Ahşap Kaplı Jetli Jakuzi',
    titleEn: 'Wood-Clad Jetted Jacuzzi',
    descTr: 'Sıcak aydınlatmalı iç mekanda tam boy perde mahremiyeti ve mavi su altı LED ışıklı jakuzi.',
    descEn: 'Private interior jetted jacuzzi encased in timber slats with ambient blue lighting and full drapes.'
  },
  {
    id: 'hero-garden-pool-day',
    src: 'assets/images/hero-garden-pool-day.jpg',
    cat: 'havuz',
    mood: 'gunduz',
    orient: 'landscape',
    featured: true,
    spanClass: 'lg:col-span-8 aspect-[16/10]',
    titleTr: 'Özel Bahçe & Isıtmalı Havuz',
    titleEn: 'Private Garden & Heated Pool',
    descTr: 'Yüksek ahşap çitlerle çevrili özel bahçede gündüz havuz, şezlong ve yemek alanı keyfi.',
    descEn: 'Secluded timber-fenced garden featuring a heated pool, sun loungers, and shaded dining set.'
  },
  {
    id: 'living-fireplace-wide',
    src: 'assets/images/living-fireplace-wide.jpg',
    cat: 'salon',
    mood: 'gunduz',
    orient: 'portrait',
    featured: true,
    spanClass: 'lg:col-span-4 aspect-[4/5]',
    titleTr: 'Taş Şömineli Yüksek Tavan Salon',
    titleEn: 'Double-Height Stone Fireplace Lounge',
    descTr: 'Doğal taş şömine, L koltuk, Akıllı TV ve üst kata uzanan sıcak ahşap galeri boşluğu.',
    descEn: 'Stacked natural stone fireplace, charcoal L-sofa, Smart TV, and vaulted pine mezzanine ceiling.'
  },
  {
    id: 'pool-loungers-dusk',
    src: 'assets/images/pool-loungers-dusk.jpg',
    cat: 'havuz',
    mood: 'gece',
    orient: 'portrait',
    featured: true,
    spanClass: 'lg:col-span-4 aspect-[4/5]',
    titleTr: 'Dört Mevsim Sıcak Havuz Terası',
    titleEn: 'Four-Season Heated Pool Deck',
    descTr: 'Ahşap güverte, şezlonglar ve gün batımında dingin havuz atmosferi.',
    descEn: 'Composite wood deck with sun loungers beside the steaming heated pool at twilight.'
  },
  {
    id: 'loft-circular-window',
    src: 'assets/images/loft-circular-window.jpg',
    cat: 'loft',
    mood: 'gunduz',
    orient: 'portrait',
    featured: true,
    spanClass: 'lg:col-span-4 aspect-[4/5]',
    titleTr: 'Yuvarlak Pencereli Loft Yatak Odası',
    titleEn: 'Loft Bedroom with Circular Window',
    descTr: 'A-Frame çatının simge yuvarlak penceresi, klima, antrasit başlık ve otel kalitesinde nevresim.',
    descEn: 'Signature porthole window tucked beneath the A-frame peak, AC unit, and crisp hotel linens.'
  },
  {
    id: 'breakfast-poolside-spread',
    src: 'assets/images/breakfast-poolside-spread.jpg',
    cat: 'kahvalti',
    mood: 'gunduz',
    orient: 'portrait',
    featured: true,
    spanClass: 'lg:col-span-4 aspect-[4/5]',
    titleTr: 'Havuz Başında Serpme Kahvaltı',
    titleEn: 'Poolside Turkish Breakfast Spread',
    descTr: 'Konaklamaya dahil taze, bol çeşitli serpme kahvaltı doğrudan bahçenizde servis edilir.',
    descEn: 'Complimentary abundant Turkish breakfast served fresh on your private poolside deck.'
  },
  {
    id: 'fireplace-evening-glow',
    src: 'assets/images/fireplace-evening-glow.jpg',
    cat: 'salon',
    mood: 'gece',
    orient: 'portrait',
    featured: true,
    spanClass: 'lg:col-span-4 aspect-[4/5]',
    titleTr: 'Akşam Ateşinde Şömine Keyfi',
    titleEn: 'Evening Glow by the Hearth',
    descTr: 'Kış ve sonbahar akşamlarının vazgeçilmezi gerçek odun ateşi ve taş doku.',
    descEn: 'Warm wood-burning flames illuminating the stacked stone chimney on crisp evenings.'
  },
  {
    id: 'aerial-twilight-pools',
    src: 'assets/images/aerial-twilight-pools.jpg',
    cat: 'havuz',
    mood: 'gece',
    orient: 'portrait',
    featured: true,
    spanClass: 'lg:col-span-4 aspect-[4/5]',
    titleTr: 'Alacakaranlıkta Işıklı Havuzlar',
    titleEn: 'Illuminated Pools at Twilight',
    descTr: 'Orman ve zeytinlik sınırında her bungalova özel aydınlatmalı havuz düzeni.',
    descEn: 'Each private bungalow courtyard features its own glowing heated pool bordering lush woods.'
  },
  {
    id: 'living-symmetry-loft',
    src: 'assets/images/living-symmetry-loft.jpg',
    cat: 'salon',
    mood: 'gunduz',
    orient: 'portrait',
    featured: true,
    spanClass: 'lg:col-span-4 aspect-[4/5]',
    titleTr: 'Simetrik A-Frame İç Mimari',
    titleEn: 'Symmetrical A-Frame Interior',
    descTr: 'Çelik-ahşap merdiven, açık mutfak, şömine ve ferah asma kat balkonu.',
    descEn: 'Open steel-and-wood stair, equipped kitchen nook, fireplace, and mezzanine loft balcony.'
  },
  {
    id: 'aerial-golden-hour',
    src: 'assets/images/aerial-golden-hour.jpg',
    cat: 'mimari',
    mood: 'gunduz',
    orient: 'portrait',
    featured: true,
    spanClass: 'lg:col-span-4 aspect-[4/5]',
    titleTr: 'Altın Saatte Orhangazi Tepeleri',
    titleEn: 'Golden Hour Over Orhangazi Hills',
    descTr: 'Göz alabildiğine uzanan zeytinlikler ve yüksek mahremiyetli özel bahçeler.',
    descEn: 'Panoramic olive groves and mountain backdrop framing each secluded garden parcel.'
  },
  // Full archive items (visible on galeri.html & when filtering)
  {
    id: 'aerial-olive-grove-day',
    src: 'assets/images/aerial-olive-grove-day.jpg',
    cat: 'mimari',
    mood: 'gunduz',
    orient: 'portrait',
    featured: false,
    titleTr: 'Doğa ile İç İçe Yerleşke',
    titleEn: 'Compound Nestled in Olive Groves',
    descTr: 'Karsak Derebahçeler mevkiinde, İzmir–İstanbul otoyoluna yalnızca 2,5 km mesafede.',
    descEn: 'Located in Karsak Derebahçeler, just 2.5 km from the İzmir–İstanbul motorway exit.'
  },
  {
    id: 'aerial-night-overhead',
    src: 'assets/images/aerial-night-overhead.jpg',
    cat: 'mimari',
    mood: 'gece',
    orient: 'portrait',
    featured: false,
    titleTr: 'Tam Muhafazakar Yerleşim Planı',
    titleEn: 'Overhead Privacy Layout at Night',
    descTr: 'Her bungalovun bağımsız ahşap çit, bahçe ve özel havuz sınırlarını gösteren gece çekimi.',
    descEn: 'Top-down view showcasing independent fenced gardens and private pool boundaries.'
  },
  {
    id: 'garden-topdown-courtyard',
    src: 'assets/images/garden-topdown-courtyard.jpg',
    cat: 'havuz',
    mood: 'gece',
    orient: 'portrait',
    featured: false,
    titleTr: 'Kuşbakışı Özel Avlu',
    titleEn: 'Top-Down Private Courtyard',
    descTr: 'Şemsiyeli dinlenme köşesi, şezlonglar, çim alan ve akşam bahçe ışıkları.',
    descEn: 'Private lawn, white umbrella terrace, loungers, and warm perimeter string lighting.'
  },
  {
    id: 'pool-facade-view',
    src: 'assets/images/pool-facade-view.jpg',
    cat: 'havuz',
    mood: 'gunduz',
    orient: 'portrait',
    featured: false,
    titleTr: 'Havuzdan Cam Cepheye Bakış',
    titleEn: 'Facade View Across the Pool',
    descTr: 'Berrak ısıtmalı havuzdan doğrudan üçgen cam cepheye açılan ferah perspektif.',
    descEn: 'Clear view across the turquoise heated pool toward the towering glass A-frame.'
  },
  {
    id: 'garden-dining-day',
    src: 'assets/images/garden-dining-day.jpg',
    cat: 'havuz',
    mood: 'gunduz',
    orient: 'portrait',
    featured: false,
    titleTr: 'Ağaç Gölgesinde Bahçe Sofrası',
    titleEn: 'Shaded Garden Dining Spot',
    descTr: 'Yeşil yapraklar altında kahvaltı, kahve ve özel barbekü akşamları için ideal alan.',
    descEn: 'Ideal outdoor dining corner under natural foliage for breakfasts and BBQ evenings.'
  },
  {
    id: 'garden-cabana-day',
    src: 'assets/images/garden-cabana-day.jpg',
    cat: 'havuz',
    mood: 'gunduz',
    orient: 'portrait',
    featured: false,
    titleTr: 'Beyaz Tüylü Ahşap Kamelya',
    titleEn: 'Wooden Lounge Cabana',
    descTr: 'Çim bahçe içinde güneşten korunup kitap okuyabileceğiniz tüylü dinlenme kamelyası.',
    descEn: 'Breezy timber pergola daybed dressed in white sheer curtains on the garden lawn.'
  },
  {
    id: 'porch-terrace-day',
    src: 'assets/images/porch-terrace-day.jpg',
    cat: 'mimari',
    mood: 'gunduz',
    orient: 'portrait',
    featured: false,
    titleTr: 'Veranda Oturma Alanı',
    titleEn: 'Covered Porch Terrace',
    descTr: 'Ahşap saçak altında, havuz kenarında serin gölge sunan ön veranda masası.',
    descEn: 'Shaded wooden porch table positioned directly beside the sliding glass doors.'
  },
  {
    id: 'breakfast-table-closeup',
    src: 'assets/images/breakfast-table-closeup.jpg',
    cat: 'kahvalti',
    mood: 'gunduz',
    orient: 'portrait',
    featured: false,
    titleTr: 'Taze Ürünlerle Serpme Kahvaltı',
    titleEn: 'Fresh Morning Breakfast Details',
    descTr: 'Sıcak lezzetler, zeytinler, yöresel peynirler, reçeller ve taze demlenmiş çay.',
    descEn: 'Hot skillet dishes, local olives, cheeses, homemade jams, and freshly brewed tea.'
  },
  {
    id: 'pool-fruit-treats',
    src: 'assets/images/pool-fruit-treats.jpg',
    cat: 'kahvalti',
    mood: 'gunduz',
    orient: 'portrait',
    featured: false,
    titleTr: 'Gün İçi İkram & Meyve Tabağı',
    titleEn: 'Complimentary Fruit & Drink Treats',
    descTr: 'Misafir yorumlarında sıkça övülen taze meyve tabağı ve soğuk içecek ikramları.',
    descEn: 'Signature complimentary fruit platters and refreshing drinks praised in guest reviews.'
  },
  {
    id: 'living-lounge-sofa',
    src: 'assets/images/living-lounge-sofa.jpg',
    cat: 'salon',
    mood: 'gunduz',
    orient: 'portrait',
    featured: false,
    titleTr: 'Geniş Oturma Grubu & Gün Işığı',
    titleEn: 'Sunlit Lounge & Deep Seating',
    descTr: 'Yüksek camlardan dolan doğal ışık eşliğinde konforlu oturma düzeni.',
    descEn: 'Generous cushioned sofa angled toward the fireplace and full-height glass wall.'
  },
  {
    id: 'living-vaulted-pine',
    src: 'assets/images/living-vaulted-pine.jpg',
    cat: 'salon',
    mood: 'gunduz',
    orient: 'portrait',
    featured: false,
    titleTr: 'Doğal Çam Tavan & Salon Dokusu',
    titleEn: 'Natural Pine Vault & Living Floor',
    descTr: 'Duru Wood ustalığını yansıtan sıcak ahşap işçiliği ve sağlam malzeme kalitesi.',
    descEn: 'Warm timber craftsmanship reflecting the Duru Wood heritage throughout the living space.'
  },
  {
    id: 'fireplace-cozy-night',
    src: 'assets/images/fireplace-cozy-night.jpg',
    cat: 'salon',
    mood: 'gece',
    orient: 'portrait',
    featured: false,
    titleTr: 'Sıcak Gece Şömine Atmosferi',
    titleEn: 'Cozy Night by the Fireplace',
    descTr: 'Şehir gürültüsünden tamamen uzak, sessiz ve huzurlu akşam saatleri.',
    descEn: 'Quiet fireside evenings far away from city noise and rush.'
  },
  {
    id: 'living-netflix-evening',
    src: 'assets/images/living-netflix-evening.jpg',
    cat: 'salon',
    mood: 'gece',
    orient: 'portrait',
    featured: false,
    titleTr: 'Akıllı TV & Netflix Köşesi',
    titleEn: 'Smart TV & Netflix Corner',
    descTr: 'Adaçayı yeşili çıtalı duvar, aplik aydınlatmalar ve yüksek hızlı Wi-Fi.',
    descEn: 'Fluted sage accent wall with warm sconces, Smart TV, Netflix, and free Wi-Fi.'
  },
  {
    id: 'interior-glass-facade',
    src: 'assets/images/interior-glass-facade.jpg',
    cat: 'jakuzi',
    mood: 'gunduz',
    orient: 'portrait',
    featured: false,
    titleTr: 'İç Mekandan Doğa Cephesi & Jakuzi',
    titleEn: 'Glass Wall & Indoor Jacuzzi Edge',
    descTr: 'Üçgen cam cepheyi çerçeveleyen karartma perdeler ve ahşap jakuzi alanı.',
    descEn: 'Floor-to-ceiling privacy drapes framing the forest view beside the indoor jacuzzi.'
  },
  {
    id: 'bedroom-pine-suite',
    src: 'assets/images/bedroom-pine-suite.jpg',
    cat: 'loft',
    mood: 'gunduz',
    orient: 'portrait',
    featured: false,
    titleTr: 'Ahşap Dokulu Yatak Odası',
    titleEn: 'Pine-Clad Secondary Bedroom',
    descTr: 'Temiz havlu seti, yumuşak yatak başlığı ve sakin doğa uyumu.',
    descEn: 'Calm timber walls, crisp towel sets, and muted green upholstered headboard.'
  },
  {
    id: 'loft-nature-view',
    src: 'assets/images/loft-nature-view.jpg',
    cat: 'loft',
    mood: 'gunduz',
    orient: 'portrait',
    featured: false,
    titleTr: 'Loft Kattan Panoramik Yeşil Manzara',
    titleEn: 'Panoramic Green View from the Loft',
    descTr: 'Sabah uyandığınızda pencereye dolan yeşil ağaçlar ve sessiz doğa manzarası.',
    descEn: 'Wake up directly to lush green foliage framed by the soaring triangular window.'
  }
];

window.DURU_LIGHTBOX = (function () {
  let currentList = [];
  let currentIndex = 0;
  let touchStartX = 0;
  let modalEl = null;

  function getLang() {
    return localStorage.getItem('duru_lang') || 'tr';
  }

  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement('div');
    modalEl.id = 'duru-lightbox';
    modalEl.className = 'fixed inset-0 z-[100] hidden items-center justify-center lightbox-backdrop p-4 sm:p-6';
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.setAttribute('aria-label', 'Fotoğraf Görünümü');
    modalEl.innerHTML = `
      <div class="relative w-full max-w-6xl h-full flex flex-col justify-between">
        <!-- Top bar -->
        <div class="flex items-center justify-between text-[#F7F3EC] pb-3 border-b border-white/10">
          <div class="flex items-center gap-3 min-w-0">
            <span id="lb-counter" class="text-xs font-semibold tracking-widest uppercase text-[#E5BA85] shrink-0">1 / 1</span>
            <span class="text-white/25">·</span>
            <span id="lb-title" class="text-sm sm:text-base font-medium truncate"></span>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <a id="lb-wa" href="https://api.whatsapp.com/send?phone=905447707788&text=Merhaba%2C%20Duru%20Bungalov%20Bursa%20hakk%C4%B1nda%20bilgi%20ve%20m%C3%BCsaitlik%20almak%20istiyorum." target="_blank" rel="noopener"
               class="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#B87638] hover:bg-[#9B5F27] text-white text-xs font-semibold px-3.5 py-2 transition">
              <span>WhatsApp</span>
            </a>
            <button id="lb-close" type="button" aria-label="Kapat"
                    class="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </div>
        </div>

        <!-- Stage -->
        <div class="relative flex-1 flex items-center justify-center my-4 min-h-0" id="lb-stage">
          <button id="lb-prev" type="button" aria-label="Önceki"
                  class="absolute left-0 sm:left-2 z-10 w-11 h-11 rounded-full bg-[#1A1F22]/85 hover:bg-[#B87638] border border-white/15 text-white flex items-center justify-center transition">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
          </button>

          <img id="lb-img" src="" alt="" class="max-h-full max-w-full object-contain rounded-lg shadow-2xl select-none transition-opacity duration-200" />

          <button id="lb-next" type="button" aria-label="Sonraki"
                  class="absolute right-0 sm:right-2 z-10 w-11 h-11 rounded-full bg-[#1A1F22]/85 hover:bg-[#B87638] border border-white/15 text-white flex items-center justify-center transition">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>

        <!-- Caption + filmstrip -->
        <div class="pt-3 border-t border-white/10">
          <p id="lb-desc" class="text-xs sm:text-sm text-white/75 text-center mb-3 max-w-2xl mx-auto"></p>
          <div id="lb-strip" class="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1"></div>
        </div>
      </div>
    `;
    document.body.appendChild(modalEl);

    modalEl.querySelector('#lb-close').addEventListener('click', close);
    modalEl.querySelector('#lb-prev').addEventListener('click', () => step(-1));
    modalEl.querySelector('#lb-next').addEventListener('click', () => step(1));
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl || e.target.id === 'lb-stage') close();
    });

    const stage = modalEl.querySelector('#lb-stage');
    stage.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
      if (modalEl.classList.contains('hidden')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    });

    return modalEl;
  }

  function render() {
    if (!currentList.length) return;
    const item = currentList[currentIndex];
    const lang = getLang();
    const el = ensureModal();
    const img = el.querySelector('#lb-img');
    img.style.opacity = '0.35';
    img.src = item.src;
    img.alt = lang === 'en' ? item.titleEn : item.titleTr;
    img.onload = () => { img.style.opacity = '1'; };

    el.querySelector('#lb-counter').textContent = `${currentIndex + 1} / ${currentList.length}`;
    el.querySelector('#lb-title').textContent = lang === 'en' ? item.titleEn : item.titleTr;
    el.querySelector('#lb-desc').textContent = lang === 'en' ? item.descEn : item.descTr;

    const waBtn = el.querySelector('#lb-wa');
    waBtn.querySelector('span').textContent = lang === 'en' ? 'Ask on WhatsApp' : "WhatsApp'ta Sor";

    const strip = el.querySelector('#lb-strip');
    strip.innerHTML = currentList.map((p, idx) => `
      <button type="button" data-idx="${idx}" aria-label="${lang === 'en' ? p.titleEn : p.titleTr}"
              class="shrink-0 w-14 h-10 sm:w-16 sm:h-11 rounded overflow-hidden border-2 transition ${idx === currentIndex ? 'border-[#E5BA85] opacity-100 scale-105' : 'border-transparent opacity-50 hover:opacity-85'}">
        <img src="${p.src}" alt="" class="w-full h-full object-cover" loading="lazy">
      </button>
    `).join('');

    strip.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentIndex = Number(btn.dataset.idx);
        render();
      });
    });

    const activeThumb = strip.children[currentIndex];
    if (activeThumb && activeThumb.scrollIntoView) {
      activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }

  function open(list, index) {
    currentList = list && list.length ? list : window.DURU_GALLERY;
    currentIndex = Math.max(0, Math.min(index || 0, currentList.length - 1));
    const el = ensureModal();
    el.classList.remove('hidden');
    el.classList.add('flex');
    document.body.style.overflow = 'hidden';
    render();
  }

  function openSingle(src, title, desc) {
    open([{ src, titleTr: title, titleEn: title, descTr: desc || '', descEn: desc || '' }], 0);
  }

  function step(delta) {
    if (!currentList.length) return;
    currentIndex = (currentIndex + delta + currentList.length) % currentList.length;
    render();
  }

  function close() {
    if (!modalEl) return;
    modalEl.classList.add('hidden');
    modalEl.classList.remove('flex');
    document.body.style.overflow = '';
  }

  return { open, openSingle, close };
})();
