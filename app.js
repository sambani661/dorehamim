{
const $=s=>document.querySelector(s),F=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]).replace('-','−'),e=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
const rnd=n=>Math.floor(Math.random()*n),shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const KEY='shabneshini1';
let D={v:'home',pl:['سارا','امیر','نیما','مریم','رضا','لیلا'].map((n,i)=>({id:i+1,n})),sample:true,cu:{},used:{},o:{},tm:null,g:null},G=null;
const valid=d=>d&&Array.isArray(d.pl)&&d.pl.every(p=>p&&typeof p.n=='string'&&Number.isInteger(p.id));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch{}};
const P=id=>D.pl.find(p=>p.id==id)?.n||'؟',ids=()=>D.pl.map(p=>p.id);

/* صدا */
let ac;const beep=(f=660,t=.12,w='square')=>{try{ac??=new(window.AudioContext||webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.type=w;o.frequency.value=f;g.gain.setValueAtTime(.12,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+t);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+t)}catch{}};
/* موسیقی شب و راوی مافیا */
const VOICE=true,LOOP=53.3333125,bufs={};let mg,ms,vs,vn=0;
const buf=n=>bufs[n]??=fetch(n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>new Promise((y,x)=>ac.decodeAudioData(a,y,x))).catch(x=>{delete bufs[n];throw x});
const isNight=()=>D.v=='game'&&G?.k=='mafia'&&['intro','night','bye'].includes(G.st);
const vol=(v,t=1)=>{if(mg){const n=ac.currentTime;mg.gain.cancelScheduledValues(n);mg.gain.setValueAtTime(mg.gain.value,n);mg.gain.linearRampToValueAtTime(v,n+t)}};
async function music(){const on=()=>isNight()&&D.mu!==false;if(!ac)return;
 if(!on()){if(ms){const s=ms;ms=null;vol(0,1.5);s.stop(ac.currentTime+1.6)}return}
 if(ms)return;const s=ms=ac.createBufferSource();try{s.buffer=await buf('night')}catch{if(ms==s)ms=null;return}
 if(ms!=s||!on()){if(ms==s)ms=null;return}
 mg=ac.createGain();mg.gain.value=0;s.loop=true;s.loopStart=1;s.loopEnd=1+LOOP;s.connect(mg).connect(ac.destination);s.start(0,1);vol(vs?.16:.6,2)}
const hush=()=>{vn++;if(vs){try{vs.stop()}catch{}vs=null}vol(.6)};
/* فهرست کلیپ‌ها؛ عدد یعنی مکث به ثانیه */
async function vo(...q){if(!VOICE)return;G.vq=q;hush();if(D.vo===false||!ac)return;const my=vn;
 for(const x of q){if(my!=vn)return;if(typeof x=='number'){await new Promise(r=>setTimeout(r,x*1000));continue}
  try{const d=await buf('v-'+x);if(my!=vn)return;vol(.16,.3);await new Promise(r=>{const s=vs=ac.createBufferSource();s.buffer=d;s.connect(ac.destination);s.onended=r;s.start()});if(my!=vn)return;vs=null;vol(.6)}catch{}}}
let wl;const awake=()=>{try{navigator.wakeLock?.request('screen').then(l=>wl=l).catch(()=>{})}catch{}};

/* کلمه‌ی تازه: اول تکراری نیست، و کلمه‌های خودتان زودتر می‌آیند */
const own=k=>(D.cu[k]||'').split('\n').map(s=>s.trim()).filter(Boolean);
function pick(key,base,mine=[]){const u=new Set(D.used[key]||[]);let a=base.filter(x=>!u.has(x)),m=mine.filter(x=>!u.has(x));
 if(!a.length&&!m.length){D.used[key]=[];a=base;m=mine}
 const src=m.length&&(!a.length||Math.random()<.4)?m:a,w=src[rnd(src.length)];(D.used[key]??=[]).push(w);return w}

/* قطعه‌های مشترک */
const b=(a,l,c='',v='',x='')=>`<button class="b ${c}" data-a="${a}" data-v="${v}" ${x}>${l}</button>`;
const card=(h,c='')=>`<div class="k ${c}">${h}</div>`;
const opt=(k)=>D.o[G0.k+k]??G0.opts.find(o=>o.k==k).v[0][0];let G0;
const plist=(a,list,sel=[],x=()=>'')=>`<div class="ls">${list.map(i=>`<button class="li ${sel.includes(i)?'on':''}" data-a="${a}" data-v="${i}">${e(P(i))}${x(i)}</button>`).join('')}</div>`;
const score=()=>`<div class="sc">${G.T.map(t=>`<div>${t.n}<b>${F(t.s)}</b></div>`).join('')}</div>`;
const mmss=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return F(s>59?Math.floor(s/60)+':'+String(s%60).padStart(2,0):s)};
const clock=()=>`<div id="tm" role="timer">${mmss(G.left??G.end-Date.now())}</div>`;
const pause=()=>b('pause',G.left!=null?'ادامه':'مکث','o');
const run=s=>{G.left=null;G.end=Date.now()+s*1000};
const stop=()=>{G.end=0;G.left=null};
const board=(o,u='')=>`<div class="ls">${Object.entries(o).sort((x,y)=>y[1]-x[1]).map(([i,s])=>`<div class="li">${e(P(i))}<b>${F(s)} ${u}</b></div>`).join('')}</div>`;

/* دست‌به‌دست دیدن کارت مخفی */
const deal=(list,cards,next)=>{G.rv={l:list,i:0,show:false,next};G.cards=cards;G.st='rv'};
const rvView=()=>{const r=G.rv,n=e(P(r.l[r.i])),c=G.cards[r.l[r.i]];return r.show?card(`<p class="mu">${n}</p><p class="big">${e(c[0])}</p><p>${e(c[1]||'')}</p>`,c[2]||'')+b('rvNext','دیدم، قایمش کن')
:`<p class="ce mu">نفر ${F(r.i+1)} از ${F(r.l.length)}</p>`+card(`<p>گوشی رو بده به</p><p class="big">${n}</p><p class="mu">بقیه نگاه نکنن!</p>`,'gold')+b('rvShow',`من ${n} هستم، نشونم بده`)};

/* بازی‌های تیمی با زمان */
const teamGo=()=>{G.T=D.tm.map((l,i)=>({n:['تیم زرشکی','تیم آبی'][i],l,s:0}));G.t=0;G.st='ready';G.log=[]};
const who=()=>{const t=G.T[G.t%2];return t.l[Math.floor(G.t/2)%t.l.length]};
const over=()=>{const[x,y]=G.T;return card(`<p>نتیجه‌ی نهایی</p><p class="big">${x.s==y.s?'مساوی!':(x.s>y.s?x:y).n+' برد!'}</p>`,'gold')+score()+b('again','یه بار دیگه')+b('exit!','صفحه‌ی اول','o')};
const words={
 mime(p){const c=G.o.cat,all=Object.entries(MIME).filter(([k])=>c=='*'||k==c).flatMap(([k,s])=>s.split(',').map(w=>`${k}|${w.slice(0,-1)}|${w.slice(-1)}`)),q=p?all.filter(w=>w.endsWith(p)):all;return pick('mime'+c+(p||''),q,(G.k=='cafe'?[]:own('mime')).map(w=>`خودمونی|${w.replace(/\|/g,' ')}|${p||3}`))},
 head(){return words.mime()},
 taboo(){return pick('taboo',TABOO,own('taboo').filter(s=>/[:：]/.test(s)))},
 song(){return pick('song',SONG,own('song'))}};
