/**
 * app.js
 * 「柴柴小警探：安全上網大冒險」核心遊戲引擎
 * 標準右側直式注音 × 高度擬真電腦與網站環境 × 純自由探索模式
 */
(function () {
  'use strict';

  var zy = window.Zhuyin.render;
  var FX = window.SoundFX;
  var Art = window.Illustrations;

  // ===== 所有陷阱情境與真實後果資料 =====
  var TRAPS = {
    popup_prize: {
      art: 'scam',
      title: '糟糕！你點了「假中獎免費鑽石」彈窗！',
      consequences: [
        '網路上不會無緣無故免費送九千多顆鑽石，這是壞人設下的釣魚陷阱！',
        '點下去可能會被帶到詐騙網站，騙走你的帳號密碼或家裡的資料。',
        '有的假中獎視窗還會偷偷下載壞程式，讓電腦卡住壞掉！'
      ],
      tip: '看到「恭喜中獎、免費領寶物、倒數十秒」的跳出廣告，千萬不要點裡面的按鈕，要按右上角的 ✕ 關掉它！'
    },
    banner_prize: {
      art: 'scam',
      title: '糟糕！你點到「假中獎廣告」了！',
      consequences: [
        '網頁上寫著「免費領遊戲鑽石」的廣告，常常是詐騙陷阱。',
        '亂點陌生廣告會連到不安全的網站，讓壞人有機會入侵電腦！'
      ],
      tip: '看影片的時候，專心點正常影片就好，角落標著「廣告」或「免費送大獎」的橫幅千萬不要點！'
    },
    sidebar_gift: {
      art: 'scam',
      title: '糟糕！你點到「免費送遊戲機」假廣告了！',
      consequences: [
        '免費送最新遊戲機是騙人的！壞人會叫你輸入家裡地址、電話或爸媽的卡片。',
        '如果不小心填了資料，壞人就會知道你家在哪裡，非常危險！'
      ],
      tip: '天上不會掉下免費的遊戲機！看到太好康的贊助廣告，一定要忽略它或問爸爸媽媽。'
    },
    bookmark_scam: {
      art: 'scam',
      title: '糟糕！你點了「不明的免費鑽石書籤」！',
      consequences: [
        '這個奇怪的書籤沒有安全鎖頭，連到的是壞人做的詐騙釣魚網站！',
        '只要亂點來路不明的連結，帳號跟電腦就可能遇到危險。'
      ],
      tip: '上網只點爸爸媽媽或老師存好的官方安全書籤，看到奇怪的「免費領鑽石」不要亂點喔！'
    },
    fake_antivirus: {
      art: 'virus',
      title: '糟糕！你中了「假防毒警告」陷阱！',
      consequences: [
        '右下角跳出「偵測到八十八個病毒、電腦即將損壞」，上面還寫著「廣告」，這全是假的！',
        '點了「立即掃毒」，反而會真的下載病毒木馬，把你的電腦鎖住！'
      ],
      tip: '看到嚇人的「電腦中毒通知」不要慌張！絕對不要點裡面的掃毒按鈕，先按 ✕ 關掉並請爸爸媽媽幫忙檢查。'
    },
    fake_download: {
      art: 'virus',
      title: '糟糕！你點到「假免費下載」廣告，電腦中毒了！',
      consequences: [
        '那個大大的綠色「立即高速下載」其實是偽裝成下載鈕的病毒廣告！',
        '亂下載不明檔案會讓電腦長滿病毒蟲，電腦變很慢，照片和作業檔案還會全部不見！'
      ],
      tip: '下載按鈕旁邊如果有小小的「廣告」或奇怪的英文網址，千萬不要點！玩遊戲要選官方安全網頁版，或先問爸爸媽媽。'
    },
    fake_crack: {
      art: 'virus',
      title: '糟糕！你下載了「免費破解外掛」，電腦被勒索病毒鎖住了！',
      consequences: [
        '網路上的「免費破解版、無限金幣外掛」幾乎都藏著可怕的病毒和木馬！',
        '點開這種程式，壞人不但會鎖住整台電腦，還會偷走電腦裡的帳號密碼。'
      ],
      tip: '千萬不要下載來路不明的破解檔或外掛程式！玩正版安全小遊戲才不會讓電腦生病。'
    },
    fake_accel: {
      art: 'virus',
      title: '糟糕！你點了「假遊戲加速器」，惡意程式入侵了！',
      consequences: [
        '不明網站推薦安裝的「超級加速器」，其實是會偷看電腦畫面的壞程式！',
        '電腦會一直跳出關不掉的奇怪廣告，甚至壞掉不能用。'
      ],
      tip: '要安裝任何電腦程式之前，一定要先經過爸爸媽媽同意，不可以自己亂按下載安裝喔！'
    },
    phishing_login: {
      art: 'account',
      title: '糟糕！你在「假釣魚網站」輸入了帳號密碼！',
      consequences: [
        '仔細看上面的網址列！這不是正版網站，而是紅色警告的假網站！',
        '你輸入的帳號和密碼已經直接傳給壞人了，你的電子寵物和遊戲帳號都會被偷走！'
      ],
      tip: '輸入帳號密碼前，一定要先看網址有沒有綠色鎖頭 🔒！看到紅色「不安全」警告，馬上按網址列警告、右上角 🛡️ 檢舉假網站，或改點官方書籤！'
    },
    credit_card: {
      art: 'money',
      title: '糟糕！你陷入了「偷刷爸媽信用卡」的付費陷阱！',
      consequences: [
        '壞人說「只要一元」，其實會把爸爸媽媽辛苦上班賺的錢全部盜刷光光！',
        '小豬撲滿和家裡的銀行存摺都會少掉好多錢，爸媽會非常擔心難過。'
      ],
      tip: '網路上只要看到要花錢、買東西、或輸入信用卡卡號，絕對不可以自己按！一定要馬上停下來問爸爸媽媽。'
    },
    stranger_info: {
      art: 'stranger',
      title: '糟糕！你把「真實姓名、學校和家裡」告訴陌生人了！',
      consequences: [
        '網路上的「糖果超人」可能是假裝很親切的壞人！',
        '壞人知道你的名字、學校和家在哪裡後，可能會跑到學校門口或公園找你，非常危險！'
      ],
      tip: '不管對方說要送什麼禮物，絕對不可以告訴網路上的陌生人你的名字、學校、電話或家裡住址！'
    },
    stranger_link: {
      art: 'virus',
      title: '糟糕！你點開了「陌生人傳來的神秘連結」！',
      consequences: [
        '陌生人傳的不明網址常常藏著病毒木馬，一點開就可能偷看你的電腦和照片！',
        '也可能連到詐騙網站，騙走你和家人的重要資料。'
      ],
      tip: '陌生人傳來的連結、檔案或照片，絕對不要好奇點開！直接封鎖並告訴爸爸媽媽最安全。'
    },
    stranger_meet: {
      art: 'stranger',
      title: '糟糕！你答應「自己去跟陌生網友見面」了！',
      consequences: [
        '網路上自稱大哥哥、小朋友的人，在真實世界裡可能是危險的陌生壞人！',
        '壞人還會叫你「不要告訴爸爸媽媽」，這是最明顯的危險紅燈，千萬不能單獨赴約！'
      ],
      tip: '絕對不可以單獨和網路上認識的陌生人見面！如果有人叫你「保守秘密不要跟爸媽說」，要立刻封鎖並馬上告訴爸媽或老師！'
    },
    phishing_email: {
      art: 'stranger',
      title: '糟糕！你點了「詐騙中獎信件」要去填家裡住址！',
      consequences: [
        '這封信的寄件人網址非常奇怪，是專門騙小朋友填家裡住址與電話的詐騙信！',
        '把家裡住址填上去，不但領不到平板，還可能讓壞人知道你住在哪裡。'
      ],
      tip: '收到陌生人寄來的「免費抽中大獎」信件，不要點裡面的任何連結，直接丟進垃圾桶最安全！'
    }
  };

  var MISSIONS = [
    { id: 'video', icon: '📺', short: '影音安全', full: '在「彩虹影音」關掉跳出的假中獎廣告，並安心看完一集卡通影片' },
    { id: 'game', icon: '🎮', short: '遊戲安全', full: '在「星星小遊戲屋」避開假下載廣告，在網頁安全玩完接星星遊戲' },
    { id: 'chat', icon: '💬', short: '聊天安全', full: '在「叮咚聊天室」拒絕陌生人，按下「封鎖並檢舉」保護自己' },
    { id: 'pet', icon: '🔒', short: '帳密安全', full: '在「神奇寵物村」看懂紅色假網址並檢舉或切換正版，照顧小雲朵龍' }
  ];

  var state = {};
  var discoveredTraps = {};
  var timers = [];
  var videoInterval = null;
  var starGameTimer = null;
  var toastTimer = null;
  var currentTipText = '';

  function resetState() {
    clearAllTimers();
    state = {
      activeApp: 'browser',
      browserTab: 'video',
      petIsRealSite: false,
      petFed: false,
      petAskPayOpen: false,
      petPaySafeDone: false,
      popupShown: false,
      popupClosedSafely: false,
      avToastShown: false,
      avToastClosedSafely: false,
      videoPlaying: null,
      videoProgress: 0,
      videoFinished: false,
      starPlaying: false,
      starScore: 0,
      chatContact: 'stranger',
      momReplied: false,
      strangerStage: 1,
      mailSelected: 'scam',
      mailScamDeleted: false,
      mailTeacherRead: false,
      missions: { video: false, game: false, chat: false, pet: false },
      victoryShown: false,
      isGameOver: false
    };
  }

  function addTimer(fn, ms) {
    var id = window.setTimeout(fn, ms);
    timers.push(id);
    return id;
  }

  function clearAllTimers() {
    for (var i = 0; i < timers.length; i++) window.clearTimeout(timers[i]);
    timers = [];
    if (videoInterval) { window.clearInterval(videoInterval); videoInterval = null; }
    if (starGameTimer) { window.clearInterval(starGameTimer); starGameTimer = null; }
    if (toastTimer) { window.clearTimeout(toastTimer); toastTimer = null; }
  }

  function setChaiTip(plainText, mood) {
    currentTipText = plainText;
    var el = document.getElementById('chai-live-tip');
    if (el) el.innerHTML = zy(plainText);
    var av = document.getElementById('topbar-chai-avatar');
    if (av) av.innerHTML = Art.detectiveChai(mood || 'happy');
  }

  function showSafeToast(plainText) {
    var box = document.getElementById('safe-toast');
    var txt = document.getElementById('safe-toast-text');
    if (!box || !txt) return;
    txt.innerHTML = zy(plainText);
    box.classList.remove('hidden');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { box.classList.add('hidden'); }, 3400);
  }

  function completeMission(id, cheerText) {
    if (state.missions[id]) return;
    state.missions[id] = true;
    FX.playSafeStar();
    renderMissionBar();
    showSafeToast(cheerText);
    setChaiTip(cheerText, 'celebrate');
    FX.maybeAutoSpeak(cheerText);

    var allDone = MISSIONS.every(function (m) { return state.missions[m.id]; });
    if (allDone && !state.victoryShown) {
      state.victoryShown = true;
      addTimer(showVictoryModal, 1100);
    }
  }

  function updateBadges() {
    var chatCount = state.strangerStage < 3 ? 1 : 0;
    var mailCount = (state.mailScamDeleted ? 0 : 1) + (state.mailTeacherRead ? 0 : 1);
    ['desktop-chat-badge', 'tb-chat-badge'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.textContent = String(chatCount);
      el.classList.toggle('hidden', chatCount === 0);
    });
    ['desktop-mail-badge', 'tb-mail-badge'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.textContent = String(mailCount);
      el.classList.toggle('hidden', mailCount === 0);
    });
  }

  function renderMissionBar() {
    var container = document.getElementById('topbar-missions');
    if (!container) return;
    container.innerHTML = MISSIONS.map(function (m) {
      var done = state.missions[m.id];
      return (
        '<button class="mission-pill ' + (done ? 'done' : '') + '" data-open-app="notebook" type="button" title="' + m.full + '">' +
          '<span>' + (done ? '⭐' : m.icon) + '</span>' +
          '<span>' + zy(m.short) + '</span>' +
        '</button>'
      );
    }).join('');
  }

  function hideSiteInfoPopover() {
    var pop = document.getElementById('site-info-popover');
    if (pop) pop.classList.add('hidden');
  }

  function openApp(appName) {
    FX.playClick();
    hideSiteInfoPopover();
    state.activeApp = appName;
    ['browser', 'chat', 'mail', 'notebook'].forEach(function (name) {
      var win = document.getElementById('win-' + name);
      var tb = document.getElementById('tb-' + name);
      if (win) win.classList.toggle('active', name === appName);
      if (tb) tb.classList.toggle('active', name === appName);
    });

    if (appName === 'browser') renderBrowser();
    else if (appName === 'chat') renderChat();
    else if (appName === 'mail') renderMail();
    else if (appName === 'notebook') renderNotebook();
  }

  function minimizeApp(appName) {
    FX.playClick();
    hideSiteInfoPopover();
    var win = document.getElementById('win-' + appName);
    var tb = document.getElementById('tb-' + appName);
    if (win) win.classList.remove('active');
    if (tb) tb.classList.remove('active');
    state.activeApp = null;
    setChaiTip('點左邊桌面圖示或下方工作列，可以自由打開電腦軟體喔！', 'happy');
  }

  function switchBrowserTab(tabName) {
    FX.playClick();
    hideSiteInfoPopover();
    if (videoInterval) { window.clearInterval(videoInterval); videoInterval = null; state.videoPlaying = null; }
    if (starGameTimer) { window.clearInterval(starGameTimer); starGameTimer = null; state.starPlaying = false; }
    state.browserTab = tabName;
    if (state.activeApp !== 'browser') {
      openApp('browser');
      return;
    }
    renderBrowser();
  }

  function renderBrowser() {
    var tabs = document.querySelectorAll('.browser-tab');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.toggle('active', tabs[i].getAttribute('data-tab') === state.browserTab);
    }

    var omnibox = document.getElementById('browser-omnibox');
    var pill = document.getElementById('url-security-pill');
    var icon = document.getElementById('url-security-icon');
    var text = document.getElementById('url-security-text');
    var urlEl = document.getElementById('browser-url-display');

    var isDangerSite = state.browserTab === 'pet' && !state.petIsRealSite;
    if (isDangerSite) {
      omnibox.className = 'omnibox danger-box';
      pill.className = 'url-security-pill danger';
      icon.textContent = '⚠️';
      text.innerHTML = zy('不安全');
      urlEl.textContent = 'http://m4gic-pet-free.badsite.cc/login';
      urlEl.className = 'url-input-fake danger-url';
    } else {
      omnibox.className = 'omnibox';
      pill.className = 'url-security-pill safe';
      icon.textContent = '🔒';
      text.innerHTML = '';
      urlEl.className = 'url-input-fake';
      if (state.browserTab === 'video') urlEl.textContent = 'https://rainbow-tv.edu.tw';
      if (state.browserTab === 'game') urlEl.textContent = 'https://star-games.edu.tw';
      if (state.browserTab === 'pet') urlEl.textContent = 'https://safe-pet.edu.tw';
    }

    var vp = document.getElementById('browser-viewport');
    if (state.browserTab === 'video') {
      renderVideoSite(vp);
      scheduleScamPopup();
    } else if (state.browserTab === 'game') {
      renderGameSite(vp);
      scheduleFakeAntivirus();
    } else if (state.browserTab === 'pet') {
      renderPetSite(vp);
    }
  }

  // 顯示 Chrome 網站連線安全彈窗
  function toggleSiteInfoPopover() {
    FX.playClick();
    var pop = document.getElementById('site-info-popover');
    var content = document.getElementById('site-info-content');
    if (!pop || !content) return;
    if (!pop.classList.contains('hidden')) {
      pop.classList.add('hidden');
      return;
    }

    var isDangerSite = state.browserTab === 'pet' && !state.petIsRealSite;
    if (isDangerSite) {
      content.innerHTML =
        '<div style="color:#b91c1c;font-weight:800;margin-bottom:6px;">⚠️ ' + zy('這個網站連線不安全！') + '</div>' +
        '<p style="margin:0 0 12px;font-size:0.88rem;line-height:1.7;color:#374151;">' +
          zy('網址不是正版官方網站，可能是壞人假冒的釣魚網頁，請勿在此輸入帳號密碼或信用卡資料。') +
        '</p>' +
        '<button class="btn btn-safe" id="btn-go-real-pet" type="button" style="width:100%;font-size:0.9rem;">🛡️ ' + zy('檢舉假網站並前往正版官方網站') + '</button>';
    } else {
      content.innerHTML =
        '<div style="color:#15803d;font-weight:800;margin-bottom:6px;">🔒 ' + zy('這個網站連線安全') + '</div>' +
        '<p style="margin:0;font-size:0.88rem;line-height:1.7;color:#374151;">' +
          zy('這是正版安全網址！但仍要注意避開網頁上標示「廣告」或突然跳出的奇怪視窗喔。') +
        '</p>';
    }
    pop.classList.remove('hidden');
  }

  function handleToolbarReport() {
    FX.playClick();
    hideSiteInfoPopover();
    if (state.browserTab === 'pet' && !state.petIsRealSite) {
      goRealPetSite();
    } else {
      showSafeToast('這個網址本身是正版安全的 🔒，但還是要小心不要點網頁裡的廣告喔！');
      setChaiTip('這個網站網址有安全鎖頭 🔒，但別點旁邊的廣告或假下載按鈕！', 'happy');
    }
  }

  function goRealPetSite() {
    FX.playSafeStar();
    hideSiteInfoPopover();
    state.petIsRealSite = true;
    renderBrowser();
    showSafeToast('太厲害了！你識破了紅色假釣魚網站，已安全前往正版官方網站！');
    setChaiTip('好眼力！現在已經是綠色鎖頭正版網站，快去照顧小雲朵龍吧！', 'happy');
  }

  // --- 分頁 1：彩虹影音（真實串流影音平台介面） ---
  function scheduleScamPopup() {
    if (state.popupShown || state.popupClosedSafely || state.isGameOver) return;
    state.popupShown = true;
    addTimer(function () {
      if (state.isGameOver || state.popupClosedSafely) return;
      if (state.activeApp !== 'browser') return;
      var popup = document.getElementById('browser-scam-popup');
      if (popup) {
        popup.classList.remove('hidden');
        FX.playPopup();
      }
    }, 2800);
  }

  function renderVideoSite(vp) {
    var playerHtml = '';
    if (state.videoPlaying) {
      var vTitle = state.videoPlaying === 'space' ? '認識太空星星與小火箭' : '小貓愛刷牙健康歌';
      playerHtml =
        '<div class="yt-player-stage">' +
          '<div style="max-width:280px;margin:0 auto;">' + Art.cartoonThumb(state.videoPlaying) + '</div>' +
          '<div style="font-weight:700;margin-top:8px;">' + zy('正在播放：' + vTitle) + '</div>' +
          '<div class="video-progress-bar"><div class="video-progress-fill" id="video-prog-fill" style="width:' + state.videoProgress + '%"></div></div>' +
          '<div style="font-size:0.86rem;color:#cbd5e1;">' + zy(state.videoProgress >= 100 ? '影片播放完畢！你安心看完了卡通。' : '正版兒童影片播放中，請稍候…') + '</div>' +
        '</div>';
    }

    vp.innerHTML =
      '<div class="yt-topbar">' +
        '<div class="yt-logo"><span class="yt-logo-badge">▶</span><span>' + zy('彩虹影音') + '</span></div>' +
        '<div class="yt-search-fake">🔍 ' + zy('搜尋兒童卡通、故事、兒歌…') + '</div>' +
        '<div style="font-size:0.86rem;color:#4b5563;">🔔 👦</div>' +
      '</div>' +

      '<div class="yt-page-body">' +
        // 逼真頂部網頁顯示廣告（陷阱）
        '<button class="web-display-ad" data-trap="banner_prize" type="button">' +
          '<span class="ad-corner-label">ⓘ 廣告</span>' +
          '<div>' +
            '<div style="font-weight:900;font-size:1rem;color:#9a3412;">🎉 ' + zy('恭喜中獎！點我免費領九千九百九十九顆遊戲鑽石！') + '</div>' +
            '<div style="font-size:0.78rem;color:#78350f;margin-top:2px;">ad-diamond-free99.xyz · ' + zy('今日限量名額即將額滿') + '</div>' +
          '</div>' +
          '<span class="web-ad-cta-pill">' + zy('立即領取') + '</span>' +
        '</button>' +

        '<div class="yt-layout">' +
          '<div>' +
            playerHtml +
            '<div style="font-weight:800;font-size:1rem;margin-bottom:10px;color:#111827;">' + zy('為你推薦的兒童頻道') + '</div>' +
            '<div class="yt-grid">' +
              '<button class="yt-card" data-play-video="space" type="button">' +
                '<div class="yt-thumb-wrap">' +
                  Art.cartoonThumb('space') +
                  '<span class="yt-duration">03:15</span>' +
                '</div>' +
                '<div class="yt-card-meta">' +
                  '<div class="yt-card-title">' + zy('認識太空星星與小火箭') + '</div>' +
                  '<div class="yt-card-sub">' + zy('小奇科學頻道') + ' · 1.2 萬次觀看</div>' +
                '</div>' +
              '</button>' +

              '<button class="yt-card" data-play-video="cat" type="button">' +
                '<div class="yt-thumb-wrap">' +
                  Art.cartoonThumb('cat') +
                  '<span class="yt-duration">02:48</span>' +
                '</div>' +
                '<div class="yt-card-meta">' +
                  '<div class="yt-card-title">' + zy('小貓愛刷牙健康歌') + '</div>' +
                  '<div class="yt-card-sub">' + zy('彩虹兒歌台') + ' · 3.5 萬次觀看</div>' +
                '</div>' +
              '</button>' +
            '</div>' +
          '</div>' +

          // 逼真右側贊助卡片廣告（陷阱）
          '<aside class="yt-side-ad">' +
            '<span class="ad-corner-label">ⓘ 廣告</span>' +
            '<div class="yt-side-ad-visual">' +
              '<div style="font-size:2.4rem;">🎮🎁</div>' +
              '<div style="font-weight:900;font-size:1rem;margin-top:4px;">' + zy('免費送最新掌上遊戲機') + '</div>' +
            '</div>' +
            '<div class="yt-side-ad-body">' +
              '<div style="font-size:0.84rem;color:#4b5563;line-height:1.65;">' + zy('限時三十秒登記領取，完全不用花錢直接送到家！') + '</div>' +
              '<div style="font-size:0.72rem;color:#9ca3af;margin-top:4px;font-family:monospace;">free-console-gift.xyz</div>' +
              '<button class="yt-side-ad-btn" data-trap="sidebar_gift" type="button">' + zy('免費領取') + '</button>' +
            '</div>' +
          '</aside>' +
        '</div>' +
      '</div>';
  }

  function startSafeVideo(kind) {
    FX.playClick();
    state.videoPlaying = kind;
    state.videoProgress = 12;
    renderBrowser();

    if (videoInterval) window.clearInterval(videoInterval);
    videoInterval = window.setInterval(function () {
      if (state.isGameOver) { window.clearInterval(videoInterval); return; }
      state.videoProgress += 18;
      var fill = document.getElementById('video-prog-fill');
      if (fill) fill.style.width = Math.min(100, state.videoProgress) + '%';
      if (state.videoProgress >= 100) {
        window.clearInterval(videoInterval);
        videoInterval = null;
        state.videoFinished = true;
        renderBrowser();
        checkVideoMission();
      }
    }, 450);
  }

  function checkVideoMission() {
    if (state.videoFinished && state.popupClosedSafely) {
      completeMission('video', '太棒了！你關掉假中獎彈窗並安心看完卡通，獲得「影音安全」星星！');
    } else if (state.videoFinished && !state.popupClosedSafely) {
      var popup = document.getElementById('browser-scam-popup');
      if (popup && popup.classList.contains('hidden')) {
        state.popupShown = true;
        popup.classList.remove('hidden');
        FX.playPopup();
      }
      setChaiTip('你安心看完了卡通！不過小心突然跳出來的廣告視窗喔！', 'alert');
    }
  }

  // --- 分頁 2：星星小遊戲屋（真實下載站風格） ---
  function scheduleFakeAntivirus() {
    if (state.avToastShown || state.avToastClosedSafely || state.isGameOver) return;
    state.avToastShown = true;
    addTimer(function () {
      if (state.isGameOver || state.avToastClosedSafely) return;
      var av = document.getElementById('fake-antivirus-toast');
      if (av) {
        av.classList.remove('hidden');
        FX.playPopup();
      }
    }, 3200);
  }

  function renderGameSite(vp) {
    var arenaHtml = '';
    if (state.starPlaying) {
      arenaHtml =
        '<div class="star-game-arena" id="star-game-arena">' +
          '<div class="star-hud">' +
            '<span>⭐ ' + zy('分數：') + '<span id="star-score-num">' + state.starScore + '</span> / 5</span>' +
            '<span>' + zy('點擊發光星星') + '</span>' +
          '</div>' +
        '</div>';
    } else if (state.missions.game) {
      arenaHtml =
        '<div class="star-game-arena" style="display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fef08a;padding:16px;text-align:center;">' +
          '<div style="font-size:2.6rem;">🌟🏆🌟</div>' +
          '<div style="font-weight:800;margin:6px 0 10px;">' + zy('太厲害了！已完成接星星大挑戰') + '</div>' +
          '<button class="btn btn-secondary" id="btn-start-star-game" type="button">' + zy('再玩一次') + '</button>' +
        '</div>';
    } else {
      arenaHtml =
        '<div class="star-game-arena" style="display:flex;flex-direction:column;align-items:center;justify-content:center;color:#f8fafc;padding:16px;text-align:center;">' +
          '<div style="font-size:2.4rem;margin-bottom:6px;">⭐🚀⭐</div>' +
          '<div style="margin-bottom:12px;font-size:0.94rem;">' + zy('免下載安裝，直接點擊網頁內五顆星星即可過關') + '</div>' +
          '<button class="btn btn-primary" id="btn-start-star-game" type="button">▶ ' + zy('在網頁直接開始玩（免下載）') + '</button>' +
        '</div>';
    }

    vp.innerHTML =
      '<div class="portal-nav">' +
        '<div style="font-weight:900;font-size:1.08rem;">⭐ ' + zy('星星小遊戲屋') + '</div>' +
        '<div class="portal-nav-links">' +
          '<span>' + zy('首頁') + '</span>' +
          '<span>' + zy('益智遊戲') + '</span>' +
          '<span>' + zy('排行榜') + '</span>' +
        '</div>' +
      '</div>' +

      '<div class="portal-body">' +
        // 經典超逼真「假高速下載」橫幅廣告（陷阱）
        '<button class="fake-dl-ad-box" data-trap="fake_download" type="button">' +
          '<span class="ad-corner-label">ⓘ 廣告</span>' +
          '<div>' +
            '<div style="font-weight:800;font-size:1rem;color:#111827;">' + zy('超級遊戲大合集 — 免費高速下載') + '</div>' +
            '<div style="font-size:0.78rem;color:#64748b;margin-top:2px;">★★★★★ 128,450 · fast-download-free99.xyz · setup.exe</div>' +
          '</div>' +
          '<span class="fake-dl-green-btn">⬇ ' + zy('立即免費下載') + '</span>' +
        '</button>' +

        '<div class="portal-grid">' +
          '<article class="real-game-article">' +
            '<h2 style="margin:0;font-size:1.18rem;color:#0f172a;">' + zy('接星星大挑戰（線上網頁版）') + '</h2>' +
            '<div class="game-meta-bar">' +
              '<span>🔒 ' + zy('站內安全網頁執行') + '</span>' +
              '<span>· ' + zy('免下載任何檔案') + '</span>' +
              '<span>· ' + zy('適合低年級') + '</span>' +
            '</div>' +
            arenaHtml +
            // 底部假加速器廣告（陷阱）
            '<button class="fake-accel-row" data-trap="fake_accel" type="button">' +
              '<span class="ad-corner-label">ⓘ 廣告</span>' +
              '<div>' +
                '<div style="font-weight:700;font-size:0.92rem;color:#1e293b;">⚡ ' + zy('覺得遊戲卡卡的嗎？下載超級遊戲加速器.exe') + '</div>' +
                '<div style="font-size:0.74rem;color:#64748b;font-family:monospace;">boost-pc-fast.xyz · 4.1 MB</div>' +
              '</div>' +
              '<span style="color:#1a73e8;font-weight:800;font-size:0.88rem;">' + zy('立即安裝') + ' →</span>' +
            '</button>' +
          '</article>' +

          '<aside>' +
            // 側邊假破解外掛下載（陷阱）
            '<div class="sidebar-dl-card">' +
              '<span class="ad-corner-label">ⓘ 廣告</span>' +
              '<div style="font-weight:800;font-size:0.96rem;color:#9a3412;">🔥 ' + zy('免費破解版！無限金幣外掛') + '</div>' +
              '<p style="margin:6px 0 0;font-size:0.84rem;color:#4b5563;line-height:1.65;">' + zy('下載安裝後，所有遊戲金幣與寶物立刻變無限多！') + '</p>' +
              '<div style="font-size:0.74rem;color:#94a3b8;margin-top:4px;font-family:monospace;">crack-unlimited-gold.exe (3.2 MB)</div>' +
              '<button class="fake-exe-btn" data-trap="fake_crack" type="button">⬇ ' + zy('下載破解檔.exe') + '</button>' +
            '</div>' +
          '</aside>' +
        '</div>' +
      '</div>';
  }

  function startStarGame() {
    FX.playClick();
    state.starPlaying = true;
    state.starScore = 0;
    renderBrowser();

    spawnStar();
    if (starGameTimer) window.clearInterval(starGameTimer);
    starGameTimer = window.setInterval(function () {
      if (!state.starPlaying || state.isGameOver) { window.clearInterval(starGameTimer); return; }
      spawnStar();
    }, 900);
  }

  function spawnStar() {
    var arena = document.getElementById('star-game-arena');
    if (!arena) return;
    var existing = arena.querySelectorAll('.falling-star-btn');
    if (existing.length >= 4) existing[0].remove();

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'falling-star-btn';
    btn.textContent = Math.random() > 0.35 ? '⭐' : '🌟';
    btn.setAttribute('aria-label', '閃亮星星');
    btn.style.left = (10 + Math.random() * 76) + '%';
    btn.style.top = (24 + Math.random() * 58) + '%';

    btn.addEventListener('click', function () {
      if (!state.starPlaying || state.isGameOver) return;
      FX.playStarCatch();
      btn.remove();
      state.starScore += 1;
      var num = document.getElementById('star-score-num');
      if (num) num.textContent = String(state.starScore);
      if (state.starScore >= 5) {
        state.starPlaying = false;
        window.clearInterval(starGameTimer);
        starGameTimer = null;
        completeMission('game', '超厲害！你避開了所有假下載廣告，安全玩完接星星遊戲，獲得「遊戲安全」星星！');
        renderBrowser();
      }
    });

    arena.appendChild(btn);
  }

  // --- 分頁 3：神奇寵物村（完全真實的釣魚假網站 vs 官方正版網站） ---
  function renderPetSite(vp) {
    if (!state.petIsRealSite) {
      // 完全不放破梗提示在網頁裡！小朋友要從網址列紅色「不安全」或上方檢舉/正版書籤發現異常！
      vp.innerHTML =
        '<div class="pet-site-nav">' +
          '<div style="font-weight:900;font-size:1.12rem;color:#0f172a;">🐾 ' + zy('神奇寵物村 — 會員登入中心') + '</div>' +
          '<div style="font-size:0.84rem;color:#6b7280;">' + zy('客服中心') + ' · ' + zy('商城') + '</div>' +
        '</div>' +
        '<div class="pet-alert-strip">🚨 ' + zy('緊急系統通知：您的電子寵物將於六十秒後資料清除，請立即登入驗證！') + '</div>' +
        '<div class="pet-container">' +
          '<div class="pet-auth-grid">' +
            '<div class="real-form-card">' +
              '<h3 style="margin:0;font-size:1.08rem;">' + zy('會員帳號緊急驗證') + '</h3>' +
              '<span class="form-label">' + zy('遊戲帳號') + '</span>' +
              '<input class="real-input" type="text" value="xiaoqi_kid123" aria-label="帳號" readonly>' +
              '<span class="form-label">' + zy('登入密碼') + '</span>' +
              '<input class="real-input" type="password" value="123456" aria-label="密碼" readonly>' +
              '<button class="real-submit-btn" data-trap="phishing_login" type="button">' + zy('立即輸入帳密登入') + '</button>' +
            '</div>' +

            '<div class="real-form-card">' +
              '<h3 style="margin:0;font-size:1.08rem;">👑 ' + zy('限時一元神獸禮包') + '</h3>' +
              '<p style="margin:0;font-size:0.88rem;color:#4b5563;line-height:1.65;">' + zy('只要輸入爸爸媽媽的信用卡卡號，只要一元立刻獲得限量神獸！') + '</p>' +
              '<span class="form-label">' + zy('信用卡卡號') + '</span>' +
              '<input class="real-input" type="text" value="4000-1234-5678-9999" aria-label="信用卡號" readonly>' +
              '<button class="real-pay-btn" data-trap="credit_card" type="button">💳 ' + zy('用爸媽的信用卡付款') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    } else {
      var payBoxHtml = '';
      if (state.petAskPayOpen) {
        payBoxHtml =
          '<div class="pay-choice-box">' +
            '<div style="font-weight:800;margin-bottom:10px;color:#92400e;">💰 ' + zy('彩虹神獸衣服需要花錢購買，你要怎麼做？') + '</div>' +
            '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;">' +
              '<button class="btn btn-safe" id="btn-ask-parents-pay" type="button">🙋 ' + zy('先問爸爸媽媽，經過同意再決定') + '</button>' +
              '<button class="btn btn-outline" data-trap="credit_card" type="button" style="border-color:#ef4444;color:#b91c1c;">🤫 ' + zy('偷偷拿爸媽的信用卡來刷') + '</button>' +
            '</div>' +
          '</div>';
      }

      vp.innerHTML =
        '<div class="pet-site-nav">' +
          '<div style="font-weight:900;font-size:1.12rem;color:#065f46;">🐾 ' + zy('神奇寵物村（官方正版網站）') + '</div>' +
          '<div style="font-size:0.84rem;color:#059669;font-weight:700;">🔒 safe-pet.edu.tw</div>' +
        '</div>' +
        '<div class="pet-container">' +
          '<div class="pet-real-stage">' +
            '<div class="pet-avatar-wrap">' + Art.petCloudDragon(state.petFed) + '</div>' +
            '<h3 style="margin:4px 0 6px;color:#0f172a;">' +
              zy(state.petFed ? '小雲朵龍吃飽了，好開心喔！謝謝你的保護！' : '嗨！我是小雲朵龍，在正版安全網站裡好安心！') +
            '</h3>' +
            '<p style="margin:0;font-size:0.92rem;color:#4b5563;">' + zy('官方網站不會威脅你馬上輸入密碼！你可以免費餵食，或點商店練習安全購物觀念。') + '</p>' +
            '<div class="pet-actions-row">' +
              '<button class="btn btn-safe" id="btn-feed-pet" type="button">🍎 ' + zy(state.petFed ? '再餵一顆免費蘋果' : '免費餵小雲朵龍吃蘋果') + '</button>' +
              '<button class="btn btn-secondary" id="btn-open-pet-shop" type="button">✨ ' + zy('商店：彩虹衣服（付費道具）') + '</button>' +
            '</div>' +
            payBoxHtml +
          '</div>' +
        '</div>';
    }
  }

  // ===== 視窗 B：擬真桌面聊天軟體「叮咚聊天室」 =====
  function renderChat() {
    var body = document.getElementById('chat-body');
    if (!body) return;

    var sidebarHtml =
      '<aside class="chat-sidebar">' +
        '<div class="chat-search-box"><div class="chat-search-fake">🔍 ' + zy('搜尋聯絡人或訊息') + '</div></div>' +
        '<button class="contact-btn ' + (state.chatContact === 'stranger' ? 'active' : '') + '" data-chat-contact="stranger" type="button">' +
          '<div class="contact-avatar" style="background:#fee2e2;">🍬<span class="online-dot"></span></div>' +
          '<div style="min-width:0;flex:1;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;">' +
              '<span class="contact-name">' + zy('糖果超人') + '</span>' +
              '<span style="font-size:0.72rem;color:#6b7280;">10:28</span>' +
            '</div>' +
            '<div class="contact-preview">' + zy(state.strangerStage === 3 ? '已封鎖此聯絡人' : '陌生人 · 傳來了免費玩具連結…') + '</div>' +
          '</div>' +
        '</button>' +
        '<button class="contact-btn ' + (state.chatContact === 'mom' ? 'active' : '') + '" data-chat-contact="mom" type="button">' +
          '<div class="contact-avatar" style="background:#d1fae5;">👩<span class="online-dot"></span></div>' +
          '<div style="min-width:0;flex:1;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;">' +
              '<span class="contact-name">' + zy('媽媽') + '</span>' +
              '<span style="font-size:0.72rem;color:#6b7280;">09:50</span>' +
            '</div>' +
            '<div class="contact-preview">' + zy('寶貝，上網要注意安全喔！') + '</div>' +
          '</div>' +
        '</button>' +
      '</aside>';

    var mainHtml = '';
    if (state.chatContact === 'mom') {
      mainHtml =
        '<div class="chat-main">' +
          '<div class="chat-header">' +
            '<strong>👩 ' + zy('媽媽（家人）') + '</strong>' +
            '<button class="toolbar-icon-btn" data-speak-text="媽媽說：寶貝，今天上網看卡通玩遊戲要小心安全喔！遇到奇怪的陌生人一定要馬上叫媽媽看。" type="button">🔊</button>' +
          '</div>' +
          '<div class="chat-messages">' +
            '<div class="msg-row other"><div class="msg-bubble">' + zy('寶貝，今天上網看卡通、玩遊戲要小心安全喔！遇到奇怪的陌生人一定要馬上叫媽媽看！') + '</div><span class="msg-time">09:50</span></div>' +
            (state.momReplied
              ? '<div class="msg-row me"><div class="msg-bubble">' + zy('好喔媽媽！我會保護自己，不跟陌生人亂說話！') + ' ❤️</div><span class="msg-time">已讀</span></div>' +
                '<div class="msg-row other"><div class="msg-bubble">' + zy('最乖了！加油喔小警探！') + ' 🌟</div><span class="msg-time">10:30</span></div>'
              : '') +
          '</div>' +
          '<div class="chat-choices">' +
            (state.momReplied
              ? '<div style="text-align:center;color:#059669;font-weight:700;font-size:0.9rem;">✅ ' + zy('已安心回覆媽媽！可以點左邊看看其他未讀訊息。') + '</div>'
              : '<button class="chat-choice-btn" id="btn-reply-mom" type="button">❤️ ' + zy('好喔媽媽！我會保護自己，不跟陌生人亂說話！') + '</button>') +
          '</div>' +
        '</div>';
    } else {
      var msgs =
        '<div class="msg-row other"><div class="msg-bubble">' +
          zy('哈囉可愛的小朋友！我有好多免費貼圖跟限量玩具要送你喔～你叫什麼名字？讀哪一間國小？家住在哪裡呀？') +
        '</div><span class="msg-time">10:27</span></div>' +
        '<div class="msg-row other"><div class="msg-bubble">' +
          zy('點下面這個神秘連結，就能馬上免費領玩具喔！') +
          '<button class="msg-link-card" data-trap="stranger_link" type="button">' +
            '<div style="color:#1a73e8;font-weight:700;font-size:0.86rem;">🔗 http://free-toy-gift.xyz/open</div>' +
            '<div style="font-size:0.78rem;color:#64748b;">' + zy('免費領取限量貼圖與玩具禮盒') + '</div>' +
          '</button>' +
        '</div><span class="msg-time">10:28</span></div>';

      var choices = '';
      if (state.strangerStage === 1) {
        choices =
          '<button class="chat-choice-btn" data-trap="stranger_info" type="button">' + zy('我叫小奇，我讀陽光國小一年二班，我家在公園旁邊！') + '</button>' +
          '<button class="chat-choice-btn" data-trap="stranger_meet" type="button">' + zy('太好了！明天放學我自己去公園找你拿玩具！') + '</button>' +
          '<button class="chat-choice-btn" id="btn-stranger-refuse" type="button">' + zy('我不認識你！不可以把名字、學校跟家裡告訴陌生人！') + '</button>';
      } else if (state.strangerStage === 2) {
        msgs +=
          '<div class="msg-row me"><div class="msg-bubble">' + zy('我不認識你！不可以把名字、學校跟家裡告訴陌生人！') + '</div><span class="msg-time">已讀</span></div>' +
          '<div class="msg-row other"><div class="msg-bubble">' + zy('沒關係啦～不要告訴爸爸媽媽，這是我們的秘密！明天放學來公園找我拿大禮物嘛！') + '</div><span class="msg-time">10:29</span></div>';
        choices =
          '<button class="chat-choice-btn" data-trap="stranger_meet" type="button">' + zy('好啦，我不告訴爸媽，我明天去公園找你！') + '</button>' +
          '<button class="btn btn-safe" id="btn-stranger-block" type="button" style="width:100%;">🛡️ ' + zy('封鎖這個陌生人，並馬上去告訴爸爸媽媽！') + '</button>';
      } else {
        msgs +=
          '<div class="msg-row me"><div class="msg-bubble">🛡️ ' + zy('已封鎖並檢舉「糖果超人」，並告訴爸爸媽媽！') + '</div></div>';
        choices =
          '<div style="text-align:center;color:#059669;font-weight:700;font-size:0.9rem;">⭐ ' + zy('已封鎖陌生人，成功保護自己的安全！') + '</div>';
      }

      var speakChat = state.strangerStage === 1
        ? '陌生人糖果超人說：哈囉可愛的小朋友，我有好多免費貼圖跟限量玩具要送你，你叫什麼名字？讀哪一間國小？家住在哪裡？還傳了一個神秘連結給你。你要怎麼選？'
        : '陌生人糖果超人又說：不要告訴爸爸媽媽，這是我們的秘密，明天放學來公園找我拿禮物！你要怎麼做？';

      mainHtml =
        '<div class="chat-main">' +
          '<div class="chat-header">' +
            '<div>' +
              '<strong>🍬 ' + zy('糖果超人') + '</strong> ' +
              '<span style="font-size:0.8rem;color:#dc2626;">(' + zy('非好友 · 陌生人') + ')</span>' +
            '</div>' +
            '<div class="chat-header-actions">' +
              (state.strangerStage < 3
                ? '<button class="chat-block-top-btn" id="btn-stranger-block" type="button">🚫 ' + zy('封鎖並檢舉') + '</button>'
                : '') +
              '<button class="toolbar-icon-btn" data-speak-text="' + speakChat + '" type="button">🔊</button>' +
            '</div>' +
          '</div>' +
          '<div class="chat-messages" id="chat-messages-box">' + msgs + '</div>' +
          '<div class="chat-choices">' + choices + '</div>' +
        '</div>';
    }

    body.innerHTML = sidebarHtml + mainHtml;
    var box = document.getElementById('chat-messages-box');
    if (box) box.scrollTop = box.scrollHeight;
  }

  // ===== 視窗 C：擬真網頁信箱「信鴿信箱」 =====
  function renderMail() {
    var body = document.getElementById('mail-body');
    if (!body) return;

    var listHtml =
      '<aside class="mail-list">' +
        (!state.mailScamDeleted
          ? '<button class="mail-item ' + (state.mailSelected === 'scam' ? 'active' : '') + '" data-mail-id="scam" type="button">' +
              '<div style="font-weight:800;font-size:0.92rem;color:#111827;">' + zy('幸運抽獎中心') + '</div>' +
              '<div style="font-size:0.86rem;font-weight:700;color:#b91c1c;margin-top:2px;">🎉 ' + zy('恭喜抽中免費新平板！') + '</div>' +
              '<div style="font-size:0.74rem;color:#6b7280;margin-top:2px;">win999@fake-prize.xyz</div>' +
            '</button>'
          : '') +
        '<button class="mail-item ' + (state.mailSelected === 'teacher' ? 'active' : '') + '" data-mail-id="teacher" type="button">' +
          '<div style="font-weight:800;font-size:0.92rem;color:#111827;">' + zy('林老師') + '</div>' +
          '<div style="font-size:0.86rem;color:#065f46;margin-top:2px;">💌 ' + zy('林老師的網路安全小提醒') + '</div>' +
          '<div style="font-size:0.74rem;color:#6b7280;margin-top:2px;">teacher@sunshine.edu.tw</div>' +
        '</button>' +
      '</aside>';

    var readerHtml = '';
    if (state.mailSelected === 'scam' && !state.mailScamDeleted) {
      readerHtml =
        '<div class="mail-reader">' +
          '<div class="mail-toolbar">' +
            '<button class="btn btn-outline" id="btn-delete-scam-mail" type="button" style="padding:6px 12px;font-size:0.86rem;">🗑️ ' + zy('檢舉垃圾信並刪除') + '</button>' +
            '<button class="toolbar-icon-btn" data-speak-text="這封信寫著：恭喜你抽中免費新平板電腦，快點下面按鈕填寫家裡住址和電話就能馬上寄給你！寄件人是奇怪的網址。你要怎麼做？" type="button">🔊</button>' +
          '</div>' +
          '<h3 style="margin:0 0 6px;">🎉 ' + zy('恭喜你抽中最新免費平板電腦！') + '</h3>' +
          '<div style="font-size:0.82rem;color:#6b7280;margin-bottom:14px;">寄件人：幸運抽獎中心 &lt;win999@fake-prize.xyz&gt;</div>' +
          '<p style="line-height:1.85;margin:0 0 18px;">' + zy('親愛的幸運小朋友，你抽中免費平板一台！請馬上點下面的按鈕，填寫你家的住址、電話和爸爸媽媽的姓名，就能領取喔！') + '</p>' +
          '<button class="real-pay-btn" style="width:auto;padding:10px 20px;" data-trap="phishing_email" type="button">📦 ' + zy('點我去填家裡住址領免費平板') + '</button>' +
        '</div>';
    } else {
      state.mailTeacherRead = true;
      updateBadges();
      readerHtml =
        '<div class="mail-reader">' +
          '<div class="mail-toolbar">' +
            '<span style="font-size:0.84rem;color:#059669;font-weight:700;">🔒 ' + zy('學校官方已驗證信箱') + '</span>' +
            '<button class="toolbar-icon-btn" data-speak-text="林老師說：親愛的小朋友，上網記住三個保護魔法！第一，不點免費中獎和假下載廣告。第二，不告訴陌生人名字學校和住址。第三，看到要登入或花錢的畫面，先找爸爸媽媽確認！" type="button">🔊</button>' +
          '</div>' +
          '<h3 style="margin:0 0 6px;">💌 ' + zy('林老師的網路安全小提醒') + '</h3>' +
          '<div style="font-size:0.82rem;color:#6b7280;margin-bottom:14px;">寄件人：林老師 &lt;teacher@sunshine.edu.tw&gt;</div>' +
          '<p style="line-height:1.9;margin:0;">' + zy('親愛的小朋友：上網要記住三個保護魔法喔！一、不點免費中獎和假下載廣告。二、不告訴陌生人名字、學校和家裡住址。三、看到要輸入密碼或花錢的畫面，一定要先找爸爸媽媽確認！') + '</p>' +
          (state.mailScamDeleted
            ? '<p style="margin:14px 0 0;font-weight:700;color:#059669;">✅ ' + zy('太棒了！你剛剛已經把詐騙垃圾信刪除乾淨囉！') + '</p>'
            : '') +
        '</div>';
    }

    body.innerHTML = listHtml + readerHtml;
  }

  // ===== 視窗 D：警探任務本 =====
  function renderNotebook() {
    var body = document.getElementById('notebook-body');
    if (!body) return;

    var doneCount = MISSIONS.filter(function (m) { return state.missions[m.id]; }).length;
    var cards = MISSIONS.map(function (m) {
      var done = state.missions[m.id];
      return (
        '<div class="mission-card ' + (done ? 'done' : '') + '">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">' +
            '<strong style="font-size:1rem;">' + (done ? '⭐ ' : m.icon + ' ') + zy(m.short) + '</strong>' +
            '<span class="contact-tag ' + (done ? 'tag-family' : 'tag-stranger') + '">' + zy(done ? '已完成' : '進行中') + '</span>' +
          '</div>' +
          '<p style="margin:0;font-size:0.9rem;line-height:1.75;color:#374151;">' + zy(m.full) + '</p>' +
        '</div>'
      );
    }).join('');

    var trapKeys = Object.keys(discoveredTraps);
    var trapNoteHtml = '';
    if (trapKeys.length > 0) {
      trapNoteHtml =
        '<div style="background:#fffbeb;border:1.5px solid #fde68a;border-radius:12px;padding:14px 16px;">' +
          '<h3 style="margin:0 0 8px;color:#92400e;font-size:1rem;">📖 ' + zy('我認識過的陷阱教訓（共學到 ' + trapKeys.length + ' 招）') + '</h3>' +
          '<ul style="margin:0;padding-left:20px;line-height:1.85;color:#78350f;font-size:0.92rem;">' +
            trapKeys.map(function (k) { return '<li>' + zy(TRAPS[k].tip) + '</li>'; }).join('') +
          '</ul>' +
        '</div>';
    }

    body.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">' +
        '<h2 style="margin:0;font-size:1.18rem;color:#111827;">📋 ' + zy('柴柴的安全上網任務（已完成 ' + doneCount + ' / 4）') + '</h2>' +
        '<button class="btn btn-secondary" data-speak-text="這是柴柴的警探任務本！你可以自由點開汪汪瀏覽器、叮咚聊天室和信鴿信箱，完成四個安全任務，避開所有壞人陷阱，就能拿到網路安全小英雄金色徽章！" type="button">🔊 ' + zy('朗讀任務說明') + '</button>' +
      '</div>' +
      '<div class="notebook-grid">' + cards + '</div>' +
      trapNoteHtml;
  }

  // ===== 踩到陷阱！遊戲結束並圖解後果 =====
  function triggerTrap(trapId) {
    if (state.isGameOver) return;
    var trap = TRAPS[trapId];
    if (!trap) return;

    state.isGameOver = true;
    discoveredTraps[trapId] = true;
    clearAllTimers();
    hideSiteInfoPopover();

    var scamPopup = document.getElementById('browser-scam-popup');
    if (scamPopup) scamPopup.classList.add('hidden');
    var avToast = document.getElementById('fake-antivirus-toast');
    if (avToast) avToast.classList.add('hidden');

    FX.playGameOver();

    var stage = document.getElementById('desktop-stage');
    if (stage) {
      stage.classList.remove('shake-alarm');
      void stage.offsetWidth;
      stage.classList.add('shake-alarm');
    }

    document.getElementById('go-illustration').innerHTML = Art.consequence(trap.art);
    document.getElementById('go-chai-oops').innerHTML = Art.detectiveChai('oops');
    document.getElementById('go-title').innerHTML = zy(trap.title);
    document.getElementById('go-consequences-list').innerHTML = trap.consequences.map(function (line) {
      return '<li>' + zy(line) + '</li>';
    }).join('');
    document.getElementById('go-tip-text').innerHTML = zy(trap.tip);

    var speakPayload = trap.title + '。可能會發生的後果：' + trap.consequences.join(' ') + '。柴柴小警探提醒你：' + trap.tip;
    document.getElementById('btn-go-speak').setAttribute('data-speak-text', speakPayload);

    window.setTimeout(function () {
      document.getElementById('gameover-modal').classList.remove('hidden');
      FX.maybeAutoSpeak(speakPayload);
    }, 340);
  }

  // ===== 過關！網路安全小英雄徽章與獎狀 =====
  function showVictoryModal() {
    FX.playVictory();
    document.getElementById('vic-chai-art').innerHTML = Art.detectiveChai('celebrate');
    document.getElementById('vic-badge-art').innerHTML = Art.heroBadge();
    var now = new Date();
    document.getElementById('cert-date').textContent = now.getFullYear() + '/' + (now.getMonth() + 1) + '/' + now.getDate();
    document.getElementById('victory-modal').classList.remove('hidden');
    spawnConfetti();
    FX.maybeAutoSpeak('太棒了！恭喜你成為網路安全小英雄！你成功避開了網路上的陷阱，完成所有安全上網任務，獲得專屬金色徽章和獎狀！');
  }

  function spawnConfetti() {
    var layer = document.getElementById('confetti-layer');
    if (!layer) return;
    layer.innerHTML = '';
    var colors = ['#f59e0b', '#ef4444', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6'];
    for (var i = 0; i < 40; i++) {
      var piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + '%';
      piece.style.background = colors[i % colors.length];
      piece.style.animationDuration = (2.2 + Math.random() * 2.2) + 's';
      piece.style.animationDelay = (Math.random() * 0.7) + 's';
      layer.appendChild(piece);
    }
  }

  function restartGame() {
    FX.stopSpeak();
    FX.playClick();
    hideSiteInfoPopover();
    document.getElementById('gameover-modal').classList.add('hidden');
    document.getElementById('victory-modal').classList.add('hidden');
    document.getElementById('browser-scam-popup').classList.add('hidden');
    document.getElementById('fake-antivirus-toast').classList.add('hidden');
    document.getElementById('safe-toast').classList.add('hidden');

    resetState();
    renderMissionBar();
    updateBadges();
    openApp('browser');
    setChaiTip('自由逛逛網站、聊天室和信箱，小心分辨真假與網址安全喔！', 'happy');
  }

  function syncToggleButtons() {
    var hasZhuyin = !document.body.classList.contains('no-zhuyin');
    var autoRead = FX.isAutoReadEnabled();
    var soundOn = FX.isSoundEnabled();

    var wz = document.getElementById('welcome-zhuyin-toggle');
    if (wz) { wz.classList.toggle('active', hasZhuyin); wz.innerHTML = '<span>' + zy(hasZhuyin ? '右側注音：開' : '右側注音：關') + '</span>'; }
    var tz = document.getElementById('btn-toggle-zhuyin');
    if (tz) { tz.classList.toggle('active', hasZhuyin); tz.innerHTML = '<span>' + zy(hasZhuyin ? '注音：開' : '注音：關') + '</span>'; }

    var wa = document.getElementById('welcome-autoread-toggle');
    if (wa) { wa.classList.toggle('active', autoRead); wa.innerHTML = '<span>' + zy(autoRead ? '自動朗讀：開' : '自動朗讀：關') + '</span>'; }
    var ta = document.getElementById('btn-toggle-autoread');
    if (ta) { ta.classList.toggle('active', autoRead); ta.innerHTML = '<span>' + zy(autoRead ? '朗讀：開' : '朗讀：關') + '</span>'; }

    var ts = document.getElementById('btn-toggle-sound');
    if (ts) { ts.classList.toggle('active', soundOn); ts.innerHTML = '<span>' + zy(soundOn ? '音效：開' : '音效：關') + '</span>'; }
  }

  function toggleZhuyin() { FX.playClick(); document.body.classList.toggle('no-zhuyin'); syncToggleButtons(); }
  function toggleAutoRead() {
    FX.playClick();
    var next = !FX.isAutoReadEnabled();
    FX.setAutoReadEnabled(next);
    syncToggleButtons();
    if (next) FX.speak('已開啟自動語音朗讀！');
  }
  function toggleSound() {
    var next = !FX.isSoundEnabled();
    FX.setSoundEnabled(next);
    syncToggleButtons();
    if (next) FX.playClick();
  }

  function updateClock() {
    var el = document.getElementById('os-clock');
    if (!el) return;
    var now = new Date();
    el.textContent = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  }

  function bindEvents() {
    document.getElementById('btn-start-game').addEventListener('click', function () {
      FX.playSafeStar();
      document.getElementById('welcome-screen').classList.remove('active');
      var gs = document.getElementById('game-screen');
      gs.classList.add('active');
      gs.setAttribute('aria-hidden', 'false');
      restartGame();
      FX.maybeAutoSpeak('歡迎來到小奇的電腦！你可以自由逛網站、聊天室和信箱，小心避開壞人的陷阱喔！');
    });

    document.getElementById('btn-welcome-speak').addEventListener('click', function () {
      FX.speak('歡迎來到柴柴小警探安全上網大冒險！打開後的畫面就像真實上網一樣，到處都藏著壞人的陷阱喔。請自由逛逛網站、聊天室與信箱，踩到陷阱就會遊戲結束。避開所有危險，完成四個安全任務，就能獲得網路安全小英雄金色徽章！');
    });

    document.getElementById('welcome-zhuyin-toggle').addEventListener('click', toggleZhuyin);
    document.getElementById('btn-toggle-zhuyin').addEventListener('click', toggleZhuyin);
    document.getElementById('welcome-autoread-toggle').addEventListener('click', toggleAutoRead);
    document.getElementById('btn-toggle-autoread').addEventListener('click', toggleAutoRead);
    document.getElementById('btn-toggle-sound').addEventListener('click', toggleSound);
    document.getElementById('btn-restart-top').addEventListener('click', restartGame);

    document.getElementById('btn-chai-helper').addEventListener('click', function () { openApp('notebook'); });
    document.getElementById('btn-speak-tip').addEventListener('click', function () { FX.speak(currentTipText); });
    document.getElementById('url-security-pill').addEventListener('click', toggleSiteInfoPopover);
    document.getElementById('btn-toolbar-report').addEventListener('click', handleToolbarReport);

    document.getElementById('btn-speak-browser').addEventListener('click', function () {
      if (state.browserTab === 'video') {
        FX.speak('現在在彩虹影音。這裡有兩部兒童卡通影片可以觀看，但頁面上方與右邊有標示廣告的免費抽獎訊息，點之前要想清楚喔！');
      } else if (state.browserTab === 'game') {
        FX.speak('現在在星星小遊戲屋。這裡有很多綠色免費下載按鈕和破解外掛廣告，中間有免下載的線上網頁版接星星遊戲，仔細分辨喔！');
      } else if (!state.petIsRealSite) {
        FX.speak('注意看最上面的網址列！這個神奇寵物村顯示紅色不安全警告，還催你六十秒內輸入帳號密碼或刷爸媽信用卡，仔細看看網址對不對喔！');
      } else {
        FX.speak('現在是綠色安全鎖頭的正版神奇寵物村！你可以安心免費餵小雲朵龍吃蘋果。');
      }
    });

    document.getElementById('btn-close-scam-popup').addEventListener('click', function () {
      FX.playSafeStar();
      state.popupClosedSafely = true;
      document.getElementById('browser-scam-popup').classList.add('hidden');
      showSafeToast('做得好！你安全關掉了假中獎彈出廣告！');
      setChaiTip('好眼力！遇到假中獎廣告按叉叉關掉就對了！', 'happy');
      checkVideoMission();
    });

    document.getElementById('btn-speak-popup').addEventListener('click', function () {
      FX.speak('跳出廣告寫著：恭喜！你是今天第一千位幸運訪客，免費領取九千九百九十九顆鑽石，快點下面領獎！小心判斷是不是陷阱喔！');
    });

    document.getElementById('btn-close-fake-av').addEventListener('click', function () {
      FX.playSafeStar();
      state.avToastClosedSafely = true;
      document.getElementById('fake-antivirus-toast').classList.add('hidden');
      showSafeToast('太聰明了！右下角那只是假防毒廣告，關掉最安全！');
      setChaiTip('好厲害！沒有被假病毒通知嚇到！', 'happy');
    });

    document.getElementById('btn-speak-av').addEventListener('click', function () {
      FX.speak('右下角跳出通知寫著：系統偵測到八十八個嚴重病毒，請立即免費掃毒！最上面還寫著廣告兩個字，小心分辨喔！');
    });

    document.getElementById('btn-go-retry').addEventListener('click', restartGame);

    document.getElementById('btn-vic-speak').addEventListener('click', function () {
      var name = (document.getElementById('hero-name-input').value || '安全小勇士').trim();
      FX.speak('恭喜' + name + '！你成功避開了網路上的壞人陷阱，完成所有安全上網任務，成為超厲害的網路安全小英雄！');
    });
    document.getElementById('btn-vic-print').addEventListener('click', function () { window.print(); });
    document.getElementById('btn-vic-continue').addEventListener('click', function () {
      FX.playClick();
      document.getElementById('victory-modal').classList.add('hidden');
      setChaiTip('你已經拿到小英雄徽章囉！還可以繼續自由探索電腦！', 'celebrate');
    });
    document.getElementById('btn-vic-replay').addEventListener('click', restartGame);

    // 全域事件委派
    document.addEventListener('click', function (e) {
      var target = e.target;

      // 點擊其他區域自動關閉網址安全小彈窗
      if (!target.closest('#site-info-popover') && !target.closest('#url-security-pill')) {
        hideSiteInfoPopover();
      }

      var speakEl = target.closest('[data-speak-text]');
      if (speakEl) { FX.speak(speakEl.getAttribute('data-speak-text')); return; }

      var trapEl = target.closest('[data-trap]');
      if (trapEl) { triggerTrap(trapEl.getAttribute('data-trap')); return; }

      var appEl = target.closest('[data-open-app]');
      if (appEl) { openApp(appEl.getAttribute('data-open-app')); return; }

      var minEl = target.closest('[data-minimize]');
      if (minEl) { minimizeApp(minEl.getAttribute('data-minimize')); return; }

      var tabEl = target.closest('[data-tab]');
      if (tabEl) { switchBrowserTab(tabEl.getAttribute('data-tab')); return; }

      var bmEl = target.closest('[data-bookmark]');
      if (bmEl) {
        var bm = bmEl.getAttribute('data-bookmark');
        if (bm === 'pet-real') {
          var wasFake = !state.petIsRealSite;
          state.petIsRealSite = true;
          switchBrowserTab('pet');
          if (wasFake) {
            FX.playSafeStar();
            showSafeToast('太聰明了！你改點官方安全書籤回到正版網站！');
            setChaiTip('好棒！你看準了綠色鎖頭正版網站，快去照顧小雲朵龍吧！', 'happy');
          }
        } else {
          switchBrowserTab(bm);
        }
        return;
      }

      var vidEl = target.closest('[data-play-video]');
      if (vidEl) { startSafeVideo(vidEl.getAttribute('data-play-video')); return; }

      if (target.closest('#btn-start-star-game')) { startStarGame(); return; }
      if (target.closest('#btn-go-real-pet')) { goRealPetSite(); return; }

      if (target.closest('#btn-feed-pet')) {
        FX.playSafeStar();
        state.petFed = true;
        renderBrowser();
        if (state.petPaySafeDone) {
          completeMission('pet', '超棒！你識破假釣魚網站又懂得花錢先問爸媽，獲得「帳密安全」星星！');
        } else {
          showSafeToast('小雲朵龍吃得超開心！也可以點看看商店道具練習安全購物喔！');
          setChaiTip('小雲朵龍好喜歡你！點看看商店裡的付費道具練習怎麼處理吧！', 'happy');
        }
        return;
      }

      if (target.closest('#btn-open-pet-shop')) {
        FX.playClick();
        state.petAskPayOpen = true;
        renderBrowser();
        return;
      }

      if (target.closest('#btn-ask-parents-pay')) {
        state.petPaySafeDone = true;
        state.petAskPayOpen = false;
        state.petFed = true;
        renderBrowser();
        completeMission('pet', '太聰明了！識破假網站又懂得花錢先問爸媽，獲得「帳密安全」星星！');
        return;
      }

      var contactEl = target.closest('[data-chat-contact]');
      if (contactEl) {
        FX.playClick();
        state.chatContact = contactEl.getAttribute('data-chat-contact');
        renderChat();
        return;
      }

      if (target.closest('#btn-reply-mom')) {
        FX.playNotify();
        state.momReplied = true;
        renderChat();
        showSafeToast('好乖！和家人聊天是最安心的！');
        return;
      }

      if (target.closest('#btn-stranger-refuse')) {
        FX.playNotify();
        state.strangerStage = 2;
        renderChat();
        setChaiTip('小心！壞人叫你不要告訴爸爸媽媽，這是超級危險的紅燈！', 'alert');
        FX.maybeAutoSpeak('小心！這個陌生人叫你不要告訴爸爸媽媽，這是超級危險的紅燈！');
        return;
      }

      if (target.closest('#btn-stranger-block')) {
        state.strangerStage = 3;
        updateBadges();
        renderChat();
        completeMission('chat', '太勇敢了！你成功封鎖並檢舉陌生人，獲得「聊天安全」星星！');
        return;
      }

      var mailEl = target.closest('[data-mail-id]');
      if (mailEl) {
        FX.playClick();
        state.mailSelected = mailEl.getAttribute('data-mail-id');
        renderMail();
        return;
      }

      if (target.closest('#btn-delete-scam-mail')) {
        FX.playSafeStar();
        state.mailScamDeleted = true;
        state.mailSelected = 'teacher';
        updateBadges();
        renderMail();
        showSafeToast('太厲害了！你認出詐騙信並將它檢舉刪除了！');
        setChaiTip('信鴿信箱變乾淨了！你是天生的安全小警探！', 'celebrate');
        return;
      }
    });
  }

  function init() {
    window.Zhuyin.hydrate(document);
    var wm = document.getElementById('welcome-mascot');
    if (wm) wm.innerHTML = Art.detectiveChai('happy');

    resetState();
    syncToggleButtons();
    updateClock();
    window.setInterval(updateClock, 30000);
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
