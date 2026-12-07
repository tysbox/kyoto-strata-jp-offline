// v6-bridge.js — kyoto-index-v6.html（提供されたまま）とアプリを接続する
// v6 本体は一切変更せず、このファイルを sw.js が index-v6.html の末尾に注入する。
// 物語リンク（#story-01〜10）をアプリの物語詳細（親ウィンドウの openStory）へ接続。
(function(){
  // story-01〜10 → H1〜H10
  document.querySelectorAll('a.story-link[href^="#story-"]').forEach(a=>{
    a.addEventListener('click',ev=>{
      ev.preventDefault();
      const n=parseInt(a.getAttribute('href').replace('#story-',''),10);
      const h='H'+n;
      location.href='./app#story='+h;
    });
  });
// 幕リンク（#act-XX-body）→ アプリの幕詳細へ
  document.querySelectorAll('a.act-link[href^="#act-"]').forEach(a=>{
    a.addEventListener('click',ev=>{
      ev.preventDefault();
      const n=parseInt(a.getAttribute('href').replace('#act-','').replace('-body',''),10);
      const sc='SC'+n;
      location.href='./app#sc='+sc;
    });
  });

  // 人物・舞台チップ → app.html?q=チップ名 で検索
  document.querySelectorAll('.chip').forEach(c=>{
    c.style.cursor='pointer';
    c.addEventListener('click',()=>{
      location.href='./app?q='+encodeURIComponent(c.textContent.trim());
    });
  });

  // ---- フッターナビ（アプリと同じ5入口・同一形式）を追加 ----
  const nav=document.createElement('nav');
  nav.style.cssText='position:fixed;left:0;right:0;bottom:0;display:flex;background:var(--surface);border-top:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom,0px);z-index:6;font:15px/1.8 Georgia,"Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif;';
  const a=(h,t,s,on)=>`<a href="${h}" style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px 0;font-size:13px;font-weight:600;letter-spacing:.3em;text-decoration:none;line-height:1.5;${on?'color:var(--br);border-top:3px solid var(--br);margin-top:-1px':'color:var(--muted)'}">${t}<i style="font-style:normal;font-size:11px;font-weight:600;letter-spacing:.05em;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis">${s}</i></a>`;
  nav.innerHTML=a('./app?v=goju','名所','索引')+a('./app?v=cat','事柄','年代別')+a('./index-v6','背景','物語',true)+a('./art','美術','工芸史')+a('./figures','人物','索引');
  document.body.appendChild(nav);
  document.body.style.paddingBottom='calc(96px + env(safe-area-inset-bottom,0px))';

  // ---- テーマ（ダーク/ライト）対応 ----
  const st=document.createElement('style');
  st.textContent='@media(prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#101226;--surface:#202446;--ink:#E7E5EF;--muted:#B9B8D4;--line:#343A66;--br:#E0BB68;color-scheme:dark}}'
    +':root[data-theme="dark"]{--bg:#101226;--surface:#202446;--ink:#E7E5EF;--muted:#B9B8D4;--line:#343A66;--br:#E0BB68;color-scheme:dark}'
    +':root[data-theme="dark"] .intro{color:#B9B8D4}'
    +':root[data-theme="dark"] .pre p{color:#E7E5EF}'
    +':root[data-theme="dark"]{--goldbg:#2B3058;--violetbg:#2B3058}'
    +':root[data-theme="dark"] .mini.c{background:var(--goldbg)}'
    +':root[data-theme="dark"] .mini.p{background:var(--violetbg)}'
    +':root[data-theme="dark"] .lane.c{background:var(--goldbg)}'
    +':root[data-theme="dark"] .lane.p{background:var(--violetbg)}'
    +':root[data-theme="dark"] .mini.c b{color:#e0bb68!important}'
    +':root[data-theme="dark"] .mini.p b{color:#c9aee6!important}'
    +':root[data-theme="dark"] .lane.c h3{color:#e0bb68!important}'
    +':root[data-theme="dark"] .lane.p h3{color:#c9aee6!important}'
    +':root[data-theme="dark"] .mini.p{background:#2B3058}'
    +':root[data-theme="dark"] .lane.c{background:#2B3058}'
    +':root[data-theme="dark"] .lane.p{background:#2B3058}'
    +':root[data-theme="dark"] .chip{background:#202446;color:#E7E5EF}'
    +':root[data-theme="dark"] .links .story-link{color:#E7E5EF}'
    +':root[data-theme="dark"] .links .act-link{color:#E7E5EF}'
    +':root[data-theme="dark"] .footnote{color:#B9B8D4}'
    +':root[data-theme="dark"] .p2head span{color:#B9B8D4}'
    +':root[data-theme="dark"] .kicker{color:#B9B8D4}'
    +':root[data-theme="dark"] .subtitle{color:#B9B8D4}'
    +':root[data-theme="dark"] .next{color:#B9B8D4}'
    +':root[data-theme="dark"] .chevron{color:#B9B8D4}'
    +':root[data-theme="dark"] .row-head .divider{color:#343A66}'
    +':root[data-theme="dark"] .row-head .era{color:#B9B8D4}'
    +':root[data-theme="dark"] .people h4{color:#B9B8D4}'
    +':root[data-theme="dark"] .lane h3{color:#e0bb68}'
    +':root[data-theme="dark"] .mini b{color:#e0bb68}'
    +':root[data-theme="dark"] nav{background:#202446;border-top-color:#343A66}'
    +':root[data-theme="dark"] nav a{color:#B9B8D4}'
    +':root[data-theme="dark"] nav a[href*="index-v6"]{color:#E0BB68;font-weight:600}'
    +':root[data-theme="dark"] #th{background:#202446;color:#B9B8D4;border-color:#343A66}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .intro{color:#B9B8D4}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .pre p{color:#E7E5EF}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]){--goldbg:#2B3058;--violetbg:#2B3058}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .mini.c{background:var(--goldbg)}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .mini.p{background:var(--violetbg)}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .lane.c{background:var(--goldbg)}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .lane.p{background:var(--violetbg)}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .mini.c b{color:#e0bb68!important}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .mini.p b{color:#c9aee6!important}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .lane.c h3{color:#e0bb68!important}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .lane.p h3{color:#c9aee6!important}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .mini.p{background:#2B3058}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .lane.c{background:#2B3058}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .lane.p{background:#2B3058}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .chip{background:#202446;color:#E7E5EF}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .links .story-link{color:#E7E5EF}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .links .act-link{color:#E7E5EF}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .footnote{color:#B9B8D4}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .p2head span{color:#B9B8D4}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .kicker{color:#B9B8D4}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .subtitle{color:#B9B8D4}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .next{color:#B9B8D4}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .chevron{color:#B9B8D4}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .row-head .divider{color:#343A66}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .row-head .era{color:#B9B8D4}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .people h4{color:#B9B8D4}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .lane h3{color:#e0bb68}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .mini b{color:#e0bb68}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) nav{background:#202446;border-top-color:#343A66}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) nav a{color:#B9B8D4}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) nav a[href*="index-v6"]{color:#E0BB68;font-weight:600}}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) #th{background:#202446;color:#B9B8D4;border-color:#343A66}}'
    +'#th{position:fixed;left:12px;top:12px;z-index:10;font-size:11px;border:1px solid var(--line);border-radius:3px;padding:2px 8px;background:var(--surface);color:var(--muted);cursor:pointer}';
  document.head.appendChild(st);
  const th=document.createElement('button');
  th.id='th';th.textContent='自動';
  document.body.appendChild(th);
  const apply=()=>{const m=(()=>{try{return JSON.parse(localStorage.getItem('kst'))||'auto'}catch(x){return 'auto'}})();if(m==='auto')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=m;th.textContent=m==='auto'?'自動':m==='light'?'ライト':'ダーク';document.querySelector('meta[name=theme-color]').content=m==='dark'?'#101226':'#EEEFE6'};
  th.addEventListener('click',()=>{const m=(()=>{try{return JSON.parse(localStorage.getItem('kst'))||'auto'}catch(x){return 'auto'}})();const n=m==='auto'?'light':m==='light'?'dark':'auto';localStorage.setItem('kst',JSON.stringify(n));apply()});
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change',apply);
  apply();
})();