const parse=w=>{if(['mime','head','cafe'].includes(G.k)){const[c,x,p]=w.split('|');return{c,w:x,p:G.k=='head'?1:p*100}}if(G.k=='taboo'){const[x,f]=w.split(/[:：]/);return{w:x.trim(),f:f.split(/[,،]/).map(s=>s.trim()),p:1}}return{w,p:1}};
const newWord=p=>{G.cur=parse(words[G.k](p))};
const begin=()=>{G.log=[];G.st='play';run(+G.o.sec);beep(880)};
const one=()=>G.k=='mime'&&G.o.mode=='one';
const mark=ok=>{G.log.push({w:G.cur.w,p:G.cur.p,ok});beep(ok>0?990:220);if(one()){stop();G.st='end'}else newWord()};
function teamView(){const t=G.T[G.t%2],n=e(P(who()));
 if(G.st=='over')return over();
 if(G.st=='ready')return score()+`<p class="ce mu">دور ${F(Math.floor(G.t/2)+1)} از ${F(G.o.rounds)}</p>`+card(`<p>نوبت ${t.n}</p><p class="big">${n}</p><p class="mu">${{mime:'گوشی دست داور باشه؛ فقط اجراکننده کلمه رو ببینه',taboo:'گوشی رو بگیر؛ یه نفر از تیم حریف هم نگاه کنه',song:'تیمت باید آهنگی بخونه که این کلمه توشه',head:'گوشی رو بذار رو پیشونیت، صفحه رو به بقیه'}[G.k]}</p>`,G.t%2?'':'red')
  +(one()?`<p class="ce">چقدر سخت باشه؟</p><div class="row">${[1,3,5].map(p=>b('peek',F(p*100),p==1?'t':p==3?'g':'',p)).join('')}</div>`:b('begin','شروع'));
 if(G.st=='peek')return`<p class="ce mu">فقط ${n} و داور ببینن</p>`+card(`<p class="mu">${e(G.cur.c)}</p><p class="big">${e(G.cur.w)}</p>`)+b('go','دیدم، زمان رو بزن')+(G.sw?'':b('swap','این نه، یکی دیگه (یه بار)','o'));
 if(G.st=='play'){const c=G.cur;
  if(G.k=='head')return clock()+`<div class="fh">${b('mark','درست ✓','ok',1)}${card(`<p class="big">${e(c.w)}</p>`)}${b('mark','رد','',0)}</div>`+pause();
  return clock()+(c.p>1?`<span class="tag">${F(c.p)} امتیاز</span>`:'')+card(`${c.c?`<p class="mu">${e(c.c)}</p>`:''}<p class="big">${e(c.w)}</p>${c.f?`<div class="f">${c.f.map(e).join('<br>')}</div>`:`<p class="mu sm">${G.k=='mime'?'فقط داور ببینه':'آهنگی که این کلمه توشه'}</p>`}`,G.k=='taboo'?'red':'')
  +`<div class="row">${b('mark','درست ✓','ok',1)}${G.k=='taboo'?b('mark','ممنوعه گفت!','',-1):''}${b('mark','رد',G.k=='taboo'?'o':'',0)}</div>`+pause()}
 const sum=G.log.reduce((s,l)=>s+l.p*l.ok,0);
 return card(`<p>${t.n} این نوبت</p><p class="big">${F(sum)}</p>`,'gold')+(G.log.length?`<p class="mu sm ce">اشتباه زدی؟ روی کلمه بزن تا عوض شه.</p><div class="ls">${G.log.map((l,i)=>`<button class="li" data-a="flip" data-v="${i}">${e(l.w)}<b>${l.ok>0?'درست ✓':l.ok<0?'ممنوعه':'رد'}</b></button>`).join('')}</div>`:'<p class="ce">زمان تموم شد و کلمه‌ای گفته نشد.</p>')+b('nextTurn','ثبت و نوبت بعدی')}

/* فهرست بازی‌ها */
const T30=[[60,'۶۰ ثانیه'],[90,'۹۰ ثانیه'],[120,'۲ دقیقه']],RN=[[3,'۳ دور'],[2,'۲ دور'],[5,'۵ دور']],CAT={k:'cat',l:'موضوع',v:[['*','همه'],...Object.keys(MIME).map(c=>[c,c])]};
const CT=[['زرشکی','#7d1629','#fff'],['آبی','#2456ea','#fff'],['خردلی','#e0a526','#2a0a10'],['زیتونی','#5f633c','#fff'],['نارنجی','#b84a17','#fff'],['شکلاتی','#4a2a1c','#fff']];
const cfB=(a,i,l)=>`<button class="b" style="background:${CT[i][1]};color:${CT[i][2]}" data-a="${a}" data-v="${i}">${l}</button>`;
const cfS=()=>`<div class="cs">${G.sc.map((s,i)=>`<div style="background:${CT[i][1]};color:${CT[i][2]}" class="${G.st!='fin'&&i==G.t%G.sc.length?'now':''}">${CT[i][0]}<b>${F(s)}</b></div>`).join('')}</div>`;
const cfX=()=>G.t>=(G.o.rounds-1)*G.sc.length?2:1;
function cafeView(){const n=G.sc.length,i=G.t%n,x=cfX(),r=Math.floor(G.t/n)+1;
 if(G.st=='fin'){const m=Math.max(...G.sc),w=G.sc.map((s,j)=>s==m?CT[j][0]:0).filter(Boolean);return card(`<p>${w.length>1?'مساوی شد!':'برنده‌ی شب'}</p><p class="big">تیم ${w.join(' و ')}</p>`,'gold')+cfS()+b('cfUndo','برگردوندن نوبت آخر','o')+b('again','یه بازی دیگه')+b('exit!','صفحه‌ی اول','o')}
 if(G.st=='ready')return cfS()+`<p class="ce mu">دور ${F(r)} از ${F(G.o.rounds)}${x>1?' · <b>دور آخر، امتیازها دو برابر!</b>':''}</p><div class="k" style="background:${CT[i][1]};color:${CT[i][2]}"><p>نوبت تیم</p><p class="big">${CT[i][0]}</p><p>یه داوطلب بیاد وسط. کسی مجبور نیست.</p></div><p class="ce">چقدر سخت باشه؟</p><div class="row">${[1,3,5].map(p=>b('cfPeek',F(p*100*x),p==1?'t':p==3?'g':'',p)).join('')}</div>`+(G.hist.length?b('cfUndo','اشتباه شد، نوبت قبلی رو برگردون','o'):'');
 if(G.st=='peek')return`<p class="ce mu">فقط داوطلب و گرداننده ببینن</p>`+card(`<p class="mu">${e(G.cur.c)}</p><p class="big">${e(G.cur.w)}</p>`)+b('go','دیدم، زمان رو بزن')+(G.sw?'':b('cfSwap','این نه، یکی دیگه (یه بار)','o'));
 if(G.st=='play')return clock()+`<div class="k" style="background:${CT[i][1]};color:${CT[i][2]}"><p>تیم ${CT[i][0]} · ${F(G.cur.p*x)} امتیاز</p><p class="big">${G.see?e(G.cur.w):'؟'}</p></div>`+b('cfSee',G.see?'قایم کردن کلمه':'دیدن کلمه (گرداننده)','o')+b('cfGive','درست گفتن ✓','ok',i)+b('cfMiss','نتونستن')+pause();
 return card(`<p>نوبت بقیه‌ست</p><p class="mid" style="font-size:28px">هر تیمی الان درست بگه ${F(G.cur.p*x/2)} امتیاز می‌گیره</p><p>یه حدس برای هر تیم، هرکی زودتر دست بلند کرد.</p>`,'gold')+`<div class="cg">${G.sc.map((_,j)=>j==i?'':cfB('cfGive',j,CT[j][0])).join('')}</div>`+b('cfGive','هیچ‌کس نگفت','o',-1)+`<p class="ce mu">جواب: ${G.see?`<b>${e(G.cur.w)}</b>`:'مخفی'}</p>`+(G.see?'':b('cfSee','نشون بده','o'))}
