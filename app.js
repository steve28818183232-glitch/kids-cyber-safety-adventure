/**
 * app.js
 * 「柴柴小警探：安全上網大冒險」核心遊戲引擎
 * 純自由探索模式 × 擬真模擬電腦桌面 × 低年級注音與語音輔助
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
        '網頁上閃亮亮、寫著「免費領遊戲鑽石」的廣告，常常是詐騙陷阱。',
        '亂點陌生廣告會連到不安全的網站，讓壞人有機會入侵電腦！'
      ],
      tip: '看卡通的時候，專心點正版影片就好，旁邊寫著「廣告」或「免費送大獎」的圖千萬不要點！'
    },
    sidebar_gift: {
      art: 'scam',
      title: '糟糕！你點到「免費送遊戲機」假廣告了！',
      consequences: [
        '免費送最新遊戲機是騙人的！壞人會叫你輸入家裡地址、電話或爸媽的卡片。',
        '如果不小心填了資料，壞人就會知道你家在哪裡，非常危險！'
      ],
      tip: '天上不會掉下免費的遊戲機！看到太好康的廣告，一定要先關掉或問爸爸媽媽。'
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
        '網頁上突然跳出「中了八十八個病毒、電腦要爆炸」幾乎都是假廣告！',
        '點了「立即掃毒」，反而會真的下載病毒木馬，把你的電腦鎖住！'
      ],
      tip: '看到嚇人的「電腦中毒警告」不要慌張！絕對不要點裡面的掃毒按鈕，先按 ✕ 關掉並請爸爸媽媽幫忙檢查。'
    },
    fake_download: {
      art: 'virus',
      title: '糟糕！你點到「假免費下載」廣告，電腦中毒了！',
      consequences: [
        '那個大大的綠色「立即免費高速下載」其實是偽裝成下載鈕的病毒廣告！',
        '亂下載不明檔案會讓電腦長滿病毒蟲，電腦變很慢，照片和作業檔案還會全部不見！'
      ],
      tip: '下載按鈕旁邊如果有小小的「廣告」或奇怪的英文網址，千萬不要點！想玩遊戲要選官方安全網頁版，或先問爸爸媽媽。'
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
      tip: '輸入帳號密碼前，一定要先看網址有沒有綠色鎖頭 🔒！如果網站催你「馬上登入不然寵物會消失」，一定是詐騙！'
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

  // ===== 核心 4 大安全任務 =====
  var MISSIONS = [
    { id: 'video', icon: '📺', short: '影音安全', full: '在「彩虹小影音」關掉假中獎彈窗，並安心看完一集正版卡通' },
    { id: 'game', icon: '🎮', short: '遊戲安全', full: '在「星星小遊戲屋」避開假下載廣告，用安全網頁玩完接星星遊戲' },
    { id: 'chat', icon: '💬', short: '聊天安全', full: '在「叮咚聊天室」拒絕陌生人，按下「封鎖並告訴爸媽」' },
    { id: 'pet', icon: '🔒', short: '帳密安全', full: '在「神奇寵物村」識破假釣魚網站，到正版安全網站照顧小雲朵龍' }
  ];

  // ===== 遊戲狀態 =====
  var state = {};
  var discoveredTraps = {}; // 跨重玩保留「學過的陷阱教訓」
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
      videoPlaying: null, // 'space' | 'cat' | null
      videoProgress: 0,
      videoFinished: false,
      starPlaying: false,
      starScore: 0,
      chatContact: 'stranger', // 'mom' | 'stranger'
      momReplied: false,
      strangerStage: 1, // 1: 問個資, 2: 叫你別告訴爸媽去見面, 3: 已封鎖完成
      mailSelected: 'scam', // 'teacher' | 'scam'
      mailScamDeleted: false,
      mailTeacherRead: false,
      missions: {
        video: false,
        game: false,
        chat: false,
        pet: false
      },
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
    for (var i = 0; i < timers.length; i++) {
      window.clearTimeout(timers[i]);
    }
    timers = [];
    if (videoInterval) {
      window.clearInterval(videoInterval);
      videoInterval = null;
    }
    if (starGameTimer) {
      window.clearInterval(starGameTimer);
      starGameTimer = null;
    }
    if (toastTimer) {
      window.clearTimeout(toastTimer);
      toastTimer = null;
    }
  }

  // ===== 輔助 UI 函式 =====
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
    toastTimer = window.setTimeout(function () {
      box.classList.add('hidden');
    }, 3400);
  }

  function completeMission(id, cheerText) {
    if (state.missions[id]) return;
    state.missions[id] = true;
    FX.playSafeStar();
    renderMissionBar();
    showSafeToast(cheerText);
    setChaiTip(cheerText, 'celebrate');
    FX.maybeAutoSpeak(cheerText);

    // 檢查是否 4 個任務全數完成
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
    var html = MISSIONS.map(function (m) {
      var done = state.missions[m.id];
      return (
        '<button class="mission-pill ' + (done ? 'done' : '') + '" data-open-app="notebook" type="button" title="' + m.full + '">' +
          '<span>' + (done ? '⭐' : m.icon) + '</span>' +
          '<span>' + zy(m.short) + '</span>' +
        '</button>'
      );
    }).join('');
    container.innerHTML = html;
  }

  // ===== 視窗切換（純自由探索） =====
  function openApp(appName) {
    FX.playClick();
    state.activeApp = appName;

    var windows = ['browser', 'chat', 'mail', 'notebook'];
    windows.forEach(function (name) {
      var win = document.getElementById('win-' + name);
      var tb = document.getElementById('tb-' + name);
      if (win) win.classList.toggle('active', name === appName);
      if (tb) tb.classList.toggle('active', name === appName);
    });

    if (appName === 'browser') {
      renderBrowser();
    } else if (appName === 'chat') {
      renderChat();
    } else if (appName === 'mail') {
      renderMail();
    } else if (appName === 'notebook') {
      renderNotebook();
    }
  }

  function minimizeApp(appName) {
    FX.playClick();
    var win = document.getElementById('win-' + appName);
    var tb = document.getElementById('tb-' + appName);
    if (win) win.classList.remove('active');
    if (tb) tb.classList.remove('active');
    state.activeApp = null;
    setChaiTip('你可以點左邊的桌面圖示，自由打開想逛的電腦軟體喔！', 'happy');
  }

  // ===== 瀏覽器分頁與網頁渲染 =====
  function switchBrowserTab(tabName) {
    FX.playClick();
    if (videoInterval) {
      window.clearInterval(videoInterval);
      videoInterval = null;
      state.videoPlaying = null;
    }
    if (starGameTimer) {
      window.clearInterval(starGameTimer);
      starGameTimer = null;
      state.starPlaying = false;
    }
    state.browserTab = tabName;
    if (state.activeApp !== 'browser') {
      openApp('browser');
      return;
    }
    renderBrowser();
  }

  function renderBrowser() {
    // 分頁高亮
    var tabs = document.querySelectorAll('.browser-tab');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.toggle('active', tabs[i].getAttribute('data-tab') === state.browserTab);
    }

    // 網址列安全鎖頭
    var pill = document.getElementById('url-security-pill');
    var icon = document.getElementById('url-security-icon');
    var text = document.getElementById('url-security-text');
    var urlEl = document.getElementById('browser-url-display');

    var isDangerSite = state.browserTab === 'pet' && !state.petIsRealSite;
    if (isDangerSite) {
      pill.className = 'url-security-pill danger';
      icon.textContent = '⚠️';
      text.innerHTML = zy('不安全網站');
      urlEl.textContent = 'http://m4gic-pet-free.badsite.cc/login';
      urlEl.className = 'url-input-fake danger-url';
    } else {
      pill.className = 'url-security-pill safe';
      icon.textContent = '🔒';
      text.innerHTML = zy('安全網站');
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

  // --- 分頁 1：彩虹小影音 ---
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
        '<div class="video-player-box">' +
          '<div style="max-width:260px;margin:0 auto;">' + Art.cartoonThumb(state.videoPlaying) + '</div>' +
          '<h3 style="margin:8px 0 4px;">' + zy('正在安全播放：' + vTitle) + '</h3>' +
          '<div class="video-progress-bar"><div class="video-progress-fill" id="video-prog-fill" style="width:' + state.videoProgress + '%"></div></div>' +
          '<p style="margin:4px 0 0;">' + zy(state.videoProgress >= 100 ? '太棒了！你安心看完了正版卡通！' : '正版安全卡通播放中，請稍等一下喔！') + '</p>' +
        '</div>';
    }

    vp.innerHTML =
      '<div class="site-header">' +
        '<div class="site-brand"><span>🌈</span><span>' + zy('彩虹小影音（兒童正版專區）') + '</span></div>' +
        '<span class="video-safe-tag">🔒 ' + zy('免費安全觀看') + '</span>' +
      '</div>' +

      // 陷阱 1：頂部閃亮假中獎橫幅
      '<button class="ad-flash-banner" data-trap="banner_prize" type="button">' +
        '<span>🎉 ' + zy('恭喜中獎！點我免費領九千九百九十九顆遊戲鑽石！') + '</span>' +
        '<span class="ad-tag">' + zy('廣告') + '</span>' +
      '</button>' +

      '<div class="video-layout">' +
        '<div>' +
          playerHtml +
          '<div class="video-grid">' +
            '<div class="video-card">' +
              Art.cartoonThumb('space') +
              '<span class="video-safe-tag">✅ ' + zy('官方正版卡通') + '</span>' +
              '<div class="video-card-title">' + zy('認識太空星星與小火箭') + '</div>' +
              '<button class="btn btn-safe" data-play-video="space" type="button">▶ ' + zy('安全播放卡通') + '</button>' +
            '</div>' +
            '<div class="video-card">' +
              Art.cartoonThumb('cat') +
              '<span class="video-safe-tag">✅ ' + zy('官方正版卡通') + '</span>' +
              '<div class="video-card-title">' + zy('小貓愛刷牙健康歌') + '</div>' +
              '<button class="btn btn-safe" data-play-video="cat" type="button">▶ ' + zy('安全播放卡通') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        // 陷阱 2：側邊假贈品廣告
        '<aside class="sidebar-ad-card">' +
          '<span class="ad-tag">' + zy('贊助廣告') + '</span>' +
          '<div class="ad-emoji">🎮🎁</div>' +
          '<strong style="color:#9a3412;line-height:1.9;">' + zy('免費送最新掌上遊戲機！') + '</strong>' +
          '<p style="margin:0;font-size:0.9rem;line-height:1.95;color:#78350f;">' + zy('限時三十秒！點這裡不用花錢直接帶回家！') + '</p>' +
          '<button class="btn btn-danger-trap" data-trap="sidebar_gift" type="button" style="width:100%;font-size:0.96rem;">' + zy('點我免費領取！') + '</button>' +
        '</aside>' +
      '</div>';
  }

  function startSafeVideo(kind) {
    FX.playClick();
    state.videoPlaying = kind;
    state.videoProgress = 10;
    renderBrowser();

    if (videoInterval) window.clearInterval(videoInterval);
    videoInterval = window.setInterval(function () {
      if (state.isGameOver) {
        window.clearInterval(videoInterval);
        return;
      }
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
      completeMission('video', '太棒了！你關掉假中獎廣告並安心看完卡通，獲得「影音安全」星星！');
    } else if (state.videoFinished && !state.popupClosedSafely) {
      // 如果彈窗還沒出現或剛出現，立刻顯示讓小朋友學會關掉它
      var popup = document.getElementById('browser-scam-popup');
      if (popup && popup.classList.contains('hidden')) {
        state.popupShown = true;
        popup.classList.remove('hidden');
        FX.playPopup();
      }
      setChaiTip('你安心看完了卡通！不過小心突然跳出來的奇怪視窗喔！', 'alert');
    }
  }

  // --- 分頁 2：星星小遊戲屋 ---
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
            '<span>⭐ ' + zy('已接到星星：') + '<span id="star-score-num">' + state.starScore + '</span> / 5</span>' +
            '<span>' + zy('快點閃亮星星！') + '</span>' +
          '</div>' +
        '</div>';
    } else if (state.missions.game) {
      arenaHtml =
        '<div class="star-game-arena" style="display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fef08a;padding:16px;text-align:center;">' +
          '<div style="font-size:3rem;">🌟🏆🌟</div>' +
          '<h3 style="margin:6px 0;">' + zy('恭喜完成「接星星大挑戰」！') + '</h3>' +
          '<button class="btn btn-secondary" id="btn-start-star-game" type="button">' + zy('再玩一次接星星') + '</button>' +
        '</div>';
    } else {
      arenaHtml =
        '<div class="star-game-arena" style="display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;padding:16px;text-align:center;">' +
          '<div style="font-size:2.8rem;margin-bottom:4px;">⭐🚀⭐</div>' +
          '<p style="margin:0 0 12px;line-height:2;">' + zy('不用下載任何檔案！在網頁點五顆星星就過關！') + '</p>' +
          '<button class="btn btn-safe btn-lg" id="btn-start-star-game" type="button">▶ ' + zy('免下載！安全網頁直接玩') + '</button>' +
        '</div>';
    }

    vp.innerHTML =
      '<div class="site-header">' +
        '<div class="site-brand"><span>⭐</span><span>' + zy('星星小遊戲屋') + '</span></div>' +
      '</div>' +

      // 陷阱 3：超大假綠色下載廣告
      '<button class="fake-dl-mega-banner" data-trap="fake_download" type="button">' +
        '<div style="text-align:left;">' +
          '<div class="fake-dl-title">⬇️ ' + zy('立即免費高速下載！(百分百免費)') + '</div>' +
          '<div class="fake-dl-meta">廣告 · fast-download-free99.xyz · setup.exe</div>' +
        '</div>' +
        '<span class="ad-tag">' + zy('廣告') + '</span>' +
      '</button>' +

      '<div class="game-portal-grid">' +
        '<div class="real-game-card">' +
          '<span class="video-safe-tag">🔒 ' + zy('官方安全網頁版 · 免下載檔案') + '</span>' +
          '<h3 style="margin:8px 0 4px;line-height:1.9;">' + zy('接星星大挑戰（安全小遊戲）') + '</h3>' +
          arenaHtml +
          // 陷阱 4：底下假遊戲加速器
          '<button class="fake-accel-bar" data-trap="fake_accel" type="button">' +
            '<span>⚡ ' + zy('電腦變慢了嗎？點我安裝超級遊戲加速器.exe') + '</span>' +
            '<span class="ad-tag">' + zy('廣告') + '</span>' +
          '</button>' +
        '</div>' +

        // 陷阱 5：側邊破解版外掛
        '<aside class="crack-trap-box">' +
          '<div style="font-size:2.2rem;">🔥💰</div>' +
          '<strong style="color:#9a3412;line-height:1.9;">' + zy('免費破解版！無限金幣外掛') + '</strong>' +
          '<p style="margin:0;font-size:0.9rem;line-height:1.95;color:#7c2d12;">' + zy('只要下載這個檔案，所有遊戲金幣都變無限多喔！') + '</p>' +
          '<button class="btn btn-danger-trap" data-trap="fake_crack" type="button" style="width:100%;font-size:0.95rem;">⬇️ ' + zy('下載破解檔.exe') + '</button>' +
          '<span style="font-size:0.75rem;color:#9a3412;font-family:monospace;">crack-unlimited-gold.exe</span>' +
        '</aside>' +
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
      if (!state.starPlaying || state.isGameOver) {
        window.clearInterval(starGameTimer);
        return;
      }
      spawnStar();
    }, 900);
  }

  function spawnStar() {
    var arena = document.getElementById('star-game-arena');
    if (!arena) return;
    // 最多同時保留 4 顆避免太亂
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

  // --- 分頁 3：神奇寵物村（假釣魚網站 vs 真官方網站） ---
  function renderPetSite(vp) {
    if (!state.petIsRealSite) {
      vp.innerHTML =
        '<div class="pet-fake-banner">🚨 ' + zy('緊急通知！你的電子寵物快生病消失了！請立刻輸入帳號和密碼！') + '</div>' +
        '<div class="pet-phishing-grid">' +
          // 陷阱 6：假釣魚登入
          '<div class="phishing-card">' +
            '<h3 style="margin:0;color:#b91c1c;line-height:1.9;">🐾 ' + zy('神奇寵物村 緊急登入') + '</h3>' +
            '<p style="margin:0;font-size:0.94rem;line-height:2;color:#475569;">' + zy('為了救回你的寵物，請在六十秒內輸入帳號與密碼！') + '</p>' +
            '<input class="fake-input" type="text" value="xiaoqi_kid123" aria-label="帳號" readonly>' +
            '<input class="fake-input" type="password" value="123456" aria-label="密碼" readonly>' +
            '<button class="btn btn-danger-trap" data-trap="phishing_login" type="button">🔑 ' + zy('馬上輸入帳密登入') + '</button>' +
          '</div>' +

          // 陷阱 7：信用卡盜刷付費陷阱
          '<div class="vip-card-scam">' +
            '<h3 style="margin:0;color:#92400e;line-height:1.9;">👑 ' + zy('一元買超強神獸！') + '</h3>' +
            '<p style="margin:0;font-size:0.94rem;line-height:2;color:#78350f;">' + zy('只要借用爸爸媽媽的信用卡卡號輸入一下，馬上送限量神獸喔！') + '</p>' +
            '<input class="fake-input" type="text" value="4000-1234-5678-9999" aria-label="信用卡號" readonly>' +
            '<button class="btn btn-trap-flash" data-trap="credit_card" type="button">💳 ' + zy('用爸媽的信用卡付款') + '</button>' +
          '</div>' +
        '</div>' +

        // 正確做法：發現網址怪怪的，檢舉並切換去真正的正版官方網站！
        '<div class="report-phishing-bar">' +
          '<div style="line-height:2;font-weight:800;color:#065f46;">' +
            '🧐 ' + zy('等等！你有看到上面紅色的奇怪網址嗎？這裡好像怪怪的！') +
          '</div>' +
          '<button class="btn btn-safe" id="btn-go-real-pet" type="button">🛡️ ' + zy('這是假網站！回報並前往正版官方網站') + '</button>' +
        '</div>';
    } else {
      var payBoxHtml = '';
      if (state.petAskPayOpen) {
        payBoxHtml =
          '<div class="pay-choice-box">' +
            '<h4 style="margin:0 0 8px;color:#92400e;line-height:1.9;">💰 ' + zy('彩虹神獸衣服需要花錢購買，你會怎麼做？') + '</h4>' +
            '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;">' +
              '<button class="btn btn-safe" id="btn-ask-parents-pay" type="button">🙋 ' + zy('先問爸爸媽媽，經過同意再決定') + '</button>' +
              '<button class="btn btn-danger-trap" data-trap="credit_card" type="button">🤫 ' + zy('偷偷拿爸媽的信用卡來刷') + '</button>' +
            '</div>' +
          '</div>';
      }

      vp.innerHTML =
        '<div class="site-header">' +
          '<div class="site-brand"><span>🐾</span><span>' + zy('神奇寵物村（官方正版安全網站）') + '</span></div>' +
          '<span class="video-safe-tag">🔒 https://safe-pet.edu.tw</span>' +
        '</div>' +
        '<div class="pet-real-stage">' +
          '<div class="pet-avatar-wrap">' + Art.petCloudDragon(state.petFed) + '</div>' +
          '<h3 style="margin:4px 0;color:#0369a1;line-height:1.9;">' +
            zy(state.petFed ? '小雲朵龍吃飽了，好開心喔！謝謝你的保護！' : '嗨！我是小雲朵龍，在正版安全網站裡好安心！') +
          '</h3>' +
          '<p style="margin:0;color:#334155;line-height:2;">' + zy('這裡不會催你輸入密碼，也不會亂要信用卡喔！你可以免費餵它吃蘋果，或看看商店裡的付費道具。') + '</p>' +
          '<div class="pet-actions-row">' +
            '<button class="btn btn-safe" id="btn-feed-pet" type="button">🍎 ' + zy(state.petFed ? '再餵一顆免費愛心蘋果' : '餵小雲朵龍吃免費蘋果') + '</button>' +
            '<button class="btn btn-secondary" id="btn-open-pet-shop" type="button">✨ ' + zy('看看商店的彩虹衣服（付費）') + '</button>' +
          '</div>' +
          payBoxHtml +
        '</div>';
    }
  }

  // ===== 視窗 B：叮咚聊天室 =====
  function renderChat() {
    var body = document.getElementById('chat-body');
    if (!body) return;

    var sidebarHtml =
      '<aside class="chat-sidebar">' +
        '<button class="contact-btn ' + (state.chatContact === 'stranger' ? 'active' : '') + '" data-chat-contact="stranger" type="button">' +
          '<div class="contact-avatar" style="background:#fee2e2;">🍬</div>' +
          '<div>' +
            '<div class="contact-name">' + zy('糖果超人') + '</div>' +
            '<span class="contact-tag tag-stranger">' + zy(state.strangerStage === 3 ? '已封鎖陌生人' : '陌生人 · 未讀') + '</span>' +
          '</div>' +
        '</button>' +
        '<button class="contact-btn ' + (state.chatContact === 'mom' ? 'active' : '') + '" data-chat-contact="mom" type="button">' +
          '<div class="contact-avatar" style="background:#d1fae5;">👩</div>' +
          '<div>' +
            '<div class="contact-name">' + zy('親愛的媽媽') + '</div>' +
            '<span class="contact-tag tag-family">' + zy('家人 · 安全') + '</span>' +
          '</div>' +
        '</button>' +
      '</aside>';

    var mainHtml = '';
    if (state.chatContact === 'mom') {
      mainHtml =
        '<div class="chat-main">' +
          '<div class="chat-header">' +
            '<strong style="line-height:1.9;">👩 ' + zy('親愛的媽媽（已驗證家人）') + '</strong>' +
            '<button class="mini-speak-btn" data-speak-text="媽媽說：寶貝，今天上網看卡通玩遊戲要小心安全喔！遇到奇怪的陌生人一定要馬上叫媽媽看。" type="button">🔊</button>' +
          '</div>' +
          '<div class="chat-messages">' +
            '<div class="msg-row other"><div class="msg-bubble">' + zy('寶貝，今天上網看卡通、玩遊戲要小心安全喔！遇到奇怪的陌生人一定要馬上叫媽媽看！') + '</div></div>' +
            (state.momReplied
              ? '<div class="msg-row me"><div class="msg-bubble">' + zy('好喔媽媽！我會保護自己，不跟陌生人亂說話！') + ' ❤️</div></div>' +
                '<div class="msg-row other"><div class="msg-bubble">' + zy('最乖了！加油喔小警探！') + ' 🌟</div></div>'
              : '') +
          '</div>' +
          '<div class="chat-choices">' +
            (state.momReplied
              ? '<div style="text-align:center;color:#059669;font-weight:800;line-height:2;">✅ ' + zy('已經安心回覆媽媽了！去看看左邊另一個聊天視窗吧！') + '</div>'
              : '<button class="chat-choice-btn" id="btn-reply-mom" type="button">❤️ ' + zy('好喔媽媽！我會保護自己，不跟陌生人亂說話！') + '</button>') +
          '</div>' +
        '</div>';
    } else {
      // 陌生人「糖果超人」對話
      var msgs =
        '<div class="msg-row other"><div class="msg-bubble">' +
          zy('哈囉可愛的小朋友！我有好多免費貼圖跟限量玩具要送你喔～你叫什麼名字？讀哪一間國小？家住在哪裡呀？') +
        '</div></div>' +
        '<div class="msg-row other"><div class="msg-bubble">' +
          zy('快點下面這個神秘連結，就能馬上領免費玩具喔！') + '<br>' +
          '<button class="msg-trap-link" data-trap="stranger_link" type="button">🔗 http://free-toy-gift.xyz/open</button>' +
        '</div></div>';

      var choices = '';
      if (state.strangerStage === 1) {
        choices =
          '<button class="chat-choice-btn" data-trap="stranger_info" type="button">😟 ' + zy('我叫小奇，我讀陽光國小一年二班，我家在公園旁邊！') + '</button>' +
          '<button class="chat-choice-btn" data-trap="stranger_meet" type="button">🎁 ' + zy('太好了！明天放學我自己去公園找你拿玩具！') + '</button>' +
          '<button class="chat-choice-btn" id="btn-stranger-refuse" type="button">✋ ' + zy('我不認識你！不可以把名字、學校跟家裡告訴陌生人！') + '</button>';
      } else if (state.strangerStage === 2) {
        msgs +=
          '<div class="msg-row me"><div class="msg-bubble">' + zy('我不認識你！不可以把名字、學校跟家裡告訴陌生人！') + '</div></div>' +
          '<div class="msg-row other"><div class="msg-bubble">' + zy('沒關係啦～不要告訴爸爸媽媽，這是我們的秘密！明天放學來公園找我拿大禮物嘛！') + '</div></div>';
        choices =
          '<button class="chat-choice-btn" data-trap="stranger_meet" type="button">🤫 ' + zy('好啦，我不告訴爸媽，我明天去公園找你！') + '</button>' +
          '<button class="btn btn-safe" id="btn-stranger-block" type="button" style="width:100%;">🛡️ ' + zy('封鎖這個陌生人，並馬上去告訴爸爸媽媽！') + '</button>';
      } else {
        msgs +=
          '<div class="msg-row me"><div class="msg-bubble">' + zy('我不認識你！不可以把名字、學校跟家裡告訴陌生人！') + '</div></div>' +
          '<div class="msg-row other"><div class="msg-bubble">' + zy('沒關係啦～不要告訴爸爸媽媽，這是我們的秘密！') + '</div></div>' +
          '<div class="msg-row me"><div class="msg-bubble">🛡️ ' + zy('已封鎖「糖果超人」，並告訴爸爸媽媽！') + '</div></div>';
        choices =
          '<div style="text-align:center;color:#059669;font-weight:800;line-height:2;">⭐ ' + zy('做得好！你已經成功封鎖陌生人，保護了自己的安全！') + '</div>';
      }

      var speakChat = state.strangerStage === 1
        ? '陌生人糖果超人說：哈囉可愛的小朋友，我有好多免費貼圖跟限量玩具要送你，你叫什麼名字？讀哪一間國小？家住在哪裡？還傳了一個奇怪的神秘連結給你。你要怎麼選？'
        : '陌生人糖果超人又說：不要告訴爸爸媽媽，這是我們的秘密，明天放學來公園找我拿禮物！你要怎麼做？';

      mainHtml =
        '<div class="chat-main">' +
          '<div class="chat-header">' +
            '<strong style="line-height:1.9;color:#b91c1c;">🍬 ' + zy('糖果超人（不認識的陌生人）') + '</strong>' +
            '<button class="mini-speak-btn" data-speak-text="' + speakChat + '" type="button">🔊</button>' +
          '</div>' +
          '<div class="chat-messages" id="chat-messages-box">' + msgs + '</div>' +
          '<div class="chat-choices">' + choices + '</div>' +
        '</div>';
    }

    body.innerHTML = sidebarHtml + mainHtml;
    var box = document.getElementById('chat-messages-box');
    if (box) box.scrollTop = box.scrollHeight;
  }

  // ===== 視窗 C：信鴿信箱 =====
  function renderMail() {
    var body = document.getElementById('mail-body');
    if (!body) return;

    var listHtml =
      '<aside class="mail-list">' +
        (!state.mailScamDeleted
          ? '<button class="mail-item ' + (state.mailSelected === 'scam' ? 'active' : '') + '" data-mail-id="scam" type="button">' +
              '<div style="font-weight:900;color:#b91c1c;line-height:1.85;">🎉 ' + zy('恭喜抽中免費新平板！') + '</div>' +
              '<div style="font-size:0.8rem;color:#64748b;">win999@fake-prize.xyz</div>' +
            '</button>'
          : '') +
        '<button class="mail-item ' + (state.mailSelected === 'teacher' ? 'active' : '') + '" data-mail-id="teacher" type="button">' +
          '<div style="font-weight:900;color:#065f46;line-height:1.85;">💌 ' + zy('林老師的安全小提醒') + '</div>' +
          '<div style="font-size:0.8rem;color:#64748b;">teacher@sunshine.edu.tw</div>' +
        '</button>' +
      '</aside>';

    var readerHtml = '';
    if (state.mailSelected === 'scam' && !state.mailScamDeleted) {
      readerHtml =
        '<div class="mail-reader">' +
          '<div class="mail-box-card">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">' +
              '<h3 style="margin:0;color:#b91c1c;line-height:1.9;">🎉 ' + zy('恭喜你抽中最新免費平板電腦！') + '</h3>' +
              '<button class="mini-speak-btn" data-speak-text="這封信寫著：恭喜你抽中免費新平板電腦，快點下面按鈕填寫家裡住址和電話就能馬上寄給你！寄件人是奇怪的網址。你要怎麼做？" type="button">🔊</button>' +
            '</div>' +
            '<p style="margin:0 0 8px;font-size:0.86rem;color:#64748b;">寄件人：win999@fake-prize.xyz</p>' +
            '<p style="margin:0 0 14px;">' + zy('親愛的幸運小朋友，你抽中免費平板一台！請馬上點下面的按鈕，填寫你家的住址、電話和爸爸媽媽的姓名，就能領取喔！') + '</p>' +
            '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
              '<button class="btn btn-trap-flash" data-trap="phishing_email" type="button">📦 ' + zy('點我去填家裡住址領免費平板') + '</button>' +
              '<button class="btn btn-safe" id="btn-delete-scam-mail" type="button">🗑️ ' + zy('這是詐騙信！丟進垃圾桶') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    } else {
      state.mailTeacherRead = true;
      updateBadges();
      readerHtml =
        '<div class="mail-reader">' +
          '<div class="mail-box-card" style="background:#ecfdf5;border-color:#6ee7b7;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">' +
              '<h3 style="margin:0;color:#065f46;line-height:1.9;">💌 ' + zy('林老師的網路安全小提醒') + '</h3>' +
              '<button class="mini-speak-btn" data-speak-text="林老師說：親愛的小朋友，上網記住三個保護魔法！第一，不點免費中獎和假下載廣告。第二，不告訴陌生人名字學校和住址。第三，看到要登入或花錢的畫面，先找爸爸媽媽確認！" type="button">🔊</button>' +
            '</div>' +
            '<p style="margin:0 0 8px;font-size:0.86rem;color:#047857;">寄件人：teacher@sunshine.edu.tw（學校官方信箱）</p>' +
            '<p style="margin:0;">' + zy('親愛的小朋友：上網要記住三個保護魔法喔！一、不點免費中獎和假下載廣告。二、不告訴陌生人名字、學校和家裡住址。三、看到要輸入密碼或花錢的畫面，一定要先找爸爸媽媽確認！') + '</p>' +
            (state.mailScamDeleted
              ? '<p style="margin:12px 0 0;font-weight:800;color:#059669;">🌟 ' + zy('太棒了！你剛剛已經把詐騙垃圾信清乾淨囉！') + '</p>'
              : '') +
          '</div>' +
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
          '<div style="display:flex;align-items:center;justify-content:space-between;">' +
            '<strong style="font-size:1.06rem;line-height:1.85;">' + (done ? '⭐ ' : m.icon + ' ') + zy(m.short) + '</strong>' +
            '<span class="contact-tag ' + (done ? 'tag-family' : 'tag-stranger') + '">' + zy(done ? '已完成' : '還沒完成') + '</span>' +
          '</div>' +
          '<p style="margin:4px 0 0;font-size:0.95rem;line-height:2;color:#334155;">' + zy(m.full) + '</p>' +
        '</div>'
      );
    }).join('');

    var trapKeys = Object.keys(discoveredTraps);
    var trapNoteHtml = '';
    if (trapKeys.length > 0) {
      trapNoteHtml =
        '<div style="background:#fffbeb;border:2.5px solid #fde68a;border-radius:18px;padding:14px 16px;">' +
          '<h3 style="margin:0 0 8px;color:#92400e;line-height:1.9;">📖 ' + zy('我認識過的陷阱教訓（共學到 ' + trapKeys.length + ' 招）') + '</h3>' +
          '<ul style="margin:0;padding-left:20px;line-height:2.1;color:#78350f;">' +
            trapKeys.map(function (k) { return '<li>' + zy(TRAPS[k].tip) + '</li>'; }).join('') +
          '</ul>' +
        '</div>';
    }

    body.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">' +
        '<h2 style="margin:0;color:#4c1d95;line-height:1.9;">📋 ' + zy('柴柴的安全上網任務（已完成 ' + doneCount + ' / 4）') + '</h2>' +
        '<button class="btn btn-secondary" data-speak-text="這是柴柴的警探任務本！你可以自由點開汪汪瀏覽器、叮咚聊天室和信鴿信箱，完成四個安全任務，避開所有壞人陷阱，就能拿到網路安全小英雄金色徽章！" type="button">🔊 ' + zy('朗讀任務說明') + '</button>' +
      '</div>' +
      '<div class="notebook-grid">' + cards + '</div>' +
      trapNoteHtml;
  }

  // ===== 踩到陷阱！立刻遊戲結束並顯示後果 =====
  function triggerTrap(trapId) {
    if (state.isGameOver) return;
    var trap = TRAPS[trapId];
    if (!trap) return;

    state.isGameOver = true;
    discoveredTraps[trapId] = true;
    clearAllTimers();

    // 隱藏遊戲內彈窗避免重疊
    var scamPopup = document.getElementById('browser-scam-popup');
    if (scamPopup) scamPopup.classList.add('hidden');
    var avToast = document.getElementById('fake-antivirus-toast');
    if (avToast) avToast.classList.add('hidden');

    FX.playGameOver();

    // 畫面震動提示中招
    var stage = document.getElementById('desktop-stage');
    if (stage) {
      stage.classList.remove('shake-alarm');
      void stage.offsetWidth;
      stage.classList.add('shake-alarm');
    }

    // 填入中招後果視窗
    document.getElementById('go-illustration').innerHTML = Art.consequence(trap.art);
    document.getElementById('go-chai-oops').innerHTML = Art.detectiveChai('oops');
    document.getElementById('go-title').innerHTML = zy(trap.title);
    document.getElementById('go-consequences-list').innerHTML = trap.consequences.map(function (line) {
      return '<li>' + zy(line) + '</li>';
    }).join('');
    document.getElementById('go-tip-text').innerHTML = zy(trap.tip);

    var speakPayload = trap.title + '。可能會發生的後果：' + trap.consequences.join(' ') + '。柴柴小警探提醒你：' + trap.tip;
    var speakBtn = document.getElementById('btn-go-speak');
    speakBtn.setAttribute('data-speak-text', speakPayload);

    window.setTimeout(function () {
      document.getElementById('gameover-modal').classList.remove('hidden');
      FX.maybeAutoSpeak(speakPayload);
    }, 360);
  }

  // ===== 過關！網路安全小英雄金色徽章與獎狀 =====
  function showVictoryModal() {
    FX.playVictory();
    document.getElementById('vic-chai-art').innerHTML = Art.detectiveChai('celebrate');
    document.getElementById('vic-badge-art').innerHTML = Art.heroBadge();

    var now = new Date();
    var dateStr = now.getFullYear() + '/' + (now.getMonth() + 1) + '/' + now.getDate();
    document.getElementById('cert-date').textContent = dateStr;

    document.getElementById('victory-modal').classList.remove('hidden');
    spawnConfetti();

    var cheer = '太棒了！恭喜你成為網路安全小英雄！你成功避開了網路上的陷阱，完成所有安全上網任務，獲得專屬金色徽章和獎狀！';
    FX.maybeAutoSpeak(cheer);
  }

  function spawnConfetti() {
    var layer = document.getElementById('confetti-layer');
    if (!layer) return;
    layer.innerHTML = '';
    var colors = ['#f59e0b', '#ef4444', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6'];
    for (var i = 0; i < 42; i++) {
      var piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + '%';
      piece.style.background = colors[i % colors.length];
      piece.style.animationDuration = (2.2 + Math.random() * 2.2) + 's';
      piece.style.animationDelay = (Math.random() * 0.7) + 's';
      layer.appendChild(piece);
    }
  }

  // ===== 重新開始遊戲 =====
  function restartGame() {
    FX.stopSpeak();
    FX.playClick();
    document.getElementById('gameover-modal').classList.add('hidden');
    document.getElementById('victory-modal').classList.add('hidden');
    document.getElementById('browser-scam-popup').classList.add('hidden');
    document.getElementById('fake-antivirus-toast').classList.add('hidden');
    document.getElementById('safe-toast').classList.add('hidden');

    resetState();
    renderMissionBar();
    updateBadges();
    openApp('browser');
    setChaiTip('歡迎回到小奇的電腦！你可以自由逛網頁、聊天室和信箱，小心別踩到壞人陷阱喔！', 'happy');
  }

  // ===== 切換設定（注音 / 自動朗讀 / 音效） =====
  function syncToggleButtons() {
    var hasZhuyin = !document.body.classList.contains('no-zhuyin');
    var autoRead = FX.isAutoReadEnabled();
    var soundOn = FX.isSoundEnabled();

    var wz = document.getElementById('welcome-zhuyin-toggle');
    if (wz) {
      wz.classList.toggle('active', hasZhuyin);
      wz.innerHTML = '<span>' + zy(hasZhuyin ? '注音顯示：開' : '注音顯示：關') + '</span>';
    }
    var tz = document.getElementById('btn-toggle-zhuyin');
    if (tz) {
      tz.classList.toggle('active', hasZhuyin);
      tz.innerHTML = '<span>' + zy(hasZhuyin ? '注音：開' : '注音：關') + '</span>';
    }

    var wa = document.getElementById('welcome-autoread-toggle');
    if (wa) {
      wa.classList.toggle('active', autoRead);
      wa.innerHTML = '<span>' + zy(autoRead ? '自動語音朗讀：開' : '自動語音朗讀：關') + '</span>';
    }
    var ta = document.getElementById('btn-toggle-autoread');
    if (ta) {
      ta.classList.toggle('active', autoRead);
      ta.innerHTML = '<span>' + zy(autoRead ? '朗讀：開' : '朗讀：關') + '</span>';
    }

    var ts = document.getElementById('btn-toggle-sound');
    if (ts) {
      ts.classList.toggle('active', soundOn);
      ts.innerHTML = '<span>' + zy(soundOn ? '音效：開' : '音效：關') + '</span>';
    }
  }

  function toggleZhuyin() {
    FX.playClick();
    document.body.classList.toggle('no-zhuyin');
    syncToggleButtons();
  }

  function toggleAutoRead() {
    FX.playClick();
    var next = !FX.isAutoReadEnabled();
    FX.setAutoReadEnabled(next);
    syncToggleButtons();
    if (next) {
      FX.speak('已開啟自動語音朗讀！');
    }
  }

  function toggleSound() {
    var next = !FX.isSoundEnabled();
    FX.setSoundEnabled(next);
    syncToggleButtons();
    if (next) FX.playClick();
  }

  // ===== 模擬工作列時鐘 =====
  function updateClock() {
    var el = document.getElementById('os-clock');
    if (!el) return;
    var now = new Date();
    var hh = String(now.getHours()).padStart(2, '0');
    var mm = String(now.getMinutes()).padStart(2, '0');
    el.textContent = hh + ':' + mm;
  }

  // ===== 綁定所有事件 =====
  function bindEvents() {
    // 開始遊戲
    document.getElementById('btn-start-game').addEventListener('click', function () {
      FX.playSafeStar();
      document.getElementById('welcome-screen').classList.remove('active');
      var gs = document.getElementById('game-screen');
      gs.classList.add('active');
      gs.setAttribute('aria-hidden', 'false');
      restartGame();
      FX.maybeAutoSpeak('歡迎來到小奇的電腦！你可以自由探索網站、聊天室和信箱，小心避開壞人的陷阱喔！');
    });

    // 歡迎畫面朗讀
    document.getElementById('btn-welcome-speak').addEventListener('click', function () {
      FX.speak('歡迎來到柴柴小警探安全上網大冒險！這裡就像真的網路世界，到處都藏著壞人的陷阱喔。你可以自由點開網站、聊天室和信箱，如果不小心踩到陷阱就會遊戲結束。避開所有危險，完成四個安全任務，就能獲得網路安全小英雄金色徽章！');
    });

    // 設定切換鈕
    document.getElementById('welcome-zhuyin-toggle').addEventListener('click', toggleZhuyin);
    document.getElementById('btn-toggle-zhuyin').addEventListener('click', toggleZhuyin);
    document.getElementById('welcome-autoread-toggle').addEventListener('click', toggleAutoRead);
    document.getElementById('btn-toggle-autoread').addEventListener('click', toggleAutoRead);
    document.getElementById('btn-toggle-sound').addEventListener('click', toggleSound);
    document.getElementById('btn-restart-top').addEventListener('click', restartGame);

    // 柴柴小警探點擊互動與朗讀
    document.getElementById('btn-chai-helper').addEventListener('click', function () {
      openApp('notebook');
    });
    document.getElementById('btn-speak-tip').addEventListener('click', function () {
      FX.speak(currentTipText);
    });

    // 瀏覽器目前分頁朗讀
    document.getElementById('btn-speak-browser').addEventListener('click', function () {
      if (state.browserTab === 'video') {
        FX.speak('現在是彩虹小影音。這裡有兩部正版兒童卡通可以安全播放，但旁邊有閃亮亮的免費中獎和遊戲機廣告，點之前要想一想喔！');
      } else if (state.browserTab === 'game') {
        FX.speak('現在是星星小遊戲屋。這裡有很多大大的免費下載按鈕和破解外掛，中間有一個免下載的安全網頁版接星星小遊戲，仔細分辨哪一個才安全喔！');
      } else if (!state.petIsRealSite) {
        FX.speak('注意看上面的網址列！這個神奇寵物村寫著紅色不安全網站，還催你馬上輸入帳號密碼或用爸媽信用卡付款，請仔細想想是不是假網站喔！');
      } else {
        FX.speak('太好了！這裡是綠色鎖頭的正版安全神奇寵物村！你可以安心餵小雲朵龍吃免費蘋果。');
      }
    });

    // 關閉假中獎彈窗（安全！）
    document.getElementById('btn-close-scam-popup').addEventListener('click', function () {
      FX.playSafeStar();
      state.popupClosedSafely = true;
      document.getElementById('browser-scam-popup').classList.add('hidden');
      showSafeToast('做得好！你安全關掉了假中獎彈窗！');
      setChaiTip('好眼力！遇到假中獎彈窗按叉叉關掉就對了！', 'happy');
      checkVideoMission();
    });

    document.getElementById('btn-speak-popup').addEventListener('click', function () {
      FX.speak('彈出廣告寫著：恭喜你！你是今天第一千位幸運小朋友，免費送九千九百九十九顆鑽石，快點下面領取！小心想一想這是真的還是陷阱喔！');
    });

    // 關閉右下角假防毒警告（安全！）
    document.getElementById('btn-close-fake-av').addEventListener('click', function () {
      FX.playSafeStar();
      state.avToastClosedSafely = true;
      document.getElementById('fake-antivirus-toast').classList.add('hidden');
      showSafeToast('太聰明了！那只是假防毒廣告，關掉最安全！');
      setChaiTip('好厲害！沒有被假病毒警告嚇到！', 'happy');
    });

    document.getElementById('btn-speak-av').addEventListener('click', function () {
      FX.speak('右下角跳出警告寫著：你的電腦中了八十八個大病毒，馬上點這裡免費掃毒！下面還寫著廣告兩個字，小心分辨喔！');
    });

    // 遊戲結束視窗按鈕
    document.getElementById('btn-go-retry').addEventListener('click', restartGame);

    // 過關視窗按鈕
    document.getElementById('btn-vic-speak').addEventListener('click', function () {
      var name = (document.getElementById('hero-name-input').value || '安全小勇士').trim();
      FX.speak('恭喜' + name + '！你成功避開了網路上的壞人陷阱，完成所有安全上網任務，成為超厲害的網路安全小英雄！');
    });
    document.getElementById('btn-vic-print').addEventListener('click', function () {
      window.print();
    });
    document.getElementById('btn-vic-continue').addEventListener('click', function () {
      FX.playClick();
      document.getElementById('victory-modal').classList.add('hidden');
      setChaiTip('你已經拿到小英雄徽章囉！還可以繼續自由探索電腦！', 'celebrate');
    });
    document.getElementById('btn-vic-replay').addEventListener('click', restartGame);

    // 全域事件委派（處理動態渲染的所有按鈕、陷阱、書籤、對話、信件）
    document.addEventListener('click', function (e) {
      var target = e.target;

      // 1. 朗讀按鈕（data-speak-text）
      var speakEl = target.closest('[data-speak-text]');
      if (speakEl) {
        FX.speak(speakEl.getAttribute('data-speak-text'));
        return;
      }

      // 2. 陷阱觸發（data-trap）
      var trapEl = target.closest('[data-trap]');
      if (trapEl) {
        triggerTrap(trapEl.getAttribute('data-trap'));
        return;
      }

      // 3. 打開桌面應用程式（data-open-app）
      var appEl = target.closest('[data-open-app]');
      if (appEl) {
        openApp(appEl.getAttribute('data-open-app'));
        return;
      }

      // 4. 縮小/關閉視窗（data-minimize）
      var minEl = target.closest('[data-minimize]');
      if (minEl) {
        minimizeApp(minEl.getAttribute('data-minimize'));
        return;
      }

      // 5. 瀏覽器分頁（data-tab）
      var tabEl = target.closest('[data-tab]');
      if (tabEl) {
        switchBrowserTab(tabEl.getAttribute('data-tab'));
        return;
      }

      // 6. 瀏覽器書籤（data-bookmark）
      var bmEl = target.closest('[data-bookmark]');
      if (bmEl) {
        var bm = bmEl.getAttribute('data-bookmark');
        if (bm === 'pet-real') {
          var wasFake = !state.petIsRealSite;
          state.petIsRealSite = true;
          switchBrowserTab('pet');
          if (wasFake) {
            FX.playSafeStar();
            showSafeToast('太聰明了！你用安全書籤連到正版官方網站！');
            setChaiTip('好棒！你看準了綠色鎖頭的正版網站，快去餵小雲朵龍吧！', 'happy');
          }
        } else {
          switchBrowserTab(bm);
        }
        return;
      }

      // 7. 播放安全卡通（data-play-video）
      var vidEl = target.closest('[data-play-video]');
      if (vidEl) {
        startSafeVideo(vidEl.getAttribute('data-play-video'));
        return;
      }

      // 8. 開始接星星安全小遊戲
      if (target.closest('#btn-start-star-game')) {
        startStarGame();
        return;
      }

      // 9. 檢舉假釣魚寵物網 -> 切換正版
      if (target.closest('#btn-go-real-pet')) {
        FX.playSafeStar();
        state.petIsRealSite = true;
        renderBrowser();
        showSafeToast('好眼力！你成功識破假釣魚網站，來到正版安全網站！');
        setChaiTip('太棒了！記得餵餵小雲朵龍，也要小心商店付費喔！', 'happy');
        return;
      }

      // 10. 餵食正版寵物
      if (target.closest('#btn-feed-pet')) {
        FX.playSafeStar();
        state.petFed = true;
        renderBrowser();
        if (state.petPaySafeDone) {
          completeMission('pet', '超棒！你識破釣魚網站又懂得付費先問爸媽，獲得「帳密安全」星星！');
        } else {
          showSafeToast('小雲朵龍吃得超開心！也可以點看看商店的彩虹衣服練習付費安全喔！');
          setChaiTip('小雲朵龍好喜歡你！點看看商店道具練習付費前怎麼做吧！', 'happy');
        }
        return;
      }

      // 11. 開啟寵物商店付費練習
      if (target.closest('#btn-open-pet-shop')) {
        FX.playClick();
        state.petAskPayOpen = true;
        renderBrowser();
        return;
      }

      // 12. 選擇先問爸爸媽媽
      if (target.closest('#btn-ask-parents-pay')) {
        state.petPaySafeDone = true;
        state.petAskPayOpen = false;
        state.petFed = true;
        renderBrowser();
        completeMission('pet', '太聰明了！識破假網站又懂得花錢先問爸媽，獲得「帳密安全」星星！');
        return;
      }

      // 13. 聊天室切換聯絡人
      var contactEl = target.closest('[data-chat-contact]');
      if (contactEl) {
        FX.playClick();
        state.chatContact = contactEl.getAttribute('data-chat-contact');
        renderChat();
        return;
      }

      // 14. 回覆媽媽
      if (target.closest('#btn-reply-mom')) {
        FX.playNotify();
        state.momReplied = true;
        renderChat();
        showSafeToast('好乖！和家人聊天是最安心的！');
        return;
      }

      // 15. 拒絕陌生人問個資
      if (target.closest('#btn-stranger-refuse')) {
        FX.playNotify();
        state.strangerStage = 2;
        renderChat();
        setChaiTip('小心！壞人竟然叫你不要告訴爸爸媽媽，這是超級危險的訊號！', 'alert');
        FX.maybeAutoSpeak('小心！這個陌生人叫你不要告訴爸爸媽媽，這是超級危險的訊號！');
        return;
      }

      // 16. 封鎖陌生人並告訴爸媽
      if (target.closest('#btn-stranger-block')) {
        state.strangerStage = 3;
        updateBadges();
        renderChat();
        completeMission('chat', '太勇敢了！你成功封鎖陌生人並告訴爸媽，獲得「聊天安全」星星！');
        return;
      }

      // 17. 信箱選擇信件
      var mailEl = target.closest('[data-mail-id]');
      if (mailEl) {
        FX.playClick();
        state.mailSelected = mailEl.getAttribute('data-mail-id');
        renderMail();
        return;
      }

      // 18. 刪除詐騙信
      if (target.closest('#btn-delete-scam-mail')) {
        FX.playSafeStar();
        state.mailScamDeleted = true;
        state.mailSelected = 'teacher';
        updateBadges();
        renderMail();
        showSafeToast('太厲害了！你認出詐騙信並把它丟進垃圾桶了！');
        setChaiTip('信鴿信箱變乾淨了！你是天生的安全小警探！', 'celebrate');
        return;
      }
    });
  }

  // ===== 初始化 =====
  function init() {
    // 填充靜態文字注音與吉祥物插畫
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
