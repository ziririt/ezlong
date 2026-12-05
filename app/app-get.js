/* EZLONG 웹앱 공용 「앱으로 설치」 안내 (2026-12-05)
 * 쓰는 법: 페이지 맨 끝에 <script src="https://ezlong.com/app/app-get.js" data-app="pdf" defer></script>
 *   data-app: pdf | convert | time | skyblue | ezscan | photo | battery | longlong
 *   data-before: (선택) 이 CSS 선택자 앞에 넣는다. 기본은 아래 광고(.ad-bottom) 앞, 없으면 footer 앞, 없으면 body 끝.
 * - 페이지의 <html lang> 을 따라 말을 바꾼다(언어를 바꾸면 따라 바뀐다).
 * - 앱 안(웹뷰)이나 홈 화면에 설치된 웹앱으로 열렸으면 보이지 않는다.
 * - 아이폰·아이패드·맥은 App Store, 안드로이드는 Google Play(정식 공개된 앱만), 그 밖은 둘 다.
 */
(function () {
  var S = document.currentScript;
  var key = (S && S.getAttribute('data-app')) || '';
  var APPS = {
    pdf:      { ios: '6831362185', play: 'com.ezlong.webpdf' },
    convert:  { ios: '6831877840', play: 'com.ezlong.ezconverter' },
    time:     { ios: '6793780938', play: 'com.ezlong.flipzenweather' },
    skyblue:  { ios: '', play: 'com.ziririt.simpletext' },  // 아이폰 새 버전(Pro) 심사 뒤 ios 채움
    ezscan:   { ios: '6831524445', play: 'com.ezlong.ezscan' },
    photo:    { ios: '6826869242', play: 'com.ezlong.phototime' },
    battery:  { ios: '6826663841', play: 'com.ezlong.batterylife' },
    longlong: { ios: '6825152239', play: 'com.longlong.app' }
  };
  var A = APPS[key];
  if (!A) return;

  var ua = navigator.userAgent || '';
  var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
  var inApp = /; wv\)|EzlongApp|FlipzenApp/i.test(ua) || (window.webkit && window.webkit.messageHandlers && !/Safari\//.test(ua));
  if (standalone || inApp) return;

  var isApple = /iPhone|iPad|iPod|Macintosh/.test(ua);
  var isAndroid = /Android/.test(ua);
  var showIOS = !isAndroid && !!A.ios;
  var showPlay = !!A.play && !isApple;
  if (!showIOS && !showPlay) return;

  var T = {
    ko: ['앱으로 설치하면 더 편합니다', '홈 화면에서 바로 열고, 더 빠르게 쓰세요.', '다운로드'],
    en: ['It works even better as an app', 'Open it right from your home screen, faster.', 'Download on the'],
    ja: ['アプリならもっと便利です', 'ホーム画面からすぐに開けて、もっと速く使えます。', 'ダウンロード'],
    'zh-hans': ['安装 App 用起来更方便', '从主屏幕直接打开，用起来更快。', '下载'],
    'zh-hant': ['安裝 App 用起來更方便', '從主畫面直接開啟，用起來更快。', '下載'],
    es: ['Es aún más cómodo con la app', 'Ábrela desde tu pantalla de inicio, más rápido.', 'Descárgala en'],
    fr: ["C'est encore plus pratique avec l'app", "Ouvrez-la depuis l'écran d'accueil, plus rapidement.", 'Télécharger sur'],
    de: ['Als App noch bequemer', 'Direkt vom Home-Bildschirm öffnen – schneller.', 'Laden im'],
    pt: ['É ainda mais prático com o app', 'Abra direto da tela inicial, mais rápido.', 'Baixar na'],
    it: ["Con l'app è ancora più comodo", 'Aprila dalla schermata Home, più velocemente.', 'Scarica su'],
    ru: ['В приложении ещё удобнее', 'Открывайте прямо с главного экрана — быстрее.', 'Загрузите в'],
    id: ['Lebih praktis dengan aplikasinya', 'Buka langsung dari layar utama, lebih cepat.', 'Unduh di'],
    vi: ['Dùng bằng ứng dụng tiện hơn', 'Mở ngay từ màn hình chính, nhanh hơn.', 'Tải về trên'],
    th: ['ใช้ผ่านแอปสะดวกกว่า', 'เปิดได้ทันทีจากหน้าจอโฮม เร็วกว่า', 'ดาวน์โหลดบน'],
    tr: ['Uygulamayla daha da kolay', 'Ana ekrandan hemen açın, daha hızlı.', "İndirin:"]
  };
  function pick() {
    var l = (document.documentElement.lang || navigator.language || 'en').toLowerCase();
    if (l.indexOf('zh') === 0) return /tw|hk|hant/.test(l) ? T['zh-hant'] : T['zh-hans'];
    return T[l.split('-')[0]] || T.en;
  }

  var css = '.ezget{max-width:560px;margin:16px auto 8px;padding:22px 20px;border-radius:22px;background:var(--card,#fff);box-shadow:0 6px 24px rgba(0,0,0,.08);text-align:center;font-family:inherit;box-sizing:border-box;width:calc(100% - 32px)}'
    + '.ezget h3{margin:0 0 6px;font-size:21px;font-weight:800;color:var(--ink,#111);letter-spacing:-.01em}'
    + '.ezget p{margin:0 0 16px;font-size:15px;color:var(--ink2,#666)}'
    + '.ezget .row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}'
    + '.ezget a{display:inline-flex;align-items:center;gap:10px;min-width:190px;justify-content:center;padding:12px 22px;border-radius:14px;background:#000;color:#fff;text-decoration:none;line-height:1.1;text-align:left}'
    + '.ezget a small{display:block;font-size:11px;opacity:.85}.ezget a b{display:block;font-size:19px;font-weight:700}'
    + '.ezget a:hover{opacity:.9}.ezget svg{flex:none}'
    + '@media (prefers-color-scheme:dark){.ezget a{background:#fff;color:#000}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var apple = '<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.2 1-4 2.5-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.1-1.2 2.9-2.4.9-1.3 1.3-2.7 1.3-2.8 0 0-2.4-1-2.4-4zM14 5.3c.7-.8 1.1-1.9 1-3-1 0-2.1.6-2.8 1.4-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.5 2.8-1.3z"/></svg>';
  var play = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path fill="#00d7fe" d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1z"/><path fill="#ffce00" d="m16.8 8.6-3.4 3.4 3.4 3.4 3.8-2.2c.9-.5.9-1.8 0-2.3z"/><path fill="#00f076" d="M3.6 2.3c.3-.2.8-.2 1.2 0l12 6.3-3.4 3.4z"/><path fill="#f6465a" d="m13.4 12 3.4 3.4-12 6.3c-.4.2-.9.2-1.2 0z"/></svg>';

  var box = document.createElement('section');
  box.className = 'ezget';
  function render() {
    var t = pick();
    var h = '<h3>' + t[0] + '</h3><p>' + t[1] + '</p><div class="row">';
    if (showIOS) h += '<a href="https://apps.apple.com/app/id' + A.ios + '" target="_blank" rel="noopener">' + apple + '<span><small>' + t[2] + '</small><b>App Store</b></span></a>';
    if (showPlay) h += '<a href="https://play.google.com/store/apps/details?id=' + A.play + '" target="_blank" rel="noopener">' + play + '<span><small>' + (t === T.en ? 'GET IT ON' : t[2]) + '</small><b>Google Play</b></span></a>';
    box.innerHTML = h + '</div>';
  }
  render();
  function place() {
    var sel = S && S.getAttribute('data-before');
    var ref = (sel && document.querySelector(sel)) || document.querySelector('.ad-bottom') || document.querySelector('footer');
    if (ref && ref.parentNode) ref.parentNode.insertBefore(box, ref); else document.body.appendChild(box);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', place); else place();
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
