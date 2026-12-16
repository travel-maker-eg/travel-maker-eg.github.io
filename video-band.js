/* Travel Maker - the Egypt film band under the home poster.
 *
 * The home page is a single full-screen poster painted by the bundle, so there
 * is no room inside it for a section. This file adds one band of its own below
 * the poster (a sibling of #root, so the bundle's tree is never touched) and
 * only while the home poster is on screen.
 *
 * The film is a YouTube video by Sajad Machu, not ours: it is embedded, it
 * keeps his channel on the player, and the band credits him. Click to play -
 * nothing is requested from YouTube until the visitor presses play, so the page
 * loads no third-party script and makes no sound on arrival.
 */
(function () {
  var VIDEO_ID = 'yNtOKPxu77M';
  var POSTER = '/video/egypt-poster.jpg';
  var WATCH = 'https://youtu.be/' + VIDEO_ID;
  var CHANNEL = 'https://www.youtube.com/@Sajad_machu';

  var COPY = {
    en: {
      dir: 'ltr',
      eyebrow: 'Travel Maker',
      title: 'A minute in Egypt',
      sub: 'A short cinematic film, shot in Egypt.',
      play: 'Play the film',
      credit: 'Film by Sajad Machu - watch on YouTube',
      iframeTitle: 'IN EGYPT - a cinematic film by Sajad Machu'
    },
    ar: {
      dir: 'rtl',
      eyebrow: 'ترافيل ماكير',
      title: 'دقيقة في مصر',
      sub: 'فيلم سينمائي قصير، صوّر في مصر.',
      play: 'شغّل الفيلم',
      credit: 'فيلم Sajad Machu - شاهده على يوتيوب',
      iframeTitle: 'في مصر - فيلم سينمائي قصير لـ Sajad Machu'
    }
  };

  var CSS = [
    '#tm-video{background:#0b1a21;color:#faf7f2;padding:clamp(30px,6vw,66px) clamp(18px,5vw,32px)',
    ' clamp(34px,6vw,60px);font-family:inherit;text-align:center;',
    'background-image:radial-gradient(ellipse at 50% 0%,rgba(241,119,36,.13) 0%,rgba(11,26,33,0) 62%)}',
    '#tm-video .tm-video-inner{max-width:880px;margin:0 auto}',
    '#tm-video .tm-video-eyebrow{margin:0 0 10px;font-size:11.5px;font-weight:700;letter-spacing:.18em;',
    'text-transform:uppercase;color:#f17724}',
    '#tm-video .tm-video-title{margin:0;font-size:clamp(23px,5.4vw,38px);font-weight:700;line-height:1.08;',
    'letter-spacing:-.02em;color:#faf7f2}',
    '#tm-video .tm-video-sub{margin:10px auto 0;max-width:34em;font-size:clamp(13px,3.4vw,15.5px);',
    'line-height:1.45;color:rgba(250,247,242,.74)}',
    '#tm-video .tm-video-sub a{color:#faf7f2;text-decoration:underline;text-underline-offset:2px}',
    '#tm-video .tm-video-frame{display:block;position:relative;width:100%;aspect-ratio:16/9;margin:',
    'clamp(18px,4vw,30px) auto 0;padding:0;border:0;border-radius:16px;overflow:hidden;',
    'background:#000;cursor:pointer;box-shadow:0 18px 44px rgba(0,0,0,.42);-webkit-appearance:none}',
    '#tm-video .tm-video-frame:focus-visible{outline:3px solid #f17724;outline-offset:3px}',
    '#tm-video .tm-video-poster{display:block;width:100%;height:100%;object-fit:cover;',
    'transition:transform .5s ease,opacity .3s ease}',
    '#tm-video .tm-video-frame:hover .tm-video-poster{transform:scale(1.02)}',
    '#tm-video .tm-video-scrim{position:absolute;inset:0;pointer-events:none;',
    'background:linear-gradient(to top,rgba(9,28,38,.55) 0%,rgba(9,28,38,.08) 42%,rgba(9,28,38,0) 70%)}',
    '#tm-video .tm-video-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);',
    'width:clamp(58px,13vw,76px);height:clamp(58px,13vw,76px);border-radius:50%;background:#f17724;',
    'display:flex;align-items:center;justify-content:center;',
    'box-shadow:0 10px 26px rgba(0,0,0,.45);transition:transform .18s ease,background .18s ease}',
    '#tm-video .tm-video-frame:hover .tm-video-play{transform:translate(-50%,-50%) scale(1.07);background:#ff8a3d}',
    '#tm-video .tm-video-play svg{width:38%;height:38%;margin-inline-start:8%;fill:#fff}',
    '#tm-video .tm-video-credit{display:inline-block;margin:16px 0 0;font-size:12.5px;font-weight:600;',
    'letter-spacing:.02em;color:rgba(250,247,242,.72);text-decoration:none;',
    'border-bottom:1px solid rgba(250,247,242,.28);padding-bottom:2px}',
    '#tm-video .tm-video-credit:hover{color:#faf7f2;border-bottom-color:#f17724}',
    '#tm-video .tm-video-iframe{display:block;width:100%;height:100%;border:0}',
    '@media (prefers-reduced-motion:reduce){#tm-video .tm-video-poster,#tm-video .tm-video-play{transition:none}}',
    /* Phones: leave the top of the band showing under the poster, so it is
       obvious there is more below. The poster keeps its whole height and stays
       centred; only the empty navy space around it gives up 104px. */
    '@media (max-width:999px){.tm-home{min-height:calc(100vh - 104px)}}'
  ].join('');

  function pageLang() {
    var buttons = document.querySelectorAll('button[aria-label]');
    for (var i = 0; i < buttons.length; i++) {
      var label = buttons[i].getAttribute('aria-label') || '';
      if (label.indexOf('\u0627\u0644\u0639\u0631\u0628\u064a\u0629') >= 0) return 'ar';
      if (label.indexOf('English') >= 0) return 'en';
    }
    return 'en';
  }

  function injectCSS() {
    if (document.getElementById('tm-video-css')) return;
    var s = document.createElement('style');
    s.id = 'tm-video-css';
    s.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(s);
  }

  var band = null;

  function build() {
    var c = COPY.en;
    var sec = document.createElement('section');
    sec.id = 'tm-video';
    sec.setAttribute('aria-labelledby', 'tm-video-title');
    sec.innerHTML =
      '<div class="tm-video-inner">' +
        '<p class="tm-video-eyebrow" data-t="eyebrow"></p>' +
        '<h2 class="tm-video-title" id="tm-video-title" data-t="title"></h2>' +
        '<p class="tm-video-sub" data-t="sub"></p>' +
        '<button class="tm-video-frame" type="button" data-t="play">' +
          '<img class="tm-video-poster" src="' + POSTER + '" alt="" width="1280" height="720" ' +
            'loading="lazy" decoding="async">' +
          '<span class="tm-video-scrim" aria-hidden="true"></span>' +
          '<span class="tm-video-play" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" focusable="false"><path d="M8 5.2v13.6L19 12z"/></svg>' +
          '</span>' +
        '</button>' +
        '<a class="tm-video-credit" data-t="credit" href="' + WATCH + '" target="_blank" rel="noopener"></a>' +
      '</div>';
    sec.querySelector('.tm-video-frame').addEventListener('click', play);
    return sec;
  }

  function play() {
    if (!band) return;
    var frame = band.querySelector('.tm-video-frame');
    if (!frame) return;
    var c = COPY[band.dataset.lang || 'en'] || COPY.en;
    var wrap = document.createElement('div');
    wrap.className = 'tm-video-frame';
    var f = document.createElement('iframe');
    f.className = 'tm-video-iframe';
    f.src = 'https://www.youtube-nocookie.com/embed/' + VIDEO_ID +
      '?autoplay=1&rel=0&playsinline=1&modestbranding=1';
    f.title = c.iframeTitle;
    f.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    f.setAttribute('allowfullscreen', '');
    wrap.appendChild(f);
    frame.parentNode.replaceChild(wrap, frame);
  }

  function applyLang() {
    if (!band) return;
    var lang = pageLang();
    if (band.dataset.lang === lang) return;
    var c = COPY[lang] || COPY.en;
    band.dataset.lang = lang;
    band.setAttribute('dir', c.dir);
    band.setAttribute('lang', lang);
    var slots = band.querySelectorAll('[data-t]');
    for (var i = 0; i < slots.length; i++) {
      var key = slots[i].getAttribute('data-t');
      if (key === 'play') {
        slots[i].setAttribute('aria-label', c.play + ' - ' + c.title);
      } else {
        slots[i].textContent = c[key] || '';
      }
    }
  }

  function mount() {
    var root = document.getElementById('root');
    return root || document.body;
  }

  function ensure() {
    if (!document.body) return;
    var home = document.querySelector('.tm-home');
    if (!home) {
      if (band) { band.parentNode && band.parentNode.removeChild(band); band = null; }
      return;
    }
    var root = mount();
    if (!root) return;
    injectCSS();
    if (!band) band = build();
    /* The bundle owns #root and re-appends its own tree on every render, which
       can push this section in front of the poster. Put it back last. */
    if (band.parentNode !== root || root.lastElementChild !== band) {
      root.appendChild(band);
    }
    applyLang();
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    setTimeout(function () { queued = false; ensure(); }, 60);
  }

  ensure();
  document.addEventListener('DOMContentLoaded', ensure);
  window.addEventListener('load', function () { ensure(); setTimeout(ensure, 800); });
  try { new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  var tries = 0, iv = setInterval(function () { ensure(); if (++tries > 40) clearInterval(iv); }, 400);
})();
