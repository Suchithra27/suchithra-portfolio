/* =====================================================================
   Suchithra Portfolio | script.js  (ONE file for every page)
   Every feature is wrapped in safe(), and each one only runs if the
   elements it needs exist on the current page.
   ===================================================================== */
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const root=document.documentElement;
root.classList.add('alive');
const safe=fn=>{try{fn()}catch(e){console.warn('[site]',e)}};
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* =====================================================================
   PART 1: ALL PAGES
   ===================================================================== */

/* ---------- Shared header + footer (edit the menu here, once) ---------- */
safe(()=>{
  const page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  const on=f=>page===f?' class="on"':'';
  const projPages=['projects.html','seo.html','smm.html','ads.html','analytics.html','design.html'];
  const h=$('#site-header'), f=$('#site-footer');
   if(h) h.outerHTML=`
  <header class="nav">
    <a href="index.html" class="logo"><img class="logo-i" src="asset/image/Home/fleur-de-lis.png" alt=""> Suchithra</a>
    <nav class="links" id="links">
      <a href="index.html"${page==='index.html'?' class="on"':''}>Home</a>
      <a href="index.html#about">About</a>
      <a href="index.html#services">Skills</a>
      <div class="dd">
        <a href="index.html#portfolio" class="dd-t${projPages.includes(page)?' on':''}">Portfolio <i>▾</i></a>
        <div class="dd-m">
          <a href="seo.html"${on('seo.html')}>SEO</a>
          <a href="smm.html"${on('smm.html')}>Social Media Marketing</a>
          <a href="ads.html"${on('ads.html')}>Campaign Management</a>
          <a href="analytics.html"${on('analytics.html')}>Data Analysis &amp; Optimization</a>
          <a href="design.html"${on('design.html')}>Creative Design</a>
        </div>
      </div>
      <a href="case-study.html"${on('case-study.html')}>Case Study</a>
      <a href="contact.html"${on('contact.html')}>Contact</a>
    </nav>
    <div class="nav-r">
      <button class="theme" id="theme" aria-label="Toggle theme">◐</button>
      <a href="contact.html" class="btn magnetic">Let's Work Together →</a>
      <button class="burger" id="burger" aria-label="Menu"><i></i><i></i></button>
    </div>
  </header>`;
  if(f) f.outerHTML=`
  <footer class="foot">
    <div class="foot-top">
      <div>
        <h2>Let's work together</h2>
        <p>Have a project in mind? Get in touch and let's talk about growing your brand.</p>
        <a class="btn magnetic" href="contact.html" style="margin-top:1rem">Contact me →</a>
      </div>
      <div class="foot-list">
        <a class="fl" href="mailto:suchithra.0427@gmail.com"><i><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></i>suchithra.0427@gmail.com</a>
        <a class="fl" href="tel:+918825690489"><i><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg></i>+91 88256 90489</a>
        <a class="fl" href="https://www.linkedin.com/in/suchithra-digital-marketer/" target="_blank" rel="noopener noreferrer"><i><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 7.5v.01M12 17v-6m0 3a3 3 0 0 1 6 0v3"/></svg></i>LinkedIn</a>
        <div class="fl"><i><svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg></i>Chennai, India</div>
      </div>
    </div>
    <div class="foot-in">
      <a href="index.html" class="logo"><img class="logo-i" src="asset/image/Home/fleur-de-lis.png" alt=""> Suchithra</a>
      <div class="foot-nav" role="navigation" aria-label="Footer">
        <a href="index.html">Home</a><a href="index.html#about">About</a><a href="projects.html">Portfolio</a>
        <a href="case-study.html">Case Study</a><a href="contact.html">Contact</a>
      </div>
      <div class="soc">
        <a href="https://www.linkedin.com/in/suchithra-digital-marketer/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 7.5v.01M12 17v-6m0 3a3 3 0 0 1 6 0v3"/></svg></a>
        <a href="mailto:suchithra.0427@gmail.com" aria-label="Email"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></a>
        <a href="tel:+918825690489" aria-label="Call"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg></a>
      </div>
    </div>
    <div class="foot-bot">
      <span>© ${new Date().getFullYear()} Suchithra. All rights reserved.</span>
      <span>Digital Marketer · Chennai, India</span>
    </div>
  </footer>`;
});

/* ---------- Theme toggle ---------- */
safe(()=>{
  const b=$('#theme'); if(!b) return;
  b.addEventListener('click',()=>{
    const t=root.dataset.theme==='dark'?'light':'dark';
    root.dataset.theme=t;
    try{localStorage.setItem('theme',t)}catch(e){}
  });
});

