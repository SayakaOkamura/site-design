/* いちばん上の細い帯：グループ各社と採用（3つの案で共通）。リンクを足す・直すのはここだけ。
   760px 以下は「BlueMemeグループ」を押すと一覧が開く。高さは --gb、各ページの固定の頭はその分だけ下げる */
(function(){
  var LINKS = [
    ['BlueMeme', 'https://www.bluememe.jp/'],
    ['OpenModels', 'https://www.openmodels.com/'],
    ['BlueMeme Partners', 'https://www.bmpartners.jp/'],
    ['マイクロコート', 'https://www.mccweb.com/'],
    ['アルターデザインコンサルティング', '']   /* いま見ているところ */
  ], RECRUIT = 'https://www.bluememe.jp/recruit/';
  var css = document.createElement('style');
  css.textContent =
    ':root{--gb:28px}' +
    '#gb{position:fixed; inset:0 0 auto; z-index:30; height:var(--gb); display:flex; align-items:center; justify-content:space-between; gap:18px; padding:0 clamp(14px,4vw,48px); background:#fff; color:#555; border-bottom:1px solid #e3e0e6; font:500 11px/1 "Zen Kaku Gothic New","Hiragino Kaku Gothic ProN","Yu Gothic",sans-serif; letter-spacing:.02em; white-space:nowrap}' +
    '#gb a{color:inherit; text-decoration:none} #gb a:hover,#gb a:focus-visible{color:#654087; text-decoration:underline; text-underline-offset:3px}' +
    '#gb .g{display:flex; align-items:center; gap:18px; height:100%}' +
    '#gb button{display:none; height:100%; padding:0; border:0; background:none; color:inherit; font:inherit; letter-spacing:inherit; cursor:pointer}' +
    '#gb .n{font-weight:700} #gb ul{display:flex; gap:18px; list-style:none; margin:0; padding:0} #gb [aria-current]{color:#1a1a1a; font-weight:700}' +
    '@media (max-width:760px){' +
      '#gb .n{display:none} #gb button{display:block; font-weight:700} #gb button::after{content:" ▾"} #gb.on button::after{content:" ▴"}' +
      '#gb ul{display:none; position:absolute; top:100%; left:0; right:0; flex-direction:column; gap:0; padding:4px clamp(14px,4vw,48px) 8px; background:#fff; border-bottom:1px solid #e3e0e6; box-shadow:0 8px 16px -8px rgba(40,20,60,.25)}' +
      '#gb.on ul{display:flex} #gb li{font-size:13px} #gb li>*{display:block; padding:11px 0} }';
  document.head.appendChild(css);
  var bar = document.createElement('div'); bar.id = 'gb';
  bar.innerHTML = '<div class="g"><span class="n">BlueMemeグループ</span><button type="button" aria-expanded="false" aria-controls="gbl">BlueMemeグループ</button><ul id="gbl">' +
    LINKS.map(function(l){ return '<li>' + (l[1] ? '<a href="' + l[1] + '" target="_blank" rel="noopener">' + l[0] + '</a>' : '<span aria-current="true">' + l[0] + '</span>') + '</li>'; }).join('') +
    '</ul></div><a href="' + RECRUIT + '" target="_blank" rel="noopener">採用</a>';
  document.body.prepend(bar);
  var b = bar.querySelector('button');
  function set(on){ bar.classList.toggle('on', on); b.setAttribute('aria-expanded', on); }
  b.addEventListener('click', function(){ set(!bar.classList.contains('on')); });
  document.addEventListener('click', function(e){ if (!bar.contains(e.target)) set(false); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') set(false); });
})();
