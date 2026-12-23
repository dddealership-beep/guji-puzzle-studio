'use strict';
if(window.top!==window.self){document.body.replaceChildren();throw Error('Open @Gujiai Studio directly')}
const $=id=>document.getElementById(id);
const all=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[<>"'&]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const glyphs={
 video:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h.3m3.7 0h.3m3.7 0h.3"/>',
 yt:'<path fill="#ff122b" stroke="none" d="M1 7Q1 4.3 4 4c4-.5 12-.5 16 0q3 .3 3 3c.4 3 .4 7 0 10q0 2.7-3 3c-4 .5-12 .5-16 0q-3-.3-3-3C.6 14 .6 10 1 7"/><path d="M10 8v8l6.5-4Z" fill="white" stroke="none"/>',
 film:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4m10 0h4M3 15h4m10 0h4M7 12h10"/>',
 chev:'<path d="m6 9 6 6 6-6"/>',left:'<path d="m15 6-6 6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',
 phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 down:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
 tune:'<path d="M3 6h4m4 0h10M3 12h11m4 0h3M3 18h3m4 0h11"/><circle cx="9" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
 note:'<path d="M9 17V5l12-2v12M9 9l12-2"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="18" cy="16" rx="3" ry="2.5"/>',
 expand:'<path d="M8 4H4v4m12-4h4v4M4 16v4h4m8 0h4v-4"/>',
 play:'<path d="M6 4q0-2 2-1l13 8q1.6 1 0 2L8 21q-2 1-2-1Z" stroke="none" fill="currentColor"/>',
 pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',
 speaker:'<path d="M4 9h3l5-4v14l-5-4H4zM16 8q4 4 0 8m3-11q7 7 0 14"/>',
 mute:'<path d="M4 9h3l5-4v14l-5-4H4zM17 10l5 5m0-5-5 5"/>',
 shuffle:'<path d="M3 6h2c6 0 6 12 13 12h3m-3-3 3 3-3 3M3 18h2c3 0 4-2 5-4m4-6q1-2 4-2h3m-3-3 3 3-3 3"/>',
 arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
 retry:'<path d="M20 5v5h-5m-11 9v-5h5m11-4a8 8 0 0 0-14-3m-2 7a8 8 0 0 0 14 3"/>',
 eye:'<path d="M2 12q10-16 20 0-10 16-20 0Z"/><circle cx="12" cy="12" r="3"/>',
 check:'<path d="m5 12 4 4L19 6"/>',plus:'<path d="M12 4v16M4 12h16"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',
 mix:'<g stroke="none"><rect x="2" y="2" width="9" height="9" rx="2.3" fill="#9977f7"/><circle cx="17.5" cy="6.5" r="4.7" fill="#ff865b"/><path d="M6.5 12.5 12 22H1z" fill="#29bf9c"/><rect x="13.8" y="13.8" width="7.5" height="7.5" rx="1.5" transform="rotate(45 17.5 17.5)" fill="#ffbe30"/></g>',
 eyes:'<g transform="rotate(-8,12,12)"><ellipse cx="7" cy="12" rx="5.25" ry="8" fill="#fff" stroke="#26233c" stroke-width="1.35"/><ellipse cx="17" cy="12" rx="5.25" ry="8" fill="#fff" stroke="#26233c" stroke-width="1.35"/><g stroke="none" fill="#26233c"><ellipse cx="5.3" cy="13" rx="3.1" ry="4.2"/><ellipse cx="15.4" cy="13" rx="3.1" ry="4.2"/><circle fill="#fff" cx="4.3" cy="11.5" r="1"/><circle fill="#fff" cx="14.4" cy="11.5" r="1"/></g></g>',
 math:'<g stroke-width="2.7"><path d="M3 6h7M6.5 2.5v7" stroke="#ff7648"/><path d="M15 6h6" stroke="#8865ec"/><path d="m4 15 5 5m0-5-5 5" stroke="#1db799"/><path d="M15 15.5h6M15 20h6" stroke="#ecad18"/></g>',
 odd:'<g stroke="none"><rect x="2" y="2" width="8.5" height="8.5" rx="2.8" fill="#6295f7"/><rect x="13" y="2" width="8.5" height="8.5" rx="2.8" fill="#6295f7"/><rect x="2" y="13" width="8.5" height="8.5" rx="2.8" fill="#6295f7"/><path fill="#ff7747" d="m17.5 11 1.8 3.8 4.2.6-3 3 .8 4.2-3.8-2-3.8 2 .8-4.2-3-3 4.2-.6z"/></g>'
};
const icon=n=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyphs[n]+'</svg>';
all('[data-i]').forEach(n=>n.innerHTML=icon(n.dataset.i));
const storage={get(k,d){try{return JSON.parse(localStorage.getItem('guji-v1-'+k))??d}catch{return d}},put(k,v){try{localStorage.setItem('guji-v1-'+k,JSON.stringify(v));return true}catch{return false}}};
let toastTimer;
function notify(s){clearTimeout(toastTimer);$('toast').hidden=false;$('toast').textContent=s;toastTimer=setTimeout(()=>$('toast').hidden=true,4200)}
let onClose=null,dialogKey='';
function modal(title,html,key='',close=null){
 pause();showStop();YearUI.halt();const last=onClose;onClose=close;last?.();dialogKey=key;
 $('sheet').innerHTML='<div class="between"><h2>'+esc(title)+'</h2><button class="square" id="dismiss" aria-label="დახურვა">'+icon('close')+'</button></div>'+html;
 $('dismiss').onclick=()=>$('modal').close();if(!$('modal').open)$('modal').showModal();$('modal').scrollTop=0
}
$('modal').onclose=()=>{dialogKey='';onClose?.();onClose=null;$('sheet').replaceChildren()};
$('modal').onclick=e=>{if(e.target===$('modal'))$('modal').close()};
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const rand=()=>crypto.getRandomValues(new Uint32Array(1))[0]||1;
function nextSeed(prev){
 const value=rand();if(prev.sound!=='music')return value;return Math.floor((value%4294967292)/6)*6+(Reel.songIndex(prev)+1)%6
}
const initial={seed:1,lang:'en',theme:0,sound:'music',mode:'mix',rolls:[0,0,0]};
let cfg=storage.get('video',initial);
if(!Object.hasOwn(Reel.groups,cfg.mode)||!Reel.themes[cfg.theme]||!Array.isArray(cfg.rolls))cfg={...initial};
let current,paint=Reel.draw($('screen')),position=0,running=false,muted=false,begin=0,raf,cue=-1;
let ac,buf,source,sample;
function stopSample(){
 const node=sample;sample=null;if(node){node.onended=null;try{node.stop()}catch{}}
 $('audition').innerHTML=icon('play');$('audition').setAttribute('aria-label','მუსიკის მოსმენა')
}
$('audition').onclick=()=>{
 if(sample)return stopSample();
 pause();
 try{
  ac=ac||new AudioContext();ac.resume().catch(()=>{});
  if(!buf){buf=ac.createBuffer(1,2880000,48000);buf.copyToChannel(Reel.audio(cfg),0)}
  const clip=ac.createBufferSource(),gain=ac.createGain();sample=clip;clip.buffer=buf;
  clip.connect(gain);gain.connect(ac.destination);const at=ac.currentTime;
  gain.gain.setValueAtTime(1,at+7.5);gain.gain.linearRampToValueAtTime(0,at+8);
  clip.onended=()=>{if(sample===clip)stopSample()};clip.start(at,cfg.sound==='fx'?9:0,8);
  $('audition').innerHTML=icon('pause');$('audition').setAttribute('aria-label','შეჩერება')
 }catch{stopSample();notify('აუდიო არ ჩაირთო. გადაამოწმე ბრაუზერი.')}
};
$('mention').onchange=e=>{if(e.target.checked)cfg.cta=true;else delete cfg.cta;rebuild(e.target.checked?56:0)};
const silence=()=>{try{source?.stop()}catch{}source=null};
function music(){
 silence();if(!running||muted||cfg.sound==='off')return;
 try{ac=ac||new AudioContext();ac.resume().catch(()=>{});
 if(!buf){buf=ac.createBuffer(1,2880000,48000);buf.copyToChannel(Reel.audio(cfg),0)}
 source=ac.createBufferSource();source.buffer=buf;source.connect(ac.destination);source.start(0,position)
 }catch{notify('აუდიო არ ჩაირთო. შეამოწმე ბრაუზერის ხმის პარამეტრები.')}
}
function draw(t){
 position=Math.min(60,Math.max(0,t));paint(current,position);
 $('seek').value=position;$('seek').style.setProperty('--pos',position/60*100+'%');$('now').textContent=clock(position);
 const i=Math.min(3,Math.floor(position/17));if(cue!==i){
  all('.scene').forEach((el,k)=>el.classList.toggle('current',k===i));cue=i;
  $('screen').setAttribute('aria-label',i===3?'სწორი პასუხები':current.rounds[i].question)
 }
}
function pause(){stopSample();running=false;cancelAnimationFrame(raf);silence();$('play').innerHTML=icon('play');$('play').title='გაშვება';$('play').setAttribute('aria-label','გაშვება')}
function frame(){if(!running)return;draw((performance.now()-begin)/1000);if(position>=60)pause();else raf=requestAnimationFrame(frame)}
function play(){stopSample();if(running){pause();return}if(position>=60)draw(0);
 running=true;music();begin=performance.now()-position*1000;$('play').innerHTML=icon('pause');$('play').title='პაუზა';$('play').setAttribute('aria-label','პაუზა');raf=requestAnimationFrame(frame)}
