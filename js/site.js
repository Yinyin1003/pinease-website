(function () {
  var state = {
    lang: 'zh',
    events: [],
    merch: [],
    merchMeta: {},
    filter: 'all',
    showAllEvents: false,
    variantIdx: {},
    bag: [],
  };

  try {
    state.lang = localStorage.getItem('pinease_site_lang') || 'zh';
    state.bag = JSON.parse(localStorage.getItem('pinease_site_bag') || '[]') || [];
  } catch (e) {}

  var I18N = {
    zh: {
      pageTitle: '青松 PINEASE · 纽约文化与音乐非营利平台',
      navUpcoming: '正在售票',
      navArchive: '以往活动',
      navShop: '品牌周边',
      navJoin: '加入我们',
      bagLabel: '购物袋',
      heroTitle: '连接文化，滋养社区',
      heroSub: 'Community · Culture · Connection',
      heroDesc: '扎根纽约的非营利文化交流与现场音乐平台。以室内乐、艺术对谈与传统节庆游园，联结东方底蕴与当代纽约，让每一场离线相聚成为城市里的暖意。',
      heroPrimaryCta: '冬日颂歌 · 正在售票 →',
      heroSecondaryCta: '浏览 24 场活动档案 →',
      factEvents: '纽约现场活动',
      factNonprofit: '美国联邦免税非营利机构',
      factProceeds: '票务与周边净收益回馈社区',
      upcomingKicker: 'ON SALE NOW · 正在售票',
      upcomingHeading: '正在售票的活动',
      upcomingNote: '所有票务收入均用于支付教堂场馆、演奏家与现场制作成本，向公众开放低门槛、高质量的艺术现场。',
      archiveKicker: 'ARCHIVE · PINEASE001 — 023',
      archiveHeading: '以往活动画册',
      arBannerTitle: '转动青松纪念杯垫，用手机 AR 翻阅全部 24 场相聚',
      arBannerSub: '无需下载 App · 对准实体或屏幕上的胡桃木青松杯垫即可旋转翻页',
      arPreviewCta: '桌面预览 →',
      arCameraCta: '打开手机 AR →',
      shopKicker: 'OBJECTS · 品牌文创商店',
      shopHeading: '青松品牌周边',
      shopNote: '以深松绿、棉纸米白与天然胡桃木打造的日常器物。每一件周边的净收益都将回到青松非营利文化项目中。',
      joinKicker: 'COMMUNITY · 共创与支持',
      joinHeading: '加入我们',
      joinSub: '在快节奏的纽约，青松由一群热爱音乐、艺术与公共文化的志愿者共同维系。',
      joinLead: '无论你擅长影像记录、平面视觉、音乐会幕后筹备，还是热爱社群传播与跨文化交流，我们都欢迎你加入青松团队。在这里你会结识艺术家、学者与创作者，累积纽约公益项目经验，把真正有温度的现场带给更多人。',
      joinEmailCta: '发送简介与简历至 info@pinease.us →',
      supportTitle: '支持青松非营利使命',
      supportDesc: 'Pinease Association, Inc. 为美国 501(c)(3) 注册非营利组织（EIN 99-3717078），你的每一笔捐赠均依法免税，直接用于纽约教堂与剧院场馆租赁、青年艺术家支持及公益活动开放。',
      donateZeffy: 'Zeffy 捐赠（零手续费） →',
      followLabel: '关注与联系',
      bagTitle: '购物袋',
      bagSubtotal: '小计',
      bagCheckout: '预约下单 / 线下自提 →',
      bagEmpty: '购物袋还是空的，挑一件青松器物带回家吧。',
      checkoutPrompt: '当前为官网样品商店预览，结账将打开邮件预约单（支持音乐会现场自提或纽约邮寄）。',
      venueLabel: '地点',
      priceLabel: '票价',
      onSale: '正在售票',
      detailsLink: '阅读推文 →',
      archiveLink: '阅读回顾 →',
      addToBag: '加入购物袋',
      added: '已加入 ✓',
      viewDetail: '查看详情',
      tryAr: '体验 AR →',
      showMore: '展开全部 {n} 场往期活动 →',
      showLess: '收起部分往期活动',
      showingCount: '当前显示 {a} / {b} 场往期活动',
    },
    en: {
      pageTitle: 'PINEASE · New York Cultural & Music Nonprofit',
      navUpcoming: 'Upcoming',
      navArchive: 'Archive',
      navShop: 'Shop',
      navJoin: 'Join Us',
      bagLabel: 'Bag',
      heroTitle: 'Community, Culture & Connection',
      heroSub: '连接文化 · 滋养社区',
      heroDesc: 'A New York 501(c)(3) nonprofit cultural and live-music platform bridging traditional and contemporary Chinese heritage with the diverse artistic landscape of New York.',
      heroPrimaryCta: 'Songs of Winter · Tickets →',
      heroSecondaryCta: 'Browse 24 Past Gatherings →',
      factEvents: 'Live Gatherings in NYC',
      factNonprofit: 'US Tax-Exempt Nonprofit',
      factProceeds: 'Proceeds Support Community Arts',
      upcomingKicker: 'ON SALE NOW',
      upcomingHeading: 'Upcoming Event',
      upcomingNote: 'All ticket proceeds directly cover venue rentals, artist honorariums, and community accessibility.',
      archiveKicker: 'ARCHIVE · PINEASE001 — 023',
      archiveHeading: 'Past Events Archive',
      arBannerTitle: 'Turn the Pinease Coaster to Browse All 24 Events in WebAR',
      arBannerSub: 'No app required · Point your phone at the walnut & gold enamel coaster to flip pages',
      arPreviewCta: 'Desktop Preview →',
      arCameraCta: 'Open Mobile AR →',
      shopKicker: 'OBJECTS · PINEASE SHOP',
      shopHeading: 'Brand Merchandise',
      shopNote: 'Everyday objects crafted in deep pine green, warm cotton paper, and solid walnut. Net proceeds fund our nonprofit programs.',
      joinKicker: 'COMMUNITY · VOLUNTEER & SUPPORT',
      joinHeading: 'Join Us',
      joinSub: 'In the fast-paced rhythm of New York, Pinease is built and sustained by passionate volunteers.',
      joinLead: 'Whether you capture live photography, design visual identities, produce concerts backstage, or foster community stories, your time creates real cultural impact. Meet artists, scholars, and builders while earning verified nonprofit experience in NYC.',
      joinEmailCta: 'Email Intro & Resume to info@pinease.us →',
      supportTitle: 'Support Our 501(c)(3) Mission',
      supportDesc: 'Pinease Association, Inc. is a US 501(c)(3) nonprofit organization (EIN 99-3717078). Tax-deductible gifts directly fund historic venues, emerging performers, and accessible public programming.',
      donateZeffy: 'Donate via Zeffy (0% fee) →',
      followLabel: 'Follow & Contact',
      bagTitle: 'Shopping Bag',
      bagSubtotal: 'Subtotal',
      bagCheckout: 'Reserve Order / Concert Pickup →',
      bagEmpty: 'Your bag is currently empty.',
      checkoutPrompt: 'Preview storefront — clicking checkout drafts an order email for concert pickup or NYC shipping.',
      venueLabel: 'Venue',
      priceLabel: 'Admission',
      onSale: 'On Sale',
      detailsLink: 'Event Details →',
      archiveLink: 'Archive →',
      addToBag: 'Add to Bag',
      added: 'Added ✓',
      viewDetail: 'Details',
      tryAr: 'Try WebAR →',
      showMore: 'Show all {n} past events →',
      showLess: 'Show fewer events',
      showingCount: 'Showing {a} of {b} past gatherings',
    },
  };

  var ROLES = [
    {
      zh: '摄影摄像与剪辑',
      en: 'Photography & Video',
      descZh: '记录音乐会与沙龙现场光影，剪辑回顾短片与画册级影像素材。',
      descEn: 'Document live concerts and salons; edit recap reels and editorial stills.',
    },
    {
      zh: '活动策划与现场执行',
      en: 'Event Production',
      descZh: '协同场馆对接、演出流程统筹、嘉宾接待与观众现场体验。',
      descEn: 'Coordinate venues, run-of-show, guest hospitality, and audience experience.',
    },
    {
      zh: '平面与视觉设计',
      en: 'Visual & Brand Design',
      descZh: '设计演出海报、节目单、品牌周边与数字交互体验。',
      descEn: 'Craft concert posters, playbills, brand objects, and web experiences.',
    },
    {
      zh: '内容编辑与社群传播',
      en: 'Editorial & Outreach',
      descZh: '撰写双语推文、音乐家访谈，运营公众号、Instagram 与社区合作。',
      descEn: 'Write bilingual previews and artist stories across WeChat, Instagram, and partners.',
    },
  ];

  var FILTERS = [
    { id: 'all', zh: '全部', en: 'All' },
    { id: 'concert', zh: '音乐会', en: 'Concerts' },
    { id: 'talk', zh: '对谈与沙龙', en: 'Talks & Salons' },
    { id: 'fair', zh: '文化游园与演出', en: 'Fairs & Comedy' },
  ];

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || key;
  }

  function formatDate(iso, isZh) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return iso || '';
    if (isZh) return m[1] + ' · ' + m[2] + '/' + m[3];
    var months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return months[Math.max(0, Math.min(11, parseInt(m[2], 10) - 1))] + ' ' + parseInt(m[3], 10) + ', ' + m[1];
  }

  function classifyEvent(e) {
    var cat = (e.category || '').toUpperCase();
    if (/FAIR|COMEDY/.test(cat)) return 'fair';
    if (/TALK|SALON|SEMINAR/.test(cat)) return 'talk';
    return 'concert';
  }

  function saveBag() {
    try { localStorage.setItem('pinease_site_bag', JSON.stringify(state.bag)); } catch (e) {}
  }

  function applyStaticI18n() {
    var isZh = state.lang === 'zh';
    document.documentElement.lang = isZh ? 'zh-Hans' : 'en';
    document.body.classList.toggle('is-zh', isZh);
    document.title = t('pageTitle');
    document.getElementById('lang-btn').textContent = isZh ? 'EN' : '中文';

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute('data-i18n');
      if (I18N[state.lang][k]) nodes[i].textContent = I18N[state.lang][k];
    }

    // Roles list
    var rolesEl = document.getElementById('roles-list');
    rolesEl.innerHTML = ROLES.map(function (r) {
      return (
        '<div class="role-row">' +
          '<div class="role-name">' + (isZh ? r.zh : r.en) + '</div>' +
          '<p class="role-desc">' + (isZh ? r.descZh : r.descEn) + '</p>' +
        '</div>'
      );
    }).join('');

    var disc = document.getElementById('shop-disclaimer');
    disc.textContent = isZh ? (state.merchMeta.noteZh || '') : (state.merchMeta.noteEn || '');
    document.getElementById('bag-checkout-msg').textContent = t('checkoutPrompt');
  }

  function renderUpcoming() {
    var mount = document.getElementById('upcoming-mount');
    var e = null;
    for (var i = 0; i < state.events.length; i++) {
      if (state.events[i].upcoming || state.events[i].ticketUrl) { e = state.events[i]; break; }
    }
    if (!e) return;
    var isZh = state.lang === 'zh';
    var title = isZh ? e.titleZh : e.title;
    var guests = isZh ? e.guestsZh : e.guests;
    var summary = isZh ? e.summaryZh : e.summary;
    var venue = isZh ? e.venueZh : e.venue;
    var price = isZh ? (e.priceZh || '$12 起') : (e.price || '$12 – $18');
    var time = isZh ? e.timeZh : e.time;
    var ticketLabel = isZh ? '购票 · ' + price + ' →' : 'Tickets · ' + price + ' →';

    mount.innerHTML =
      '<div class="upcoming-poster"><img src="' + e.cover + '" alt="' + title + '" /></div>' +
      '<div class="upcoming-body">' +
        '<div>' +
          '<div class="folio-row">' +
            '<span class="folio-issue">PINEASE' + e.id + ' <span class="folio-live"><span class="live-dot"></span>' + t('onSale') + '</span></span>' +
            '<span class="folio-date"><span>' + formatDate(e.date, isZh) + '</span>' + (time ? '<span class="folio-time">' + time + '</span>' : '') + '</span>' +
          '</div>' +
          '<h3 class="upcoming-title" style="margin-top:20px;">' + title + '</h3>' +
          '<p class="upcoming-artists">' + guests + '</p>' +
          '<p class="upcoming-summary">' + summary + '</p>' +
          '<div class="upcoming-meta">' +
            '<div><div class="meta-label">' + t('venueLabel') + '</div><div class="meta-val">' + venue + '</div></div>' +
            '<div><div class="meta-label">' + t('priceLabel') + '</div><div class="meta-val">' + price + '</div></div>' +
          '</div>' +
        '</div>' +
        '<div class="upcoming-foot">' +
          '<a class="btn-vermilion" href="' + e.ticketUrl + '" target="_blank" rel="noopener">' + ticketLabel + '</a>' +
          (e.url ? '<a class="ed-link" href="' + e.url + '" target="_blank" rel="noopener">' + t('detailsLink') + '</a>' : '') +
        '</div>' +
      '</div>';
  }

  function renderArchive() {
    var isZh = state.lang === 'zh';
    // Filter tabs
    var tabsEl = document.getElementById('filter-tabs');
    tabsEl.innerHTML = FILTERS.map(function (f) {
      return '<button class="filter-tab' + (state.filter === f.id ? ' is-active' : '') + '" data-filter="' + f.id + '" type="button">' + (isZh ? f.zh : f.en) + '</button>';
    }).join('');
    var btns = tabsEl.querySelectorAll('.filter-tab');
    for (var i = 0; i < btns.length; i++) {
      btns[i].onclick = function () {
        state.filter = this.getAttribute('data-filter');
        state.showAllEvents = false;
        renderArchive();
      };
    }

    var past = state.events.filter(function (e) { return !(e.upcoming || e.ticketUrl); });
    var filtered = state.filter === 'all' ? past : past.filter(function (e) { return classifyEvent(e) === state.filter; });
    var visible = state.showAllEvents ? filtered : filtered.slice(0, 6);

    var grid = document.getElementById('events-grid');
    grid.innerHTML = visible.map(function (e) {
      var title = isZh ? (e.titleZh || e.title) : (e.title || e.titleZh);
      var guests = isZh ? (e.guestsZh || e.guests) : (e.guests || e.guestsZh);
      var venue = isZh ? (e.venueZh || e.venue) : (e.venue || e.venueZh);
      var pos = e.coverPos || '50% 50%';
      return (
        '<article class="event-card grain">' +
          '<div class="event-card-top">' +
            '<span class="event-id">PINEASE' + e.id + '</span>' +
            '<span class="event-date">' + formatDate(e.date, isZh) + '</span>' +
          '</div>' +
          '<div class="event-plate"><img src="' + e.cover + '" alt="' + title + '" loading="lazy" style="object-position:' + pos + ';" /></div>' +
          '<h3 class="event-title">' + title + '</h3>' +
          '<p class="event-guests">' + (guests || '') + '</p>' +
          '<div class="event-card-foot">' +
            '<span class="event-venue">' + (venue || '') + '</span>' +
            (e.url ? '<a class="ed-link" href="' + e.url + '" target="_blank" rel="noopener">' + t('archiveLink') + '</a>' : '') +
          '</div>' +
        '</article>'
      );
    }).join('');

    document.getElementById('archive-counter').textContent = t('showingCount')
      .replace('{a}', visible.length)
      .replace('{b}', filtered.length);

    var toggleBtn = document.getElementById('archive-toggle-btn');
    if (filtered.length <= 6) {
      toggleBtn.hidden = true;
    } else {
      toggleBtn.hidden = false;
      toggleBtn.textContent = state.showAllEvents
        ? t('showLess')
        : t('showMore').replace('{n}', filtered.length);
      toggleBtn.onclick = function () {
        state.showAllEvents = !state.showAllEvents;
        renderArchive();
      };
    }
  }

  function addToBag(itemId, vIdx) {
    var item = state.merch.find(function (m) { return m.id === itemId; });
    if (!item) return;
    var variant = (item.variants && item.variants[vIdx]) || { labelZh: '', labelEn: '', image: item.image };
    var key = item.id + '::' + vIdx;
    var existing = state.bag.find(function (b) { return b.key === key; });
    if (existing) {
      existing.qty += 1;
    } else {
      state.bag.push({
        key: key,
        id: item.id,
        vIdx: vIdx,
        nameZh: item.nameZh,
        nameEn: item.nameEn,
        varZh: variant.labelZh,
        varEn: variant.labelEn,
        price: item.price,
        image: variant.image || item.image,
        qty: 1,
      });
    }
    saveBag();
    renderBag();
  }

  function renderMerch() {
    var isZh = state.lang === 'zh';
    var grid = document.getElementById('merch-grid');
    grid.innerHTML = state.merch.map(function (item) {
      var vIdx = state.variantIdx[item.id] || 0;
      var activeVar = (item.variants && item.variants[vIdx]) || { image: item.image };
      var name = isZh ? item.nameZh : item.nameEn;
      var desc = isZh ? item.descZh : item.descEn;
      var tag = isZh ? (item.tagZh || '') : (item.tagEn || '');
      var varHtml = '';
      if (item.variants && item.variants.length > 1) {
        varHtml = '<div class="merch-variants">' + item.variants.map(function (v, idx) {
          return '<button class="variant-btn' + (idx === vIdx ? ' is-active' : '') + '" data-item="' + item.id + '" data-v="' + idx + '" type="button">' + (isZh ? v.labelZh : v.labelEn) + '</button>';
        }).join('') + '</div>';
      }
      return (
        '<article class="merch-card grain">' +
          '<div class="merch-top"><span class="merch-code">' + item.code + '</span>' + (tag ? '<span class="merch-tag">' + tag + '</span>' : '') + '</div>' +
          '<button class="merch-photo-btn" data-open="' + item.id + '" type="button"><img src="' + (activeVar.image || item.image) + '" alt="' + name + '" loading="lazy" /></button>' +
          '<div class="merch-title-row"><h3 class="merch-name" data-open="' + item.id + '">' + name + '</h3><span class="merch-price">$' + item.price + '</span></div>' +
          '<p class="merch-desc">' + desc + '</p>' +
          varHtml +
          '<div class="merch-foot">' +
            (item.arUrl
              ? '<a class="ed-link" href="' + item.arUrl + '" target="_blank" rel="noopener">' + t('tryAr') + '</a>'
              : '<button class="ed-link" data-open="' + item.id + '" type="button">' + t('viewDetail') + '</button>') +
            '<button class="btn-pine" data-add="' + item.id + '" type="button">' + t('addToBag') + '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    var vBtns = grid.querySelectorAll('.variant-btn');
    for (var i = 0; i < vBtns.length; i++) {
      vBtns[i].onclick = function () {
        state.variantIdx[this.getAttribute('data-item')] = parseInt(this.getAttribute('data-v'), 10);
        renderMerch();
      };
    }

    var addBtns = grid.querySelectorAll('[data-add]');
    for (var j = 0; j < addBtns.length; j++) {
      addBtns[j].onclick = function () {
        var id = this.getAttribute('data-add');
        addToBag(id, state.variantIdx[id] || 0);
        var btn = this;
        btn.textContent = t('added');
        setTimeout(function () { btn.textContent = t('addToBag'); }, 950);
      };
    }

    var openBtns = grid.querySelectorAll('[data-open]');
    for (var k = 0; k < openBtns.length; k++) {
      openBtns[k].onclick = function () { openProductModal(this.getAttribute('data-open')); };
    }
  }

  function openProductModal(itemId) {
    var item = state.merch.find(function (m) { return m.id === itemId; });
    if (!item) return;
    var isZh = state.lang === 'zh';
    var vIdx = state.variantIdx[item.id] || 0;
    var activeVar = (item.variants && item.variants[vIdx]) || { image: item.image };
    var modal = document.getElementById('product-modal');
    var sheet = document.getElementById('modal-sheet');
    var varHtml = (item.variants && item.variants.length > 1)
      ? '<div class="merch-variants">' + item.variants.map(function (v, idx) {
          return '<button class="variant-btn' + (idx === vIdx ? ' is-active' : '') + '" data-mv="' + idx + '" type="button">' + (isZh ? v.labelZh : v.labelEn) + '</button>';
        }).join('') + '</div>'
      : '';

    sheet.innerHTML =
      '<div class="modal-photo"><img src="' + (activeVar.image || item.image) + '" alt="' + (isZh ? item.nameZh : item.nameEn) + '" /></div>' +
      '<div class="modal-body">' +
        '<div class="drawer-head" style="padding-bottom:10px;"><span class="merch-code">' + item.code + '</span><button id="modal-close-x" class="close-btn" type="button">×</button></div>' +
        '<h3 class="merch-name" style="font-size:1.35rem;cursor:default;">' + (isZh ? item.nameZh : item.nameEn) + '</h3>' +
        '<div class="merch-price" style="font-size:19px;">$' + item.price + ' USD</div>' +
        '<p class="support-desc">' + (isZh ? item.descZh : item.descEn) + '</p>' +
        '<p class="checkout-notice">' + (isZh ? item.specZh : item.specEn) + '</p>' +
        varHtml +
        '<div style="margin-top:auto;display:flex;align-items:center;gap:16px;padding-top:12px;">' +
          '<button id="modal-add-btn" class="btn-pine" type="button">' + t('addToBag') + ' · $' + item.price + '</button>' +
          (item.arUrl ? '<a class="ed-link" href="' + item.arUrl + '" target="_blank" rel="noopener">' + t('tryAr') + '</a>' : '') +
        '</div>' +
      '</div>';

    modal.classList.remove('hidden');
    document.getElementById('modal-close-x').onclick = function () { modal.classList.add('hidden'); };
    var mvBtns = sheet.querySelectorAll('[data-mv]');
    for (var i = 0; i < mvBtns.length; i++) {
      mvBtns[i].onclick = function () {
        state.variantIdx[item.id] = parseInt(this.getAttribute('data-mv'), 10);
        renderMerch();
        openProductModal(item.id);
      };
    }
    document.getElementById('modal-add-btn').onclick = function () {
      addToBag(item.id, state.variantIdx[item.id] || 0);
      modal.classList.add('hidden');
      document.getElementById('bag-overlay').classList.remove('hidden');
    };
  }

  function renderBag() {
    var isZh = state.lang === 'zh';
    var totalQty = 0;
    var totalPrice = 0;
    for (var i = 0; i < state.bag.length; i++) {
      totalQty += state.bag[i].qty;
      totalPrice += state.bag[i].qty * state.bag[i].price;
    }
    document.getElementById('bag-count').textContent = '(' + totalQty + ')';
    document.getElementById('bag-total-num').textContent = '$' + totalPrice;

    var container = document.getElementById('bag-items');
    if (!state.bag.length) {
      container.innerHTML = '<p class="bag-empty">' + t('bagEmpty') + '</p>';
      return;
    }

    container.innerHTML = state.bag.map(function (b) {
      return (
        '<div class="bag-row">' +
          '<img src="' + b.image + '" alt="" />' +
          '<div>' +
            '<p class="bag-row-name">' + (isZh ? b.nameZh : b.nameEn) + '</p>' +
            '<p class="bag-row-var">' + (isZh ? b.varZh : b.varEn) + '</p>' +
            '<div class="bag-row-ctrl">' +
              '<div class="qty-ctrl">' +
                '<button class="qty-btn" data-qty="' + b.key + '" data-d="-1" type="button">−</button>' +
                '<span>' + b.qty + '</span>' +
                '<button class="qty-btn" data-qty="' + b.key + '" data-d="1" type="button">+</button>' +
              '</div>' +
              '<span class="merch-price">$' + (b.qty * b.price) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    var qBtns = container.querySelectorAll('[data-qty]');
    for (var j = 0; j < qBtns.length; j++) {
      qBtns[j].onclick = function () {
        var key = this.getAttribute('data-qty');
        var d = parseInt(this.getAttribute('data-d'), 10);
        for (var k = 0; k < state.bag.length; k++) {
          if (state.bag[k].key === key) {
            state.bag[k].qty += d;
            if (state.bag[k].qty <= 0) state.bag.splice(k, 1);
            break;
          }
        }
        saveBag();
        renderBag();
      };
    }
  }

  function renderAll() {
    applyStaticI18n();
    renderUpcoming();
    renderArchive();
    renderMerch();
    renderBag();
  }

  // Controls
  document.getElementById('lang-btn').onclick = function () {
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    try { localStorage.setItem('pinease_site_lang', state.lang); } catch (e) {}
    renderAll();
  };

  var mobileDrawer = document.getElementById('mobile-drawer');
  document.getElementById('mobile-menu-btn').onclick = function () {
    mobileDrawer.classList.toggle('hidden');
  };
  var drawerLinks = mobileDrawer.querySelectorAll('a');
  for (var d = 0; d < drawerLinks.length; d++) {
    drawerLinks[d].onclick = function () { mobileDrawer.classList.add('hidden'); };
  }

  var bagOverlay = document.getElementById('bag-overlay');
  document.getElementById('bag-open-btn').onclick = function () { bagOverlay.classList.remove('hidden'); };
  document.getElementById('bag-close-btn').onclick = function () { bagOverlay.classList.add('hidden'); };
  bagOverlay.onclick = function (ev) { if (ev.target === bagOverlay) bagOverlay.classList.add('hidden'); };

  var productModal = document.getElementById('product-modal');
  productModal.onclick = function (ev) { if (ev.target === productModal) productModal.classList.add('hidden'); };

  document.getElementById('bag-checkout-btn').onclick = function () {
    if (!state.bag.length) return;
    var isZh = state.lang === 'zh';
    var lines = state.bag.map(function (b) {
      return '- ' + (isZh ? b.nameZh : b.nameEn) + (b.varZh ? ' (' + (isZh ? b.varZh : b.varEn) + ')' : '') + ' × ' + b.qty + ' = $' + (b.qty * b.price);
    });
    var total = state.bag.reduce(function (s, b) { return s + b.qty * b.price; }, 0);
    var subject = encodeURIComponent(isZh ? '青松品牌周边预约下单' : 'PINEASE Brand Merch Inquiry');
    var body = encodeURIComponent(lines.join('\n') + '\n\nTotal: $' + total + ' USD\n');
    window.location.href = 'mailto:info@pinease.us?subject=' + subject + '&body=' + body;
  };

  Promise.all([
    fetch('./data/events.json').then(function (r) { return r.json(); }),
    fetch('./data/merch.json').then(function (r) { return r.json(); }),
  ]).then(function (res) {
    state.events = (res[0].events || []).slice().sort(function (a, b) { return b.number - a.number; });
    state.merch = res[1].items || [];
    state.merchMeta = res[1] || {};
    renderAll();
  });
})();