/* ---------- Mobile menu ---------- */
safe(()=>{
  const links=$('#links'),burger=$('#burger'); if(!links||!burger) return;
  const paint=o=>{
    burger.children[0].style.transform=o?'translateY(4px) rotate(45deg)':'';
    burger.children[1].style.transform=o?'translateY(-5px) rotate(-45deg)':'';
  };
  burger.addEventListener('click',()=>{links.classList.toggle('open');paint(links.classList.contains('open'))});
  $$('a',links).forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');paint(false)}));
});

/* ---------- Headline split into masked words ---------- */
safe(()=>$$('[data-split]').forEach(el=>{
  el.innerHTML=el.textContent.trim().split(' ')
    .map((w,i)=>`<span class="w"><span style="transition-delay:${i*.08+.1}s">${w}</span></span>`).join(' ');
}));

/* ---------- Curtain intro (home page only) ---------- */
safe(()=>{
  const intro=$('.intro');
  const go=()=>{
    $$('[data-split]').forEach(e=>e.classList.add('in'));
    document.dispatchEvent(new Event('site:ready'));
  };
  if(!intro){document.body.classList.add('ready');go();return}
  setTimeout(()=>{
    document.body.classList.add('ready');
    setTimeout(go,1500);
    setTimeout(()=>intro.remove(),2800);
  },500);
});

/* ---------- Scroll reveal + counters ---------- */
safe(()=>{
  const countUp=el=>{
    const end=+el.dataset.count,t0=performance.now(),d=1800;
    const tick=t=>{const p=Math.min((t-t0)/d,1);el.textContent=Math.round(end*(1-Math.pow(1-p,4)));if(p<1)requestAnimationFrame(tick)};
    requestAnimationFrame(tick);
  };
  const show=el=>{
    el.classList.add('in');
    $$('[data-count]',el).forEach(countUp);
    setTimeout(()=>{el.style.transitionDelay='';el.classList.add('done')},1400);
  };
  const items=$$('.reveal');
  if(!('IntersectionObserver' in window)){items.forEach(show);return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting) return;
    show(e.target); io.unobserve(e.target);
  }),{threshold:.12});
  items.forEach((el,i)=>{el.style.transitionDelay=(i%3)*.08+'s';io.observe(el)});
});

/* ---------- Scroll progress bar ---------- */
safe(()=>{
  const bar=$('.progress'); if(!bar) return;
  const upd=()=>{const h=root.scrollHeight-innerHeight;bar.style.width=(h>0?scrollY/h*100:0)+'%'};
  addEventListener('scroll',upd,{passive:true}); upd();
});

/* ---------- Hero video: sound on/off + pause when off-screen ---------- */
safe(()=>{
  const v=$('.hero-video'), b=$('#soundBtn');
  if(!v) return;
  const play=()=>{const p=v.play(); if(p&&p.catch) p.catch(()=>{})};
  let inView=true;
  if(b){
    const paint=()=>{
      const soundOn=!v.muted;
      b.setAttribute('aria-pressed',String(soundOn));
      b.setAttribute('aria-label',soundOn?'Turn sound off':'Turn sound on');
      b.title=soundOn?'Sound off':'Sound on';
    };
    b.addEventListener('click',()=>{
      v.muted=!v.muted;
      if(!v.muted){v.volume=.8;play()}
      paint();
    });
    paint();
  }
  if('IntersectionObserver' in window){
    new IntersectionObserver(es=>es.forEach(e=>{
      inView=e.isIntersecting;
      inView&&!document.hidden?play():v.pause();
    }),{threshold:.1}).observe(v);
  }
  document.addEventListener('visibilitychange',()=>{
    document.hidden?v.pause():(inView&&play());
  });
});