function seek(t){draw(t);if(running){music();begin=performance.now()-position*1000}}
$('play').onclick=$('screen').onclick=play;
$('seek').oninput=e=>seek(Number(e.target.value));
$('volume').onclick=()=>{muted=!muted;$('volume').innerHTML=icon(muted||cfg.sound==='off'?'mute':'speaker');music()};
$('expand').onclick=async()=>{let viewer=document.querySelector('.viewer');if(document.fullscreenElement){await document.exitFullscreen();return}
 try{await viewer.requestFullscreen()}catch{viewer.classList.toggle('expanded')}};
document.addEventListener('keydown',e=>{if($('modal').open||$('studio').hidden)return;if(e.key==='Escape')document.querySelector('.viewer').classList.remove('expanded');if(e.code==='Space'&&e.target===document.body){e.preventDefault();play()}});
$('colors').innerHTML=Reel.themes.map(([color,light],i)=>'<button data-val="'+i+'" title="'+['იისფერი','ყვითელი','პიტნისფერი','ატმისფერი','ცისფერი'][i]+'" style="--color:'+color+';--light:'+light+'"></button>').join('');
const choices={languages:'lang',modes:'mode',colors:'theme'};
function rebuild(t=0){
 pause();buf=null;cue=-1;current=Reel.build(cfg);storage.put('video',cfg);
 for(const [name,key] of Object.entries(choices))for(const b of $(name).children){
  const yes=String(cfg[key])===b.dataset.val;b.setAttribute('aria-pressed',yes);
  if(name==='colors')b.innerHTML=yes?icon('check'):'';
 }
 $('sound').value=cfg.sound;$('audition').disabled=cfg.sound==='off';$('mention').checked=!!cfg.cta;
 const [song,bpm]=Reel.scores[Reel.songIndex(cfg)];
 $('songLabel').textContent=['fx','off'].includes(cfg.sound)?'':song+' · '+bpm+' BPM';
 $('volume').disabled=cfg.sound==='off';$('volume').innerHTML=icon(muted||cfg.sound==='off'?'mute':'speaker');
 $('scenes').replaceChildren();
 const titles=cfg.lang==='ka'?current.rounds.map(r=>r.label):current.rounds.map(r=>Reel.names[r.type][1]);
 [...titles,'სწორი პასუხები'].forEach((title,i)=>{
  const div=document.createElement('div');div.className='scene';
  const start=i*17,end=i===3?60:start+17;
  div.innerHTML='<button><canvas width="108" height="192" aria-hidden="true"></canvas><span><strong>'+esc(title)+'</strong><small>'+clock(start)+' – '+clock(end)+'</small></span></button>'+(i<3?'<button class="square" title="პაზლის შეცვლა" aria-label="შეცვალე პაზლი '+(i+1)+'">'+icon('retry')+'</button>':'');
  div.firstChild.onclick=()=>{pause();seek(start)};
  if(i<3)div.lastChild.onclick=()=>{
   let old=JSON.stringify(current.rounds[i]);do{cfg.rolls[i]=rand()}while(JSON.stringify(Reel.build(cfg).rounds[i])===old);
   rebuild(start);notify('პაზლი შეიცვალა')
  };
  Reel.draw(div.querySelector('canvas'))(current,start+1);
  $('scenes').append(div);
 });
 $('solution').innerHTML=current.rounds.map((q,i)=>'<div><strong>'+(i+1)+'. '+esc(q.answer)+'</strong> · '+esc(q.subline)+'</div>').join('');
 $('solution').hidden=true;$('answers').querySelector('span').textContent='პასუხების ნახვა';draw(t)
}
for(const [id,key] of Object.entries(choices))$(id).onclick=e=>{
 let b=e.target.closest('button');if(!b)return;
 cfg[key]=key==='theme'?Number(b.dataset.val):b.dataset.val;
 if(key==='mode')cfg.rolls=[0,0,0];rebuild(key==='mode'?0:position)
};
$('shuffle').onclick=()=>{cfg.seed=nextSeed(cfg);cfg.rolls=[0,0,0];rebuild();notify('სამი ახალი პაზლი მზადაა')};
$('sound').onchange=e=>{const resume=running;cfg.sound=e.target.value;rebuild(position);if(resume)play()};
$('answers').onclick=()=>{let el=$('solution');el.hidden=!el.hidden;$('answers').querySelector('span').textContent=el.hidden?'პასუხების ნახვა':'პასუხების დამალვა';if(!el.hidden){pause();seek(52)}else seek(0)};
rebuild();


