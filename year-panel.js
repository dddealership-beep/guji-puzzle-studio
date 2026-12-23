(function(){
'use strict';
const get=id=>document.getElementById(id);
const plannedDays=121;
let limit=plannedDays,book,video,canvas,paint,start,day=0,slot=0,position=0,frame,at,playing=false,lastFrame=-1,lastLine=-1,ctx,sound;
const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const local=start=>new Date(start+'T12:00Z').toLocaleDateString('ka-GE',{year:'numeric',month:'long',day:'numeric',timeZone:'America/New_York'});
const dateAt=i=>YearClub.dateFor(start,i);
// New York slots remain fixed local time; Dublin offsets differ during the spring DST gap.
const fmtIn=(ms,zone)=>new Intl.DateTimeFormat('sv-SE',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(ms));
function dublinFor(day,time){const base=Date.parse(day+'T'+time+'Z');const choices=[base+4*3600000,base+5*3600000];const match=choices.find(t=>fmtIn(t,'America/New_York')===day+' '+time);if(match===undefined)throw Error('Invalid schedule');return fmtIn(match,'Europe/Dublin').split(' ')}
function download(name,data,type){
 const link=document.createElement('a');link.download=name;
 link.href=URL.createObjectURL(new Blob([data],{type}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
function stopAudio(){
 if(sound){try{sound.stop()}catch{}sound=null}
 if(window.speechSynthesis)window.speechSynthesis.cancel();lastLine=-1
}
function halt(){
 cancelAnimationFrame(frame);playing=false;stopAudio();get('yPlay').textContent='▶';get('yPlay').setAttribute('aria-label','გაშვება')
}
function onAudio(){
 if(!playing||get('yMute').checked||!slot)return;
 try{
  ctx=ctx||new AudioContext();ctx.resume().catch(()=>{});
  const audio=ctx.createBuffer(1,60*24000,24000);audio.copyToChannel(Reel.audio(video.cfg,24000),0);
  sound=ctx.createBufferSource();sound.buffer=audio;sound.connect(ctx.destination);sound.start(0,position)
 }catch{get('yMediaNote').textContent='ბრაუზერმა ხმის დაკვრა ვერ შეძლო.'}
}
function draw(t){
 position=Math.min(video.duration,Math.max(0,t));const n=Math.floor(position*(slot?6:2));if(n===lastFrame)return;lastFrame=n;
 paint(video,position);get('yTime').textContent=stamp(position);get('yRange').value=position;
 if(playing&&!slot&&!get('yMute').checked&&window.speechSynthesis){
  const k=video.cues.findIndex(c=>c.at<=t&&t<c.until);
  if(k>=0&&lastLine!==k){
   lastLine=k;window.speechSynthesis.cancel();
   const c=video.cues[k];if(t-c.at<1.6){
    const say=new SpeechSynthesisUtterance(c.text);say.lang='en-US';window.speechSynthesis.speak(say)
   }
  }
 }
}
function tick(t){
 if(!playing)return;draw((t-at)/1000);
 if(position>=video.duration)halt();else frame=requestAnimationFrame(tick)
}
function seek(t){
 stopAudio();lastFrame=-1;draw(t);if(playing&&position<video.duration){onAudio();at=performance.now()-position*1000}
}
function toggle(){
 if(playing)return halt();
 if(position>=video.duration)seek(0);
 playing=true;onAudio();at=performance.now()-position*1000;lastFrame=-1;
 get('yPlay').textContent='Ⅱ';get('yPlay').setAttribute('aria-label','პაუზა');frame=requestAnimationFrame(tick)
}
function pickSlot(i){
 slot=i;halt();const original=book.items[day*4+i];
 const draft=slot&&day>=3&&day<plannedDays;
 video=draft?YearClub.prepareFutureShort(original):original;
 Array.from(get('ySlots').children).forEach((el,k)=>el.setAttribute('aria-pressed',String(i===k)));
 canvas.width=slot?720:1280;canvas.height=slot?1280:720;canvas.className=slot?'portrait':'landscape';
 paint=slot?YearClub.vertical(canvas):PuzzleShow.draw(canvas);
 get('yRange').max=video.duration;get('yDuration').textContent=stamp(video.duration);
 get('yTitle').textContent=video.meta.title;get('yDescription').textContent=video.meta.description;
 get('yMediaNote').textContent=draft?'ახალი დიზაინის გადახედვა (დაგეგმილი ვიდეო შეიძლება ძველი იყოს) · '+video.cfg.difficulty+' · 9:16':slot?'9:16   ·   1080 × 1920   ·   '+Reel.scores[Reel.songIndex(video.cfg)][0]:'16:9   ·   1920 × 1080   ·   English   ·   გადახედვისას ბრაუზერის ხმა გამოიყენება';
 get('ySteps').replaceChildren();get('yKey').open=false;
 get('yHowMany').textContent=video.rounds.length+' პაზლი და ახსნა';
 for(const [j,q] of video.rounds.entries()){
  const row=document.createElement('div'),jump=document.createElement('button'),answer=document.createElement('button'),text=document.createElement('p');
  jump.textContent=stamp(q.start)+'   '+q.tag;jump.onclick=()=>{halt();seek(q.start)};
  answer.textContent=q.letter+' · '+q.answer;answer.onclick=()=>{halt();seek(q.reveal)};
  text.textContent=q.why;row.append(jump,answer,text);get('ySteps').append(row)
 }
 seek(0)
}
function page(n){
 day=Math.max(0,Math.min(limit-1,n));get('yDay').value=day+1;
 get('yDate').min=start;get('yDate').max=dateAt(limit-1);get('yDate').value=dateAt(day);
 get('yPrev').disabled=!day;get('yNext').disabled=day===limit-1;
 get('yCount').textContent='დღე '+(day+1)+' / '+limit;get('yPlace').textContent=book.items[day*4].place;
 get('yPeriod').textContent=local(start)+' – '+local(dateAt(limit-1))+(day<plannedDays?' · ნიუ-იორკის დრო':' · არქივი, გამოქვეყნება გამორთულია');
 get('ySlots').replaceChildren();
 get('yDay').max=limit;get('yDay').value=day+1;
 get('shelf').textContent=limit===plannedDays?'365 დღის არქივი':'4 თვის გეგმაზე დაბრუნება';
 get('yCalendar').hidden=day>=plannedDays;get('yearState').hidden=day>=plannedDays;
 get('yPuzzles').textContent=limit===plannedDays?'21 დეკ – 20 აპრ':'არქივი · 365 დღე';
 for(const v of book.items.slice(day*4,day*4+4)){
  const el=document.createElement('button');
  const label=document.createElement('b'),clock=document.createElement('time'),meta=document.createElement('small');
  label.textContent=v.slot&&day>=3&&day<plannedDays?['','Very easy','Medium','Hard'][v.slot]:v.slot?v.rounds[0].tag:v.chapter;clock.textContent=v.time;
  meta.textContent=(v.slot?'Shorts':'ეპიზოდი')+'  ·  '+stamp(v.duration)+'   ·   '+v.rounds.length+' პაზლი';
  if(v.originalTitle&&day<3){label.textContent='Shorts · '+v.slot;meta.textContent='არსებული ვიდეო · კალენდარი';el.title=v.originalTitle}
  el.append(clock,label,meta);el.onclick=()=>v.originalTitle&&day<3?get('yCalendar').click():pickSlot(v.slot);get('ySlots').append(el)
 }
 pickSlot(day<6?0:slot)
}
function open(){
 if(!book){
  book=YearClub.make();canvas=get('yScreen');start='2026-12-21';
  const now=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/New_York'}).format(new Date());
  day=Math.max(0,Math.min(limit-1,Math.round((Date.parse(now)-Date.parse(start))/86400000)||0));
  get('shelf').onclick=()=>{limit=limit===plannedDays?365:plannedDays;page(limit===365?plannedDays:0)};
  get('yDate').onchange=e=>{const n=(Date.parse(e.target.value)-Date.parse(start))/86400000;page(Number.isInteger(n)?n:day)};
  get('yNext').onclick=()=>page(day+1);get('yPrev').onclick=()=>page(day-1);get('yDay').oninput=e=>page(+e.target.value-1);
  canvas.onclick=get('yPlay').onclick=toggle;
  get('yRange').oninput=e=>seek(+e.target.value);
  get('yMute').onchange=()=>seek(position);
  get('yJson').onclick=()=>download('Gujiai-'+dateAt(day)+'.json',JSON.stringify({date:dateAt(day),timezone:'America/New_York',videos:book.items.slice(day*4,day*4+4).map(v=>v.slot&&v.day>=3&&v.day<plannedDays?{...YearClub.prepareFutureShort(v),source:'Planned preview - verify live calendar',legacyTitle:v.originalTitle||v.meta.title}:v.originalTitle?{title:v.originalTitle,time:v.time,source:'Existing upload'}:v)},null,2),'application/json');
  get('yCSV').onclick=()=>{
   const entries=[['Day','Plan date','New York time','Dublin date','Dublin time','Format','Duration (seconds)','Questions','Title','Description','Reference','Status']];
   for(const v of book.items.slice(0,plannedDays*4)){const [dd,dt]=dublinFor(dateAt(v.day),v.time);const draft=v.slot&&v.day>=3?YearClub.prepareFutureShort(v):v;entries.push([v.day+1,dateAt(v.day),v.time,dd,dt,v.slot?'Short':'Episode',v.duration,v.rounds.length,v.slot&&v.day>=3?draft.meta.title:v.originalTitle||v.meta.title,v.slot&&v.day>=3?draft.meta.description:v.originalTitle?'Existing upload':v.meta.description,v.id,v.day>=3?'Planned preview - verify calendar':'Existing plan'])};
   download('Gujiai-US-121.csv','\ufeff'+entries.map(row=>row.map(cell=>'"'+String(cell).replaceAll('"','""')+'"').join(',')).join('\r\n'),'text/csv;charset=utf-8')
  };
  get('yPuzzles').textContent=book.rounds.toLocaleString('en-US')+' პაზლი';
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)halt()})
 }
 page(day)
}
window.YearUI={open,halt}
})();
