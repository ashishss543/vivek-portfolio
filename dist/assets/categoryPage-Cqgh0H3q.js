import{i as D,W as l,p as G,g as B,r as F}from"./workCategoriesData-BQdAluyO.js";function H(d){return`${d.embedBase}&autoplay=1&playsinline=1`}function A(){const d=document.getElementById("category-page-root");if(!d)return;D();const N=document.body.dataset.workCategory||"commercials",b=Math.max(0,l.findIndex(e=>e.id===N)),i=l[b],E=l[(b+1)%l.length],L=l[(b-1+l.length)%l.length];document.title=`${i.name} — VIVEK Cinematographer Portfolio`,d.innerHTML=`
    <!-- FLOATING HEADER / NAVIGATION -->
    <header class="site-header" id="site-header">
      <div class="header-inner">
        <a href="/" class="brand-logo" aria-label="Vivek Films Portfolio Home">
          <img
            src="/assets/vivek-films-header-logo.png"
            alt="VS Vivek Films"
            class="brand-logo-img"
            width="560"
            height="431"
            decoding="async"
            draggable="false"
          />
        </a>
        <nav class="main-nav" aria-label="Main Navigation">
          <ul class="nav-list">
            <li class="nav-item">
              <a href="/#work" class="nav-link is-current">
                <span class="link-label">WORK</span>
              </a>
            </li>
            <li class="nav-separator" aria-hidden="true">/</li>
            <li class="nav-item">
              <a href="/#about" class="nav-link">
                <span class="link-label">ABOUT</span>
              </a>
            </li>
            <li class="nav-separator" aria-hidden="true">/</li>
            <li class="nav-item">
              <a href="/#contact" class="nav-link">
                <span class="link-label">CONTACT</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>

    <main class="category-page-main">
      <div class="works-container">

        <!-- Category Top Breadcrumb & Editorial Hero -->
        <header class="category-hero" id="category-hero">
          <div class="category-breadcrumb-row">
            <a href="/#work" class="category-back-link">
              <span aria-hidden="true">←</span>
              <span>Work</span>
            </a>
          </div>

          <h1 class="category-hero-title">${i.name}</h1>
          <p class="category-hero-tagline">${i.tagline}</p>

          <!-- Direct Switcher Between Dedicated Category Pages -->
          <nav class="category-page-nav" aria-label="Switch work category">
            ${l.map(e=>`
              <a
                href="${e.href}"
                class="work-cat-tab ${e.id===i.id?"is-active":""}"
                ${e.id===i.id?'aria-current="page"':""}
              >
                <span class="work-cat-tab-idx">${e.index}</span>
                <span class="work-cat-tab-label">${e.name}</span>
              </a>
            `).join("")}
          </nav>
        </header>

        <!-- Dedicated Category Works Gallery -->
        <section class="category-gallery-section" aria-label="${i.name} Works">
          <div class="category-works-grid" id="category-works-grid"></div>
        </section>

        <!-- Next / Previous Category Bar -->
        <nav class="category-pagination" aria-label="Adjacent work categories">
          <a href="${L.href}" class="category-page-jump is-prev">
            <span class="category-jump-eyebrow">← Previous</span>
            <span class="category-jump-name">${L.name}</span>
          </a>
          <a href="${E.href}" class="category-page-jump is-next">
            <span class="category-jump-eyebrow">Next →</span>
            <span class="category-jump-name">${E.name}</span>
          </a>
        </nav>

        <!-- Closing Credit Bar -->
        <footer class="works-outro-bar">
          <span class="outro-credit">VS Films — Mumbai</span>
          <a href="/#work" class="btn-back-top">
            <span aria-hidden="true">←</span>
            <span>Back to Work</span>
          </a>
        </footer>
      </div>
    </main>

    <!-- FULL-SCREEN BORDERLESS CINEMA SCREENING OVERLAY -->
    <div class="work-lightbox" id="work-lightbox" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="lightbox-title">
      <div class="lightbox-backdrop" id="lightbox-backdrop"></div>
      <div class="lightbox-dialog" id="lightbox-dialog">
        <div class="lightbox-topbar">
          <span class="lightbox-counter" id="lightbox-counter">01 / 03</span>
          <button type="button" class="lightbox-close" id="lightbox-close" aria-label="Close screening view">✕</button>
        </div>

        <div class="lightbox-stage is-landscape" id="lightbox-stage">
          <img
            id="lightbox-poster"
            class="lightbox-poster"
            alt=""
            aria-hidden="true"
            draggable="false"
          />
          <iframe
            id="lightbox-iframe"
            class="lightbox-iframe"
            src="about:blank"
            frameborder="0"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            title="Film Player"
            allowfullscreen
          ></iframe>
        </div>

        <div class="lightbox-details">
          <div class="lightbox-details-main">
            <span class="lightbox-meta" id="lightbox-meta"></span>
            <h3 class="lightbox-title" id="lightbox-title"></h3>
          </div>
          <div class="lightbox-nav">
            <button type="button" class="lightbox-nav-btn" id="lightbox-prev" aria-label="Previous work">← Prev</button>
            <button type="button" class="lightbox-nav-btn" id="lightbox-next" aria-label="Next work">Next →</button>
          </div>
        </div>
      </div>
    </div>
  `;const r=document.getElementById("category-works-grid"),o=i.items,T=o.filter(e=>e.orientation==="vertical").length,u=o.length>=3&&T>=Math.ceil(o.length*.75);u&&(r.classList.add("is-vertical-grid"),o.length===3&&r.classList.add("is-cols-3"));let n=0;o.forEach((e,t)=>{const a=document.createElement("article"),R=!u&&t===0?"is-lead":"",V=e.wideInGrid?"is-wide-feature":"";a.className=`category-work-card ${R} ${V}`.trim(),a.setAttribute("tabindex","0"),a.setAttribute("role","button"),a.setAttribute("aria-label",`${e.title} — ${i.name}. ${e.type==="video"?"Click to watch film.":"Click to inspect frame."}`);const W=e.type==="video"&&!!e.vimeoId,j=!e.wideInGrid&&u&&typeof e.thumbnail=="string"&&e.thumbnail.includes("-d_1280")?e.thumbnail.replace("-d_1280","-d_640"):e.thumbnail;a.innerHTML=`
      <div class="category-work-media">
        <img
          src="${j}"
          alt="${e.vimeoTitle||e.title}"
          class="work-item-img"
          loading="${t<4?"eager":"lazy"}"
          decoding="async"
          draggable="false"
        />
        <div class="work-item-scrim" aria-hidden="true"></div>
        ${W?`<div class="work-item-play" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/>
                </svg>
              </div>`:`<div class="work-item-play is-inspect" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                </svg>
              </div>`}
        <div class="category-work-overlay">
          <h2 class="category-work-title">${e.title}</h2>
        </div>
      </div>
    `,a.addEventListener("click",()=>I(t)),a.addEventListener("keydown",w=>{(w.key==="Enter"||w.key===" ")&&(w.preventDefault(),I(t))}),r.appendChild(a)});const g=document.getElementById("work-lightbox"),y=document.getElementById("lightbox-backdrop"),h=document.getElementById("lightbox-dialog"),v=document.getElementById("lightbox-close"),f=document.getElementById("lightbox-prev"),k=document.getElementById("lightbox-next"),M=document.getElementById("lightbox-counter"),x=document.getElementById("lightbox-stage"),C=document.getElementById("lightbox-poster"),s=document.getElementById("lightbox-iframe"),O=document.getElementById("lightbox-meta"),P=document.getElementById("lightbox-title");let c=!1;function $(){const e=o[n];if(!e)return;const t=e.orientation==="landscape",a=e.type==="still"||!e.embedBase;M.textContent=`${String(n+1).padStart(2,"0")} / ${String(o.length).padStart(2,"0")}`,x.classList.toggle("is-landscape",t),x.classList.toggle("is-vertical",!t),x.classList.toggle("is-still",a),C.src=e.thumbnail,C.alt=e.vimeoTitle||e.title,a?(s.src="about:blank",s.style.display="none"):(s.style.display="block",s.src=H(e),s.title=e.vimeoTitle||e.title),O.textContent=e.runtime?`${i.name} • ${e.runtime}`:i.name,P.textContent=e.title}function I(e){n=e,c=!0,$(),g.classList.add("is-open"),g.setAttribute("aria-hidden","false"),document.body.classList.add("lightbox-open"),G()}function m(){c&&(c=!1,s.src="about:blank",g.classList.remove("is-open"),g.setAttribute("aria-hidden","true"),document.body.classList.remove("lightbox-open"),F())}function p(e){n=(n+e+o.length)%o.length,$()}y==null||y.addEventListener("click",m),h==null||h.addEventListener("click",e=>{e.target===h&&m()}),v==null||v.addEventListener("click",m),f==null||f.addEventListener("click",()=>p(-1)),k==null||k.addEventListener("click",()=>p(1)),window.addEventListener("keydown",e=>{c&&(e.key==="Escape"?m():e.key==="ArrowLeft"?p(-1):e.key==="ArrowRight"&&p(1))}),window.addEventListener("message",e=>{if(e.origin!=="https://player.vimeo.com"||!c)return;let t=e.data;if(typeof t=="string")try{t=JSON.parse(t)}catch{return}(t==null?void 0:t.event)==="ready"&&s.contentWindow===e.source&&s.contentWindow.postMessage(JSON.stringify({method:"play"}),"https://player.vimeo.com")});const S=document.getElementById("category-hero");S&&B.fromTo(S.children,{opacity:0,y:24},{opacity:1,y:0,duration:.75,stagger:.08,ease:"power3.out",clearProps:"transform,opacity"}),r&&r.children.length>0&&B.fromTo(r.children,{opacity:0,y:30},{opacity:1,y:0,duration:.72,delay:.16,stagger:.1,ease:"power3.out",clearProps:"transform,opacity"})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",A):A();
