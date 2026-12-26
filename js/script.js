/* Sole Butler. Both pages use this file, and each runs its own part of it: the main page and the booking page.
   Prices, pair ranges, service parts and the phone number are read from the text on the page. The page gets its services and prices from the database. */
{
const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)];
const peso=v=>'₱'+Math.round(v).toLocaleString('en-PH');
const PACKS=all('#cards button').map(el=>{const t=s=>el.querySelector(s).textContent,[min,max]=t('span').match(/\d+/g).map(Number);
 return{el,name:t('b'),min,max,price:+t('strong').replace(/[^\d.]/g,'')}});
const MIN=PACKS[0].min,MAX=PACKS[PACKS.length-1].max;
const packFor=n=>PACKS.find(p=>n>=p.min&&n<=p.max);/* a size without a package is priced by quote */
/* The package buttons show which one fits the number of pairs, and choosing one sets that number. */
const pressPack=v=>PACKS.forEach(p=>p.el.setAttribute('aria-pressed',p===packFor(v)));
const pickPack=(box,then)=>PACKS.forEach(p=>p.el.onclick=()=>{if(packFor(+box.value)!==p)box.value=p.min;then()});
const preview=location.hostname.endsWith('.github.io');/* the GitHub preview has no server, and search engines should leave it out */
if(preview)document.head.append(Object.assign(document.createElement('meta'),{name:'robots',content:'noindex'}));

/* ==================== Main page ==================== */
if($('top')){
const calm=matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Hero: brush the sneaker clean ---------- */
const hero=$('top'),wash=$('wash'),x=$('x');
let raf=0,tail=0,touched=false,drag=null;
const halt=()=>{cancelAnimationFrame(raf);clearTimeout(tail)};
const set=v=>{v=Math.max(0,Math.min(100,v));x.value=v;hero.style.setProperty('--x',v+'cqw');
 x.setAttribute('aria-valuetext',Math.round(v)+'% clean');
 $('before').setAttribute('aria-pressed',v<3);$('after').setAttribute('aria-pressed',v>97)};
const glide=(to,ms)=>{halt();if(calm.matches||document.hidden)return set(to);
 const from=parseFloat(hero.style.getPropertyValue('--x'))||0,t0=performance.now();
 const step=t=>{const k=Math.min(1,Math.max(0,(t-t0)/ms)),e=k<.5?4*k**3:1-(2-2*k)**3/2;set(from+(to-from)*e);if(k<1)raf=requestAnimationFrame(step)};
 raf=requestAnimationFrame(step);tail=setTimeout(()=>{halt();set(to)},ms+120)};
const at=e=>{const r=wash.getBoundingClientRect();return(e.clientX-r.left)/r.width*100};
const grab=e=>{drag.live=true;wash.classList.add('on');try{wash.setPointerCapture(e.pointerId)}catch{}};
wash.addEventListener('pointerdown',e=>{if(e.button)return;touched=true;halt();drag={id:e.pointerId,x:e.clientX,live:false};
 if(e.pointerType==='mouse'){grab(e);set(at(e))}});
wash.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;
 if(!drag.live&&Math.abs(e.clientX-drag.x)>6)grab(e);if(drag.live)set(at(e))});
const drop=e=>{if(!drag||e.pointerId!==drag.id)return;if(!drag.live&&e.type==='pointerup')glide(at(e),450);drag=null;wash.classList.remove('on')};
wash.addEventListener('pointerup',drop);wash.addEventListener('pointercancel',drop);
x.addEventListener('input',()=>{touched=true;halt();set(+x.value)});
$('before').onclick=()=>{touched=true;glide(0,900)};$('after').onclick=()=>{touched=true;glide(100,900)};
set(58);
if(!calm.matches&&!document.hidden){set(16);
 Promise.all(all('.shoe').map(i=>i.decode().catch(()=>{}))).then(()=>setTimeout(()=>touched||glide(58,1700),350))}/* once the shoe is there to clean */