const GM={
cafe:{n:'شب دورهمیم',s:'پانتومیم برای جمع بزرگ: چند تیم و یه گرداننده، بدون نوشتن اسم‌ها.',min:0,sub:'برای جمع‌های ۱۲ تا ۳۶ نفره',how:'گوشی دست گرداننده می‌مونه. برای تیم‌بندی، همه به ترتیب بشمرن و هم‌شماره‌ها یه تیم شن؛ این‌طوری غریبه‌ها هم قاطی می‌شن. هر نوبت یه داوطلب از تیم اجرا می‌کنه. اگه تیمش نگفت، بقیه‌ی تیم‌ها می‌تونن با نصف امتیاز بدزدنش؛ پس همه باید نگاه کنن. دور آخر امتیازها دو برابره.',opts:[{k:'num',l:'تعداد تیم',v:[[5,'۵ تیم'],[4,'۴ تیم'],[6,'۶ تیم'],[3,'۳ تیم']]},{k:'sec',l:'زمان اجرا',v:[[90,'۹۰ ثانیه'],[60,'۶۰ ثانیه']]},{k:'rounds',l:'نوبت هر تیم',v:[[5,'۵ بار'],[4,'۴ بار'],[3,'۳ بار'],[2,'۲ بار']]}],
 go(){G.sc=Array(+G.o.num).fill(0);G.t=0;G.hist=[];G.st='ready'},view:cafeView},
mafia:{n:'مافیا',s:'گرداننده‌ی قدم‌به‌قدم برای شب‌ها و روزها.',min:6,how:'یه نفر گرداننده می‌شه و گوشی دستش می‌مونه. بقیه یکی‌یکی نقششون رو مخفی می‌بینن. شب‌ها مافیا شلیک می‌کنه، روزها همه حرف می‌زنن و رأی می‌دن. هرکی نصف رأی‌ها رو بیاره دفاع می‌کنه و بعد رأی دوم تکلیفش رو روشن می‌کنه. شهر وقتی می‌بره که مافیایی نمونه؛ مافیا وقتی می‌بره که تعدادش با شهر برابر شه.',
 opts:[{k:'talk',l:'وقت حرف هر نفر',v:[[45,'۴۵ ثانیه'],[30,'۳۰ ثانیه'],[60,'۶۰ ثانیه']]},{k:'gap',l:'فاصله‌ی راوی بین نقش‌ها',v:[[5,'۵ ثانیه'],[3,'۳ ثانیه'],[8,'۸ ثانیه']]},{k:'def',l:'وقت دفاع',v:[[45,'۴۵ ثانیه'],[30,'۳۰ ثانیه'],[60,'۶۰ ثانیه']]}],
 go(){G.st='nar'},view:mafView},
mime:{n:'پانتومیم',s:'بی‌حرف بازی کن، تیمت حدس بزنه.',min:4,tm:1,how:'توی حالت کلاسیک هر نوبت یه کلمه داری و سختیش رو خودت انتخاب می‌کنی. توی سرعتی تا زمان هست کلمه پشت کلمه میاد.',opts:[{k:'mode',l:'حالت',v:[['one','کلاسیک'],['many','سرعتی']]},{k:'sec',l:'زمان',v:[[90,'۹۰ ثانیه'],[60,'۶۰ ثانیه'],[120,'۲ دقیقه']]},{k:'rounds',l:'دور',v:RN},CAT],go:teamGo,view:teamView},
draw:{n:'نقاشی دست‌به‌دست',s:'یکی می‌کشه، بعدی حدس می‌زنه، بعدی حدسشو می‌کشه.',min:3,how:'نفر اول کلمه رو می‌کشه. نفر بعد فقط نقاشی رو می‌بینه و حدس می‌زنه. نفر بعد فقط حدس رو می‌بینه و می‌کشه. آخرش کل زنجیره رو با هم ببینید.',opts:[],go(){G.w=parse2(words.mime.call(0));G.l=shuf(ids()).slice(0,9);G.i=0;G.ch=[];G.st='pass'},view:drawView},
head:{n:'گوشی رو پیشونی',s:'گوشی رو بذار رو پیشونیت؛ بقیه توضیح می‌دن.',min:4,tm:1,how:'کلمه رو به تیمته، نه خودت. اون‌ها توضیح می‌دن یا ادا درمیارن. وقتی گفتی، یکی از تیم بالای صفحه بزنه «درست» و برای بعدی پایین رو.',opts:[{k:'sec',l:'زمان',v:T30},{k:'rounds',l:'دور',v:RN},CAT],go:teamGo,view:teamView},
spy:{n:'کی جاسوسه؟',s:'همه یه کلمه دارن جز یه نفر.',min:3,how:'همه کلمه‌شون رو مخفی می‌بینن. کلمه‌ی یه نفر فرق داره و خودش هم نمی‌دونه! نوبتی هرکس یه جمله درباره‌ی کلمه‌ش می‌گه، نه خیلی واضح نه خیلی مبهم. بعد رأی بدید.',opts:[{k:'sec',l:'وقت بحث',v:[[180,'۳ دقیقه'],[300,'۵ دقیقه'],[120,'۲ دقیقه']]}],
 go(){const w=shuf(pick('spy',SPY,own('spy').filter(s=>/.\/./.test(s))).split('/').map(s=>s.trim())),l=shuf(ids());G.w=w;G.spy=l[rnd(l.length)];deal(ids(),Object.fromEntries(l.map(i=>[i,[i==G.spy?w[1]:w[0],'این کلمه‌ی توئه. لوش نده!']])),'talk');G.first=l[0]},
 view(){if(G.st=='talk')return clock()+card(`<p class="big">${e(P(G.first))}</p><p>شروع کنه، بعد به ترتیب. هرکس یه جمله.</p>`)+b('vote','بریم رأی‌گیری')+pause();
  if(G.st=='vote')return`<p class="mid ce">با شمارش سه به مظنون اشاره کنید. کی بیشترین رأی رو آورد؟</p>`+plist('accuse',ids());
  const ok=G.pick==G.spy;return card(`<p>${e(P(G.pick))} رو انتخاب کردید</p><p class="big">${ok?'جاسوس لو رفت!':'اشتباه بود!'}</p><p class="mid">جاسوس: ${e(P(G.spy))}</p><p>کلمه‌ی شهروندها «${e(G.w[0])}» و کلمه‌ی جاسوس «${e(G.w[1])}» بود.</p>`,ok?'':'red')+b('again','یه دست دیگه')+b('exit!','صفحه‌ی اول','o')}},
taboo:{n:'کلمه‌ی ممنوعه',s:'توضیح بده، بدون اون پنج کلمه.',min:4,tm:1,how:'کلمه رو برای تیمت توضیح بده بدون گفتن خودش و پنج کلمه‌ی زیرش. ممنوعه بگی یه امتیاز کم می‌شه.',opts:[{k:'sec',l:'زمان',v:T30},{k:'rounds',l:'دور',v:RN}],go:teamGo,view:teamView},
emoji:{n:'ضرب‌المثل ایموجی',s:'از روی ایموجی ضرب‌المثل رو پیدا کن.',min:2,tm:1,how:'هر دو تیم با هم نگاه می‌کنن و هرکی زودتر گفت می‌بره. با هر راهنما یه امتیاز کم می‌شه.',opts:[{k:'num',l:'تعداد معما',v:[[8,'۸ تا'],[5,'۵ تا'],[12,'۱۲ تا']]}],
 go(){teamGo();G.q=0;GM.emoji.next()},next(){if(++G.q>G.o.num){stop();G.st='over';return}G.cur=pick('emoji',EMO);G.h=0;G.st='play';run(60)},
 view(){if(G.st=='over')return over();const[x,a]=G.cur.split('|'),w=a.split(' ');
  if(G.st=='ans')return score()+card(`<p class="big">${x}</p><p class="mid">${a}</p>`,'gold')+b('emNext','معمای بعدی');
  return clock()+`<p class="ce mu">معمای ${F(G.q)} از ${F(G.o.num)} · ${F(3-G.h)} امتیاز</p>`+card(`<p class="big">${x}</p>${G.h?`<p>${F(w.length)} کلمه‌ست</p>`:''}${G.h>1?`<p class="mid">با «${w[0]}» شروع می‌شه</p>`:''}`,'gold')+(G.h<2?b('hint','راهنما','o'):'')+`<p class="ce">کدوم تیم زودتر گفت؟</p><div class="row">${b('emWin','تیم زرشکی','',0)}${b('emWin','تیم آبی','t',1)}</div>`+b('emNone','کسی نگفت، جواب رو نشون بده','o')}},
bomb:{n:'بمب',s:'یه کلمه بگو و بمب رو رد کن.',min:3,how:'هرکس گوشی دستشه یه جواب برای موضوع می‌گه و فوری گوشی رو می‌ده بعدی. تکراری قبول نیست. هیچ‌کس نمی‌دونه کی می‌ترکه.',opts:[{k:'life',l:'جون هر نفر',v:[[2,'۲ تا'],[1,'۱ دونه'],[3,'۳ تا']]}],
 go(){G.lf=Object.fromEntries(ids().map(i=>[i,+G.o.life]));G.st='ready'},
 view(){const al=ids().filter(i=>G.lf[i]>0);
  if(G.st=='play')return card(`<div style="max-width:260px;margin:auto">${ART.bomb}</div><p class="mu">بگو و رد کن:</p><p class="big">${G.cur}</p>`,'red');
  if(G.st=='boom')return`<div class="boom">${card('<p class="big">بوووم!</p><p>گوشی دست کی بود؟</p>','red')}</div>`+plist('hit',al);
  if(al.length==1)return card(`<p>آخرین بازمونده</p><p class="big">${e(P(al[0]))}</p>`,'gold')+b('again','یه بار دیگه')+b('exit!','صفحه‌ی اول','o');
  return board(G.lf,'جون')+b('light','فتیله رو روشن کن')}},
shah:{n:'شاه و وزیر',s:'وزیر باید دزد رو پیدا کنه.',min:4,how:'نقش‌ها مخفی پخش می‌شه. شاه و وزیر خودشون رو معرفی می‌کنن. وزیر باید از قیافه‌ها دزد رو پیدا کنه. اشتباه کنه، خودش مجازات می‌شه!',opts:[],
 go(){G.sc??=Object.fromEntries(ids().map(i=>[i,0]));GM.shah.r()},
 r(){const l=shuf(ids()),R=['شاه','وزیر','دزد','جلاد'],X=['تو فرمان می‌دی. بعد از همه خودت رو معرفی کن.','باید دزد رو پیدا کنی. بعد از همه خودت رو معرفی کن.','عادی رفتار کن. لو نرو!','مجازات رو تو اجرا می‌کنی. ساکت باش تا وزیر انتخاب کنه.'];G.ro=l;G.pick=0;deal(ids(),Object.fromEntries(l.map((i,j)=>[i,[R[j]||'رعیت',X[j]||'بی‌گناهی. ولی کی باور می‌کنه؟',j==2?'red':j?'':'gold']])),'find')},
 view(){const[s,v,d,j]=G.ro;if(G.st=='find')return card(`<p>شاه: <b>${e(P(s))}</b></p><p class="mu">وزیر</p><p class="big">${e(P(v))}</p><p class="mid">دزد کدومه؟</p>`,'gold')+plist('thief',ids().filter(i=>i!=s&&i!=v));
  const ok=G.pick==d;return card(`<p class="big">${ok?'دزد گیر افتاد!':'وزیر اشتباه کرد!'}</p><p class="mid">دزد: ${e(P(d))} · جلاد: ${e(P(j))}</p><p>${e(P(ok?d:v))} مجازات می‌شه. شاه هرچی خواست، یا این:</p><p class="mid">${G.pu}</p>`,ok?'':'red')+board(G.sc,'امتیاز')+b('shNext','دست بعدی')+b('exit!','تموم','o')}},
song:{n:'آهنگ با کلمه',s:'آهنگی بخون که این کلمه توشه.',min:4,tm:1,how:'یه کلمه میاد و تیم باید یه تیکه آهنگ بخونه که کلمه توشه. تیم حریف داوره. تا زمان هست ادامه بدید.',opts:[{k:'sec',l:'زمان',v:T30},{k:'rounds',l:'دور',v:RN}],go:teamGo,view:teamView},
esm:{n:'اسم فامیل',s:'حرف، زمان و جمع امتیازها با گوشی.',min:2,how:'همه کاغذ و خودکار بردارن. حرف که اومد بنویسید. هرکی زودتر تموم کرد داد بزنه استاپ! جواب تکراری ۵، تک ۱۰ و اگه فقط خودت نوشتی ۲۰ امتیاز.',opts:[{k:'sec',l:'زمان',v:[[120,'۲ دقیقه'],[90,'۹۰ ثانیه'],[180,'۳ دقیقه']]},{k:'rounds',l:'دور',v:[[5,'۵ دور'],[3,'۳ دور'],[8,'۸ دور']]},{k:'col',l:'ستون',v:[[8,'۸ تا'],[6,'۶ تا'],[12,'۱۲ تا']]}],
 go(){G.sc=Object.fromEntries(ids().map(i=>[i,0]));G.q=0;G.st='ready'},
 view(){const cols=`<div class="chips" style="justify-content:center">${COL.slice(0,G.o.col).map(c=>`<span class="chip blue">${c}</span>`).join('')}</div>`;
  if(G.st=='ready')return(G.q?board(G.sc,'امتیاز'):`<p class="ce">این ستون‌ها رو بکشید:</p>`+cols)+b('esGo',`حرف دور ${F(G.q+1)} رو بده`);
  if(G.st=='play')return clock()+card(`<p class="big" style="font-size:130px;line-height:1.3">${G.cur}</p>`)+cols+b('esStop','استاپ!');
  if(G.st=='score')return`<p class="mid ce">امتیاز این دور با حرف «${G.cur}»</p><div class="ls">${ids().map(i=>`<div class="li">${e(P(i))}<b></b><button class="sq" data-a="esAdd" data-v="${i},-5" aria-label="کم کن">−</button><strong style="min-width:44px" class="ce">${F(G.rd[i])}</strong><button class="sq" data-a="esAdd" data-v="${i},5" aria-label="زیاد کن">+</button><button class="sq" data-a="esAdd" data-v="${i},20" aria-label="بیست تا زیاد کن" style="font-size:15px">+۲۰</button></div>`).join('')}</div>`+b('esSave','ثبت امتیازها');
  const m=Math.max(...Object.values(G.sc)),w=ids().filter(i=>G.sc[i]==m);return card(`<p>برنده</p><p class="big">${w.map(i=>e(P(i))).join(' و ')}</p>`,'gold')+board(G.sc,'امتیاز')+b('again','یه بار دیگه')+b('exit!','صفحه‌ی اول','o')}},
td:{n:'جرأت یا حقیقت',s:'بطری رو بچرخون؛ خانوادگی، رفیقانه یا یلدایی.',min:2,how:'بطری یکی رو انتخاب می‌کنه: جرأت یا حقیقت؟ هر کارتی رو می‌شه بی‌دلیل رد کرد.',opts:[{k:'deck',l:'کارت‌ها',v:[['fam','خانوادگی'],['fri','رفیقانه'],['yal','یلدایی']]}],go(){G.st='spin';G.pick=0;G.bag=[]},
 view(){const l=ids(),n=l.length,ix=l.indexOf(G.pick);
  if(G.st=='card')return card(`<p>${e(P(G.pick))} · ${G.ty=='t'?'حقیقت':'جرأت'}</p><p class="mid" style="font-size:26px">${e(G.cur)}</p>`,G.ty=='t'?'':'red')+b('tdSpin','انجام شد، بچرخون')+`<div class="row">${b('tdCard','یه کارت دیگه','o',G.ty)}${b('tdSpin','رد کرد','o')}</div>`;
  return`<div class="ring ${G.st=='got'?'spin':''}" style="--a:${ix<0?0:1080+360*ix/n}deg">${l.map((i,j)=>`<span class="${G.st=='got'&&i==G.pick?'on late':''}" style="left:${50+40*Math.sin(2*Math.PI*j/n)}%;top:${50-43*Math.cos(2*Math.PI*j/n)}%">${e(P(i))}</span>`).join('')}${ART.bottle}</div>`+(G.st=='got'?`<div class="late"><p class="big ce">${e(P(G.pick))}</p><div class="row">${b('tdCard','حقیقت','t','t')}${b('tdCard','جرأت','','d')}</div></div>`:b('tdSpin','بچرخون'))}}};
