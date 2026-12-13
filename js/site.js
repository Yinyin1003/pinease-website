(function () {
  var state = {
    lang: 'zh',
    events: [],
    merch: [],
    merchMeta: {},
    filter: 'all',
    activeIndexId: null,
    variantIdx: {},
    bag: [],
    coasterAngle: 0,
  };

  try {
    state.lang = localStorage.getItem('pinease_site_lang') || 'zh';
    state.bag = JSON.parse(localStorage.getItem('pinease_site_bag') || '[]') || [];
  } catch (e) {}

  var I18N = {
    zh: {
      pageTitle: '青松 PINEASE · 纽约文化与音乐非营利平台',
      navUpcoming: '正在售票',
      navArchive: '往期相聚',
      navShop: '器物志',
      navJoin: '同行',
      bagLabel: '袋',
      coverIssue: '纽约 · 第 024 期 · 2026 冬',
      verticalNote: '青松音乐季 · 纽约',
      coverTitleHtml: '松下相逢，<br />闻声见暖。',
      coverSub: 'Community · Culture · Connection',
      coverEssay: '扎根纽约的 501(c)(3) 非营利文化与现场音乐平台。以室内乐、艺术对谈与节庆游园，将东方的从容底蕴安放进曼哈顿的教堂与剧场，让每一次离线相聚留有余温。',
      coverPrimary: '冬日颂歌 · 正在售票 →',
      coverSecondary: '翻阅二十四场相聚',
      plateSeal: '正在售票',
      coverCaption: '冬日颂歌 · 12月20日 西村圣约翰教堂 · $12 起',
      ch1Label: '正在售票 · 当季音乐会节目单',
      ch2Label: '往期相聚 · 纽约画册',
      archiveTitle: '二十三场已经落幕的夜晚',
      archiveAside: '从卡内基音乐厅旁的沙龙、西村古老教堂的弦乐夜，到哈德逊河畔的中秋与端午游园。每一张底片，都是一次离线相逢的见证。',
      indexTitle: '完整演出编年目录',
      indexHint: '移动光标至任意一场即可显影现场底片，点击阅读完整回顾。',
      readRecap: '阅读图文回顾 →',
      coasterHint: '轻点转动杯垫 · 每次旋转 45°',
      interludeKicker: 'EXHIBITION OBJECT · 实体与数字的交界',
      interludeTitleHtml: '把二十四场纽约相聚，<br />刻进一枚胡桃木杯垫里。',
      interludeDesc: '北美胡桃木外框镶嵌深松绿珐琅与金线雪花松纹。无需下载任何 App，用手机镜头对准杯垫轻轻旋转，二十四场音乐会与游园画册便会在掌间依次翻页。',
      arCameraCta: '打开手机 AR 扫杯垫 →',
      arPreviewCta: '桌面端互动预览 →',
      ch3Label: '器物志 · 青松品牌周边',
      objectsTitle: '留在日常里的松影',
      objectsAside: '以深松绿、温润棉纸与天然原木制作的九件日常器物。不追求喧哗的标志，只愿在翻书、赴约或泡茶的片刻与你相伴。所有净收益全数回馈青松非营利项目。',
      ch4Label: '同行与赞助 · 书末记',
      joinTitleHtml: '在快节奏的纽约，<br />与我们一起守住一间安静的音乐厅。',
      joinLead: '青松由一群热爱音乐、影像、设计与公共文化的志愿者共同维系。如果你也想把真正有温度的艺术现场带给这座城市，欢迎写信告诉我们你的故事。',
      joinEmailCta: '致信 info@pinease.us 加入我们 →',
      supportKicker: 'PATRONAGE · 501(C)(3) TAX-EXEMPT',
      supportTitle: '支持青松非营利使命',
      supportDesc: 'Pinease Association, Inc. 为美国联邦注册 501(c)(3) 非营利组织（EIN 99-3717078）。每一笔免税捐赠都直接用于教堂与剧场租赁、青年音乐家酬劳与低门槛公众票务。',
      donateWays: '捐赠通道',
      donateZeffy: 'Zeffy（零手续费）→',
      followLabel: '关注与联系',
      bagTitle: '所选器物',
      bagSubtotal: '小计',
      bagCheckout: '发送预约清单 · 现场自提或邮寄 →',
      bagEmpty: '袋中尚空，不妨从器物志中挑选一件带走。',
      checkoutPrompt: '当前为官网样品预览；点击结账将生成预约邮件（支持音乐会现场自提或纽约邮寄）。',
      keyArtists: '演奏阵容',
      keyTime: '演出时间',
      keyVenue: '剧场地点',
      keyAdmission: '公众票价',
      onSale: '正在售票',
      detailsLink: '阅读公众号推文 →',
      addShort: '+ 入袋',
      addedShort: '已入袋 ✓',
      addToBag: '收入袋中',
      tryAr: '体验 AR →',
    },
    en: {
      pageTitle: 'PINEASE · New York Cultural & Music Nonprofit',
      navUpcoming: 'Playbill',
      navArchive: 'Archive',
      navShop: 'Objects',
      navJoin: 'Colophon',
      bagLabel: 'Bag',
      coverIssue: 'New York · Issue 024 · Winter 2026',
      verticalNote: 'NEW YORK · 501(C)(3)',
      coverTitleHtml: 'Where music gathers<br />a quiet room in New York.',
      coverSub: '松下相逢 · 闻声见暖',
      coverEssay: 'A New York 501(c)(3) nonprofit cultural and live-music platform placing chamber recitals, salons, and seasonal fairs inside Manhattan sanctuaries and theaters—built for unhurried, in-person connection.',
      coverPrimary: 'Songs of Winter · Tickets →',
      coverSecondary: 'Browse 24 gatherings',
      plateSeal: 'On Sale',
      coverCaption: "Songs of Winter · Dec 20 · Saint John's in the Village · From $12",
      ch1Label: 'On Sale Now · Seasonal Playbill',
      ch2Label: 'Past Gatherings · Archival Monograph',
      archiveTitle: 'Twenty-three evenings, already held',
      archiveAside: 'From intimate chamber recitals in West Village chapels to cultural fairs along the Hudson—each plate records a room that came together offline.',
      indexTitle: 'Complete Chronological Index',
      indexHint: 'Hover any line to surface its archival plate; click to read the full story.',
      readRecap: 'Read archival story →',
      coasterHint: 'Click to turn · 45° per step',
      interludeKicker: 'EXHIBITION OBJECT · PRINT MEETS WEBAR',
      interludeTitleHtml: 'Twenty-four New York evenings,<br />inlaid into one walnut coaster.',
      interludeDesc: 'American walnut framed around deep pine enamel and gold filigree. Point any mobile camera at the coaster—no app needed—and rotate it gently to turn through all 24 gatherings.',
      arCameraCta: 'Launch Mobile AR →',
      arPreviewCta: 'Desktop interactive preview →',
      ch3Label: 'Objects & Editions · Brand Shop',
      objectsTitle: 'Quiet objects for daily rituals',
      objectsAside: 'Nine everyday pieces in deep pine, cotton paper, and solid wood—made to sit quietly beside a score, a teacup, or a paperback. Net proceeds support our 501(c)(3) programs.',
      ch4Label: 'Volunteers & Patronage · Colophon',
      joinTitleHtml: 'Help keep a quiet room<br />for live arts in New York.',
      joinLead: 'Pinease is sustained by volunteers who care deeply about chamber music, visual craft, film, and civic hospitality. Write to us if you would like to shape our next season.',
      joinEmailCta: 'Write to info@pinease.us →',
      supportKicker: 'PATRONAGE · 501(C)(3) TAX-EXEMPT',
      supportTitle: 'Support Our Nonprofit Mission',
      supportDesc: 'Pinease Association, Inc. is a registered US 501(c)(3) nonprofit (EIN 99-3717078). Tax-deductible gifts directly underwrite historic venues, artist honorariums, and accessible ticket pricing.',
      donateWays: 'Ways to Give',
      donateZeffy: 'Zeffy (0% fee) →',
      followLabel: 'Follow & Correspondence',
      bagTitle: 'Selected Objects',
      bagSubtotal: 'Subtotal',
      bagCheckout: 'Draft Reservation · Concert Pickup or Post →',
      bagEmpty: 'Your bag is currently empty.',
      checkoutPrompt: 'Preview storefront — checkout drafts an email reservation for concert pickup or NYC post.',
      keyArtists: 'Performers',
      keyTime: 'Date & Time',
      keyVenue: 'Sanctuary',
      keyAdmission: 'Admission',
      onSale: 'On Sale',
      detailsLink: 'Program Notes →',
      addShort: '+ Add',
      addedShort: 'Added ✓',
      addToBag: 'Add to Bag',
      tryAr: 'Try WebAR →',
    },
  };

  var ROLES = [
    {
      num: '01',
      zh: '摄影摄像与剪辑',
      en: 'Photography & Film',
      descZh: '记录音乐会与沙龙现场光影，沉淀画册级静帧与回顾短片。',
      descEn: 'Capture chamber recitals and salons on stills and motion.',
    },
    {
      num: '02',
      zh: '演出制作与现场统筹',
      en: 'Concert Production',
      descZh: '协助教堂场馆对接、舞台流程、艺术家接待与观众入场体验。',
      descEn: 'Coordinate venues, stage flow, artist hospitality, and front-of-house.',
    },
    {
      num: '03',
      zh: '平面与器物设计',
      en: 'Print & Object Design',
      descZh: '参与海报、节目单、纸本画册、品牌周边与交互网页设计。',
      descEn: 'Shape posters, playbills, brand objects, and editorial web craft.',
    },
    {
      num: '04',
      zh: '双语编辑与社群合作',
      en: 'Editorial & Outreach',
      descZh: '撰写双语乐评、人物专访，维护公众号、Instagram 与城市伙伴。',
      descEn: 'Author bilingual notes, artist interviews, and community partnerships.',
    },
  ];

  var FILTERS = [
    { id: 'all', zh: '全部', en: 'All' },
    { id: 'concert', zh: '音乐会', en: 'Concerts' },
    { id: 'talk', zh: '对谈与沙龙', en: 'Talks & Salons' },
    { id: 'fair', zh: '游园与演出', en: 'Fairs & Comedy' },
  ];

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || key;
  }

  function formatDate(iso, isZh) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return iso || '';
    if (isZh) return m[1] + '.' + m[2] + '.' + m[3];
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[Math.max(0, Math.min(11, parseInt(m[2], 10) - 1))] + ' ' + parseInt(m[3], 10) + ', ' + m[1];
  }

  function formatShortDate(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})/);
    return m ? m[1] + '.' + m[2] : (iso || '');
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
      if (I18N[state.lang][k + 'Html']) {
        nodes[i].innerHTML = I18N[state.lang][k + 'Html'];
      } else if (I18N[state.lang][k]) {
        nodes[i].textContent = I18N[state.lang][k];
      }
    }

    var rolesEl = document.getElementById('roles-list');
    rolesEl.innerHTML = ROLES.map(function (r) {
      return (
        '<div class="role-item">' +
          '<span class="role-num">' + r.num + '</span>' +
          '<div>' +
            '<div class="role-name">' + (isZh ? r.zh : r.en) + '</div>' +
            '<p class="role-desc">' + (isZh ? r.descZh : r.descEn) + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    document.getElementById('shop-disclaimer').textContent = isZh
      ? (state.merchMeta.noteZh || '')
      : (state.merchMeta.noteEn || '');
    document.getElementById('bag-checkout-msg').textContent = t('checkoutPrompt');
  }

  function renderPlaybill() {
    var mount = document.getElementById('playbill-mount');
    var e = state.events.find(function (ev) { return ev.upcoming || ev.ticketUrl; });
    if (!e) return;
    var isZh = state.lang === 'zh';
    var title = isZh ? e.titleZh : e.title;
    var guests = isZh ? e.guestsZh : e.guests;
    var summary = isZh ? e.summaryZh : e.summary;
    var venue = isZh ? e.venueZh : e.venue;
    var price = isZh ? (e.priceZh || '$12 起') : (e.price || '$12 – $18');
    var time = isZh ? (e.timeZh || '') : (e.time || '');
    var ticketCta = isZh ? '购票 · ' + price + ' →' : 'Reserve Tickets · ' + price + ' →';

    mount.innerHTML =
      '<figure class="playbill-poster">' +
        '<img src="' + e.cover + '" alt="' + title + '" />' +
      '</figure>' +
      '<div class="playbill-body">' +
        '<div class="playbill-date-row">' +
          '<span class="playbill-issue"><span class="live-dot"></span>PINEASE' + e.id + ' · ' + t('onSale') + '</span>' +
          '<span class="playbill-date">' + formatDate(e.date, isZh) + '</span>' +
        '</div>' +
        '<h2 class="playbill-title">' + title + '</h2>' +
        '<p class="playbill-summary">' + summary + '</p>' +
        '<div class="playbill-ledger">' +
          '<div class="ledger-row"><span class="ledger-key">' + t('keyArtists') + '</span><span class="ledger-val">' + guests + '</span></div>' +
          '<div class="ledger-row"><span class="ledger-key">' + t('keyTime') + '</span><span class="ledger-val">' + formatDate(e.date, isZh) + (time ? ' · ' + time : '') + '</span></div>' +
          '<div class="ledger-row"><span class="ledger-key">' + t('keyVenue') + '</span><span class="ledger-val">' + venue + '</span></div>' +
          '<div class="ledger-row"><span class="ledger-key">' + t('keyAdmission') + '</span><span class="ledger-val">' + price + '</span></div>' +
        '</div>' +
        '<div class="playbill-actions">' +
          '<a class="btn-vermilion" href="' + e.ticketUrl + '" target="_blank" rel="noopener">' + ticketCta + '</a>' +
          (e.url ? '<a class="ed-link is-cream" href="' + e.url + '" target="_blank" rel="noopener">' + t('detailsLink') + '</a>' : '') +
        '</div>' +
      '</div>';
  }

  function updateStage(e) {
    if (!e) return;
    state.activeIndexId = e.id;
    var isZh = state.lang === 'zh';
    var img = document.getElementById('stage-img');
    img.src = e.cover;
    img.alt = isZh ? (e.titleZh || e.title) : (e.title || e.titleZh);
    img.style.objectPosition = e.coverPos || '50% 50%';
    document.getElementById('stage-num').textContent = 'No. ' + e.id;
    document.getElementById('stage-date').textContent = formatDate(e.date, isZh);
    document.getElementById('stage-title').textContent = isZh ? (e.titleZh || e.title) : (e.title || e.titleZh);
    document.getElementById('stage-summary').textContent = isZh ? (e.summaryZh || e.guestsZh || '') : (e.summary || e.guests || '');
    var link = document.getElementById('stage-link');
    if (e.url) {
      link.href = e.url;
      link.classList.remove('hidden');
    } else {
      link.classList.add('hidden');
    }

    var rows = document.querySelectorAll('.index-row');
    for (var i = 0; i < rows.length; i++) {
      rows[i].classList.toggle('is-active', rows[i].getAttribute('data-eid') === e.id);
    }
  }

  function renderArchive() {
    var isZh = state.lang === 'zh';
    var past = state.events.filter(function (e) { return !(e.upcoming || e.ticketUrl); });

    // 1. Curated 6 Asymmetric Gallery Spreads
    var spreadsEl = document.getElementById('curated-spreads');
    var featured = past.slice(0, 6);
    spreadsEl.innerHTML = featured.map(function (e, idx) {
      var title = isZh ? (e.titleZh || e.title) : (e.title || e.titleZh);
      var guests = isZh ? (e.guestsZh || e.guests) : (e.guests || e.guestsZh);
      var venue = isZh ? (e.venueZh || e.venue) : (e.venue || e.venueZh);
      var pos = e.coverPos || '50% 50%';
      return (
        '<a class="spread-item slot-' + idx + '" href="' + (e.url || '#archive') + '" target="_blank" rel="noopener">' +
          '<div class="spread-frame"><img src="' + e.cover + '" alt="' + title + '" loading="lazy" style="object-position:' + pos + ';" /></div>' +
          '<div class="spread-meta">' +
            '<span class="cap-index">No. ' + e.id + '</span>' +
            '<span class="cap-index">' + formatDate(e.date, isZh) + '</span>' +
          '</div>' +
          '<h3 class="spread-title">' + title + '</h3>' +
          '<p class="spread-sub">' + [guests, venue].filter(Boolean).join(' · ') + '</p>' +
        '</a>'
      );
    }).join('');

    // 2. Filter Tabs
    var tabsEl = document.getElementById('filter-tabs');
    tabsEl.innerHTML = FILTERS.map(function (f) {
      return '<button class="filter-tab' + (state.filter === f.id ? ' is-active' : '') + '" data-filter="' + f.id + '" type="button">' + (isZh ? f.zh : f.en) + '</button>';
    }).join('');
    var btns = tabsEl.querySelectorAll('.filter-tab');
    for (var i = 0; i < btns.length; i++) {
      btns[i].onclick = function () {
        state.filter = this.getAttribute('data-filter');
        state.activeIndexId = null;
        renderArchive();
      };
    }

    // 3. Complete Chronological Index
    var filtered = state.filter === 'all' ? past : past.filter(function (e) { return classifyEvent(e) === state.filter; });
    var rowsEl = document.getElementById('index-rows');
    rowsEl.innerHTML = filtered.map(function (e) {
      var title = isZh ? (e.titleZh || e.title) : (e.title || e.titleZh);
      var guests = isZh ? (e.guestsZh || e.guests || '') : (e.guests || e.guestsZh || '');
      return (
        '<a class="index-row" data-eid="' + e.id + '" href="' + (e.url || '#') + '" target="_blank" rel="noopener">' +
          '<span class="idx-num">' + e.id + '</span>' +
          '<span class="idx-title">' + title + '</span>' +
          '<span class="idx-guests">' + guests + '</span>' +
          '<span class="idx-date">' + formatShortDate(e.date) + '</span>' +
        '</a>'
      );
    }).join('');

    var rowNodes = rowsEl.querySelectorAll('.index-row');
    for (var r = 0; r < rowNodes.length; r++) {
      rowNodes[r].onmouseenter = function () {
        var eid = this.getAttribute('data-eid');
        var found = filtered.find(function (ev) { return ev.id === eid; });
        if (found) updateStage(found);
      };
      rowNodes[r].onfocus = rowNodes[r].onmouseenter;
    }

    var current = filtered.find(function (ev) { return ev.id === state.activeIndexId; }) || filtered[0];
    if (current) updateStage(current);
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

  function renderObjects() {
    var isZh = state.lang === 'zh';
    var gallery = document.getElementById('objects-gallery');
    gallery.innerHTML = state.merch.map(function (item, idx) {
      var vIdx = state.variantIdx[item.id] || 0;
      var activeVar = (item.variants && item.variants[vIdx]) || { image: item.image };
      var name = isZh ? item.nameZh : item.nameEn;
      var spec = isZh ? (item.tagZh || '') : (item.tagEn || '');
      var varHtml = '';
      if (item.variants && item.variants.length > 1) {
        varHtml = '<div class="obj-variants">' + item.variants.map(function (v, vi) {
          return '<button class="var-btn' + (vi === vIdx ? ' is-active' : '') + '" data-item="' + item.id + '" data-v="' + vi + '" type="button">' + (isZh ? v.labelZh : v.labelEn) + '</button>';
        }).join('') + '</div>';
      } else if (spec) {
        varHtml = '<span class="obj-note">' + spec + '</span>';
      }

      return (
        '<article class="obj-item obj-' + idx + '">' +
          '<button class="obj-plate" data-open="' + item.id + '" type="button">' +
            '<img src="' + (activeVar.image || item.image) + '" alt="' + name + '" loading="lazy" />' +
          '</button>' +
          '<div class="obj-label">' +
            '<h3 class="obj-name" data-open="' + item.id + '">' + name + '</h3>' +
            '<span class="obj-price">$' + item.price + '</span>' +
          '</div>' +
          '<div class="obj-subrow">' +
            varHtml +
            '<div class="obj-actions">' +
              (item.arUrl ? '<a class="obj-note" style="text-decoration:none;border-bottom:1px solid var(--rule-strong);" href="' + item.arUrl + '" target="_blank" rel="noopener">' + t('tryAr') + '</a>' : '') +
              '<button class="obj-add-btn" data-add="' + item.id + '" type="button">' + t('addShort') + '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    var vBtns = gallery.querySelectorAll('.var-btn');
    for (var i = 0; i < vBtns.length; i++) {
      vBtns[i].onclick = function () {
        state.variantIdx[this.getAttribute('data-item')] = parseInt(this.getAttribute('data-v'), 10);
        renderObjects();
      };
    }

    var addBtns = gallery.querySelectorAll('[data-add]');
    for (var j = 0; j < addBtns.length; j++) {
      addBtns[j].onclick = function () {
        var id = this.getAttribute('data-add');
        addToBag(id, state.variantIdx[id] || 0);
        var btn = this;
        btn.textContent = t('addedShort');
        btn.classList.add('is-done');
        setTimeout(function () {
          btn.textContent = t('addShort');
          btn.classList.remove('is-done');
        }, 950);
      };
    }

    var openBtns = gallery.querySelectorAll('[data-open]');
    for (var k = 0; k < openBtns.length; k++) {
      openBtns[k].onclick = function () { openObjectModal(this.getAttribute('data-open')); };
    }
  }

  function openObjectModal(itemId) {
    var item = state.merch.find(function (m) { return m.id === itemId; });
    if (!item) return;
    var isZh = state.lang === 'zh';
    var vIdx = state.variantIdx[item.id] || 0;
    var activeVar = (item.variants && item.variants[vIdx]) || { image: item.image };
    var modal = document.getElementById('product-modal');
    var sheet = document.getElementById('modal-sheet');
    var varHtml = (item.variants && item.variants.length > 1)
      ? '<div class="obj-variants" style="margin-top:6px;">' + item.variants.map(function (v, vi) {
          return '<button class="var-btn' + (vi === vIdx ? ' is-active' : '') + '" data-mv="' + vi + '" type="button">' + (isZh ? v.labelZh : v.labelEn) + '</button>';
        }).join('') + '</div>'
      : '';

    sheet.innerHTML =
      '<div class="modal-photo"><img src="' + (activeVar.image || item.image) + '" alt="' + (isZh ? item.nameZh : item.nameEn) + '" /></div>' +
      '<div class="modal-body">' +
        '<div class="drawer-head" style="padding-bottom:10px;"><span class="cap-index">' + item.code + '</span><button id="modal-close-x" class="close-btn" type="button">×</button></div>' +
        '<h3 class="obj-name" style="font-size:1.38rem;cursor:default;">' + (isZh ? item.nameZh : item.nameEn) + '</h3>' +
        '<div class="obj-price" style="font-size:19px;">$' + item.price + ' USD</div>' +
        '<p class="modal-desc">' + (isZh ? item.descZh : item.descEn) + '</p>' +
        '<p class="checkout-notice">' + (isZh ? item.specZh : item.specEn) + '</p>' +
        varHtml +
        '<div style="margin-top:auto;display:flex;align-items:center;gap:20px;padding-top:16px;">' +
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
        renderObjects();
        openObjectModal(item.id);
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
              '<span class="obj-price">$' + (b.qty * b.price) + '</span>' +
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
    renderPlaybill();
    renderArchive();
    renderObjects();
    renderBag();
  }

  // Coaster tactile spin
  var coasterBtn = document.getElementById('coaster-spin-btn');
  coasterBtn.onclick = function () {
    state.coasterAngle += 45;
    coasterBtn.style.transform = 'rotate(' + state.coasterAngle + 'deg)';
  };
  coasterBtn.onmouseenter = function () {
    state.coasterAngle += 18;
    coasterBtn.style.transform = 'rotate(' + state.coasterAngle + 'deg)';
  };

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
    var subject = encodeURIComponent(isZh ? '青松器物志预约清单' : 'PINEASE Objects Reservation');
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