/* ---------- Header, active link, mobile bar ---------- */
const bar=document.querySelector('.bar'),menu=$('menu');
const open=v=>{menu.setAttribute('aria-expanded',v);bar.classList.toggle('open',v)};
menu.onclick=()=>open(menu.getAttribute('aria-expanded')!=='true');
$('nav').onclick=e=>{if(e.target.closest('a'))open(false)};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){open(false);menu.focus()}});
document.addEventListener('pointerdown',e=>{if(!bar.contains(e.target))open(false)});
bar.addEventListener('focusout',e=>{if(e.relatedTarget&&!bar.contains(e.relatedTarget))open(false)});
const links=all('#nav a'),spots=links.map(a=>document.querySelector(a.hash));
const spy=()=>{const mid=innerHeight*.45;links.forEach((a,i)=>{const r=spots[i].getBoundingClientRect(),on=r.top<=mid&&r.bottom>mid;
 if(on!==a.hasAttribute('aria-current'))on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})};
addEventListener('scroll',spy,{passive:true});addEventListener('resize',spy);spy();
/* The floating button steps back while the section on screen has its own main button. */
const seen=new Set(),io=new IntersectionObserver(es=>{es.forEach(e=>seen[e.isIntersecting?'add':'delete'](e.target));document.body.classList.toggle('cta-on',seen.size>0)});
all('.cta,#book').forEach(e=>io.observe(e));

/* ---------- Home service prices ---------- */
const n=$('n');
$('rack').innerHTML=Array.from({length:MAX},()=>'<i><img src="img/pair.webp" alt="" width="360" height="270" loading="lazy"></i>').join('');
const pairsOnRack=all('#rack i');
const calc=()=>{const v=+n.value,p=packFor(v);
 $('nl').textContent=v+' pairs';$('price').textContent=p?peso(p.price):'By quote';
 $('per').textContent=p?`${p.name} package, about ${peso(p.price/v)} a pair`:"We'll message you the price";
 n.setAttribute('aria-valuetext',v+' pairs');n.style.setProperty('--p',(v-MIN)/(MAX-MIN)*100+'%');
 $('less').disabled=v<=MIN;$('more').disabled=v>=MAX;
 pairsOnRack.forEach((e,i)=>e.classList.toggle('on',i<v));pressPack(v);
 $('book').href='booking/?service=home&pairs='+v};/* the booking page starts with this number */
n.min=MIN;n.max=MAX;n.oninput=calc;
const nudge=d=>{n.value=+n.value+d;calc()};
$('less').onclick=()=>nudge(-1);$('more').onclick=()=>nudge(1);
pickPack(n,calc);calc();addEventListener('pageshow',calc);/* some browsers put the slider back after "Back" */
}