for(const k in GM)GM[k].k=k;
const parse2=w=>w.split('|')[1];
words.mime=(f=>function(p){const g=G.o.cat;G.o.cat??='*';const r=f(p);G.o.cat=g;return r})(words.mime);

words.cafe=words.mime;
/* نقاشی */
const PC=['#0d0d0c','#cf2a20','#2463d6','#2c8f5b','#e2ac19'];let pen=0;
const strokes=s=>s.map(l=>`<polyline points="${l.p.join(' ')}" fill="none" stroke="${PC[l.c]}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
const pic=(s,id='')=>`<svg class="pad" ${id} viewBox="0 0 1000 1000">${strokes(s)}</svg>`;
function drawView(){const n=e(P(G.l[G.i])),pr=G.ch[G.i-1],dr=G.i%2==0;
 if(G.st=='pass')return card(`<p>گوشی رو بده به</p><p class="big">${n}</p><p class="mu">${dr?'باید بکشه':'باید حدس بزنه'}</p>`,'gold')+b('drGo',`من ${n} هستم`);
 if(G.st=='do')return dr?`<p class="ce">این رو بکش، بدون حرف و عدد:</p><p class="big ce">${e(pr?pr.w:G.w)}</p>`+pic(G.s,'id="pad"')+`<div class="chips" style="justify-content:center">${PC.map((c,i)=>`<button class="sw ${i==pen?'on':''}" style="background:${c}" data-a="pen" data-v="${i}" aria-label="رنگ ${F(i+1)}"></button>`).join('')}</div><div class="row">${b('drUndo','برگردون','o')}${b('drClear','پاک کن','o')}</div>`+b('drDone','تموم شد')
  :`<p class="mid ce">این چیه؟</p>`+pic(pr.s)+`<input id="gs" maxlength="40" placeholder="حدست رو بنویس" aria-label="حدس">`+b('drGuess','ثبت حدس');
 return card(`<p>کلمه‌ی اول</p><p class="big">${e(G.w)}</p>`,'gold')+G.ch.map((c,i)=>c.s?`<p class="ce">${e(P(G.l[i]))} کشید:</p>${pic(c.s)}`:card(`<p>${e(P(G.l[i]))} گفت:</p><p class="big">${e(c.w)}</p>`)).join('')+b('again','یه بار دیگه')+b('exit!','صفحه‌ی اول','o')}

/* مافیا */
const RO={gf:['پدرخوانده','تو سر مافیایی. استعلامت برای کارآگاه منفیه.','red'],mf:['مافیای ساده','شب‌ها با تیمت شلیک می‌کنی.','red'],doc:['دکتر','هر شب یه نفر رو نجات می‌دی. خودت رو فقط یه بار.',''],det:['کارآگاه','هر شب استعلام یه نفر رو می‌گیری.',''],pro:['حرفه‌ای','شب‌ها می‌تونی شلیک کنی. به شهروند بزنی خودت حذف می‌شی.',''],ci:['شهروند','نقش شبانه نداری. روز خوب فکر کن.','']};
const alive=()=>Object.keys(G.ro).map(Number).filter(i=>!G.dead.includes(i)),isM=i=>['gf','mf'].includes(G.ro[i]),holder=r=>Object.keys(G.ro).map(Number).find(i=>G.ro[i]==r);
const NS={maf:['مافیا بیدار شن و با اشاره یکی رو بزنن.','مافیا بخوابن.'],doc:['دکتر بیدار شه. کی رو نجات می‌ده؟','دکتر بخوابه.'],det:['کارآگاه بیدار شه. استعلام کی رو می‌خواد؟','کارآگاه بخوابه.'],pro:['حرفه‌ای بیدار شه. می‌خواد شلیک کنه؟','حرفه‌ای بخوابه.']};
const won=()=>{const a=alive(),m=a.filter(isM).length;return!m?'شهر':m>=a.length-m?'مافیا':''};
function mafDeal(nar){const l=shuf(ids().filter(i=>i!=nar)),n=l.length,m=Math.max(1,Math.floor(n/3)),r=['gf',...Array(m-1).fill('mf'),'doc','det',...(n>7?['pro']:[])];G.nar=nar;G.ro=Object.fromEntries(l.map((i,j)=>[i,r[j]||'ci']));G.dead=[];G.day=0;deal(shuf(l),Object.fromEntries(l.map(i=>[i,RO[G.ro[i]]])),'intro')}
const roles=()=>`<details><summary class="chip" style="display:inline-block;padding:8px 16px">نقش‌ها (فقط گرداننده)</summary><div class="ls" style="margin-top:8px">${Object.keys(G.ro).map(i=>`<div class="li ${G.dead.includes(+i)?'off':''}">${e(P(i))}<b>${RO[G.ro[i]][0]}</b></div>`).join('')}</div></details>`;
function mafView(){const say=(t,c='red')=>`<span class="tag">${VOICE&&D.vo!==false&&!(G.st=='bye'||G.st=='vote2'||G.st=='dawn'&&G.out.length)?'راوی می‌خونه':'بلند بخون'}</span>`+card(`<p class="mid">${t}</p>`,c)+(VOICE&&D.vo!==false&&G.vq&&G.st!='bye'?b('mSay','راوی دوباره بگه','o'):'');
 if(G.st=='nar')return`<p class="mid ce">کی گرداننده‌ست؟</p>`+plist('nar',ids());
 if(G.st=='intro')return`<p class="ce">گوشی رو بده به گرداننده: <b>${e(P(G.nar))}</b></p>`+say('شب معارفه‌ست. همه چشم‌ها بسته. مافیا بیدار شید و همدیگه رو بشناسید. پدرخوانده، یه لایک بده.')+b('mIn2','مافیا بخوابن')+roles();
 if(G.st=='intro2')return say('مافیا بخوابید. حالا همه بیدار شید.','gold')+b('mDay','روز اول شد')+roles();
 if(G.st=='night'){const k=G.ns[G.i],h=holder(k),gone=k!='maf'&&G.dead.includes(h),v=G.nt[k];
  return say(NS[k][0])+(gone?`<p class="ce mu">${RO[k][0]} حذف شده. فقط بخون و چند ثانیه صبر کن که کسی نفهمه.</p>`:plist('mPick',alive().filter(i=>!(k=='doc'&&i==h&&G.self)&&!(k=='pro'&&i==h)&&!(k=='maf'&&isM(i))&&!(k=='det'&&i==h)),v?[v]:[]))
  +(k=='det'&&v?card(`<p>بی‌صدا نشونش بده</p><p class="big">${G.ro[v]=='mf'?'👍 مثبت':'👎 منفی'}</p>`,'gold'):'')+b('mNext',NS[k][1],'','',!gone&&!v&&['maf','doc'].includes(k)?'disabled':'')}
 if(G.st=='dawn')return say(G.out.length?`روز شد. دیشب از دست دادیم: ${G.out.map(i=>e(P(i))).join(' و ')}`:'روز شد. دیشب کسی کشته نشد!',G.out.length?'red':'gold')+b('mDay','بریم سراغ حرف‌ها')+roles();
 if(G.st=='talk')return clock()+card(`<p>روز ${F(G.day)} · نوبت حرف</p><p class="big">${e(P(G.l[G.i]))}</p>`)+b('mTalk',G.i+1<G.l.length?`نفر بعدی: ${e(P(G.l[G.i+1]))}`:'حرف‌ها تموم شد')+pause()+b('mVote','رد کن، بریم رأی‌گیری','o');
 const nm=l=>l.map(i=>e(P(i))).join(' و '),need=Math.floor(alive().length/2);
 if(G.st=='vote')return say(G.day==1?'روز اوله و معمولاً رأی‌گیری نداریم. اگه جمع خواست، رأی اول رو بگیرید.':'رأی اول. هر اسمی رو خوندم، هرکی بهش شک داره دست بلند کنه.','gold')+`<p class="ce">کیا حداقل <b>${F(need)} رأی</b> آوردن؟ (نصف ${F(alive().length)} نفر زنده)</p>`+plist('mDef',alive(),G.def)+b('mGoDef',G.def.length?`${F(G.def.length)} نفر برن دفاع`:'یه نفر رو انتخاب کن','','',G.def.length?'':'disabled')+b('mSkip','کسی به حد نصاب نرسید، شب شه','o');
 if(G.st=='def')return clock()+card(`<p>دفاع ${F(G.i+1)} از ${F(G.def.length)}</p><p class="big">${e(P(G.def[G.i]))}</p><p>فقط خودش حرف می‌زنه. بقیه ساکت.</p>`,'red')+b('mDefNext',G.i+1<G.def.length?`دفاع بعدی: ${e(P(G.def[G.i+1]))}`:'دفاع تموم شد، رأی دوم')+pause();
 if(G.st=='vote2')return say(G.def.length>1?`رأی دوم بین ${nm(G.def)}. هرکس فقط به یه نفر رأی بده. بیشترین رأی از شهر می‌ره.`:`رأی دوم. کی موافقه ${nm(G.def)} از شهر بره؟`)+`<p class="ce">${G.def.length>1?'کی بیشترین رأی رو آورد؟':`اگه حداقل <b>${F(need)} رأی</b> آورد، اسمش رو بزن.`}</p>`+plist('mOut',G.def)+b('mSkip',G.def.length>1?'مساوی شد، کسی نمی‌ره':'رأی نیاورد، می‌مونه','o');
 if(G.st=='bye')return say(`${nm(G.out)} از شهر رفت. نقشش رو نمی‌گیم. حالا شهر می‌خوابه؛ همه چشم‌ها بسته.`)+b('mSkip','شب شد')+roles();
 return card(`<p>بازی تموم شد</p><p class="big">${G.win} برد!</p>`,G.win=='شهر'?'':'red')+`<div class="ls">${Object.keys(G.ro).map(i=>`<div class="li ${G.dead.includes(+i)?'off':''}">${e(P(i))}<b>${RO[G.ro[i]][0]}</b></div>`).join('')}</div>`+b('again','یه بار دیگه')+b('exit!','صفحه‌ی اول','o')}
const mNight=()=>{stop();vo('night',+G.o.gap,'maf');G.st='night';G.nt={};G.i=0;G.ns=['maf','doc','det',...(holder('pro')?['pro']:[])]};
const kill=l=>{G.dead.push(...l);G.win=won();if(G.win){stop();G.st='mover'}return!!G.win};

/* کارها */
const mkTeams=()=>{const l=shuf(ids()),h=Math.ceil(l.length/2);D.tm=[l.slice(0,h),l.slice(h)]};
const okTeams=()=>D.tm&&D.tm.flat().sort().join()==ids().sort().join();
const boot=k=>{G0=GM[k];const o=Object.fromEntries(G0.opts.map(x=>[x.k,opt(x.k)])),sc=G&&G.k==k&&k=='shah'?G.sc:undefined;G=D.g={k,o,sc};GM[k].go();D.v='game';awake()};
const A={
home(){D.v='home'},share(){D.v='share'},install(){if(!self.PWA.prompt())D.v='inst'},link(){navigator.clipboard?.writeText(URL_).then(()=>msg('لینک کپی شد.'),()=>msg('کپی نشد؛ لینک پایین رو نگه دار و کپی کن.'))},people(){D.v='people'},mine(){D.v='mine'},open(k){D.v='set';D.k=k;if(!okTeams())mkTeams()},
opt(v){const[k,i]=v.split(',');D.o[D.k+k]=GM[D.k].opts.find(o=>o.k==k).v[i][0]},
add(){if(D.pl.length<16)D.pl.push({id:Math.max(0,...ids())+1,n:'بازیکن '+F(D.pl.length+1)});D.sample=false;setTimeout(()=>{const a=document.querySelectorAll('[data-p]');a[a.length-1]?.select()})},
del(i){D.pl=D.pl.filter(p=>p.id!=i);D.sample=false},clear(){D.pl=[];D.sample=false},
teams(){mkTeams()},swapT(i){i=+i;const f=D.tm[0].includes(i)?0:1;if(D.tm[f].length<2)return;D.tm[f]=D.tm[f].filter(x=>x!=i);D.tm[1-f].push(i)},
start(k){boot(k)},again(){boot(G.k)},ask(){G.ask=!G.ask},'exit!'(){hush();G=D.g=null;D.v='home';wl?.release?.().catch(()=>{})},
pause(){if(G.left!=null){G.end=Date.now()+G.left;G.left=null}else{G.left=Math.max(0,G.end-Date.now());G.end=0}},
rvShow(){G.rv.show=true},rvNext(){const r=G.rv;r.show=false;if(++r.i>=r.l.length){G.st=r.next;if(G.k=='mafia')vo('intro');if(G.k=='spy')run(+G.o.sec)}},
begin(){newWord();begin()},peek(p){G.sw=false;G.dp=p;newWord(p);G.st='peek'},swap(){newWord(G.dp);G.sw=true},go(){begin()},mark(v){mark(+v)},
flip(i){const l=G.log[i];l.ok=l.ok>0?0:1},nextTurn(){G.T[G.t%2].s+=G.log.reduce((s,l)=>s+l.p*l.ok,0);G.t++;G.st=G.t>=G.o.rounds*2?'over':'ready'},
vote(){stop();G.st='vote'},accuse(i){G.pick=+i;G.st='res'},
hint(){G.h++},emWin(i){G.T[i].s+=3-G.h;stop();G.st='ans';beep(990)},emNone(){stop();G.st='ans'},emNext(){GM.emoji.next()},
light(){G.cur=pick('bomb',BOMB);G.st='play';run(20+rnd(40))},hit(i){G.lf[i]--;G.st='ready'},
thief(i){const[s,v,d]=G.ro;G.pick=+i;G.pu=PUN[rnd(PUN.length)];G.sc[s]+=100;G.sc[i==d?v:d]+=50;G.st='res'},shNext(){GM.shah.r()},
esGo(){G.cur=pick('esm',LET);G.q++;G.st='play';run(+G.o.sec)},esStop(){stop();beep(300,.5);G.rd=Object.fromEntries(ids().map(i=>[i,0]));G.st='score'},esAdd(v){const[i,n]=v.split(',');G.rd[i]=Math.max(0,G.rd[i]+ +n)},esSave(){for(const i in G.rd)G.sc[i]+=G.rd[i];G.st=G.q>=G.o.rounds?'fin':'ready'},
tdSpin(){const l=ids();if(!G.bag.length)G.bag=shuf(l);if(G.bag[0]==G.pick&&G.bag.length>1)G.bag.push(G.bag.shift());G.pick=G.bag.shift();G.st='got'},
tdCard(t){G.ty=t;const k=G.o.deck,ot=ids().filter(i=>i!=G.pick);G.cur=pick('td'+k+t,TD[k][t].split('\n'),own(t=='t'?'truth':'dare')).replace('{x}',P(ot[rnd(ot.length)]));G.st='card'},
drGo(){G.s=[];G.st='do'},pen(i){pen=+i},drUndo(){G.s.pop()},drClear(){G.s=[]},drDone(){if(!G.s.length)return;G.ch.push({s:G.s});drNext()},drGuess(){const v=$('#gs').value.trim();if(!v)return $('#gs').focus();G.ch.push({w:v});drNext()},
nar(i){mafDeal(+i);if(VOICE&&ac)for(const n of['night',...'intro introend night maf mafx doc docx det detx pro prox safe dead vote def vote2 city mafia'.split(' ').map(x=>'v-'+x)])buf(n).catch(()=>{})},mIn2(){G.st='intro2';vo('introend')},mSay(){vo(...G.vq)},mus(){D.mu=D.mu===false},voc(){D.vo=D.vo===false;if(D.vo===false)hush()},mPick(i){const k=G.ns[G.i];G.nt[k]=G.nt[k]==i&&k!='det'?0:+i},
mNext(){const k=G.ns[G.i],t=G.nt;if(k=='doc'&&t.doc&&t.doc==holder('doc'))G.self=true;if(++G.i<G.ns.length){vo(k+'x',+G.o.gap,G.ns[G.i]);return}const o=new Set;if(t.maf&&t.maf!=t.doc)o.add(t.maf);if(t.pro)o.add(isM(t.pro)?t.pro:holder('pro'));G.out=[...o];if(!kill(G.out)){G.st='dawn';vo(k+'x',+G.o.gap,o.size?'dead':'safe')}else vo(k+'x',+G.o.gap,G.win=='شهر'?'city':'mafia')},
mDay(){hush();G.day++;const a=alive(),k=(G.day-1)%a.length;G.l=[...a.slice(k),...a.slice(0,k)];G.i=0;G.st='talk';run(+G.o.talk)},mTalk(){if(++G.i<G.l.length)run(+G.o.talk);else A.mVote()},mVote(){stop();G.def=[];G.st='vote';vo('vote')},mDef(i){i=+i;G.def=G.def.includes(i)?G.def.filter(x=>x!=i):[...G.def,i]},mGoDef(){G.i=0;G.st='def';run(+G.o.def);vo('def')},mDefNext(){if(++G.i<G.def.length)run(+G.o.def);else{stop();G.i=0;G.st='vote2';vo('vote2')}},mSkip(){mNight()},mOut(i){G.out=[+i];if(!kill(G.out)){G.st='bye';hush()}else vo(G.win=='شهر'?'city':'mafia')},
cfPeek(p){G.sw=false;G.see=false;G.dp=p;newWord(p);G.st='peek'},cfSwap(){newWord(G.dp);G.sw=true},cfSee(){G.see=!G.see},cfMiss(){stop();G.see=false;G.st='steal'},
cfGive(j){j=+j;stop();const s=j<0?0:G.cur.p*cfX()/(G.st=='steal'?2:1);if(s){G.sc[j]+=s;beep(990)}G.hist.push([j,s]);G.t++;G.st=G.t>=G.o.rounds*G.sc.length?'fin':'ready'},
cfUndo(){const h=G.hist.pop();if(!h)return;if(h[0]>=0)G.sc[h[0]]-=h[1];G.t--;G.st='ready'},
copy(){const t=JSON.stringify({pl:D.pl,cu:D.cu});navigator.clipboard?.writeText(t).then(()=>msg('کپی شد. یه جا برای خودت بفرست.'),()=>{$('#bk').value=t;msg('کپی خودکار نشد؛ متن رو از کادر بردار.')})},
load(){try{const d=JSON.parse($('#bk').value);if(!valid(d))throw 0;D.pl=d.pl.slice(0,16).map(p=>({id:p.id,n:p.n.slice(0,20)}));D.cu={};for(const[k]of MY)if(typeof d.cu?.[k]=='string')D.cu[k]=d.cu[k];D.sample=false;setTimeout(()=>msg('برگشت!'))}catch{msg('این متن درست نیست. کاملش رو بچسبون.')}}};
const msg=t=>{const m=$('#ms');if(m)m.textContent=t};
const drNext=()=>{G.i++;G.st=G.i>=G.l.length?'fin':'pass'};
/* تمام شدن زمان */
function timeUp(){stop();beep(160,1,'sawtooth');const k=G.k;
 if(k=='bomb')G.st='boom';else if(k=='cafe')A.cfMiss();else if(k=='esm')A.esStop();else if(k=='emoji')G.st='ans';else if(k=='spy')G.st='vote';else if(k=='mafia')G.st=='def'?A.mDefNext():A.mTalk();else{G.log.push({w:G.cur.w,p:G.cur.p,ok:0});G.st='end'}}

/* صفحه‌ها */
const MY=[['mime','پانتومیم، نقاشی و پیشونی','هر خط یه کلمه، مثلاً: خروپف عمو رضا'],['taboo','کلمه‌ی ممنوعه','هر خط: کلمه: ممنوع، ممنوع، ممنوع'],['spy','کی جاسوسه؟','هر خط یه جفت: سفر شمال / سفر کیش'],['song','آهنگ با کلمه','هر خط یه کلمه'],['truth','حقیقت','هر خط یه سؤال. {x} اسم یکی از جمع می‌شه'],['dare','جرأت','هر خط یه کار. {x} اسم یکی از جمع می‌شه']];
const head=(t,s,back,x='')=>`<header class="bar"><div class="w n"><button data-a="${back}" aria-label="برگشت">→</button><div><h2>${t}</h2><small>${s}</small></div>${x}</div></header>`;
const page=h=>`<div class="w n pg">${h}</div>`;
const URL_='https://sambani661.github.io/dorehamim/';
const V={
inst:()=>head('نصب روی گوشی','بدون App Store و Google Play','home')+page(`<h2>آیفون</h2><p>این صفحه رو توی Safari باز کن، دکمه‌ی Share رو بزن، بعد Add to Home Screen و Add.</p><h2>اندروید</h2><p>این صفحه رو توی Chrome باز کن، منوی ⋮ رو بزن، بعد Install app یا Add to Home screen.</p><p class="mu">اول نصب کن، بعد اسم‌ها و کلمه‌های خودتون رو بنویس.</p>${b('home','فهمیدم')}`),
share:()=>head('دعوت با QR','دوربین گوشی رو بگیر روی کد','home')+page(`<div class="qb">${ART.qr}<p class="big">اسکن کن، بازی کن</p><p>بدون نصب، بدون ثبت‌نام</p></div>${b('link','کپی لینک','t')}<p id="ms" role="status" class="ce"></p><p class="ce mu sm" dir="ltr" style="overflow-wrap:anywhere">${URL_}</p>`),
home:()=>`<div class="hero"><div><h1 aria-label="دورهمیم">دورهمیم${ART.damma}<span class="pill">دورهمی ایرانی</span></h1><p class="lead">دوازده بازی، یه گوشی!</p><p class="thin">تنها بیا یا با دوستات</p></div>${ART.hero}</div><div class="w"><button class="people" data-a="people"><span>${D.pl.length?D.pl.map(p=>e(p.n)).join('، '):'هنوز کسی نیومده'}${D.sample?' <small class="mu">(اسم‌ها نمونه‌ان)</small>':''}</span><b>بازیکن‌ها</b></button><button class="people" data-a="mine"><span>شوخی‌ها و کلمه‌های خودتون رو وارد بازی کنید</span><b>کلمه‌های خودمون</b></button><button class="people" data-a="share"><span>بازی رو به بقیه هم بده</span><b>دعوت با QR</b></button>${self.PWA?.can()?`<button class="people" data-a="install"><span>مثل اپ روی گوشیت، حتی بدون اینترنت</span><b>نصب</b></button>`:''}<div class="grid">${Object.values(GM).map(g=>`<button class="card c-${g.k}" data-a="open" data-v="${g.k}">${ART[g.k]}<h2>${g.n}</h2><p>${g.s}</p></button>`).join('')}</div></div>`,
people:()=>head('بازیکن‌ها',`${F(D.pl.length)} نفر · به ترتیب نشستن بنویسید`,'home')+page(`<div class="ls">${D.pl.map(p=>`<div class="row"><input data-p="${p.id}" id="p${p.id}" maxlength="20" value="${e(p.n)}" aria-label="اسم بازیکن"><button class="sq" data-a="del" data-v="${p.id}" aria-label="حذف ${e(p.n)}">✕</button></div>`).join('')}</div>${b('add','+ یه نفر دیگه','t','',D.pl.length>15?'disabled':'')}${D.pl.length?b('clear','همه رو پاک کن','o'):''}${b('home','آماده‌ایم')}`),
mine:()=>head('کلمه‌های خودمون','فقط روی همین گوشی می‌مونه','home')+page(`<p class="mu">این‌ها قاطی کلمه‌های بازی و زودتر از بقیه میان. هرکی نوشتتشون جواب رو بلده؛ پس بهتره همه یکی دو تا بنویسن.</p>${MY.map(([k,n,h])=>`<label><b>${n}</b><textarea id="c-${k}" data-c="${k}" placeholder="${h}">${e(D.cu[k]||'')}</textarea></label>`).join('')}<h2>نسخه‌ی پشتیبان</h2><p class="mu sm">مرورگر ممکنه بعد از چند روز این‌ها رو پاک کنه. قبل از مهمونی یه کپی نگه دار.</p>${b('copy','کپی اسم‌ها و کلمه‌ها','g')}<textarea id="bk" aria-label="متن پشتیبان" placeholder="برای برگردوندن، متن کپی‌شده رو اینجا بچسبون"></textarea>${b('load','برگردون','o')}<p id="ms" role="status" class="ce"></p>`),
set(){const g=G0=GM[D.k],few=D.pl.length<g.min;return head(g.n,g.sub||`از ${F(g.min)} نفر به بالا`,'home')+page(`<div style="border-radius:16px;overflow:hidden">${ART[g.k]}</div><p>${g.how}</p>`+(g.tm&&!few?`<div><h3>تیم‌ها <small class="mu">(روی اسم بزن تا تیمش عوض شه)</small></h3><div class="chips" style="margin-block:8px">${[0,1].map(t=>D.tm[t].map(i=>`<button class="chip ${t?'blue':'red'}" data-a="swapT" data-v="${i}">${e(P(i))}</button>`).join('')).join('')}</div>${b('teams','تیم‌ها رو قاطی کن','o')}</div>`:'')+g.opts.map(o=>`<div><h3>${o.l}</h3><div class="chips" style="margin-top:6px">${o.v.map((v,i)=>`<button class="chip ${opt(o.k)==v[0]?'on':''}" aria-pressed="${opt(o.k)==v[0]}" data-a="opt" data-v="${o.k},${i}">${v[1]}</button>`).join('')}</div></div>`).join('')+(g.k=='cafe'?`<p class="ce mid">حدود ${F(Math.round(opt('num')*opt('rounds')*(+opt('sec')*.75+50)/60/5)*5)} دقیقه طول می‌کشه</p>`:'')+(few?`<p class="ce">الان ${F(D.pl.length)} نفرید؛ حداقل ${F(g.min)} نفر لازمه.</p>`+b('people','اضافه کردن بازیکن','g'):b('start','شروع بازی','',g.k)))},
game(){const g=GM[G.k];return head(g.n,G.ask?'بازی تموم شه؟':G.st=='rv'?'پخش مخفی':'با یه گوشی','ask',G.ask?`<button class="x" data-a="exit!">آره، تموم</button><button data-a="ask">نه</button>`:G.k=='mafia'?`<button class="x" data-a="mus" aria-pressed="${D.mu!==false}">موسیقی ${D.mu===false?'خاموش':'روشن'}</button>${VOICE?`<button data-a="voc" aria-pressed="${D.vo!==false}">راوی ${D.vo===false?'خاموش':'روشن'}</button>`:''}`:'')+page(G.st=='rv'?rvView():g.view())}};
self.redraw=()=>{if(D.v=='home')render()};
let last='';
function render(){const k=D.v+(G?.st||'')+(G?.rv?.i??'')+(G?.i??'')+(G?.t??'')+(D.k||'');$('#app').innerHTML=V[D.v]();if(k!=last)scrollTo(0,0);last=k;music()}
const act=(a,v)=>{A[a]?.(v);save();render()};
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-a]');if(t&&!t.disabled){beep(440,.03,'sine');act(t.dataset.a,t.dataset.v)}});
document.addEventListener('input',ev=>{const t=ev.target.dataset;if(t.p){D.pl.find(p=>p.id==t.p).n=ev.target.value.trim()||'؟';D.sample=false}else if(t.c)D.cu[t.c]=ev.target.value;else return;save()});
document.addEventListener('keydown',ev=>{if(ev.key!='Enter')return;if(ev.target.id=='gs')act('drGuess');else if(ev.target.dataset?.p)act('add')});
let ln=null;const pt=ev=>{const r=$('#pad').getBoundingClientRect();return[Math.round((ev.clientX-r.left)/r.width*1000),Math.round((ev.clientY-r.top)/r.height*1000)]};
document.addEventListener('pointerdown',ev=>{if(!ev.target.closest('#pad')||ln)return;ev.preventDefault();const p=pt(ev);ln={c:pen,p:[...p,p[0]+1,p[1]]};G.s.push(ln);$('#pad').innerHTML=strokes(G.s)});
document.addEventListener('pointermove',ev=>{if(!ln)return;ln.p.push(...pt(ev));$('#pad').lastChild.setAttribute('points',ln.p.join(' '))});
for(const x of['pointerup','pointercancel'])document.addEventListener(x,()=>{if(ln){ln=null;save()}});
let sec=0;setInterval(()=>{if(!G?.end)return;const l=G.end-Date.now();if(l<=0){timeUp();save();render();return}
 const s=Math.ceil(l/1000);if(s!=sec){sec=s;if(G.k=='bomb')beep(s%2?500:420,.05);else if(s<6)beep(740,.07)}
 const t=$('#tm');if(t){t.textContent=mmss(l);t.classList.toggle('lo',s<11)}},200);
const start=d=>{let s=d;if(!valid(s))try{s=JSON.parse(localStorage.getItem(KEY))}catch{}
 if(valid(s))D={...D,...s};G=D.g;if(G){G0=GM[G.k];if(G.k=='mafia'){G.def??=[];G.o.def??=45;G.o.gap??=5}if(G.rv)G.rv.show=false}try{render()}catch{G=D.g=null;D.v='home';render()}};
const hot=window.claude?.hot;try{hot?.snapshot?.(()=>D)}catch{}
if(hot?.ready)hot.ready(start);else start(hot?.data);
}
