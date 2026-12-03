/**
 * illustrations.js
 * 100% 原創手繪風格向量插畫 (Original SVG Artwork)
 * 角色「柴柴小警探」、「小雲朵龍」與所有情境插圖均為原創設計，無版權爭議。
 */
(function (global) {
  'use strict';

  /**
   * 柴柴小警探 (Detective Chai) - 原創柴犬警探角色
   * mood: 'happy' | 'alert' | 'oops' | 'celebrate'
   */
  function detectiveChai(mood) {
    mood = mood || 'happy';
    var mouth = '<path d="M52 72 Q60 79 68 72" fill="none" stroke="#4A2E1B" stroke-width="3" stroke-linecap="round"/>';
    var eyes =
      '<circle cx="46" cy="58" r="4.5" fill="#2E1E12"/><circle cx="47.5" cy="56.5" r="1.6" fill="#FFF"/>' +
      '<circle cx="74" cy="58" r="4.5" fill="#2E1E12"/><circle cx="75.5" cy="56.5" r="1.6" fill="#FFF"/>';
    var extra = '';

    if (mood === 'oops') {
      eyes =
        '<path d="M41 55 L50 61 M50 55 L41 61" stroke="#2E1E12" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M70 55 L79 61 M79 55 L70 61" stroke="#2E1E12" stroke-width="3" stroke-linecap="round"/>';
      mouth = '<ellipse cx="60" cy="74" rx="5.5" ry="6.5" fill="#D94B4B" stroke="#4A2E1B" stroke-width="2.2"/>';
      extra = '<path d="M88 44 Q94 52 88 58 Q82 52 88 44 Z" fill="#6EC6FF" stroke="#2D8BD6" stroke-width="1.5"/>';
    } else if (mood === 'alert') {
      mouth = '<path d="M53 74 Q60 70 67 74" fill="none" stroke="#4A2E1B" stroke-width="3" stroke-linecap="round"/>';
      extra = '<circle cx="96" cy="24" r="12" fill="#FF5A5F"/><text x="96" y="29" text-anchor="middle" fill="#FFF" font-size="16" font-weight="900">!</text>';
    } else if (mood === 'celebrate') {
      eyes =
        '<path d="M40 58 Q46 51 52 58" fill="none" stroke="#2E1E12" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M68 58 Q74 51 80 58" fill="none" stroke="#2E1E12" stroke-width="3.2" stroke-linecap="round"/>';
      mouth = '<path d="M50 70 Q60 82 70 70 Z" fill="#FF7B89" stroke="#4A2E1B" stroke-width="2.5"/>';
      extra =
        '<polygon points="18,22 21,28 27,29 22,33 24,39 18,36 12,39 14,33 9,29 15,28" fill="#FFD166"/>' +
        '<polygon points="102,18 104,23 110,24 106,28 107,33 102,30 97,33 98,28 94,24 100,23" fill="#FF8FA3"/>';
    }

    return (
      '<svg viewBox="0 0 120 120" class="svg-chai" aria-hidden="true">' +
        '<circle cx="60" cy="64" r="50" fill="#FFF3D6"/>' +
        // 身體與披風
        '<path d="M30 108 Q60 88 90 108 Z" fill="#2E86AB"/>' +
        '<path d="M40 94 Q60 104 80 94 L76 112 L44 112 Z" fill="#1F6F8B"/>' +
        // 耳朵
        '<polygon points="28,44 38,18 52,36" fill="#E89C4A" stroke="#7A4419" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<polygon points="34,40 40,26 47,36" fill="#FFD4A3"/>' +
        '<polygon points="92,44 82,18 68,36" fill="#E89C4A" stroke="#7A4419" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<polygon points="86,40 80,26 73,36" fill="#FFD4A3"/>' +
        // 頭部
        '<ellipse cx="60" cy="61" rx="34" ry="30" fill="#F2A65A" stroke="#7A4419" stroke-width="2.5"/>' +
        // 柴犬白臉頰
        '<path d="M32 66 Q45 55 60 66 Q75 55 88 66 Q84 88 60 90 Q36 88 32 66 Z" fill="#FFF9EE"/>' +
        // 腮紅
        '<ellipse cx="38" cy="69" rx="5.5" ry="3.2" fill="#FFADAD" opacity="0.75"/>' +
        '<ellipse cx="82" cy="69" rx="5.5" ry="3.2" fill="#FFADAD" opacity="0.75"/>' +
        // 眉毛白點
        '<ellipse cx="47" cy="49" rx="4" ry="2.4" fill="#FFF9EE"/>' +
        '<ellipse cx="73" cy="49" rx="4" ry="2.4" fill="#FFF9EE"/>' +
        eyes +
        // 鼻子
        '<ellipse cx="60" cy="66" rx="4.8" ry="3.5" fill="#3B2314"/>' +
        mouth +
        // 偵探帽
        '<path d="M32 37 Q60 16 88 37 Z" fill="#6D4C41" stroke="#3E2723" stroke-width="2.2"/>' +
        '<ellipse cx="60" cy="37" rx="33" ry="6" fill="#8D6E63" stroke="#3E2723" stroke-width="2.2"/>' +
        '<circle cx="60" cy="21" r="4" fill="#FFD166" stroke="#3E2723" stroke-width="1.8"/>' +
        // 領結與金色星徽
        '<polygon points="60,92 63,99 70,100 65,105 66,112 60,108 54,112 55,105 50,100 57,99" fill="#FFD166" stroke="#B7791F" stroke-width="1.5"/>' +
        // 放大鏡
        '<circle cx="96" cy="84" r="11" fill="#D8F3FF" stroke="#457B9D" stroke-width="3.2"/>' +
        '<line x1="104" y1="92" x2="112" y2="102" stroke="#6D4C41" stroke-width="5" stroke-linecap="round"/>' +
        extra +
      '</svg>'
    );
  }

  /**
   * 中招後果插圖 (Kid-friendly cartoon consequences)
   * type: 'virus' | 'stranger' | 'money' | 'account' | 'scam'
   */
  function consequence(type) {
    if (type === 'virus') {
      return (
        '<svg viewBox="0 0 260 170" class="svg-consequence" aria-hidden="true">' +
          '<rect x="10" y="10" width="240" height="150" rx="22" fill="#FFF0F3"/>' +
          // 電腦螢幕
          '<rect x="52" y="24" width="156" height="104" rx="14" fill="#3A3A52" stroke="#22223B" stroke-width="3"/>' +
          '<rect x="64" y="36" width="132" height="80" rx="8" fill="#FF6B6B"/>' +
          '<rect x="108" y="128" width="44" height="14" fill="#6C6C8A"/>' +
          '<rect x="86" y="140" width="88" height="10" rx="5" fill="#4A4A68"/>' +
          // 螢幕上的大鎖頭
          '<rect x="114" y="68" width="32" height="26" rx="5" fill="#FFD166" stroke="#8C5A00" stroke-width="2.5"/>' +
          '<path d="M121 68 V58 A9 9 0 0 1 139 58 V68" fill="none" stroke="#FFF" stroke-width="4" stroke-linecap="round"/>' +
          '<circle cx="130" cy="81" r="3.5" fill="#8C5A00"/>' +
          // 搗蛋紫色病毒蟲 1
          '<g transform="translate(38,54)">' +
            '<circle cx="0" cy="0" r="18" fill="#8338EC" stroke="#4A1A8A" stroke-width="2.5"/>' +
            '<line x1="-12" y1="-15" x2="-18" y2="-24" stroke="#8338EC" stroke-width="3" stroke-linecap="round"/>' +
            '<line x1="12" y1="-15" x2="18" y2="-24" stroke="#8338EC" stroke-width="3" stroke-linecap="round"/>' +
            '<circle cx="-6" cy="-2" r="4" fill="#FFF"/><circle cx="-6" cy="-2" r="2" fill="#111"/>' +
            '<circle cx="6" cy="-2" r="4" fill="#FFF"/><circle cx="6" cy="-2" r="2" fill="#111"/>' +
            '<path d="M-7 8 Q0 3 7 8" fill="none" stroke="#FFF" stroke-width="2.2" stroke-linecap="round"/>' +
          '</g>' +
          // 搗蛋綠色病毒蟲 2
          '<g transform="translate(216,66)">' +
            '<circle cx="0" cy="0" r="16" fill="#38B000" stroke="#1E6000" stroke-width="2.5"/>' +
            '<line x1="-10" y1="-14" x2="-15" y2="-22" stroke="#38B000" stroke-width="3" stroke-linecap="round"/>' +
            '<line x1="10" y1="-14" x2="15" y2="-22" stroke="#38B000" stroke-width="3" stroke-linecap="round"/>' +
            '<circle cx="-5" cy="-2" r="3.5" fill="#FFF"/><circle cx="-5" cy="-2" r="1.7" fill="#111"/>' +
            '<circle cx="5" cy="-2" r="3.5" fill="#FFF"/><circle cx="5" cy="-2" r="1.7" fill="#111"/>' +
            '<path d="M-6 7 Q0 12 6 7" fill="none" stroke="#FFF" stroke-width="2" stroke-linecap="round"/>' +
          '</g>' +
        '</svg>'
      );
    }

    if (type === 'stranger') {
      return (
        '<svg viewBox="0 0 260 170" class="svg-consequence" aria-hidden="true">' +
          '<rect x="10" y="10" width="240" height="150" rx="22" fill="#FFF4E6"/>' +
          // 地圖卡片
          '<rect x="30" y="34" width="112" height="102" rx="12" fill="#E9F7EF" stroke="#40916C" stroke-width="3"/>' +
          '<path d="M40 112 Q78 86 130 62" fill="none" stroke="#74C69D" stroke-width="7" stroke-linecap="round"/>' +
          '<path d="M62 44 L88 126" fill="none" stroke="#B7E4C7" stroke-width="6" stroke-linecap="round"/>' +
          // 房子與學校標記
          '<polygon points="62,68 78,54 94,68" fill="#E76F51"/><rect x="67" y="68" width="22" height="18" fill="#F4A261"/>' +
          '<circle cx="114" cy="96" r="10" fill="#E63946"/><circle cx="114" cy="96" r="4" fill="#FFF"/>' +
          // 神秘人剪影
          '<circle cx="192" cy="58" r="22" fill="#3D405B"/>' +
          '<path d="M164 46 Q192 26 220 46 Z" fill="#2B2D42"/>' +
          '<rect x="162" y="44" width="60" height="7" rx="3" fill="#2B2D42"/>' +
          '<path d="M158 138 Q162 90 192 90 Q222 90 226 138 Z" fill="#3D405B"/>' +
          '<text x="192" y="66" text-anchor="middle" fill="#FFD166" font-size="22" font-weight="900">?</text>' +
          // 警告符號
          '<polygon points="142,24 162,58 122,58" fill="#FF595E" stroke="#FFF" stroke-width="3" stroke-linejoin="round"/>' +
          '<text x="142" y="52" text-anchor="middle" fill="#FFF" font-size="20" font-weight="900">!</text>' +
        '</svg>'
      );
    }

    if (type === 'money') {
      return (
        '<svg viewBox="0 0 260 170" class="svg-consequence" aria-hidden="true">' +
          '<rect x="10" y="10" width="240" height="150" rx="22" fill="#FFF5F5"/>' +
          // 小豬撲滿
          '<ellipse cx="96" cy="98" rx="46" ry="34" fill="#FFAFCC" stroke="#C9184A" stroke-width="3"/>' +
          '<ellipse cx="144" cy="98" rx="11" ry="9" fill="#FF8FAB" stroke="#C9184A" stroke-width="2.5"/>' +
          '<circle cx="142" cy="96" r="1.8" fill="#800F2F"/><circle cx="147" cy="96" r="1.8" fill="#800F2F"/>' +
          '<circle cx="122" cy="86" r="4" fill="#2B2D42"/>' +
          '<path d="M114 106 Q122 100 128 106" fill="none" stroke="#800F2F" stroke-width="2.5" stroke-linecap="round"/>' +
          '<rect x="74" y="126" width="12" height="16" rx="4" fill="#FF8FAB" stroke="#C9184A" stroke-width="2.5"/>' +
          '<rect x="110" y="126" width="12" height="16" rx="4" fill="#FF8FAB" stroke="#C9184A" stroke-width="2.5"/>' +
          // 飛走的錢幣與卡片
          '<circle cx="176" cy="54" r="13" fill="#FFD166" stroke="#B7791F" stroke-width="2.5"/><text x="176" y="59" text-anchor="middle" fill="#8C5A00" font-size="14" font-weight="900">$</text>' +
          '<circle cx="206" cy="40" r="11" fill="#FFD166" stroke="#B7791F" stroke-width="2.5"/><text x="206" y="45" text-anchor="middle" fill="#8C5A00" font-size="12" font-weight="900">$</text>' +
          '<circle cx="218" cy="76" r="10" fill="#FFD166" stroke="#B7791F" stroke-width="2.5"/><text x="218" y="80" text-anchor="middle" fill="#8C5A00" font-size="11" font-weight="900">$</text>' +
          '<path d="M148 76 Q175 64 198 48" fill="none" stroke="#E63946" stroke-width="3" stroke-dasharray="6 5"/>' +
          // 信用卡
          '<rect x="166" y="96" width="66" height="42" rx="7" fill="#457B9D" stroke="#1D3557" stroke-width="2.5"/>' +
          '<rect x="166" y="106" width="66" height="9" fill="#1D3557"/>' +
          '<rect x="174" y="122" width="22" height="7" rx="2" fill="#FFD166"/>' +
        '</svg>'
      );
    }

    if (type === 'account') {
      return (
        '<svg viewBox="0 0 260 170" class="svg-consequence" aria-hidden="true">' +
          '<rect x="10" y="10" width="240" height="150" rx="22" fill="#EEF4FF"/>' +
          // 難過的小寵物在泡泡裡
          '<circle cx="94" cy="88" r="46" fill="#D8F3FF" stroke="#4895EF" stroke-width="3" stroke-dasharray="7 5"/>' +
          '<ellipse cx="94" cy="95" rx="26" ry="22" fill="#72EFDD" stroke="#2B9348" stroke-width="2.5"/>' +
          '<circle cx="84" cy="90" r="3.5" fill="#1B4332"/><circle cx="104" cy="90" r="3.5" fill="#1B4332"/>' +
          '<path d="M87 104 Q94 98 101 104" fill="none" stroke="#1B4332" stroke-width="2.5" stroke-linecap="round"/>' +
          // 被拿走的鑰匙與釣鉤
          '<path d="M196 22 V68 Q196 82 182 82 Q170 82 170 70" fill="none" stroke="#6C757D" stroke-width="4" stroke-linecap="round"/>' +
          '<circle cx="184" cy="108" r="14" fill="#FFD166" stroke="#B7791F" stroke-width="3"/>' +
          '<circle cx="184" cy="108" r="5" fill="#EEF4FF"/>' +
          '<rect x="196" y="103" width="32" height="10" rx="3" fill="#FFD166" stroke="#B7791F" stroke-width="2.5"/>' +
          '<rect x="214" y="113" width="6" height="9" fill="#FFD166" stroke="#B7791F" stroke-width="2"/>' +
        '</svg>'
      );
    }

    // default 'scam' — 假中獎禮物盒陷阱
    return (
      '<svg viewBox="0 0 260 170" class="svg-consequence" aria-hidden="true">' +
        '<rect x="10" y="10" width="240" height="150" rx="22" fill="#FFF8E1"/>' +
        // 禮物盒
        '<rect x="76" y="88" width="108" height="58" rx="8" fill="#FF595E" stroke="#9B2226" stroke-width="3"/>' +
        '<rect x="121" y="88" width="18" height="58" fill="#FFD166"/>' +
        // 飛起的盒蓋
        '<rect x="64" y="54" width="106" height="18" rx="6" fill="#FF758F" stroke="#9B2226" stroke-width="3" transform="rotate(-16 117 63)"/>' +
        // 彈出的釣魚鉤與警告蟲
        '<path d="M130 88 Q116 74 132 62 Q148 52 132 40" fill="none" stroke="#6C757D" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="132" cy="36" r="18" fill="#8338EC" stroke="#3C096C" stroke-width="2.5"/>' +
        '<circle cx="126" cy="34" r="3.5" fill="#FFF"/><circle cx="126" cy="34" r="1.8" fill="#111"/>' +
        '<circle cx="138" cy="34" r="3.5" fill="#FFF"/><circle cx="138" cy="34" r="1.8" fill="#111"/>' +
        '<path d="M124 44 Q132 39 140 44" fill="none" stroke="#FFF" stroke-width="2.2" stroke-linecap="round"/>' +
        // 假星星紙屑
        '<text x="48" y="52" font-size="22">⚠️</text>' +
        '<text x="194" y="56" font-size="22">🪝</text>' +
      '</svg>'
    );
  }

  /**
   * 網路安全小英雄金色徽章
   */
  function heroBadge() {
    return (
      '<svg viewBox="0 0 180 180" class="svg-hero-badge" aria-hidden="true">' +
        // 緞帶尾巴
        '<polygon points="56,124 38,170 66,158 84,174 88,128" fill="#E63946" stroke="#9B2226" stroke-width="2.5"/>' +
        '<polygon points="124,124 142,170 114,158 96,174 92,128" fill="#E63946" stroke="#9B2226" stroke-width="2.5"/>' +
        // 外圈光芒
        '<circle cx="90" cy="82" r="64" fill="#FFD166" stroke="#D97706" stroke-width="4"/>' +
        '<circle cx="90" cy="82" r="53" fill="#FFF3B0" stroke="#F59E0B" stroke-width="3" stroke-dasharray="8 4"/>' +
        // 盾牌
        '<path d="M90 36 L128 50 V84 C128 108 110 124 90 132 C70 124 52 108 52 84 V50 Z" fill="#2A9D8F" stroke="#1B6B61" stroke-width="3.5"/>' +
        // 中央大星星
        '<polygon points="90,54 98,72 117,74 102,87 106,106 90,96 74,106 78,87 63,74 82,72" fill="#FFD166" stroke="#FFF" stroke-width="2.5" stroke-linejoin="round"/>' +
        // 閃爍小星
        '<circle cx="24" cy="34" r="5" fill="#FFD166"/>' +
        '<circle cx="156" cy="40" r="6" fill="#FF8FA3"/>' +
        '<circle cx="152" cy="112" r="4" fill="#6EC6FF"/>' +
      '</svg>'
    );
  }

  /**
   * 神奇寵物村正版原創電子寵物「小雲朵龍」
   */
  function petCloudDragon(happy) {
    var mouth = happy
      ? '<path d="M68 78 Q80 90 92 78" fill="none" stroke="#1D3557" stroke-width="3.5" stroke-linecap="round"/>'
      : '<path d="M72 80 Q80 86 88 80" fill="none" stroke="#1D3557" stroke-width="3" stroke-linecap="round"/>';
    var hearts = happy
      ? '<text x="122" y="36" font-size="22">💖</text><text x="22" y="42" font-size="18">✨</text>'
      : '';
    return (
      '<svg viewBox="0 0 160 130" class="svg-pet" aria-hidden="true">' +
        '<ellipse cx="80" cy="112" rx="44" ry="10" fill="#D8F3FF"/>' +
        // 小翅膀
        '<path d="M40 72 Q18 52 34 44 Q46 54 48 68 Z" fill="#A8DADC" stroke="#457B9D" stroke-width="2.5"/>' +
        '<path d="M120 72 Q142 52 126 44 Q114 54 112 68 Z" fill="#A8DADC" stroke="#457B9D" stroke-width="2.5"/>' +
        // 雲朵身體
        '<circle cx="56" cy="76" r="24" fill="#90E0EF" stroke="#0077B6" stroke-width="2.5"/>' +
        '<circle cx="104" cy="76" r="24" fill="#90E0EF" stroke="#0077B6" stroke-width="2.5"/>' +
        '<circle cx="80" cy="64" r="32" fill="#CAF0F8" stroke="#0077B6" stroke-width="2.5"/>' +
        '<ellipse cx="80" cy="84" rx="34" ry="22" fill="#CAF0F8"/>' +
        // 頭頂小角
        '<polygon points="62,36 68,18 76,34" fill="#FFD166" stroke="#B7791F" stroke-width="2"/>' +
        '<polygon points="98,36 92,18 84,34" fill="#FFD166" stroke="#B7791F" stroke-width="2"/>' +
        // 眼睛與腮紅
        '<circle cx="67" cy="64" r="5" fill="#1D3557"/><circle cx="69" cy="62" r="1.8" fill="#FFF"/>' +
        '<circle cx="93" cy="64" r="5" fill="#1D3557"/><circle cx="95" cy="62" r="1.8" fill="#FFF"/>' +
        '<ellipse cx="56" cy="74" rx="6" ry="3.5" fill="#FFADAD"/>' +
        '<ellipse cx="104" cy="74" rx="6" ry="3.5" fill="#FFADAD"/>' +
        mouth +
        hearts +
      '</svg>'
    );
  }

  /**
   * 彩虹小影音原創正版卡通縮圖
   */
  function cartoonThumb(kind) {
    if (kind === 'space') {
      return (
        '<svg viewBox="0 0 220 120" class="svg-thumb" aria-hidden="true">' +
          '<rect width="220" height="120" rx="12" fill="#1D2D50"/>' +
          '<circle cx="34" cy="26" r="2.5" fill="#FFF"/><circle cx="186" cy="24" r="3" fill="#FFD166"/>' +
          '<circle cx="194" cy="88" r="2.5" fill="#FFF"/><circle cx="52" cy="96" r="2" fill="#A8DADC"/>' +
          // 土星
          '<circle cx="164" cy="54" r="20" fill="#F4A261"/>' +
          '<ellipse cx="164" cy="54" rx="34" ry="8" fill="none" stroke="#FFD166" stroke-width="4" transform="rotate(-15 164 54)"/>' +
          // 火箭
          '<g transform="translate(82,62) rotate(-25)">' +
            '<path d="M0 -28 C14 -14 14 12 10 22 H-10 C-14 12 -14 -14 0 -28 Z" fill="#FFF" stroke="#E63946" stroke-width="2.5"/>' +
            '<path d="M-10 10 L-20 24 L-8 20 Z" fill="#E63946"/>' +
            '<path d="M10 10 L20 24 L8 20 Z" fill="#E63946"/>' +
            '<circle cx="0" cy="-4" r="7" fill="#6EC6FF" stroke="#1D3557" stroke-width="2"/>' +
            '<path d="M-6 22 Q0 38 6 22 Z" fill="#FFD166"/>' +
          '</g>' +
        '</svg>'
      );
    }
    return (
      '<svg viewBox="0 0 220 120" class="svg-thumb" aria-hidden="true">' +
        '<rect width="220" height="120" rx="12" fill="#D8F3FF"/>' +
        '<circle cx="180" cy="28" r="16" fill="#FFD166"/>' +
        '<rect x="0" y="88" width="220" height="32" fill="#95D5B2"/>' +
        // 可愛刷牙小貓
        '<polygon points="82,42 90,22 102,38" fill="#FFB703" stroke="#9C6644" stroke-width="2"/>' +
        '<polygon points="138,42 130,22 118,38" fill="#FFB703" stroke="#9C6644" stroke-width="2"/>' +
        '<ellipse cx="110" cy="64" rx="30" ry="26" fill="#FFD166" stroke="#9C6644" stroke-width="2.5"/>' +
        '<circle cx="99" cy="58" r="4" fill="#2B2D42"/><circle cx="121" cy="58" r="4" fill="#2B2D42"/>' +
        '<rect x="98" y="70" width="24" height="10" rx="5" fill="#FFF" stroke="#9C6644" stroke-width="2"/>' +
        '<line x1="126" y1="76" x2="156" y2="68" stroke="#4895EF" stroke-width="5" stroke-linecap="round"/>' +
        '<circle cx="94" cy="72" r="5" fill="#FFF" opacity="0.9"/><circle cx="126" cy="70" r="4" fill="#FFF" opacity="0.9"/>' +
      '</svg>'
    );
  }

  global.Illustrations = {
    detectiveChai: detectiveChai,
    consequence: consequence,
    heroBadge: heroBadge,
    petCloudDragon: petCloudDragon,
    cartoonThumb: cartoonThumb
  };
})(window);