/* ==================== Booking page. book.php saves the booking. Where it isn't available, the page writes a message to send instead. ==================== */
if($('form')){
const PHONE=document.querySelector('footer a[href^="tel:"]').getAttribute('href').slice(4);
const pairs=$('pairs'),date=$('date'),sec=$('quote'),isHome=()=>$('m-home').checked,cleans=all('[name=clean]'),clean=()=>cleans.find(c=>c.checked);
const FIELDS=['pairs','photos','day','name','phone','email','address'];/* the ones book.php can send back with a message, in page order */
let auto='1';/* the number of pairs that the page filled in. Any other number is the visitor's own, and stays */
let net=true;/* until book.php turns out not to answer */
let free,day='',month='',drawn='';/* open days once they are in, the day chosen, the month on screen, what the calendar last drew */
let sent;/* the booking just made: its number, its link, how many photos came through, and of how many */
let server=(o,seconds=15)=>fetch('../book.php',{signal:AbortSignal.timeout?.(seconds*1e3),...o});/* demo.js takes its place on the GitHub preview */
const pad=v=>String(v).padStart(2,'0'),soon=new Date();soon.setDate(soon.getDate()+2);
date.min=`${soon.getFullYear()}-${pad(soon.getMonth()+1)}-${pad(soon.getDate())}`;
const pics=[];/* photos chosen, each {blob,url} */
const toSend=()=>!isHome()&&!(sent?.photos&&sent.photos===sent.of);/* photos still have to go through Messenger */
const long=(d,year)=>new Date(d+'T00:00').toLocaleDateString('en-PH',{weekday:'long',month:'long',day:'numeric',year});
const count=()=>{const v=+pairs.value;return Number.isInteger(v)&&v>0&&v<100?v:0};/* 0 when the box is empty or holds something else */
const rules={
 pairs:()=>!count()?'Enter a whole number from 1 to 99.':isHome()&&count()<MIN?`Home service needs at least ${MIN} pairs.`:'',
 date:()=>!net&&isHome()&&(date.validity.badInput||date.value&&date.value<date.min)?'Choose a date at least 2 days from today.':''};
const mark=(id,m)=>{const e=$(id+'-e');if(e.textContent!==m)e.textContent=m;m?$(id).setAttribute('aria-invalid','true'):$(id).removeAttribute('aria-invalid')};
const check=(id,show)=>{const m=rules[id]();if(show||!m||$(id+'-e').textContent)mark(id,m);return m};
/* Everything chosen so far, as [label, value]. The message and the summary both use it. */
const facts=()=>{
 const home=isHome(),v=count(),when=net?day:home?date.value:'',loc=$('address').value.trim(),F=[['Pairs',v||'to be confirmed']];
 if(home){const p=packFor(v);
  if(p)F.push(['Package',`${p.name} (${peso(p.price)})`]);else if(v>=MIN)F.push(['Package',(v>MAX?`more than ${MAX} pairs, `:'')+'please quote'])
 }else{
  F.push(['Service',clean().value||'Not sure, please check my photos']);
  const ps=all('#parts :checked').map(i=>i.value);if(ps.length)F.push(['Parts to clean',ps.join(', ')]);
  F.push($('h-sb').checked?['Pickup','Sole Butler picks up and delivers']:['Drop-off','I will bring and collect them'])}
 if(home||when)F.push(['Date',when?long(when,'numeric'):'to be confirmed']);
 if(loc&&(home||$('h-sb').checked))F.push(['Location',loc]);
 return F};
const text=()=>{
 const home=isHome(),name=$('name').value.trim();
 return[`Hi Sole Butler!${name?` I'm ${name}.`:''} ${sent?`I booked ${home?'home service':'shoe cleaning'}. My booking number is ${sent.ref}.`:home?"I'd like to book home service.":"I'd like a quote for shoe cleaning."}`,'',
  ...facts().map(([k,v])=>`${k}: ${v}`),...(home?[]:['',toSend()?'Photos to follow.':'My photos are with the booking.'])].join('\n')};

/* Calendar: one month at a time, only open days can be chosen. */
const openDays=()=>free[isHome()?'home':'shoe'],openMonths=()=>[...new Set(openDays().map(d=>d.slice(0,7)))];
const drawDays=()=>{
 $('day-l').textContent=isHome()?'Which day suits you?':$('h-me').checked?'Which day will you drop off?':'Which day should we pick up?';
 if(!free)return;
 const list=openDays(),months=openMonths();
 if(!list.includes(day))day='';
 if(!months.includes(month))month=months[0]||'';
 const now=[isHome(),month,list].join();if(now===drawn)return;drawn=now;/* redrawing on every key press would lose the keyboard's place */
 $('cal').hidden=!list.length;
 $('day-h').textContent=list.length?"Crossed-out days can't be booked.":`No open days for ${isHome()?'home service':'shoe cleaning'} right now. Please send us a message instead.`;
 if(!list.length)return;
 const[y,m]=month.split('-').map(Number);
 $('month').textContent=new Date(y,m-1).toLocaleDateString('en-PH',{month:'long',year:'numeric'});
 $('prev').disabled=month===months[0];$('next').disabled=month===months[months.length-1];
 const soonest=new Date(list[0]+'T00:00'),from=month===months[0]?Math.max(1,soonest.getDate()-soonest.getDay()):1;/* the first month starts at the week of its first open day */
 $('days').innerHTML='<i></i>'.repeat(from>1?0:new Date(y,m-1).getDay())+Array.from({length:new Date(y,m,0).getDate()-from+1},(_,i)=>{const d=`${month}-${pad(from+i)}`;
  return`<label><input type="radio" name="day" value="${d}" aria-label="${long(d)}"${list.includes(d)?'':' disabled'}${d===day?' checked':''}><span>${from+i}</span></label>`}).join('')};
const turn=by=>{const m=openMonths();month=m[m.indexOf(month)+by];drawDays()};
$('prev').onclick=()=>turn(-1);$('next').onclick=()=>turn(1);

/* Photos. Each one is made smaller here, so it sends fast and doesn't tell where it was taken. */
const photos=$('photos'),add=photos.parentElement,MANY=+$('photos-h').textContent.match(/\d+/);let adding=Promise.resolve();
const shrink=async file=>{const p=new Image(),c=document.createElement('canvas'),x=c.getContext('2d');p.src=URL.createObjectURL(file);
 try{await p.decode();const w=p.naturalWidth,h=p.naturalHeight,k=Math.min(1,1600/Math.max(w,h));
  c.width=w*k;c.height=h*k;x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(p,0,0,c.width,c.height)}finally{URL.revokeObjectURL(p.src)}
 for(const quality of[.82,.6,.4]){const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',quality));if(blob&&blob.size<1e6)return blob}throw 0};
const drawPics=()=>{$('pics').querySelectorAll('div').forEach(e=>e.remove());add.before(...pics.map((p,i)=>{const tile=document.createElement('div'),img=new Image(),x=document.createElement('button');
  img.src=p.url;img.alt=`Photo ${i+1}`;x.type='button';x.setAttribute('aria-label',`Remove photo ${i+1}`);x.innerHTML='<svg class="ic" aria-hidden="true"><use href="#i-x"/></svg>';
  x.onclick=()=>{unpick(i);($('pics').querySelectorAll('button')[i]||photos).focus();build()};tile.append(img,x);return tile}));add.hidden=pics.length>=MANY};
const unpick=(i,many=1)=>{pics.splice(i,many).forEach(p=>URL.revokeObjectURL(p.url));mark('photos','');drawPics()};
photos.addEventListener('change',()=>{const files=[...photos.files];photos.value='';adding=adding.then(async()=>{
 let bad=0,over=0;$('photos-l').textContent='Adding...';
 for(const f of files){if(pics.length>=MANY){over++;continue}try{const blob=await shrink(f);pics.push({blob,url:URL.createObjectURL(blob)});drawPics()}catch{bad++}}
 $('photos-l').textContent='Add photos';mark('photos',[bad&&`We can't open ${bad>1?bad+' of those files':'that file'}. Please send ${bad>1?'them':'it'} on Messenger.`,over&&`You can add up to ${MANY} photos here.`].filter(Boolean).join(' '));build()})});

/* Summary beside the form */
const drawSum=()=>{
 const home=isHome(),v=count(),p=packFor(v),F=Object.fromEntries(facts());
 $('sum').replaceChildren(...[['Service',home?'Home service':F.Service],['Pairs',F.Pairs],['Parts',F['Parts to clean']],['Photos',home?0:sent?sent.photos:pics.length],['Pickup',F.Pickup],['Drop-off',F['Drop-off']],['Day',day?long(day):'Not chosen yet']].filter(r=>r[1]).map(r=>{
  const row=document.createElement('div');['dt','dd'].forEach((t,i)=>{const e=document.createElement(t);e.textContent=r[i];row.append(e)});return row}));
 [$('cost-k').textContent,$('cost').textContent,$('cost-h').textContent]=
  !home?[v>1?'Each pair starts at':'Starts at',(clean().value?clean():cleans[0]).dataset.from,'Final price after we see your photos']:/* not sure yet: the lowest price */
  p?[`${p.name} package`,peso(p.price),`for ${v} pairs`]:
  v<MIN?['Starts at',peso(PACKS[0].price),`for ${MIN} pairs`]:[v>MAX?`More than ${MAX} pairs`:v+' pairs','By quote',"We'll message you the price"]};

const say=m=>{$('st').textContent=m},tell=m=>{$('bst').textContent=m};
const build=()=>{const home=isHome();
 all('[data-m]').forEach(e=>e.hidden=e.dataset.m!==(home?'home':'shoe'));$('send-photos').hidden=!toSend();
 $('pairs-h').hidden=!home;$('pick-h').hidden=$('h-me').checked;$('drop-h').hidden=$('h-sb').checked;$('locbox').hidden=!home&&$('h-me').checked;
 if(pairs.value===auto)pairs.value=auto=home?String(MIN):'1';
 pressPack(+pairs.value);check('pairs');check('date');
 if(net){drawDays();drawSum()}
 $('out').textContent=text();$('sms').href=`sms:${PHONE}?&body=`+encodeURIComponent(text());
 say(sec.classList.contains('live')?'':toSend()?'Paste the message in the chat, then attach your photos.':'Paste the message in the chat and we\'ll confirm your date.');
 try{sessionStorage.setItem('booking',JSON.stringify([...answers(),['photos',pics.length],['sent',sent]]))}catch{/* storage is blocked */}};
/* Everything in the form. The day comes from here, because the calendar only holds one month. */
const answers=()=>{const d=new FormData($('form'));d.set('day',day);return d};
$('form').addEventListener('input',({target:t})=>{if(t.name==='day'){day=t.value;mark('day','')}else if(FIELDS.includes(t.id))mark(t.id,'');build();
 if(!busy&&!$('form').querySelector('[aria-invalid]'))tell('')});/* "check the marked answers" goes with the last mark */
$('form').addEventListener('change',build);
pairs.addEventListener('blur',()=>check('pairs',true));date.addEventListener('blur',()=>check('date',true));
pickPack(pairs,build);

/* Send the booking. book.php checks every answer and sends back what needs fixing. */
let busy;
const sending=on=>{busy=on;$('send').setAttribute('aria-disabled',on)};
const loadDays=async()=>{try{const r=await server();if(!r.ok)throw r.status;free=await r.json()}catch{if(!free){net=false;sec.classList.remove('live')}}build()};
$('form').addEventListener('submit',async e=>{e.preventDefault();if(!net||busy)return;
 sending(true);tell('Sending your booking...');await adding;
 const data=answers();if(!isHome())pics.forEach(p=>data.append('photos[]',p.blob,'photo.jpg'));
 let a={};try{a=await(await server({method:'POST',body:data},30+60*pics.length)).json()}catch{}/* slow phones get a minute for each photo */
 sending(false);
 const wrong=a.errors||{};FIELDS.forEach(id=>mark(id,wrong[id]||''));
 if(a.ref){tell('');return finish({...a,photos:a.photos||0,of:pics.length})}
 const first=FIELDS.find(id=>wrong[id]);
 if(!first)return tell(wrong.form||"We couldn't save your booking. Please try again, or send it as a message.");
 if(wrong.day)await loadDays();
 tell('Please check the marked answers.');
 (first==='day'?document.querySelector('#days input:enabled'):$(first))?.focus();
 if(first==='day')$('day').scrollIntoView()});/* its question too, not only the day in focus */
const finish=a=>{
 sent=a;$('ref').textContent=a.ref;$('mine').hidden=!a.link;if(a.link)$('mine').querySelector('a').href='../'+a.link;
 $('done-t').textContent=`Thank you, ${$('name').value.trim()}.\nWe have your request${a.photos?` and ${a.photos} photo${a.photos>1?'s':''}`:''}.`;
 $('done-p').textContent=`We'll message you on ${$('phone').value.trim()} or ${$('email').value.trim()} to confirm ${long(day)}${isHome()?'':' and your final price'}.`;
 sec.classList.add('sent');sec.classList.toggle('live',!toSend());$('done').hidden=false;build();$('done').focus({preventScroll:true});$('done').scrollIntoView()};/* the booking number comes first */
$('again').onclick=()=>{sent=null;day=drawn=$('note').value='';unpick(0,MANY);$('done').hidden=true;sec.classList.remove('sent');sec.classList.add('live');build();loadDays();$(isHome()?'m-home':'m-shoe').focus({preventScroll:true});scrollTo(0,0)};/* with drawn empty, the calendar is drawn again without the old day */

const copy=async()=>{let ok=false;try{await navigator.clipboard.writeText(text());ok=true}catch{$('out').classList.remove('chat');/* only text on the screen can be selected */
  const r=document.createRange();r.selectNodeContents($('out'));const s=getSelection();s.removeAllRanges();s.addRange(r);try{ok=document.execCommand('copy')}catch{}if(ok)s.removeAllRanges()}
 say(ok?`Message copied. Paste it in the chat${toSend()?', then attach your photos.':'.'}`:'Message selected. Copy it, then paste it in the chat.')};
const stop=e=>{const bad=Object.keys(rules).filter(id=>check(id,true));if(!bad.length)return false;e.preventDefault();$(bad[0]).focus();return true};
$('copy').onclick=e=>{stop(e)||copy()};$('fb').onclick=e=>{stop(e)||copy()};$('sms').addEventListener('click',stop);/* not onclick: returning false there cancels the link */

/* Answers stay in this tab, so a look at the prices loses nothing, and a reload brings the ticket back. Photos are too big for that.
   Someone who comes back after sending, to book again, starts with an empty form. */
const fresh=(performance.getEntriesByType('navigation')[0]?.type??'navigate')==='navigate';
let draft,done;try{draft=JSON.parse(sessionStorage.getItem('booking'));done=Object.fromEntries(draft).sent;if(done&&fresh)draft=done=null;
 for(const[k,v]of draft)document.getElementsByName(k).forEach(e=>{if(/radio|checkbox/.test(e.type))e.checked||=e.value===v;else e.value=v});
 const was=Object.fromEntries(draft);day=was.day;month=day.slice(0,7);if(isHome()&&+pairs.value===MIN)auto=pairs.value;
 if(was.photos&&!done)mark('photos',"Please add your photos again. They don't stay when you leave this page.")}catch{/* nothing kept */}
/* The choice made on the main page comes along in the link: ?clean=Deep%20Clean, or ?service=home&pairs=8. After Back or a reload, the answers above count. */
const link=new URLSearchParams(draft&&!fresh?'':location.search),chosen=cleans.find(c=>c.value&&c.value===link.get('clean'));
if(chosen){if(isHome())auto=pairs.value='1';/* a number chosen for home service stays there */
 $('m-shoe').checked=chosen.checked=true;all('#parts input').forEach(p=>p.checked=chosen.dataset.parts.includes(p.value))}
if(link.get('service')==='home'){$('m-home').checked=true;if(/^[1-9]\d?$/.test(link.get('pairs')))pairs.value=link.get('pairs')}
addEventListener('pageshow',build);/* and some fill the form in again */
build();$('send').disabled=false;
const start=()=>done?finish(done):loadDays();
if(preview)import('./demo.js').then(m=>{server=m.default}).catch(()=>{}).then(start);else start();
}
}