/* ---------- Mouse effects: cursor ring, magnetic buttons, 3D tilt, parallax ---------- */
safe(()=>{
  if(!fine) return;
  const c=$('.cursor');
  if(c){
    let x=0,y=0,cx=0,cy=0;
    addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;c.style.opacity=1});
    (function loop(){cx+=(x-cx)*.15;cy+=(y-cy)*.15;c.style.left=cx+'px';c.style.top=cy+'px';requestAnimationFrame(loop)})();
    document.addEventListener('mouseover',e=>c.classList.toggle('big',!!e.target.closest('a,button,.av')));
  }
  $$('.magnetic').forEach(b=>{
    b.addEventListener('mousemove',e=>{
      const r=b.getBoundingClientRect();
      b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.3}px,${(e.clientY-r.top-r.height/2)*.4}px)`;
    });
    b.addEventListener('mouseleave',()=>b.style.transform='');
  });
  $$('.tilt').forEach(t=>{
    t.addEventListener('mousemove',e=>{
      const r=t.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
      t.style.transform=`perspective(700px) rotateY(${px*10}deg) rotateX(${-py*10}deg) translateY(-4px)`;
    });
    t.addEventListener('mouseleave',()=>t.style.transform='');
  });
  if(still) return;
  const items=$$('[data-depth]'); if(!items.length) return;
  let tx=0,ty=0,cx=0,cy=0;
  addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
  (function loop(){
    cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;
    items.forEach(el=>{const d=+el.dataset.depth;el.style.translate=`${(-cx*d).toFixed(1)}px ${(-cy*d).toFixed(1)}px`});
    requestAnimationFrame(loop);
  })();
});

/* ---------- Avatar: leans toward the cursor, waves when close,
   changes pose on click, speaks, and gets sad when ignored ---------- */
safe(()=>{
  const avs=$$('.av'); if(!avs.length) return;
  const BASE='asset/image/avatar/';
  const SAY={
    hii:'Hello there!', happy:'Yay!', show:'Check this out!', selfi:'Say cheese!',
    you:"Let's talk!", shy:'Aww, thanks!', cool:'Stay cool.', smart:'Data first!',
    sad:'Hey, come back...'
  };
  let mx=innerWidth/2,my=innerHeight/3,last=Date.now(),ready=false;
  const move=e=>{mx=e.clientX;my=e.clientY;last=Date.now()};
  addEventListener('pointermove',move,{passive:true});
  addEventListener('pointerdown',move,{passive:true});
  addEventListener('scroll',()=>{last=Date.now()},{passive:true});
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

  avs.forEach(av=>{
    const img=$('.av-img',av), bub=$('.av-bubble',av);
    if(!img) return;
    const idle=av.dataset.av||'cool', near=av.dataset.near||'hii';
    const list=(av.dataset.react||'happy,show,selfi,you,shy').split(',');
    let cur=idle,lock=0,k=0,tx=0,ry=0,rx=0,bt,seen=false,greeted=false;

    const show=t=>{
      if(!bub) return;
      clearTimeout(bt); bub.textContent=t; bub.classList.add('on');
      bt=setTimeout(()=>bub.classList.remove('on'),2400);
    };
    const pose=(n,t)=>{
      if(n!==cur){cur=n;img.src=BASE+n+'.png'}
      if(t) show(t);
    };
    av.addEventListener('click',()=>{
      lock=Date.now()+2200;
      const n=list[k++%list.length]; pose(n,SAY[n]||'');
      av.classList.remove('pop'); void av.offsetWidth; av.classList.add('pop');
    });
    const tryGreet=()=>{
      if(!ready||!seen||greeted||!av.dataset.greet) return;
      greeted=true; lock=Date.now()+2600;
      pose(av.dataset.greetPose||near,av.dataset.greet);
    };
    av._try=tryGreet;
    if('IntersectionObserver' in window){
      new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){seen=true;tryGreet();o.disconnect()}}),{threshold:.5}).observe(av);
    }else seen=true;

    (function loop(){
      const r=img.getBoundingClientRect();
      if(r.bottom>0&&r.top<innerHeight){
        const cx=r.left+r.width/2, cy=r.top+r.height*.3;
        const nx=clamp((mx-cx)/(innerWidth/2),-1,1), ny=clamp((my-cy)/(innerHeight/2),-1,1);
        if(!still){
          tx+=(nx*14-tx)*.08; ry+=(nx*14-ry)*.08; rx+=(-ny*5-rx)*.08;
          img.style.setProperty('--tx',tx.toFixed(1)+'px');
          img.style.setProperty('--ry',ry.toFixed(1)+'deg');
          img.style.setProperty('--rx',rx.toFixed(1)+'deg');
        }
        if(Date.now()>lock){
          const dx=Math.max(r.left-mx,0,mx-r.right), dy=Math.max(r.top-my,0,my-r.bottom);
          let want=idle;
          if(Math.hypot(dx,dy)<130) want=near;
          else if(Date.now()-last>10000) want='sad';
          if(want!==cur){
            pose(want,want===idle?null:SAY[want]);
            if(want===idle&&bub) bub.classList.remove('on');
          }
        }
      }
      requestAnimationFrame(loop);
    })();
  });
  document.addEventListener('site:ready',()=>{ready=true;avs.forEach(a=>a._try&&a._try())});
});

/* =====================================================================
   PART 2: PROJECT PAGES (seo, smm, ads, analytics, design)
   ===================================================================== */

/* ---------- Images that find their own extension ---------- */
safe(()=>{
  const exts=['png','jpg','jpeg','webp','PNG','JPG','JPEG'];
  $$('img[data-base]').forEach(img=>{
    let i=0;
    const fail=()=>{
      img.removeEventListener('error',next);
      img.closest('.imgbox,.rank-img')?.classList.add('missing');
      img.remove();
    };
    const next=()=>{
      if(i>=exts.length) return fail();
      img.src=img.dataset.base+'.'+exts[i++];
    };
    img.addEventListener('error',next);
    next();
  });
});

/* ---------- Tabs (analytics + design). Skipped on the case-study page. ---------- */
safe(()=>{
  const panels=$$('.rpanel');
  if(!panels.length||$('.cs-pick')) return;
  const show=id=>{
    if(!panels.some(p=>p.id===id)) id=panels[0].id;
    $$('.ptabs button').forEach(t=>t.classList.toggle('on',t.dataset.tab===id));
    panels.forEach(p=>{
      const on=p.id===id;
      p.classList.toggle('on',on);
      if(!on) $$('video',p).forEach(v=>v.pause());
    });
  };
  document.addEventListener('click',e=>{
    const b=e.target.closest('.ptabs button');
    if(b) show(b.dataset.tab);
  });
  const h=location.hash.slice(1), ok=panels.some(p=>p.id===h);
  show(ok?h:(panels.find(p=>p.classList.contains('on'))||panels[0]).id);
  if(ok) setTimeout(()=>$('.ptabs')?.scrollIntoView(),300);
});

/* ---------- SEO page: before / after (side-by-side + old slider) ---------- */
safe(()=>{
  const ba=$('.ba'), cmp=$('.cmp');
  if(!ba && !cmp) return;
  const tabs=$$('.tabs button');
  if(!tabs.length) return;

  /* the two images: first = before, second = after */
  const imgs = ba ? $$('.ba-side img',ba) : [$('.bf',cmp),$('.af',cmp)];
  const [bImg,aImg]=imgs;
  if(!bImg||!aImg) return;

  const show=btn=>{
    const before=btn.dataset.b||btn.dataset.before;
    const after =btn.dataset.a||btn.dataset.after;
    if(!before||!after){console.warn('[site] this button has no data-b / data-a image paths');return}

    tabs.forEach(t=>{
      const on=t===btn;
      t.classList.toggle('on',on);
      t.setAttribute('aria-selected',String(on));
    });

    bImg.src=before;  bImg.alt=btn.textContent.trim()+' before';
    aImg.src=after;   aImg.alt=btn.textContent.trim()+' after';

    /* old drag slider: reset to the middle */
    if(cmp){
      const rg=$('input',cmp);
      if(rg) rg.value=50;
      cmp.style.setProperty('--p','50%');
    }
  };

  tabs.forEach(b=>b.addEventListener('click',()=>show(b)));

  /* old drag slider keeps working */
  if(cmp){
    const rg=$('input',cmp);
    if(rg) rg.addEventListener('input',()=>cmp.style.setProperty('--p',rg.value+'%'));
  }
});

/* ---------- Video thumbnails: hover to play (desktop), play on screen (phones) ---------- */
safe(()=>{
  const go=v=>{const p=v.play(); if(p&&p.catch) p.catch(()=>{})};
  $$('.g-item,.d-media.is-vid').forEach(box=>{
    const v=$('video',box); if(!v) return;
    const on=()=>{box.classList.add('playing');go(v)};
    const off=()=>{box.classList.remove('playing');v.pause();try{v.currentTime=.1}catch(e){}};
    if(fine){
      box.addEventListener('mouseenter',on);
      box.addEventListener('mouseleave',off);
      box.addEventListener('focus',on);
      box.addEventListener('blur',off);
    }else if('IntersectionObserver' in window){
      new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?on():off()),{threshold:.6}).observe(box);
    }
  });
});

/* ---------- Full-size viewer (images + videos with sound).
   Also works on the case-study evidence screenshots. ---------- */
safe(()=>{
  const SEL='.g-item,.view-img,.proof-img,.rep-img,.d-media,.rank-img';
  if(!$(SEL)) return;
  $$('.vx,.lb').forEach(n=>n.remove());

  const vx=document.createElement('div');
  vx.className='vx';
  vx.setAttribute('role','dialog');
  vx.setAttribute('aria-modal','true');
  vx.innerHTML=
    '<button class="x" type="button" aria-label="Close">✕</button>'+
    '<button class="pv" type="button" aria-label="Previous">‹</button>'+
    '<img alt=""><video controls playsinline loop></video>'+
    '<button class="nx" type="button" aria-label="Next">›</button>'+
    '<span class="ct"></span>';
  document.body.appendChild(vx);

  const bigImg=$('img',vx), bigVid=$('video',vx), ct=$('.ct',vx);
  bigImg.style.display=bigVid.style.display='none';
  let L=[],cur=0;

  const media=el=>$('video,img',el);
  const kindOf=el=>SEL.split(',').find(s=>el.matches(s));
  const group=el=>$$(kindOf(el),el.closest('.rpanel')||document).filter(media);

  const stop=()=>{
    bigVid.pause(); bigVid.removeAttribute('src'); bigVid.load();
    bigImg.removeAttribute('src');
    bigVid.style.display=bigImg.style.display='none';
  };
  const open=i=>{
    if(!L.length) return;
    cur=(i+L.length)%L.length;
    const m=media(L[cur]);
    stop();
    if(m.tagName==='VIDEO'){
      bigVid.style.display='block';
      bigVid.src=(m.currentSrc||m.src).split('#')[0];
      bigVid.muted=false;
      const p=bigVid.play();
      if(p&&p.catch) p.catch(()=>{bigVid.muted=true;bigVid.play().catch(()=>{})});
    }else{
      bigImg.style.display='block';
      bigImg.src=m.currentSrc||m.src;
    }
    ct.textContent=(cur+1)+' / '+L.length;
    vx.classList.add('on');
    document.body.style.overflow='hidden';
  };
  const close=()=>{vx.classList.remove('on');stop();document.body.style.overflow=''};

  document.addEventListener('click',e=>{
    if(e.target.closest('.vx,.d-live')) return;
    const box=e.target.closest(SEL);
    if(!box||!media(box)) return;
    L=group(box);
    open(L.indexOf(box));
  });
  vx.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(b){
      if(b.classList.contains('x')) close();
      else if(b.classList.contains('pv')) open(cur-1);
      else if(b.classList.contains('nx')) open(cur+1);
      return;
    }
    if(e.target===vx) close();
  });
  addEventListener('keydown',e=>{
    if(!vx.classList.contains('on')) return;
    if(e.key==='Escape') close();
    if(e.key==='ArrowLeft') open(cur-1);
    if(e.key==='ArrowRight') open(cur+1);
  });
  let sx=0;
  vx.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
  vx.addEventListener('touchend',e=>{
    const d=e.changedTouches[0].clientX-sx;
    if(Math.abs(d)>60) open(cur+(d<0?1:-1));
  });
});

/* ---------- Design page: vibe playground ---------- */
safe(()=>{
  const card=$('.vibe-card'), code=$('.vibe-code code');
  if(!card) return;
  const css={
    gothic:'.card { --bg:#2a0a12; --ink:#f3e7d3; --accent:#b76e79; }',
    neon:'.card { --bg:#0b0f2a; --ink:#e8f0ff; --accent:#00e5ff; }',
    paper:'.card { --bg:#f3e7d3; --ink:#3b1f1a; --accent:#b76e79; }'
  };
  document.addEventListener('click',e=>{
    const b=e.target.closest('.vibe-pick button');
    if(!b) return;
    $$('.vibe-pick button').forEach(x=>x.classList.toggle('on',x===b));
    card.dataset.vibe=b.dataset.vibe;
    if(code) code.textContent=css[b.dataset.vibe];
  });
});

/* =====================================================================
   PART 3: CASE-STUDY PAGE
   ===================================================================== */
safe(()=>{
  const panels=$$('.rpanel'), tabs=$$('.cs-pick button');
  if(!panels.length||!tabs.length) return;

  const open=(id,scroll)=>{
    if(!panels.some(p=>p.id===id)) id=panels[0].id;

    tabs.forEach(b=>{
      const on=b.dataset.tab===id;
      b.classList.toggle('on',on);
      b.setAttribute('aria-selected',String(on));
    });

    panels.forEach(p=>{
      const on=p.id===id;
      p.classList.toggle('on',on);
      p.style.setProperty('display',on?'block':'none','important');
      if(on) $$('.reveal',p).forEach(el=>{
        el.classList.add('in','done');
        el.style.opacity='1';
        el.style.transform='none';
      });
    });

    if(scroll){
      const t=document.getElementById(id);
      if(t) t.scrollIntoView({behavior:still?'auto':'smooth',block:'start'});
    }
  };

  tabs.forEach(b=>b.addEventListener('click',e=>{
    e.preventDefault(); e.stopPropagation();
    open(b.dataset.tab,true);
  }));

  open(location.hash.replace('#','')||panels[0].id,false);

  /* chapter index for each case */
  panels.forEach(panel=>{
    const idx=$('.cs-index',panel); if(!idx) return;
    const chs=$$('.cs-ch',panel);

    idx.innerHTML='<b>Chapters</b>'+chs.map(c=>
      `<a href="#${c.id}">${c.dataset.n} · ${c.dataset.title}</a>`).join('');
    const links=$$('a',idx);

    links.forEach(a=>a.addEventListener('click',e=>{
      e.preventDefault();
      const t=document.getElementById(a.getAttribute('href').slice(1));
      if(t) t.scrollIntoView({behavior:still?'auto':'smooth',block:'start'});
    }));

    if('IntersectionObserver' in window){
      const io=new IntersectionObserver(es=>es.forEach(e=>{
        if(!e.isIntersecting) return;
        links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id));
      }),{rootMargin:'-30% 0px -60% 0px'});
      chs.forEach(c=>io.observe(c));
    }
  });
});

/* =====================================================================
   PART 4: CONTACT PAGE
   ===================================================================== */
safe(()=>{
  const form=document.getElementById('ctForm');
  if(!form) return;

  const TO='suchithra.0427@gmail.com';
  const status=document.getElementById('ctStatus');
  const f={
    name:document.getElementById('ctName'),
    email:document.getElementById('ctEmail'),
    phone:document.getElementById('ctPhone'),
    service:document.getElementById('ctService'),
    msg:document.getElementById('ctMsg')
  };

  const say=(text,kind)=>{
    status.textContent=text||'';
    status.className='ct-status'+(kind?' '+kind:'');
  };
  const mark=(input,msg)=>{
    const box=input.closest('.ct-field');
    box.classList.toggle('bad',!!msg);
    box.querySelector('.ct-err').textContent=msg||'';
    return !msg;
  };

  const validate=()=>{
    let ok=true, first=null;
    const run=(input,msg)=>{ if(!mark(input,msg)){ ok=false; if(!first) first=input; } };

    run(f.name, f.name.value.trim().length<2 ? 'Please enter your name.' : '');
    run(f.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim()) ? '' : 'Please enter a valid email address.');
    const ph=f.phone.value.trim();
    run(f.phone, ph && !/^[0-9+()\-\s]{7,18}$/.test(ph) ? 'Please enter a valid phone number.' : '');
    run(f.msg, f.msg.value.trim().length<10 ? 'Please write at least a few words (10 characters).' : '');

    if(first) first.focus();
    return ok;
  };

  [f.name,f.email,f.phone,f.msg].forEach(el=>{
    el.addEventListener('input',()=>{ mark(el,''); say(''); });
  });

  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!validate()){ say('Please check the highlighted fields.','no'); return; }

    const lines=['Name: '+f.name.value.trim(),'Email: '+f.email.value.trim()];
    if(f.phone.value.trim()) lines.push('Phone: '+f.phone.value.trim());
    if(f.service.value) lines.push('Interested in: '+f.service.value);
    lines.push('','Message:',f.msg.value.trim());

    const subject='Portfolio enquiry from '+f.name.value.trim();
    const url='mailto:'+TO+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(lines.join('\n'));

    say('Opening your email app with the message ready to send. If nothing opens, email me directly at '+TO+'.','ok');
    window.location.href=url;
  });

  const copy=document.getElementById('ctCopy');
  if(copy){
    copy.addEventListener('click',()=>{
      const done=()=>{ copy.textContent='Copied!'; setTimeout(()=>{copy.textContent='Copy email address'},1800); };
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(TO).then(done,()=>window.prompt('Copy this email:',TO));
      }else{
        window.prompt('Copy this email:',TO);
      }
    });
  }
});
