/* GED 106 · one lecture = one page, in four parts (same design as GED 102).
   Load after course.js and onepage.js, with course-data.js and g106-activities.js.
   - Every week: Part 1 Lecture · Part 2 Lab · Part 3 In class: activities & cases · Practise & remember.
   - Part 2 (the lab) and Part 3 (thinking routines, design thinking, storytelling) come from course-data.js and g106-activities.js,
     so a week page only holds its lecture content.
   - Lesson.mount(cfg): weeks written as topics (Definition → Around us → Framework → What it means) are turned into scenes. */
(function(){
  if(!window.Lecture) return;
  const W=Lecture.W, esc=W.esc, C=window.COURSE||{};
  const store={get:k=>{ try{ return localStorage.getItem(k); }catch(e){ return null; } }, set:(k,v)=>{ try{ localStorage.setItem(k,v); }catch(e){} }};

  /* ---------- widgets for Part 3 ---------- */
  const G6={
    /* a thinking routine or design step: model badge, steps, one writing box per step (saved on this device only) */
    routine(el,r){
      const key='g106-rt-'+(r.id||'x');
      let saved={}; try{ saved=JSON.parse(store.get(key)||'{}'); }catch(e){}
      el.innerHTML=`<div class="rt"><div class="rt-model"><b>${esc(r.model)}</b><span>${esc(r.routine)}</span></div>
        ${r.stimulus?`<div class="rt-stim">${r.stimulus}</div>`:''}
        <ol class="rt-steps">${r.steps.map(([h,p],i)=>`<li><div class="rt-h"><span>${i+1}</span><b>${h}</b></div><p>${p}</p>${r.write===false?'':`<textarea data-i="${i}" rows="${r.rows||2}" aria-label="${esc(h)}" placeholder="Your notes">${esc(saved[i]||'')}</textarea>`}</li>`).join('')}</ol>
        ${r.share?`<p class="rt-share"><b>Share</b> ${r.share}</p>`:''}
        <p class="rt-src">${r.src||''}</p></div>`;
      el.querySelectorAll('textarea').forEach(t=>t.addEventListener('input',()=>{ saved[t.dataset.i]=t.value; store.set(key,JSON.stringify(saved)); }));
    },
    /* before → after makeover: each step changes the same chart (Storytelling with Data) */
    makeover(el,m){
      let k=0;
      el.innerHTML=`<div class="mk"><div class="mk-bar"></div><div class="mk-chart"></div><p class="mk-why"></p></div>`;
      const bar=el.querySelector('.mk-bar'), ch=el.querySelector('.mk-chart'), why=el.querySelector('.mk-why');
      const draw=()=>{ bar.innerHTML=m.steps.map((s,i)=>`<button type="button" class="pill${i===k?' on':''}" data-i="${i}">${i===0?'Before':i+'. '+esc(s.t)}</button>`).join('');
        ch.innerHTML=m.draw(k); why.innerHTML=m.steps[k].why;
        bar.querySelectorAll('button').forEach(b=>b.onclick=()=>{ k=+b.dataset.i; draw(); }); };
      draw();
    },
    /* a card that opens a lab or page */
    open(el,o){ el.innerHTML=`<div class="g6-open"><div><span class="eyebrow">${esc(o.eyebrow||'Lab')}</span><b>${esc(o.title)}</b><span>${o.what||''}</span></div><a class="btn" href="${o.href}">${esc(o.label||'Open the lab →')}</a></div>`; if(o.steps){ const f=document.createElement('div'); f.style.marginTop='12px'; el.appendChild(f); W.flow(f,o.steps); } }
  };
  window.G6=G6;

  const css=`.rt-model{display:flex;flex-wrap:wrap;gap:8px;align-items:baseline;margin-bottom:10px;font-family:var(--f-display)}
.rt-model b{font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:var(--ty,var(--wk))}
.rt-model span{font-weight:700}
.rt-stim{border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:12px;margin-bottom:12px}
.rt-steps{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.rt-steps li{border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:10px 12px}
.rt-h{display:flex;gap:8px;align-items:center;font-family:var(--f-display)}
.rt-h span{width:22px;height:22px;border-radius:50%;display:inline-grid;place-items:center;background:var(--ty,var(--wk));color:var(--bg);font-size:.75rem;font-weight:700}
.rt-steps p{margin:6px 0;font-size:.95rem}
.rt-steps textarea{width:100%;border:1px solid var(--line);border-radius:8px;padding:8px;font:inherit;font-size:.92rem;background:var(--bg);color:var(--ink);resize:vertical}
.rt-share{font-family:var(--f-display);font-size:.9rem;margin:10px 0 0}.rt-src{font-size:.78rem;color:var(--muted);margin:6px 0 0}
.mk-bar{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.mk-bar .on{background:var(--ty,var(--wk));color:var(--bg);border-color:transparent}
.mk-chart{border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:10px}.mk-chart svg{width:100%;height:auto;display:block}
.mk-why{font-family:var(--f-display);font-size:.92rem;margin:8px 0 0}
.g6-open{display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap;border:1px solid var(--line);border-radius:14px;background:var(--surface);padding:14px 16px}
.g6-open b{display:block;font-family:var(--f-display);font-size:1.05rem}.g6-open span{display:block;color:var(--muted);font-size:.92rem}
.g6-steps{display:grid;gap:8px}.g6-step{display:grid;grid-template-columns:30px minmax(0,1fr);gap:10px;border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:10px 12px}
.g6-step>span{width:26px;height:26px;border-radius:50%;background:var(--wk);color:var(--bg);display:grid;place-items:center;font-weight:700;font-family:var(--f-display)}
.g6-step b{font-family:var(--f-display)}.g6-step p{margin:4px 0 0;font-size:.93rem}.g6-step .app{color:var(--muted)}
.g6-plan{display:grid;gap:8px}.g6-plan>div{border-left:4px solid var(--line);padding:6px 10px;background:var(--surface);border-radius:0 10px 10px 0}.g6-plan b{display:block;font-family:var(--f-display);font-size:.9rem}.g6-plan span{font-size:.88rem;color:var(--muted)}
.g6-plan [data-p="1"]{border-color:var(--ty-read)}.g6-plan [data-p="2"]{border-color:var(--ty-try)}.g6-plan [data-p="3"]{border-color:var(--ty-act)}.g6-plan [data-p="4"]{border-color:var(--ty-prac)}
.g6-read{margin:0;padding-left:18px;font-size:.92rem}.g6-read li{margin:3px 0}
.scene-head .chips .chip[class*="k-"]{display:none}`;
  const st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  /* ---------- Part 2 and Part 3 scenes added to every week ---------- */
  function labScene(n){
    const L=(C.labs||{})[n]; if(!L) return [];
    const [t,href,what,read]=L;
    const extra=n===10&&C.powerbi?[{t:'Then',s:'Power BI',d:`Open <a href="${C.powerbi[0]}">${esc(C.powerbi[1])}</a>.`}]:[];
    return [{ part:2, type:'try', nav:'Lab · '+t.replace(/^(Introduction to |Fundamentals of )/,''), title:`Lab ${n} · ${t}`,
      narration:[`${what}`,`Open the lab, follow the steps with your CUD Microsoft 365 account, and save your file to OneDrive.`],
      src: read&&read!=='—'?`Reading: ${read}.`:'',
      fig:{label:'Lab · step by step', build:el=>G6.open(el,{title:t,what:esc(what),href,eyebrow:'Lab '+n,steps:[
        {t:'Open',s:'the lab page',d:'Read the goal first.'},{t:'Do',s:'each task',d:'In Excel, Forms or Power BI.'},{t:'Check',s:'your result',d:'Compare with the checkpoint.'},{t:'Save',s:'to OneDrive',d:'Name: GED106_Lab'+n+'_YourName.'}].concat(extra)})} }];
  }
  function nerdScene(n){
    const cw=window.COURSE_CREDS&&COURSE_CREDS.weeks[n]; if(!cw) return [];
    return [{ part:3, kind:'bonus', nav:'Data Nerd', title:'Data Nerd · take it further',
      narration:[`Optional and free: this week’s topic continues in a free unit. Finish it and send your proof for a class-activity bonus.`] }];
  }
  const ACT=()=>window.G6ACT||{};

  /* ---------- normalise any week, then mount with the GED 102 one-page view ---------- */
  const mount=Lecture.mount.bind(Lecture);
  Lecture.mount=function(cfg){
    const wk=(C.weeks||[]).find(w=>w[0]===cfg.week);
    if(wk&&!cfg.lab){ cfg.title=cfg.title||wk[1]; cfg.clo=wk[2]; cfg.meta=`Reading: ${wk[3]}`; }
    const S=cfg.scenes=cfg.scenes||[];
    S.forEach(s=>{ if(typeof s.title==='string') s.title=s.title.replace(/^(Activity|In-class activity)\s*·\s*/,'');
      if(!s.part) s.part=(s.kind==='check'||s.kind==='exam'||s.kind==='review')?4:1;
      if(!s.type&&s.kind==='activity') s.type='activity';
      if(!s.type&&(s.kind==='check'||s.kind==='exam')) s.type='practise'; });
    if(!cfg.noExtras){
      const add=[].concat(labScene(cfg.week),(ACT()[cfg.week]||[]).map(a=>Object.assign({part:3},a)),nerdScene(cfg.week));
      let at=S.findIndex(s=>s.part===4); if(at<0) at=S.length;
      S.splice(at,0,...add);
    }
    /* keep parts in order 1 → 2 → 3 → 4 */
    cfg.scenes=S.map((s,i)=>[s,i]).sort((a,b)=>(a[0].part-b[0].part)||(a[1]-b[1])).map(x=>x[0]);
    /* Start here: syllabus topics, CLO, full readings and the four parts of today */
    const first=cfg.scenes[0];
    if(first&&/^start here$/i.test(first.nav||'')&&!cfg.keepStart){
      const subs=(C.subs||{})[cfg.week]||[], R=(C.readings||{})[cfg.week]||[];
      const P={1:'Part 1 · Lecture',2:'Part 2 · Lab',3:'Part 3 · In class',4:'Practise & remember'};
      const by=[1,2,3,4].map(p=>[p,cfg.scenes.filter((s,i)=>i>0&&s.part===p).map(s=>s.nav)]).filter(x=>x[1].length);
      first.narration=[`Syllabus topics: <strong>${subs.map(esc).join(' · ')||esc(cfg.title)}</strong> · CLO ${esc(cfg.clo||'')}`].concat(first.intro?[first.intro]:[]);
      first.src=R.length?`<b>Read</b><ul class="g6-read">${R.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>`:'';
      first.fig={label:'Today, in four parts', html:`<div class="g6-plan">${by.map(([p,n])=>`<div data-p="${p}"><b>${P[p]}</b><span>${n.map(esc).join(' · ')}</span></div>`).join('')}</div>`};
    }
    return mount(cfg);
  };

  /* ---------- topic-based weeks → scenes ---------- */
  window.Lesson={ mount(cfg){
    const S=[];
    if(cfg.intro) S.push({ part:1, nav:'Start here', title:cfg.title, narration:[cfg.intro],
      fig:{label:'In this lecture', html:`<ol class="g6-read">${cfg.topics.map(t=>`<li>${esc(t.title)}</li>`).join('')}</ol>`} });
    cfg.topics.forEach(t=>{
      if(t.def) S.push({ part:1, nav:t.title, title:t.title, narration:[t.def], fig:t.defFig?Object.assign({},t.defFig):undefined });
      if(t.life) S.push({ part:1, type:'case', nav:'↳ Around us', title:`${t.title} · around us`, narration:[t.life.text], fig:t.life.fig?Object.assign({},t.life.fig):undefined });
      if(t.steps) S.push({ part:1, nav:'↳ Step by step', title:`${t.title} · step by step`, full:true, narration:t.stepsNote?[t.stepsNote]:[],
        fig:{label:t.caseLabel||'The framework, applied', html:`<div class="g6-steps">${t.steps.map((x,k)=>`<div class="g6-step"><span>${k+1}</span><div><b>${x.name}</b><p>${x.do}</p><p class="app"><i>${esc(t.caseLabel||'Applied')}:</i> ${x.app}</p></div></div>`).join('')}</div>`} });
      if(t.meaning||t.check){ const f=t.meaning&&t.meaning.fig?Object.assign({},t.meaning.fig):{label:'Quick check'};
        const b0=f.build; if(t.check) f.build=(el,Wx)=>{ if(b0) b0(el,Wx); const q=document.createElement('div'); q.style.marginTop='14px'; el.appendChild(q); W.quiz(q,t.check); };
        S.push({ part:1, type:t.meaning?undefined:'practise', nav:'↳ What it means', title:`${t.title} · what it means`, narration:t.meaning?[t.meaning.text]:['Check your understanding.'], fig:f }); }
    });
    if(cfg.inClass) (cfg.inClass.items||[]).forEach((x,i)=>S.push({ part:3, type:'activity', nav:x.case?'Case '+x.case:'Exercise '+(i+1), title:x.title||('In class · exercise '+(i+1)),
      narration:[x.q], fig:(x.fig||x.build)?{label:'In class', html:x.fig||'', build:x.build?(el=>x.build(el,W)):undefined}:undefined }));
    if(cfg.inClass) S.push({ part:3, type:'activity', nav:'Model answers', title:'Model answers to the in-class exercises',
      narration:['Try every exercise first. Then open the model answers: the password is given in class.'],
      fig:{label:'Model answers · PDF', build:el=>G6.open(el,{eyebrow:'After class',title:'Week '+cfg.week+' · model answers',what:'Password from your professor.',href:'solutions/week-'+String(cfg.week).padStart(2,'0')+'.pdf',label:'Open the PDF ↗'})} });
    if(cfg.takeaways) S.push({ part:4, nav:'Takeaways', title:'Takeaways', full:true, narration:[], fig:Object.assign({},cfg.takeaways) });
    if(cfg.practice||cfg.quiz) S.push({ part:4, nav:'Practise', title:'Practise & remember', full:true, narration:['Solve on paper first, then open the model working. Easy to hard.'],
      fig:{label:'Practise', build:el=>{ if(cfg.quiz){ const q=document.createElement('div'); el.appendChild(q); W.quiz(q,cfg.quiz); } if(cfg.practice){ const p=document.createElement('div'); p.style.marginTop='14px'; el.appendChild(p); W.practice(p,cfg.practice,{label:cfg.practiceLabel||'Show answer',prefix:''}); } }} });
    (cfg.end||[]).forEach(x=>S.push({ part:4, nav:x.title, title:x.title, narration:x.text?[x.text]:[], fig:{html:x.html||'',build:x.build?(el=>x.build(el,W)):undefined} }));
    return Lecture.mount({ id:'g106-w'+cfg.week, course:'GED 106', week:cfg.week, title:cfg.title, short:`Week ${cfg.week} · ${cfg.title}`, scenes:S });
  }};
})();
