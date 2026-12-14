(function () {
  var state = {
    lang: 'zh',
    events: [],
    pastFiltered: [],
    merch: [],
    merchMeta: {},
    filter: 'all',
    galleryView: 'corridor', // 'corridor' | 'grid'
    lbIndex: -1,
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
      navArchive: '过往活动',
      navShop: '周边',
      navAbout: '关于青松',
      navJoin: '加入我们',
      navDonate: '捐赠',
      bagLabel: '袋',
      heroKicker: 'NEW YORK · 501(C)(3) NONPROFIT · ISSUE 024',
      heroTitle: '你好，我们是青松。',
      heroSub: '我们在纽约办音乐会、文化对谈和社区活动。',
      heroTicketCta: '冬日颂歌',
      videoPause: '暂停画面',
      videoPlay: '播放画面',
      heroScrollCta: '看过往活动 ↓',
      aboutKicker: '纽约曼哈顿 · 501(c)(3) 非营利机构',
      aboutMission: '青松是一家位于纽约曼哈顿的 501(c)(3) 非营利机构。我们通过文化活动和教育项目，帮助在美华人移民和学生参与文化交流，融入当地社区。',
      aboutPrograms: '我们的教育项目涵盖艺术、音乐、人文、创业和青少年发展。门票收入仅用于支付场地租赁、嘉宾交通等必要开支。',
      aboutFinancials: '查看 IRS 免税认定函 ↗',
      aboutTeam: '认识我们的团队',
      aboutLeadership: '创始团队',
      aboutAdvisors: '顾问委员会',
      aboutVolunteers: '志愿者',
      roleExecutive: '联合创始人、执行总监',
      roleMarketing: '联合创始人、市场总监',
      roleArtistic: '联合创始人、艺术总监',
      roleProgram: '联合创始人、项目总监',
      roleStrategy: '高级战略顾问',
      roleDance: '当代舞蹈顾问',
      roleMusic: '音乐艺术顾问',
      rolePr: '战略公关顾问',
      teamDesign: '设计与创意',
      teamMedia: '摄影与媒体',
      teamEvents: '活动支持',
      aboutOriginal: '查看旧站团队照片与完整介绍 ↗',
      ch1Label: '正在售票 · 当季音乐会节目单',
      ch2Label: '过往活动 · 23 场',
      archiveTitle: '过往活动',
      archiveAside: '共 23 场。左右滑动查看，点击照片可以看大图。',
      viewCorridor: '滑动',
      viewGrid: '网格',
      readRecap: '查看回顾 →',
      coasterHint: '点击旋转，每次 45°',
      interludeKicker: '纪念杯垫',
      interludeTitleHtml: '24 场活动，<br />做进一枚杯垫。',
      interludeDesc: '胡桃木杯垫，中间是松绿色和金色纹样。用手机对着杯垫转一转，就能翻看这 24 场活动，不用下载 App。',
      arCameraCta: '用手机查看 →',
      arPreviewCta: '在电脑上预览 →',
      ch3Label: '周边',
      objectsTitle: '周边',
      objectsAside: '共九件。去掉成本后，销售收入用于支持青松的活动。',
      ch4Label: '加入我们',
      joinTitleHtml: '想做志愿者，<br />直接写邮件给我们。',
      joinLead: '目前需要摄影、现场协调、设计和文案。请发邮件到 info@pinease.us。',
      joinEmailCta: '发邮件加入',
      supportKicker: '501(C)(3) · 捐赠可抵税',
      supportTitle: '捐赠支持青松',
      supportDesc: '青松是美国注册的 501(c)(3) 非营利组织。捐款可以抵税，用于场地、音乐家费用和办活动。EIN 99-3717078。',
      donateWays: '捐赠方式',
      donateZeffy: '用 Zeffy 捐赠',
      donateStripe: 'Stripe',
      donatePaypal: 'PayPal',
      donateNote: '建议用 Zeffy，平台不收手续费。也可以用 Zelle 转到 info@pinease.us。',
      followLabel: '关注',
      bagTitle: '购物袋',
      bagSubtotal: '小计',
      bagCheckout: '发邮件预约',
      bagEmpty: '购物袋是空的。',
      checkoutPrompt: '现在是预览。结账会生成一封预约邮件，可以选择现场自提或寄到纽约。',
      keyArtists: '演奏阵容',
      keyTime: '演出时间',
      keyVenue: '地点',
      keyAdmission: '公众票价',
      onSale: '正在售票',
      detailsLink: '查看推文 →',
      addShort: '+ 加入',
      addedShort: '已加入 ✓',
      addToBag: '加入购物袋',
      tryAr: '体验 AR →',
    },
    en: {
      pageTitle: 'PINEASE · New York Cultural & Music Nonprofit',
      navUpcoming: 'Playbill',
      navArchive: 'Past Events',
      navShop: 'Shop',
      navAbout: 'About Us',
      navJoin: 'Join Us',
      navDonate: 'Donate',
      bagLabel: 'Bag',
      heroKicker: 'NEW YORK · 501(C)(3) NONPROFIT · ISSUE 024',
      heroTitle: 'Hi, we’re Pinease.',
      heroSub: 'We host concerts, cultural talks, and community events in New York.',
      heroTicketCta: 'Songs of Winter',
      videoPause: 'Pause',
      videoPlay: 'Play',
      heroScrollCta: 'See past events ↓',
      aboutKicker: 'Manhattan, New York · 501(c)(3) nonprofit',
      aboutMission: 'Pinease is a 501(c)(3) nonprofit based in Manhattan. Through cultural events and educational programs, we help Chinese immigrants and students in the United States take part in cultural exchange and connect with their local communities.',
      aboutPrograms: 'Our educational programs cover the arts, music, humanities, entrepreneurship, and youth development. Ticket proceeds go solely toward essential costs such as venue rental and guest transportation.',
      aboutFinancials: 'View IRS determination letter ↗',
      aboutTeam: 'Meet the team',
      aboutLeadership: 'Leadership',
      aboutAdvisors: 'Board of Advisors',
      aboutVolunteers: 'Volunteers',
      roleExecutive: 'Co-Founder & Executive Director',
      roleMarketing: 'Co-Founder & Marketing Director',
      roleArtistic: 'Co-Founder & Artistic Director',
      roleProgram: 'Co-Founder & Program Director',
      roleStrategy: 'Senior Strategic Advisor',
      roleDance: 'Dance Advisor · Contemporary',
      roleMusic: 'Artistic Advisor · Music',
      rolePr: 'Strategic Public Relations Advisor',
      teamDesign: 'Design & Creative',
      teamMedia: 'Photography & Media',
      teamEvents: 'Event Support',
      aboutOriginal: 'Team photos & full bios on the original site ↗',
      ch1Label: 'On Sale Now · Seasonal Playbill',
      ch2Label: 'Past Events · 23',
      archiveTitle: 'Past Events',
      archiveAside: '23 events. Scroll sideways, or click a photo to see it larger.',
      viewCorridor: 'Scroll',
      viewGrid: 'Grid',
      readRecap: 'Read more →',
      coasterHint: 'Click to turn · 45° each time',
      interludeKicker: 'Commemorative coaster',
      interludeTitleHtml: '24 events,<br />on one coaster.',
      interludeDesc: 'A walnut coaster with green and gold in the center. Point your phone at it and turn it to browse all 24 events. No app needed.',
      arCameraCta: 'Open on your phone →',
      arPreviewCta: 'Preview on a computer →',
      ch3Label: 'Shop',
      objectsTitle: 'Shop',
      objectsAside: 'Nine items. After costs, sales support Pinease events.',
      ch4Label: 'Join Us',
      joinTitleHtml: 'Want to volunteer?<br />Send us an email.',
      joinLead: 'We need help with photos, event coordination, design, and writing. Email info@pinease.us.',
      joinEmailCta: 'Email us',
      supportKicker: '501(C)(3) · TAX-DEDUCTIBLE',
      supportTitle: 'Donate to Pinease',
      supportDesc: 'Pinease is a registered US 501(c)(3) nonprofit. Gifts are tax-deductible and pay for venues, musicians, and events. EIN 99-3717078.',
      donateWays: 'Ways to give',
      donateZeffy: 'Donate with Zeffy',
      donateStripe: 'Stripe',
      donatePaypal: 'PayPal',
      donateNote: 'Zeffy charges no platform fee. You can also send Zelle to info@pinease.us.',
      followLabel: 'Follow',
      bagTitle: 'Bag',
      bagSubtotal: 'Subtotal',
      bagCheckout: 'Email to reserve',
      bagEmpty: 'Your bag is empty.',
      checkoutPrompt: 'This is a preview. Checkout writes an email so you can pick up at an event or have it mailed in New York.',
      keyArtists: 'Performers',
      keyTime: 'Date & Time',
      keyVenue: 'Venue',
      keyAdmission: 'Admission',
      onSale: 'On Sale',
      detailsLink: 'Read the post →',
      addShort: '+ Add',
      addedShort: 'Added ✓',
      addToBag: 'Add to Bag',
      tryAr: 'Try WebAR →',
    },
  };

  var ROLES = [
    { num: '01', zh: '摄影和剪辑', en: 'Photo & Video', descZh: '拍活动照片和视频，剪回顾短片。', descEn: 'Take event photos and videos, and edit recap clips.' },
    { num: '02', zh: '现场协调', en: 'Event Coordination', descZh: '联系场地，安排舞台、接待和入场。', descEn: 'Coordinate the venue, stage, guest welcome, and check-in.' },
    { num: '03', zh: '设计', en: 'Design', descZh: '做海报、节目单、周边和网页。', descEn: 'Design posters, programs, merchandise, and the website.' },
    { num: '04', zh: '文案和社媒', en: 'Writing & Social', descZh: '写中英文介绍，更新公众号和 Instagram。', descEn: 'Write in Chinese and English, and update WeChat and Instagram.' },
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

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function formatDate(iso, isZh) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return iso || '';
    if (isZh) return m[1] + '.' + m[2] + '.' + m[3];
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[Math.max(0, Math.min(11, parseInt(m[2], 10) - 1))] + ' ' + parseInt(m[3], 10) + ', ' + m[1];
  }

  function getYear(iso) {
    var m = String(iso || '').match(/^(\d{4})/);
    return m ? m[1] : '';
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

  // Header transparent over full-bleed Hero -> cotton paper after scrolling past hero
  var siteHeader = document.getElementById('site-header');
  var heroEl = document.getElementById('hero');
  function syncHeaderTheme() {
    var threshold = Math.max(200, (heroEl ? heroEl.offsetHeight : 600) - 86);
    siteHeader.classList.toggle('is-over-hero', window.scrollY < threshold);
  }
  window.addEventListener('scroll', syncHeaderTheme, { passive: true });
  window.addEventListener('resize', syncHeaderTheme);
  syncHeaderTheme();

  // Video Play/Pause subtle control
  var heroVideo = document.getElementById('hero-video');
  var videoToggleBtn = document.getElementById('video-toggle-btn');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function syncVideoLabel() {
    videoToggleBtn.textContent = heroVideo.paused ? t('videoPlay') : t('videoPause');
  }
  function playHeroVideo() {
    heroVideo.play().catch(syncVideoLabel);
  }
  heroVideo.addEventListener('play', syncVideoLabel);
  heroVideo.addEventListener('pause', syncVideoLabel);
  reduceMotion.addEventListener('change', function (event) {
    if (event.matches) heroVideo.pause();
  });
  videoToggleBtn.onclick = function () {
    if (heroVideo.paused) {
      playHeroVideo();
    } else {
      heroVideo.pause();
    }
  };
  syncVideoLabel();
  if (!reduceMotion.matches) playHeroVideo();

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
    syncVideoLabel();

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
    var ticketCta = isZh ? '购票 · ' + price : 'Reserve Tickets · ' + price;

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
          '<a class="ticket-link" href="' + e.ticketUrl + '" target="_blank" rel="noopener">' +
            '<span class="ticket-copy"><span class="ticket-kicker">' + t('onSale') + '</span><span class="ticket-label">' + ticketCta + '</span></span>' +
            '<span class="ticket-stub" aria-hidden="true"><span class="ticket-arrow">↗</span></span>' +
          '</a>' +
          (e.url ? '<a class="ed-link is-cream" href="' + e.url + '" target="_blank" rel="noopener">' + t('detailsLink') + '</a>' : '') +
        '</div>' +
      '</div>';
  }

  /* =====================================================
     HORIZONTAL CORRIDOR GALLERY + ALIGNED 3-COL GRID + LIGHTBOX
     ===================================================== */
  var trackEl = document.getElementById('corridor-track');
  var progressFill = document.getElementById('hud-progress-fill');
  var hudCounter = document.getElementById('hud-counter');
  var didDrag = false;

  function syncCorridorHud() {
    var total = state.pastFiltered.length;
    if (!total) return;
    var maxScroll = Math.max(1, trackEl.scrollWidth - trackEl.clientWidth);
    var ratio = Math.max(0, Math.min(1, trackEl.scrollLeft / maxScroll));
    progressFill.style.width = Math.max(8, Math.round(ratio * 100)) + '%';

    // Determine leftmost visible slide index
    var slides = trackEl.querySelectorAll('.corridor-slide');
    var activeIdx = 0;
    var trackLeft = trackEl.getBoundingClientRect().left;
    var bestDist = Infinity;
    for (var i = 0; i < slides.length; i++) {
      var dist = Math.abs(slides[i].getBoundingClientRect().left - trackLeft - 32);
      if (dist < bestDist) {
        bestDist = dist;
        activeIdx = i;
      }
    }
    hudCounter.textContent = pad2(activeIdx + 1) + ' / ' + pad2(total);

    var activeYear = getYear(state.pastFiltered[activeIdx] && state.pastFiltered[activeIdx].date);
    var yBtns = document.querySelectorAll('.year-btn');
    for (var y = 0; y < yBtns.length; y++) {
      yBtns[y].classList.toggle('is-active', yBtns[y].getAttribute('data-year') === activeYear);
    }
  }

  trackEl.addEventListener('scroll', syncCorridorHud, { passive: true });

  // Pointer drag scrolling on corridor
  var isDown = false;
  var startX = 0;
  var startScrollLeft = 0;
  trackEl.addEventListener('mousedown', function (ev) {
    isDown = true;
    didDrag = false;
    startX = ev.pageX;
    startScrollLeft = trackEl.scrollLeft;
    trackEl.classList.add('is-dragging');
  });
  window.addEventListener('mousemove', function (ev) {
    if (!isDown) return;
    var dx = ev.pageX - startX;
    if (Math.abs(dx) > 5) didDrag = true;
    trackEl.scrollLeft = startScrollLeft - dx * 1.15;
  });
  window.addEventListener('mouseup', function () {
    if (!isDown) return;
    isDown = false;
    trackEl.classList.remove('is-dragging');
  });

  // Turn a vertical wheel into sideways movement while the row still has room.
  document.getElementById('corridor-shell').addEventListener('wheel', function (ev) {
    if (state.galleryView !== 'corridor' || ev.ctrlKey) return;
    if (Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) return;
    var maxScroll = trackEl.scrollWidth - trackEl.clientWidth;
    if (maxScroll <= 1) return;
    var delta = ev.deltaY;
    if (ev.deltaMode === 1) delta *= 16;
    else if (ev.deltaMode === 2) delta *= trackEl.clientWidth;
    var atStart = trackEl.scrollLeft <= 1 && delta < 0;
    var atEnd = trackEl.scrollLeft >= maxScroll - 1 && delta > 0;
    if (atStart || atEnd) return;
    ev.preventDefault();
    trackEl.scrollLeft += delta;
  }, { passive: false });

  document.getElementById('corridor-prev').onclick = function () {
    trackEl.scrollBy({ left: -Math.min(trackEl.clientWidth * 0.72, 760), behavior: 'smooth' });
  };
  document.getElementById('corridor-next').onclick = function () {
    trackEl.scrollBy({ left: Math.min(trackEl.clientWidth * 0.72, 760), behavior: 'smooth' });
  };

  function renderGallery() {
    var isZh = state.lang === 'zh';
    var past = state.events.filter(function (e) { return !(e.upcoming || e.ticketUrl); });
    state.pastFiltered = state.filter === 'all'
      ? past
      : past.filter(function (e) { return classifyEvent(e) === state.filter; });

    // Filter tabs
    var tabsEl = document.getElementById('filter-tabs');
    tabsEl.innerHTML = FILTERS.map(function (f) {
      return '<button class="filter-tab' + (state.filter === f.id ? ' is-active' : '') + '" data-filter="' + f.id + '" type="button">' + (isZh ? f.zh : f.en) + '</button>';
    }).join('');
    var fBtns = tabsEl.querySelectorAll('.filter-tab');
    for (var i = 0; i < fBtns.length; i++) {
      fBtns[i].onclick = function () {
        state.filter = this.getAttribute('data-filter');
        renderGallery();
        trackEl.scrollTo({ left: 0, behavior: 'smooth' });
      };
    }

    // View toggle state
    var isCorridor = state.galleryView === 'corridor';
    document.getElementById('corridor-shell').classList.toggle('hidden', !isCorridor);
    document.getElementById('grid-shell').classList.toggle('hidden', isCorridor);
    document.getElementById('view-corridor-btn').classList.toggle('is-active', isCorridor);
    document.getElementById('view-grid-btn').classList.toggle('is-active', !isCorridor);

    function cardMarkup(e, idx, cls) {
      var title = isZh ? (e.titleZh || e.title) : (e.title || e.titleZh);
      var guests = isZh ? (e.guestsZh || e.guests || '') : (e.guests || e.guestsZh || '');
      var venue = isZh ? (e.venueZh || e.venue || '') : (e.venue || e.venueZh || '');
      var pos = e.coverPos || '50% 50%';
      return (
        '<button class="' + cls + '" data-lb="' + idx + '" data-year="' + getYear(e.date) + '" type="button">' +
          '<div class="plate-box"><img src="' + e.cover + '" alt="' + title + '" loading="lazy" style="object-position:' + pos + ';" /></div>' +
          '<div class="plate-meta">' +
            '<span class="cap-index">No. ' + e.id + '</span>' +
            '<span class="cap-index">' + formatDate(e.date, isZh) + '</span>' +
          '</div>' +
          '<h3 class="plate-title">' + title + '</h3>' +
          '<p class="plate-sub">' + [guests, venue].filter(Boolean).join(' · ') + '</p>' +
        '</button>'
      );
    }

    // Render Corridor
    trackEl.innerHTML = state.pastFiltered.map(function (e, idx) {
      return cardMarkup(e, idx, 'corridor-slide');
    }).join('');

    // Render Strictly Aligned 3-Column Grid
    var alignedGrid = document.getElementById('aligned-archive-grid');
    alignedGrid.innerHTML = state.pastFiltered.map(function (e, idx) {
      return cardMarkup(e, idx, 'grid-card');
    }).join('');

    // Year jump buttons
    var yearsAvailable = {};
    state.pastFiltered.forEach(function (e) { yearsAvailable[getYear(e.date)] = true; });
    var yBtns = document.querySelectorAll('.year-btn');
    for (var y = 0; y < yBtns.length; y++) {
      var yr = yBtns[y].getAttribute('data-year');
      yBtns[y].hidden = !yearsAvailable[yr];
      yBtns[y].onclick = function () {
        var targetYr = this.getAttribute('data-year');
        var targetSlide = trackEl.querySelector('.corridor-slide[data-year="' + targetYr + '"]');
        if (targetSlide) {
          var pad = parseFloat(getComputedStyle(trackEl).paddingLeft) || 32;
          trackEl.scrollTo({ left: Math.max(0, targetSlide.offsetLeft - pad), behavior: 'smooth' });
        }
      };
    }

    // Bind lightbox openers
    var openers = document.querySelectorAll('[data-lb]');
    for (var o = 0; o < openers.length; o++) {
      openers[o].onclick = function () {
        if (didDrag) { didDrag = false; return; }
        openLightbox(parseInt(this.getAttribute('data-lb'), 10));
      };
    }

    syncCorridorHud();
  }

  document.getElementById('view-corridor-btn').onclick = function () {
    state.galleryView = 'corridor';
    renderGallery();
  };
  document.getElementById('view-grid-btn').onclick = function () {
    state.galleryView = 'grid';
    renderGallery();
  };

  // Curatorial Lightbox
  var lbEl = document.getElementById('lightbox');
  function openLightbox(index) {
    if (!state.pastFiltered.length) return;
    state.lbIndex = (index + state.pastFiltered.length) % state.pastFiltered.length;
    var e = state.pastFiltered[state.lbIndex];
    var isZh = state.lang === 'zh';
    var title = isZh ? (e.titleZh || e.title) : (e.title || e.titleZh);
    var img = document.getElementById('lb-img');
    img.src = e.cover;
    img.alt = title;
    img.style.objectPosition = e.coverPos || '50% 50%';
    document.getElementById('lb-counter').textContent = pad2(state.lbIndex + 1) + ' / ' + pad2(state.pastFiltered.length);
    document.getElementById('lb-issue').textContent = 'PINEASE' + e.id;
    document.getElementById('lb-date').textContent = formatDate(e.date, isZh);
    document.getElementById('lb-title').textContent = title;
    document.getElementById('lb-guests').textContent = isZh ? (e.guestsZh || e.guests || '') : (e.guests || e.guestsZh || '');
    document.getElementById('lb-summary').textContent = isZh ? (e.summaryZh || '') : (e.summary || '');
    document.getElementById('lb-venue').textContent = isZh ? (e.venueZh || e.venue || '') : (e.venue || e.venueZh || '');
    var link = document.getElementById('lb-link');
    if (e.url) {
      link.href = e.url;
      link.classList.remove('hidden');
    } else {
      link.classList.add('hidden');
    }
    lbEl.classList.remove('hidden');
  }

  function closeLightbox() {
    lbEl.classList.add('hidden');
    state.lbIndex = -1;
  }

  document.getElementById('lb-close').onclick = closeLightbox;
  document.getElementById('lb-prev').onclick = function () { openLightbox(state.lbIndex - 1); };
  document.getElementById('lb-next').onclick = function () { openLightbox(state.lbIndex + 1); };
  lbEl.onclick = function (ev) { if (ev.target === lbEl) closeLightbox(); };

  window.addEventListener('keydown', function (ev) {
    if (lbEl.classList.contains('hidden')) return;
    if (ev.key === 'Escape') closeLightbox();
    if (ev.key === 'ArrowLeft') openLightbox(state.lbIndex - 1);
    if (ev.key === 'ArrowRight') openLightbox(state.lbIndex + 1);
  });

  /* =====================================================
     STRICTLY ALIGNED 3x3 BRAND OBJECTS SHOP + BAG
     ===================================================== */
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
    var grid = document.getElementById('objects-grid');
    grid.innerHTML = state.merch.map(function (item) {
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
        '<article class="obj-item">' +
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

    var vBtns = grid.querySelectorAll('.var-btn');
    for (var i = 0; i < vBtns.length; i++) {
      vBtns[i].onclick = function () {
        state.variantIdx[this.getAttribute('data-item')] = parseInt(this.getAttribute('data-v'), 10);
        renderObjects();
      };
    }

    var addBtns = grid.querySelectorAll('[data-add]');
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

    var openBtns = grid.querySelectorAll('[data-open]');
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
    renderGallery();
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
    var subject = encodeURIComponent(isZh ? '青松周边预约' : 'Pinease shop reservation');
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