// The owner authorizes a browser fingerprint. Only this browser holds its random token.
const ORIGIN='https://dddealership-beep.github.io', BASE='https://guji-shorts-cloud-production.up.railway.app/studio/';
const deviceList='https://github.com/dddealership-beep/guji-shorts-cloud/edit/main/devices.txt';
const provider='https://zernio.com/dashboard/posts-all';
const minutes=60000,dayMs=86400000,tz='America/New_York';
const localFmt=new Intl.DateTimeFormat('sv-SE',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function local(d){
 const p=Object.fromEntries(localFmt.formatToParts(new Date(d)).map(v=>[v.type,v.value]));
 return p.year+'-'+p.month+'-'+p.day+' '+p.hour+':'+p.minute;
}
const today=()=>local(Date.now()).slice(0,10);
const dayAfter=(day,n)=>new Date(Date.parse(day+'T12:00Z')+dayMs*n).toISOString().slice(0,10);
const monthNames=['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'];
const irish=t=>new Intl.DateTimeFormat('ka-GE',{timeZone:'Europe/Dublin',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(t));
const dateLabel=s=>Number(s.slice(8))+' '+monthNames[Number(s.slice(5,7))-1];
function resolveTime(day,hhmm){
 const stamp=Date.parse(day+'T'+hhmm+'Z');
 const hits=[stamp+14400000,stamp+18000000].filter(x=>Number.isFinite(x)&&local(x)===day+' '+hhmm);
 if(hits.length!==1)throw Error('დრო საათის ცვლილებას ემთხვევა. აირჩიე სხვა საათი.');
 if(hits[0]<Date.now()+20*minutes)throw Error('აირჩიე დრო მინიმუმ 20 წუთის მარაგით.');
 return new Date(hits[0]).toISOString()
}
let token=storage.get('device',''),connected=false,handle='',busy=false,linkError='',remote=[],jobs=[],tracking,month=today().slice(0,7),chosen=today();
let season=null;
function seasonStatus(){
 const labels={active:'4 თვის განრიგი ჩართულია',starting:'განრიგი იტვირთება',waiting:'დაწყების მოლოდინში',review:'გადაამოწმე Zernio',retry:'სერვერი ხელახლა შეამოწმებს კავშირს',paused:'განრიგი შეჩერებულია',complete:'თვის პერიოდი დასრულდა'};
 const ok=connected&&season&&season.zone===tz&&season.release===YearClub.release;
 const current=jobs.find(j=>j.at&&active(j)&&local(j.at).slice(0,10)>='2026-12-21');
 let detail=ok?(season.state==='review'?'ახალი ვიდეოების მომზადება შეჩერდა. შეამოწმე ბოლო პოსტები.':current?season.confirmed+' დაგეგმილი · '+local(current.at)+' · '+statusText(current):season.through?'დადასტურებულია '+season.confirmed+' ვიდეო · ბოლო '+local(season.through):'განრიგი 20 აპრილს სრულდება.'):'';
 if(ok&&Number.isInteger(season.refreshed))detail+=' · ახლო პერიოდში ახალი ვიზუალით '+season.refreshed+(season.refreshHeld?' · შესამოწმებელი '+season.refreshHeld:'');
 for(const key of ['yearState','calendarState']){
  const el=$(key);
  el.dataset.state=ok?season.state:'unknown';
  el.innerHTML='<strong>'+esc(ok?labels[season.state]||'თვის გეგმა':busy?'ვამოწმებ განრიგს…':connected?'სერვერის სტატუსი მიუწვდომელია':'სტატუსისთვის დააკავშირე არხი')+'</strong>'+(detail?'<span>'+esc(detail)+'</span>':'');
 }
}
$('yCalendar').onclick=()=>{
 chosen=$('yDate').value;month=chosen.slice(0,7);location.hash='#calendar';
 if(connected&&!busy)sync()
};
const bytesHex=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
async function fingerprint(){
 if(!token){token=bytesHex(crypto.getRandomValues(new Uint8Array(32)));if(!storage.put('device',token))throw Error('დაუშვი შენახვა ამ ბრაუზერში.')}
 return bytesHex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))))
}
function statusText(job){
 return ({queued:'რიგშია',rendering:'მონტაჟი '+(job.progress||0)+'%',uploading:'იტვირთება',scheduled:'დაგეგმილია',published:'გამოქვეყნდა',failed:'ვერ შესრულდა',partial:'ნაწილობრივ',processing:'მუშავდება',pending:'მოწმდება',draft:'მონახაზი',ready:'მზადაა',check:'გადაამოწმე Zernio-ში',cancelled:'გაუქმდა'})[job.status]||job.status
}
async function request(path,data={},binary=false){
 const auth=token+(storage.get('grant','')?'.'+storage.get('grant',''):'');
 let resp;
 try{resp=await fetch(BASE+path,{method:'POST',credentials:'omit',cache:'no-store',redirect:'error',headers:{'Content-Type':'application/json','Authorization':'Bearer '+auth},body:JSON.stringify(data),signal:AbortSignal.timeout(95000)})}
 catch{throw Error('სერვერი არ პასუხობს. შეამოწმე კავშირი და განაახლე კალენდარი.')}
 if(resp.status===401){connected=false;storage.put('approved',false);paintConnection();throw Error('ამ ბრაუზერს ჯერ არ აქვს არხის მართვის უფლება.')}
 if(binary&&resp.ok&&resp.headers.get('content-type')==='video/mp4')return resp.blob();
 const result=await resp.json().catch(()=>({}));if(!resp.ok)throw Error(result.error||'სერვერის შეცდომა ('+resp.status+')');return result
}
function paintConnection(){
 seasonStatus();
 const good=connected;
 $('channel').classList.toggle('connected',good);$('channelLabel').textContent=good?(handle.toLowerCase()==='@gujiai'?'@Gujiai':handle):busy?'შემოწმება…':'YouTube-ის დაკავშირება';
 if(!good){$('summary').innerHTML='<p>'+(busy?'ვამოწმებ YouTube არხს…':linkError?esc(linkError):'დაუკავშირე არხი, რომ ვიდეოები ავტომატურად გამოქვეყნდეს.')+'</p>';return}
 const first=events().find(x=>new Date(x.at)>new Date()&&['scheduled','queued','rendering','uploading'].includes(x.status));
 $('summary').innerHTML='<span class="dot">'+esc(handle)+'</span><br>'+(first?esc(statusText(first))+' · '+esc(local(first.at)):'ჯერ არაფერი დაგიგეგმავს.')
}
function events(){
 const map=new Map();for(let x of [...jobs,...remote])if(x.at)map.set(local(x.at),x);
 return [...map.values()].sort((a,b)=>Date.parse(a.at)-Date.parse(b.at))
}
function msg(s){if($('msg'))$('msg').textContent=s}
async function sync(feedback=false){
 if(!token||busy)return false;
 busy=true;linkError='';paintConnection();
 try{
  const result=await request('calendar',{month});
  if(!result.handle||!Array.isArray(result.posts))throw Error('არხი ვერ დადასტურდა.');
  handle=result.handle;connected=true;remote=result.posts;jobs=result.jobs||[];season=result.season||null;storage.put('approved',true);
  if(feedback)notify('კალენდარი განახლდა');
  track();return true
 }catch(e){linkError=e.message;connected=false;remote=[];jobs=[];if(feedback)notify(e.message);return false}
 finally{busy=false;paintConnection();renderCalendar()}
}
async function connect(){
 if(connected){
  modal('YouTube არხი','<div class="form"><div class="tint"><strong class="dot">'+esc(handle)+'</strong><p>არხი და კალენდარი დადასტურებულია Zernio-ში.</p></div><p class="sub">დაგეგმილი ვიდეოების გამოქვეყნებისას კომპიუტერი შეიძლება გამორთული იყოს. ამ ბრაუზერიდან გასვლა უკვე დაგეგმილ ვიდეოებს არ გააუქმებს.</p><button class="dark" id="invite">სხვა ბრაუზერის დაკავშირება</button><div id="inviteResult"></div><a class="btn outline" href="'+provider+'" rel="noopener" target="_blank">პოსტების მართვა Zernio-ში</a><button class="link" id="logout">ამ ბრაუზერიდან გასვლა</button><div class="msg" id="msg"></div></div>','account');
  $('invite').onclick=async()=>{try{$('invite').disabled=true;const x=await request('invite');if($('inviteResult'))$('inviteResult').innerHTML='<div class="tint">შეიყვანე ეს ერთჯერადი კოდი მხოლოდ შენს ბრაუზერში. მოქმედებს 5 წუთი.<br><strong>'+esc(x.code)+'</strong></div>'}catch(e){msg(e.message)}finally{if($('invite'))$('invite').disabled=false}};
  $('logout').onclick=()=>{if(!confirm('ამ მოწყობილობას ხელახლა დასჭირდება დაკავშირება. გავიდე?'))return;
   clearInterval(tracking);connected=false;token='';handle='';jobs=[];remote=[];linkError='';for(const k of ['device','grant','approved'])storage.put(k,null);
   paintConnection();renderCalendar();$('modal').close()};
  return
 }
 if(location.origin!==ORIGIN){modal('YouTube-ის დაკავშირება','<div class="form"><p>არხის მართვა ხელმისაწვდომია GitHub-ზე განთავსებული საიტიდან.</p><a class="btn hot" href="'+ORIGIN+'/guji-puzzle-studio/">საიტის გახსნა</a></div>');return}
 let hash;try{hash=await fingerprint()}catch(e){notify(e.message);return}
 modal('YouTube-ის დაკავშირება','<div class="form"><p>უკვე დაკავშირებულ ბრაუზერში დააჭირე არხის სახელს და აირჩიე „სხვა ბრაუზერის დაკავშირება“.</p><label>ერთჯერადი კოდი<input inputmode="numeric" id="pairCode" type="text" maxlength="12" placeholder="0000 0000 0000" autocomplete="off"></label><button class="hot" id="claim">არხთან დაკავშირება</button><button class="outline" id="verify">წვდომის შემოწმება</button><div id="msg" class="msg">'+esc(linkError)+'</div><details><summary>პირველი ბრაუზერის რეგისტრაცია</summary><p class="sub">მხოლოდ მფლობელისთვის. დაამატე ეს იდენტიფიკატორი ახალ ხაზზე <a href="'+deviceList+'" target="_blank" rel="noopener">კერძო საცავში</a>. განახლების შემდეგ შეამოწმე წვდომა.</p><textarea id="fingerprint" aria-label="ბრაუზერის საჯარო იდენტიფიკატორი" readonly>'+hash+'</textarea></details></div>','link');
 async function finish(){if(await sync()){$('modal').close();notify(handle+' დაკავშირებულია')}else msg(linkError||'დაელოდე შემოწმებას.')}
 $('verify').onclick=async()=>{$('verify').disabled=true;msg('');await finish();if($('verify'))$('verify').disabled=false};
 $('claim').onclick=async()=>{const code=$('pairCode').value.trim();if(!/^\d{12}$/.test(code)){msg('შეიყვანე 12-ნიშნა კოდი.');return}
  try{$('claim').disabled=true;const answer=await request('claim',{code});storage.put('grant',answer.grant);await finish()}catch(e){msg(e.message)}finally{if($('claim'))$('claim').disabled=false}};
}
$('channel').onclick=connect;$('refresh').onclick=()=>connected||token?sync(true):connect();
const active=j=>['queued','rendering','uploading'].includes(j.status);
function track(){
 clearInterval(tracking);
 if(!jobs.some(active))return;
 let checking=false;
 tracking=setInterval(async()=>{
  if(checking||!connected)return;checking=true;
  try{
   const updates=await request('jobs'),previous=jobs;
   jobs=updates.jobs;season=updates.season||null;
   const changed=previous.some(p=>active(p)&&!jobs.some(j=>j.id===p.id));
   paintConnection();renderCalendar();
   if(changed||!jobs.some(active)){
    clearInterval(tracking);
    if(busy)track();else await sync()
   }
  }
  catch(e){notify(e.message);clearInterval(tracking)}
  finally{checking=false}
 },6000)
}
function shift(m,dir){let d=new Date(m+'-01T12:00Z');d.setUTCMonth(d.getUTCMonth()+dir);return d.toISOString().slice(0,7)}
function showMonth(target,m,selected,change,select,compact=false){
 const d=new Date(m+'-01T12:00Z'),pad=(d.getUTCDay()+6)%7,total=new Date(Date.parse(shift(m,1)+'-01T12:00Z')-dayMs).getUTCDate();
 let title=monthNames[d.getUTCMonth()]+' '+d.getUTCFullYear();
 target.innerHTML='<div class="calhead"><button class="square prev" aria-label="წინა თვე">'+icon('left')+'</button><strong>'+title+'</strong><button class="square forward" aria-label="შემდეგი თვე">'+icon('right')+'</button></div><div class="month">'+['ორ','სამ','ოთხ','ხუთ','პარ','შაბ','კვი'].map(x=>'<span>'+x+'</span>').join('')+'<span></span>'.repeat(pad)+'</div>';
 target.querySelector('.prev').onclick=()=>change(shift(m,-1));target.querySelector('.forward').onclick=()=>change(shift(m,1));
 const allEvents=events();
 for(let i=1;i<=total;i++){
  const day=m+'-'+String(i).padStart(2,'0'),posts=allEvents.filter(x=>local(x.at).startsWith(day));
  const btn=document.createElement('button');btn.textContent=i;btn.type='button';btn.className='cell'+(day===today()?' today':'')+(selected.includes(day)?' selected':'')+(posts.length?' busy':'');
  if(compact&&(day<today()||day>dayAfter(today(),365)))btn.disabled=true;
  if(!compact&&posts.length)btn.innerHTML+='<small>'+local(posts[0].at).slice(-5)+(posts.length>1?' +'+(posts.length-1):'')+'</small>';
  btn.setAttribute('aria-label',day);btn.setAttribute('aria-pressed',selected.includes(day));btn.onclick=()=>select(day);target.querySelector('.month').append(btn)
 }
}
function renderCalendar(){
 if($('calendar').hidden)return;
 showMonth($('largeCalendar'),month,[chosen],m=>{if(busy)return;month=m;chosen=m+'-01';if(connected)sync();renderCalendar()},day=>{chosen=day;renderCalendar()});
 const view=$('agenda');view.innerHTML='<h2>'+esc(dateLabel(chosen))+'</h2>';
 if(!connected){view.innerHTML+='<p class="sub">'+esc(busy?'ვანახლებ…':linkError||'არხის პოსტების სანახავად დააკავშირე YouTube.')+'</p><button class="outline fill" id="linkNow">'+icon('yt')+'დაკავშირება</button>';$('linkNow').onclick=connect;return}
 const list=events().filter(x=>local(x.at).startsWith(chosen));
 const entry=j=>'<div class="entry"><div class="between"><strong>'+esc(local(j.at).slice(5))+'</strong><span class="status '+(['failed','check'].includes(j.status)?'err':'')+'">'+esc(statusText(j))+'</span></div><small>დუბლინი · '+esc(irish(j.at))+'</small><div>'+esc(j.title)+'</div>'+(j.error?'<small class="err">'+esc(j.error)+'</small>':'')+'</div>';
 const planned=season&&chosen>=season.start&&chosen<=season.end&&chosen>=today()&&['active','starting','waiting','retry'].includes(season.state);
 view.innerHTML+=busy?'<p class="sub">ვანახლებ…</p>':list.length?list.map(entry).join(''):planned?'':'<p class="sub">ამ დღეს ვიდეო არ არის დაგეგმილი.</p>';
 if(planned&&!busy){
  const hours=YearClub.slots.filter(t=>!list.some(j=>local(j.at).endsWith(t))&&chosen+' '+t>local(Date.now()));
  if(hours.length)view.innerHTML+='<div class="seasonBadge"><strong>თვის გეგმა · ჯერ არ დადასტურებულა</strong><span>'+hours.join(' · ')+'</span></div>';
 }
 if(chosen>=today()&&chosen<=dayAfter(today(),365)){view.innerHTML+='<button id="pickDay" class="fill dark">'+icon('plus')+'ვიდეოს დამატება</button>'}
 const upcoming=events().filter(j=>!local(j.at).startsWith(chosen)&&Date.parse(j.at)>Date.now()).slice(0,10);
 if(upcoming.length)view.innerHTML+='<h3>მომდევნო ვიდეოები</h3>'+upcoming.map(entry).join('');
 view.innerHTML+='<a class="link btn" target="_blank" rel="noopener" href="'+provider+'">ცვლილება ან გაუქმება Zernio-ში '+icon('arrow')+'</a>';
 if($('pickDay'))$('pickDay').onclick=()=>plan(chosen);
}
// Landscape episodes share the familiar account, publication and approval controls.
let episodeCfg=storage.get('episode',{kind:'long',seed:24,count:20,minutes:12});
let episode,showPos=0,showRunning=false,showStart=0,showFrame=0,showMuted=false,showLast=-1,showIndex=-1,showSec=-1;
const showPaint=PuzzleShow.draw($('showCanvas'));
for(const [id,a,b] of [['showCount',15,25],['showMinutes',10,15]]){
 for(let i=a;i<=b;i++)$(id).add(new Option(i,i));
 $(id).onchange=()=>{episodeCfg.count=+$('showCount').value;episodeCfg.minutes=+$('showMinutes').value;buildShow()}
}
function showStop(){
 showRunning=false;cancelAnimationFrame(showFrame);if(window.speechSynthesis)window.speechSynthesis.cancel();
 $('showPlay').innerHTML=icon('play');$('showPlay').setAttribute('aria-label','გაშვება');showLast=-1
}
function showDraw(t){
 showPos=Math.max(0,Math.min(episode.duration,t));
 const second=Math.floor(showPos*2);
 if(showSec===second)return;
 showSec=second;showPaint(episode,showPos);
 $('showTime').textContent=clock(showPos);$('showSeek').value=showPos;
 const i=episode.rounds.findIndex(q=>q.start<=showPos&&showPos<q.end);
 const idx=i<0?(showPos<10?0:episode.rounds.length+1):i+1;
 if(idx!==showIndex){
  showIndex=idx;
  const list=$('showList');
  Array.from(list.children).forEach((row,n)=>row.classList.toggle('picked',idx===n));
  const child=list.children[idx];if(child)list.scrollTop=Math.max(0,child.offsetTop-list.clientHeight/2);
  $('showCanvas').setAttribute('aria-label',i<0?'Puzzle Club':episode.rounds[i].q)
 }
 const k=episode.cues.findIndex(c=>c.at<=showPos&&showPos<c.until);
 if(showRunning&&k!==showLast&&k>=0&&!showMuted&&'speechSynthesis' in window){
  showLast=k;const cue=episode.cues[k];window.speechSynthesis.cancel();
  if(showPos-cue.at<1.6){
   const u=new SpeechSynthesisUtterance(cue.text);u.lang='en-US';u.rate=1;
   window.speechSynthesis.speak(u)
  }
 }
}
function showTick(t){
 if(!showRunning)return;
 showDraw((t-showStart)/1000);
 if(showPos>=episode.duration)showStop();else showFrame=requestAnimationFrame(showTick)
}
function jump(t){
 if(window.speechSynthesis)window.speechSynthesis.cancel();
 showSec=-1;showLast=-1;showStart=performance.now()-t*1000;showDraw(t)
}
$('showPlay').onclick=$('showCanvas').onclick=()=>{
 if(showRunning)return showStop();
 pause();showRunning=true;jump(showPos>=episode.duration?0:showPos);
 $('showPlay').innerHTML=icon('pause');$('showPlay').setAttribute('aria-label','პაუზა');showFrame=requestAnimationFrame(showTick)
};
$('showSeek').oninput=e=>jump(+e.target.value);
$('showVoice').onclick=()=>{
 showMuted=!showMuted;$('showVoice').innerHTML=icon(showMuted?'mute':'speaker');
 $('showVoice').setAttribute('aria-pressed',!showMuted);jump(showPos)
};
$('showExpand').onclick=async()=>{if(document.fullscreenElement)return document.exitFullscreen();
 try{await $('showViewer').requestFullscreen()}catch{$('showViewer').classList.toggle('expanded')}};
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('showViewer').classList.remove('expanded')});
$('showShuffle').onclick=()=>{episodeCfg={...episodeCfg,seed:rand()};buildShow();notify('ახალი ეპიზოდი მზადაა')};
function buildShow(){
 showStop();
 try{episode=PuzzleShow.episode(episodeCfg)}catch{episodeCfg={kind:'long',seed:24,count:20,minutes:12};episode=PuzzleShow.episode(episodeCfg)}
 storage.put('episode',episodeCfg);$('showMinutes').value=episodeCfg.minutes;$('showCount').value=episodeCfg.count;
 $('showLength').textContent=episodeCfg.minutes+' წუთი';$('showEnd').textContent=clock(episode.duration);$('showSeek').max=episode.duration;
 $('showTitle').textContent=episode.meta.title;$('showDesc').textContent=episode.meta.description;
 $('showNumber').textContent=episodeCfg.count+2;
 const list=$('showList');list.replaceChildren();
 const cuts=[{start:0,tag:'შესავალი'},...episode.rounds,{start:episode.duration-12,tag:'პასუხები'}];
 cuts.forEach((q,i)=>{
  const button=document.createElement('button');const n=i===0?'▶':i===cuts.length-1?'✓':String(i).padStart(2,'0');
  button.innerHTML='<span class="lv'+q.level+'">'+n+'</span><b>'+esc(q.tag)+'</b><small>'+clock(q.start)+'</small>';
  button.onclick=()=>{showStop();jump(q.start)};list.append(button)
 });
 showIndex=-1;jump(0)
}
$('key').onclick=()=>modal('სწორი პასუხები','<div class="answersList">'+episode.rounds.map((r,i)=>'<button data-answer="'+r.reveal+'">'+(i+1)+'. '+esc(r.tag)+' · '+r.letter+' · '+esc(r.answer)+'</button><p class="sub">'+esc(r.why)+'</p>').join('')+'</div>');
$('sheet').addEventListener('click',e=>{if(e.target.dataset.answer){$('modal').close();jump(+e.target.dataset.answer)}});
async function copyShow(value){
 try{await navigator.clipboard.writeText(value);notify('დაკოპირდა')}catch{modal('დააკოპირე ტექსტი','<textarea rows="7" readonly>'+esc(value)+'</textarea>');$('sheet').querySelector('textarea').select()}
}
$('copyTitle').onclick=()=>copyShow(episode.meta.title);
$('copyMeta').onclick=()=>copyShow(episode.meta.title+'\n\n'+episode.meta.description);
function saveContent(data,name,type){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function subtitles(){
 const srt=episode.cues.map((c,i)=>[i+1,'00:'+PuzzleShow.stamp(c.at)+',200 --> 00:'+PuzzleShow.stamp(c.until-1)+',900',c.text,''].join('\n')).join('\n');
 saveContent(srt,'Gujiai-'+episodeCfg.seed+'-en.srt','text/plain')
}
$('script').onclick=subtitles;
$('showDownload').onclick=()=>{
 const owner=connected&&location.origin===ORIGIN;
 modal('გრძელი ვიდეო','<div class="form"><p>MP4 · 1920 × 1080 · '+episodeCfg.minutes+' წუთი</p><p class="sub">სერვერი ჩაწერს ინგლისურ ხმას და მუსიკას. გადახედვისას ბრაუზერის ხმა შეიძლება განსხვავდებოდეს. ჩამოტვირთვა ვიდეოს არ აქვეყნებს.</p><button id="showMP4" class="hot">'+(owner?'MP4-ის მომზადება':'სერვერთან დაკავშირება')+'</button><button class="outline" id="saveScript">ინგლისური სუბტიტრები · SRT</button><button class="outline" id="saveDraft">ეპიზოდის შენახვა · JSON</button></div>');
 $('showMP4').onclick=()=>owner?produce(true,episodeCfg):connect();
 $('saveScript').onclick=subtitles;
 $('saveDraft').onclick=()=>saveContent(JSON.stringify(episode,null,2),'Gujiai-'+episodeCfg.seed+'.json','application/json')
};
$('showSchedule').onclick=()=>plan(undefined,null,true);
$('addLong').onclick=()=>{location.hash='#long';window.scrollTo(0,0)};
function hoursUpdate(){
 const value=$('hours').value,n=Math.floor(Number(value));
 if(!Number.isFinite(n)||n<0||n>1e9)return;
 $('hourMeter').value=n;storage.put('watchTime',value);
 const rest=Math.max(0,4000-n);
 $('goalText').textContent=value===''?'შეიყვანე Earn-ში მითითებული საათები დარჩენილი დროის სანახავად.':rest?'დარჩა '+rest.toLocaleString('en-US')+' საათი. საშუალოდ 5 წუთის ყურებისას ეს დაახლოებით '+(rest*12).toLocaleString('en-US')+' ნახვაა.':'საათების მიზანი მიღწეულია. გადაამოწმე დანარჩენი მოთხოვნები YouTube Studio-ში.'
}
$('hours').value=storage.get('watchTime','');$('hours').oninput=hoursUpdate;hoursUpdate();
buildShow();

function route(){
 pause();showStop();const cal=location.hash==='#calendar',long=location.hash==='#long';
 const yearly=location.hash==='#year';YearUI.halt();$('year').hidden=!yearly;
 $('navYear').classList.toggle('active',yearly);if(yearly)YearUI.open();
 $('studio').hidden=cal||long||yearly;$('calendar').hidden=!cal;$('long').hidden=!long;
 $('navLong').classList.toggle('active',long);if(long){showIndex=-1;jump(showPos)}
 $('navStudio').classList.toggle('active',!cal&&!long&&!yearly);$('navCal').classList.toggle('active',cal);
 if(cal){renderCalendar();if(connected)sync()}
}
window.onhashchange=route;$('nextLink').onclick=()=>location.hash='#calendar';route();paintConnection();
if(token&&storage.get('approved')&&location.origin===ORIGIN)sync();


function plan(start=dayAfter(today(),1),draft=null,long=false){
 const model=long?episode:current,settings=model.cfg;
 if(!connected){connect();return}
 const selected=draft?.dates||[start];let m=selected[0].slice(0,7);
 const stamp=local(Date.now()+60*minutes);
 const initTime=draft?.time||(start===today()?(stamp.startsWith(today())?stamp.slice(-5):'23:59'):long?'14:30':'18:30');
 modal(long?'გრძელი ვიდეოს დაგეგმვა':'Shorts-ის დაგეგმვა','<div class="form"><p class="sub">აირჩიე 1–7 თარიღი. პირველ დღეს დაიდება მიმდინარე ვიდეო, დანარჩენ დღეებში კი ახალი პაზლები.</p><div id="smallCal" class="compact"></div><div class="row"><label>ნიუ-იორკის დრო<input type="time" id="time" value="'+initTime+'"></label><label>აუდიტორია<select id="kids"><option value="">აირჩიე…</option><option value="no">ზოგადი</option><option value="yes">ბავშვებისთვის</option></select></label></div><label>სათაური<input type="text" id="title" maxlength="100"></label><label>აღწერა<textarea id="desc" maxlength="3500" rows="3"></textarea></label><div class="msg" id="msg"></div><button id="review" class="hot fill">გადახედვა</button></div>','plan');
 $('title').value=draft?.title??model.meta.title;$('desc').value=draft?.description??model.meta.description;$('kids').value=draft?.kids||'';
 const refresh=()=>{
  showMonth($('smallCal'),m,selected,n=>{m=n;refresh()},day=>{
   if(selected.includes(day))selected.splice(selected.indexOf(day),1);
   else if(selected.length<7)selected.push(day);else return msg('ერთ ჯერზე მაქსიმუმ 7 თარიღის არჩევა შეგიძლია.');
   msg('');selected.sort();refresh()
  },true);
  $('dateSummary').textContent=selected.length?selected.map(dateLabel).join(' · '):'აირჩიე თარიღი';
  $('review').textContent='გადახედვა · '+selected.length+' ვიდეო';$('review').disabled=!selected.length
 };
 const summary=document.createElement('p');summary.id='dateSummary';summary.className='sub';
 $('smallCal').after(summary);refresh();
 $('review').onclick=()=>{
  try{
   const kids=$('kids').value,title=$('title').value.trim(),description=$('desc').value.trim(),time=$('time').value;
   if(!time)throw Error('მიუთითე საათი.');
   if(!kids)throw Error('აირჩიე, განკუთვნილია თუ არა ვიდეო სპეციალურად ბავშვებისთვის.');
   if(!title||/[<>]/.test(title+description))throw Error('შეავსე სათაური. არ გამოიყენო < და > ნიშნები.');
   let prev=settings;const seen=new Set(),items=selected.map((day,i)=>{
    const at=resolveTime(day,time);
    if(day>='2026-12-21'&&day<='2027-04-20'&&YearClub.slots.some(t=>Math.abs(Date.parse(day+'T'+t+'Z')-Date.parse(day+'T'+time+'Z'))<5*minutes))throw Error(dateLabel(day)+' · ეს დრო 4 თვის განრიგშია. აირჩიე სხვა საათი.');
    if(long&&Date.parse(at)<Date.now()+60*minutes)throw Error('გრძელ ვიდეოს მინიმუმ ერთი საათი დაუტოვე მოსამზადებლად.');
    if(events().some(j=>!['failed','cancelled'].includes(j.status)&&Math.abs(Date.parse(j.at)-Date.parse(at))<5*minutes))throw Error(dateLabel(day)+' — საათი დაკავებულია. აირჩიე სხვა დრო.');
    let conf={...settings},v=model;
    if(i)do{conf=long?{...settings,seed:rand()}:{...settings,seed:nextSeed(prev),rolls:[0,0,0]};v=long?PuzzleShow.episode(conf):Reel.build(conf)}while(seen.has(JSON.stringify(v.rounds)));
    prev=conf;
    seen.add(JSON.stringify(v.rounds));
    const label=title===model.meta.title?v.meta.title:title;
    return {cfg:conf,at,title:i?label.slice(0,89)+' · '+day.slice(5):label,description:description===model.meta.description?v.meta.description:description,kids:kids==='yes'}
   });
   approve(items,{title,description,kids,time,dates:selected,long})
  }catch(e){msg(e.message)}
 }
}
function approve(items,draft){
 modal('განრიგის დადასტურება','<div class="form"><div class="tint"><strong>'+esc(handle)+' · საჯარო · '+(draft.long?'YouTube · 16:9':'YouTube Shorts')+'</strong><p>ნიუ-იორკის დრო · '+(items[0].kids?'ბავშვებისთვის':'ზოგადი აუდიტორია')+'</p></div><div id="reviewList"></div><p class="sub">დადასტურების შემდეგ სერვერი მოამზადებს ვიდეოებს და დააგეგმინებს Zernio-ს. „დაგეგმილია“ გამოჩნდება კალენდარში გადამოწმების შემდეგ.</p><div class="msg" id="msg"></div><div class="row"><button id="back" class="outline">უკან</button><button id="confirm" class="hot">დავგეგმოთ ('+items.length+')</button></div></div>','confirm');
 const list=$('reviewList');
 items.forEach(item=>{
  const v=draft.long?PuzzleShow.episode(item.cfg):Reel.build(item.cfg),el=document.createElement('div');el.className='entry';
  const audioLabel=draft.long?'English · '+item.cfg.minutes+' წუთი':item.cfg.sound==='off'?'უხმო':item.cfg.sound==='fx'?'ეფექტები':Reel.scores[Reel.songIndex(item.cfg)][0];
  el.innerHTML='<strong>'+esc(local(item.at))+' · '+esc(audioLabel)+'</strong><span>'+esc(item.title)+'</span><div class="row"></div><details><summary>აღწერა და პასუხები</summary><p class="sub">'+esc(item.description)+'</p><p>'+v.rounds.map((q,i)=>(i+1)+'. '+(draft.long?q.letter+' · ':'')+esc(q.answer)).join(' • ')+'</p></details>';
  if(draft.long){
   const c=document.createElement('canvas');c.width=640;c.height=360;c.style.cssText='max-width:100%;border-radius:8px';
   PuzzleShow.draw(c)(v,11);el.querySelector('.row').append(c)
  }else for(let i=0;i<4;i++){const c=document.createElement('canvas');c.width=180;c.height=320;c.style.cssText='max-width:23%;border-radius:8px';Reel.draw(c)(v,i*17+2);el.querySelector('.row').append(c)}
  list.append(el)
 });
 $('back').onclick=()=>plan(draft.dates[0],draft,draft.long);
 $('confirm').onclick=async()=>{
  $('confirm').disabled=true;$('back').disabled=true;$('confirm').textContent='გზავნა…';
  try{
   const r=await request('schedule',{approve:true,channel:handle,items});jobs=r.jobs;
   chosen=local(items[0].at).slice(0,10);month=chosen.slice(0,7);
   $('modal').close();location.hash='#calendar';renderCalendar();track();paintConnection();notify('განრიგი მიღებულია. სერვერი ვიდეოს ამზადებს.')
  }catch(e){msg(e.message);if($('back'))$('back').disabled=false;if($('confirm'))$('confirm').textContent='შეამოწმე კალენდარი';await sync()}
 }
}
$('schedule').onclick=$('addPost').onclick=()=>plan();
function downloadMenu(){
 modal('ვიდეოს ჩამოტვირთვა','<div class="form"><p class="sub">9:16 · 1080 × 1920 · 60 წამი</p>'+(connected?'<button id="mp4" class="hot">'+icon('down')+'MP4-ის მომზადება</button><p class="sub">ვიდეოს მომზადება სერვერზე მოხდება. YouTube-ზე არ აიტვირთება.</p>':'')+'<button class="'+(connected?'outline':'hot')+'" id="local">ბრაუზერში ჩაწერა</button><p class="sub">ადგილობრივი ჩაწერისას დატოვე ეს ჩანართი აქტიური 60 წამით. ფაილი შეინახება MP4 ან WebM ფორმატში, ბრაუზერის მხარდაჭერის მიხედვით.</p></div>');
 if($('mp4'))$('mp4').onclick=()=>produce(true);$('local').onclick=()=>produce(false)
}
async function produce(server,settings=cfg){
 const abort=new AbortController();let url;
 modal('ვიდეო მზადდება','<div class="form"><p class="sub">'+(server?'სერვერი ამზადებს MP4-ს.':'ჩაწერის დასრულებამდე არ გადახვიდე სხვა ჩანართზე.')+'</p><progress id="progress" max="100" value="0"></progress><p id="percent">0%</p><div id="save"></div><div class="msg" id="msg"></div></div>','export',()=>{abort.abort();if(url)setTimeout(()=>URL.revokeObjectURL(url),20000)});
 function report(n){if(abort.signal.aborted)return;$('progress').value=n;$('percent').textContent=n+'%'}
 try{
  let result;
  if(server){
   const {id}=await request('render',{cfg:settings});if(abort.signal.aborted)return;
   for(;;){
    await new Promise(resolve=>setTimeout(resolve,3000));if(abort.signal.aborted)return;
    const job=await request('status',{id});if(abort.signal.aborted)return;
    if(job.status==='failed')throw Error(job.error||'სცადე ადგილობრივი ჩაწერა.');
    if(job.status==='ready')break;
    report(Math.min(job.progress||0,99))
   }
   result={blob:await request('file',{id},true),ext:'mp4'}
  }else result=await localMovie(current,report,abort.signal);
  if(abort.signal.aborted)return;report(100);
  url=URL.createObjectURL(result.blob);$('percent').textContent='მზადაა · '+(result.blob.size/1048576).toFixed(1)+' MB';
  $('save').innerHTML='<a class="btn hot fill" href="'+url+'" download="Gujiai-'+settings.seed+'.'+result.ext+'">'+icon('down')+'შენახვა · '+result.ext.toUpperCase()+'</a>';
   $('sheet').querySelector('h2').textContent='ვიდეო მზადაა';$('sheet').querySelector('.sub').textContent=settings.kind==='long'?settings.minutes+' წუთი · 1920 × 1080':'60 წამი · 1080 × 1920'
 }catch(e){if(!abort.signal.aborted){msg(e.message);$('percent').textContent='ვერ დასრულდა';$('save').innerHTML='<button class="outline" id="retryDownload">უკან</button>';$('retryDownload').onclick=downloadMenu}}
}
$('download').onclick=downloadMenu;


