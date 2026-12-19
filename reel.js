/* The same seeded puzzle, artwork and audio run in the editor and in the cloud. */
(function(host){
'use strict';
const themes=[
 ['#B19BFF','#C6B4FF','#6845CF','#EDE8FF'],
 ['#FFD052','#FFE486','#D56A12','#FFF0C6'],
 ['#62DBC4','#92F2D9','#008978','#D9FAF1'],
 ['#FFA998','#FFC2AD','#DF4937','#FFE3DE'],
 ['#78C5FF','#A6DEFF','#2075C4','#E0F2FF']
];
const names={odd:['Odd one out','იპოვე განსხვავებული'],sum:['Quick maths','მარტივი ანგარიში'],count:['Count them','დათვლა'],next:['Next number','რიცხვების რიგი'],big:['Biggest number','უდიდესი რიცხვი'],pattern:['Finish the pattern','გააგრძელე ნიმუში']};
const nouns=[['cat','cats','კატა'],['berry','berries','მარწყვი'],['star','stars','ვარსკვლავი'],['orange','oranges','ფორთოხალი'],['frog','frogs','ბაყაყი']];
const groups={mix:['odd','sum','count','next','pattern','big'],eyes:['odd','count','pattern'],math:['sum','next','big'],odd:['odd','odd','odd']};
const pick=(ka,en,ge)=>ka?ge:en;
function rng(seed){let s=seed>>>0;return n=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return Math.floor(s/4294967296*n)}}
function sort(a,r){for(let i=a.length-1;i>0;i--){let j=r(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function choices(a,r){let out=[a];while(out.length<3){const v=a+r(7)-3;if(v>=0&&!out.includes(v))out.push(v)}return sort(out,r)}
function build(config){
 const cfg={...config},ka=cfg.lang==='ka', tr=(a,b)=>pick(ka,a,b);
 const r=rng(cfg.seed),types=groups[cfg.mode].slice();
 if(cfg.mode==='mix'&&cfg.seed!==1){types.splice(0,6, ...sort([r(2)?'odd':'count', r(2)?'sum':'big', r(2)?'pattern':'next'],r))}
 if(cfg.mode==='mix'&&cfg.seed===1)types.splice(0,6,'odd','sum','pattern');
 if(['math','eyes'].includes(cfg.mode))sort(types,r);
 const subjects=sort([0,1,2,3,4],r);
 if(cfg.seed===1){const i=subjects.indexOf(0);[subjects[0],subjects[i]]=[0,subjects[0]]}
 const rounds=types.slice(0,3).map((type,i)=>{
 const seed=(cfg.seed+Math.imul(i+1,7429)+(cfg.rolls?.[i]||0))>>>0,f=rng(seed^0x3edd62a3);
 let subject=subjects[i]; if(cfg.rolls?.[i]&&cfg.mode!=='odd')subject=f(5);
 const alt=(subject+1+f(4))%5, n=nouns[subject],other=nouns[alt];
 let board=[],answer,hint,options,question,raw,subline;
 if(type==='odd'){
  answer=cfg.seed===1&&i===0&&!cfg.rolls?.[0]?6:f(9)+1;
  board=Array.from({length:9},(_,j)=>j+1===answer);
  question=tr('Find the odd '+n[0]+'!','რომელია განსხვავებული?');
  hint=tr('Pick a number from 1 to 9','აირჩიე რიცხვი 1-დან 9-მდე');
  raw=answer;answer='#'+answer;subline=tr('Look for the wink!','თვალი ჩაგიკრა!');
 }else if(type==='count'){
  answer=f(6)+2;board=sort(Array.from({length:9},(_,j)=>j<answer?subject:alt),f);
  question=tr('How many '+n[1]+'?','რამდენი '+n[2]+'ა?');
  if(ka)question=['რამდენი კატაა?','რამდენი მარწყვია?','რამდენი ვარსკვლავია?','რამდენი ფორთოხალია?','რამდენი ბაყაყია?'][subject];
  hint=tr('Count only the '+n[1],'დათვალე მხოლოდ '+n[2]);raw=answer;
  subline=tr(answer+' '+n[1],answer+' '+n[2]);
 }else if(type==='sum'){
  let a=2+f(7), minus=f(2), b=1+f(minus?a-1:9);
  answer=minus?a-b:a+b; board=[a,minus?'−':'+',b];raw=answer;options=choices(answer,f);
  question=tr('Can you solve it?','რა პასუხია?');hint=tr('Choose the correct answer','აირჩიე სწორი პასუხი');subline=board.join(' ')+' = '+answer;
 }else if(type==='big'){
  board=sort(Array.from({length:19},(_,j)=>j+1),f).slice(0,4);answer=Math.max(...board);raw=answer;
  question=tr('Which is biggest?','რომელია უდიდესი?');hint=tr('Pick the largest number','აირჩიე უდიდესი რიცხვი');subline=board.slice().sort((a,b)=>a-b).join(' < ');
 }else if(type==='next'){
  const a=f(6)+1,d=f(3)+1;
  board=Array.from({length:4},(_,j)=>a+j*d);answer=a+d*4;raw=answer;options=choices(answer,f);
  question=tr('What comes next?','რომელია შემდეგი?');hint=tr('Find the missing number','იპოვე გამოტოვებული რიცხვი');subline=tr('Add '+d+' each time','ყოველ ჯერზე დაამატე '+d);
 }else{
  const repeat=f(2);board=repeat?[subject,subject,alt,subject,subject]:[subject,alt,subject,alt,subject];
  raw=alt;options=sort([subject,alt,(subject+1+(alt===(subject+1)%5?1:0))%5],f);
  answer='ABC'[options.indexOf(alt)];question=tr('What comes next?','რა მოდის შემდეგ?');
  hint=tr('Choose A, B or C','აირჩიე A, B ან C');subline=tr(other[0][0].toUpperCase()+other[0].slice(1),other[2]);
 }
 return {type,subject,alt,question,board,hint,options,answer:String(answer),raw,subline,label:names[type][ka?1:0]};
 });
 const meta={
 title:tr(['Can you solve 3 easy puzzles in 60 seconds?','One minute, three puzzles. Can you get 3/3?','Spot it, solve it, score 3/3!','Try this 60-second brain break!'][cfg.seed%4===1?0:cfg.seed%4]+' #Shorts','3 მარტივი პაზლი 60 წამში • რამდენს ამოხსნი? #Shorts'),
 description:tr('Give yourself one minute. ','ერთი წუთი გაქვს. ')+rounds.map((r,i)=>(i+1)+'. '+r.label).join('  ')+tr('\nAll three answers appear at the end. How many did you get?\n#puzzle #quiz #shorts','\nბოლოს სამივე პასუხს ნახავ. რამდენი გამოიცანი?\n#პაზლი #ქვიზი #shorts')
 };
 return {cfg,rounds,meta,ka};
}
const ink='#201D39',milk='#FFFDF9',green='#01A568',tau=2*Math.PI;
function draw(canvas){
 const g=canvas.getContext('2d',{alpha:false}),unit=canvas.width/720;
 let ka=false,th;
 const tr=(a,b)=>pick(ka,a,b);
 function path(fn,color,stroke,w=1){
  g.beginPath();fn();if(color){g.fillStyle=color;g.fill()}if(stroke){g.lineJoin='round';g.lineCap='round';g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}
 }
 const rect=(x,y,w,h,r,c,s,l)=>path(()=>g.roundRect(x,y,w,h,r),c,s,l);
 const ellipse=(x,y,a,b,c,s,l)=>path(()=>g.ellipse(x,y,a,b,0,0,tau),c,s,l);
 const circle=(x,y,a,c,s,l)=>ellipse(x,y,a,a,c,s,l);
 function shape(data,c,s,l){path(()=>{for(const [op,...points] of data)g[op](...points)},c,s,l)}
 function label(v,x,y,size,color=ink,max=640,weight=800,edge=0){
  g.save();g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';
  g.font=weight+' '+size+'px '+(ka?'"Noto Sans Georgian", Sylfaen, "DejaVu Sans", sans-serif':'"Arial Black","DejaVu Sans",Arial,sans-serif');
  const w=g.measureText(String(v)).width;if(w>max){g.translate(x,y);g.scale(max/w,max/w);x=0;y=0}
  if(edge){g.lineWidth=edge;g.strokeStyle=ink;g.lineJoin='round';g.strokeText(v,x,y)}
  g.fillText(String(v),x,y);g.restore()
 }
 function star(x,y,r,c,n=4,ratio=.38,stroke=null,w=1){
  path(()=>{for(let i=0;i<2*n;i++){let a=Math.PI*i/n-Math.PI/2,d=i%2?r*ratio:r;g.lineTo(x+d*Math.cos(a),y+d*Math.sin(a))}g.closePath()},c,stroke,w)
 }
 function icon(k,x,y,r,wink=false){
  g.save();g.translate(x,y);g.scale(r/80,r/80);
  const brown='#42222B',dark='#292239',bw=5.3, L='lineTo',M='moveTo',Q='quadraticCurveTo',B='bezierCurveTo';
  if(k===0){
   const outline=[[M,-67,-12],[Q,-76,-85,-52,-68],[L,-24,-48],[Q,0,-53,24,-48],[L,52,-68],[Q,76,-85,67,-12],[B,94,46,47,63,0,63],[B,-47,63,-94,46,-67,-12]];
   shape(outline,'#FFAD38',brown,bw);
   g.save();g.clip();ellipse(0,17,76,41,'#FFCA54');
   ellipse(-2,63,65,41,'#FFF1C7');
   for(let j=-1;j<2;j++)ellipse(j*18,-44,5,j===0?22:14,'#DB661A');
   g.restore();
   for(let j of [-1,1]){
    g.save();g.scale(j,1);
    shape([[M,42,-40],[Q,57,-56,58,-52],[L,59,-27],[Q,55,-35,42,-40]],'#F37269');
    for(let b of [5,17])shape([[M,69,b],[L,54,b-2],[L,69,b+7]],'#ED7C1D');
    g.restore()
   }
   ellipse(-39,-28,9,4,'#FFE59B');
  }else if(k===1){
   shape([[M,-64,-11],[B,-60,-62,61,-62,64,-10],[B,66,21,26,69,0,69],[B,-26,69,-66,21,-64,-11]],'#FF516B',brown,bw);
   shape([[M,-53,-44],[Q,-39,-60,-16,-53],[Q,-20,-78,0,-72],[Q,11,-73,14,-53],[Q,39,-60,53,-44],[L,25,-33],[Q,20,-21,0,-33],[Q,-20,-21,-28,-35],[L,-53,-44]],'#61CC64',brown,4);
   for(let [a,b] of [[-45,-16],[0,-16],[45,-16],[-26,37],[0,49],[26,37]])ellipse(a,b,3,5,'#FFE77E');
   ellipse(-29,-18,8,4,'#FFACB4')
  }else if(k===2){
   star(0,0,73,brown,5,.61,brown,17);star(0,0,73,'#FFD134',5,.61,'#FFD134',7);
   ellipse(-13,-30,6,4,'#FFF599')
  }else if(k===3){
   circle(0,5,62,'#FF9D21',brown,bw);
   shape([[M,-4,-54],[Q,13,-85,44,-67],[Q,21,-42,-4,-54]],'#74CD42',brown,4);
   shape([[M,-4,-52],[L,-11,-69]],null,brown,5);ellipse(-28,-28,11,6,'#FFD36B');
   for(let a=0;a<4;a++)circle(23+9*Math.cos(a*2),38+7*Math.sin(a*2),2,'#DA6816')
  }else{
   shape([[M,-65,-16],[B,-74,-74,-18,-73,-12,-45],[Q,0,-48,12,-45],[B,18,-73,74,-74,65,-16],[B,98,12,65,60,0,60],[B,-65,60,-98,12,-65,-16]],'#89D955',brown,bw);
   ellipse(0,36,49,20,'#CEF68D');ellipse(-42,-39,8,5,'#D6FEB2');
  }
  g.translate(0,k===4?-10:3);
  for(let j of [-1,1]){
   const eye=24*j;
   ellipse(j*37,16,10,6,k===1?'#FFB0AC':'#FF8279');
   if(wink&&j>0){shape([[M,eye-11,4],[Q,eye,-11,eye+11,3]],null,dark,7)}
   else{ellipse(eye,0,7.7,10,dark);circle(eye-2.1,-3,2.4,'white')}
  }
  if(k===0){shape([[M,-12,13],[Q,-8,22,0,12],[Q,8,22,12,13]],null,dark,4.4);shape([[M,-5,7],[L,5,7],[L,0,12],[L,-5,7]],dark,dark,3)}
  else{shape([[M,-9,10],[Q,0,24,9,10]],null,dark,4.6)}
  g.restore()
 }
 function backdrop(){
  rect(0,0,720,1280,0,th[0]);
  for(let i=0;i<18;i++){
   let a=tau*i/18;
   path(()=>{g.moveTo(360,665);for(const d of [a,a+.137])g.lineTo(360+Math.cos(d)*1080,665+Math.sin(d)*1080);g.closePath()},th[1])
  }
  for(const [x,y,r] of [[55,130,21],[128,69,9],[630,130,16],[60,1010,21],[640,1190,26],[60,1230,10],[600,57,8],[32,350,10],[696,710,13]]){star(x,y,r,'#ffffffcd')}
 }
 function header(i){
  if(i<3){
   rect(241,86,238,60,30,ink);
   label((ka?'პაზლი ':'PUZZLE ')+(i+1)+' / 3',360,118,29,'white',200,900)
  }else{rect(226,86,268,60,30,ink);label(tr('SCORE CHECK','შედეგები'),360,118,29,'white',226)}
 }
 function headline(q){
  let words=q.split(' '),top,bottom;
  if(words.length>=4){let cut=Math.ceil(words.length/2);top=words.slice(0,cut).join(' ');bottom=words.slice(cut).join(' ')}
  else if(words.length>=2){top=words.slice(0,-1).join(' ');bottom=words.at(-1)}
  if(!bottom){label(q,360,254,79,ink,610);return}
  label(top,360,214,ka?64:72,ink,602,900);
  label(bottom,360,303,ka?72:87,'#FFFDF9',608,900,15);
 }
 function mark(x,y,active){
  if(!active)return;
  circle(x,y,24,green,'#fff',4);
  path(()=>{g.moveTo(x-10,y);g.lineTo(x-3,y+7);g.lineTo(x+11,y-8)},null,'white',5)
 }
 function board(q,solved,t){
  rect(58,395,604,578,51,'rgba(40,22,79,.19)');rect(58,384,604,578,51,milk,ink,6);
  if(['odd','count'].includes(q.type)){
   for(let i=0;i<9;i++){
    const x=360+(i%3-1)*188,y=674+(Math.floor(i/3)-1)*182,odd=q.type==='odd',correct=odd?q.board[i]:q.board[i]===q.subject;
    const active=solved&&correct;
    if(active)rect(x-84,y-84,168,168,35,'#C9FBE3',green,5);
    if(solved&&!correct)g.globalAlpha=.38;
    icon(odd?q.subject:q.board[i],x,y-(odd?13:0),odd?73:78,odd&&correct);
    if(odd){rect(x-24,y+48,48,34,17,active?green:th[3]);label(i+1,x,y+66,26,active?'white':ink,37)}
    g.globalAlpha=1; mark(x+59,y-60,active);
   }
  }else if(q.type==='big'){
   q.board.forEach((v,i)=>{
    const x=229+(i%2)*262,y=547+(i>>1)*248,m=solved&&q.raw===v;
    rect(x-111,y-100,222,204,36,m?'#C9FBE3':th[3],m?green:ink,5);
    label(v,x,y+6,115,m?green:ink,190);mark(x+85,y-83,m)
   })
  }else{
   if(q.type==='pattern'){
    q.board.concat(-1).forEach((a,i)=>{
     let x=197+(i%3)*163,y=505+Math.floor(i/3)*153;
     if(a===-1&&!solved){rect(x-61,y-60,122,120,24,th[3]);label('?',x,y+6,83,th[2])}
     else icon(a<0?q.raw:a,x,y,66);
    })
   }else if(q.type==='sum'){
    icon(q.subject,360,503,79,solved);
    label(q.board.join(' ')+' = '+(solved?q.answer:'?'),360,657,104,ink,516);
   }else{
    icon(q.subject,360,501,82,solved);
    q.board.concat(solved?q.answer:'?').forEach((a,i)=>{
     let x=144+i*108;
     rect(x-48,603,96,112,23,i===4?(solved?'#C9FBE3':th[3]):'#F1F1F5'); label(a,x,663,60,ink,83)
    })
   }
   q.options.forEach((v,i)=>{
    let x=360+(i-1)*178,y=840,active=solved&&v===q.raw;
    if(solved&&!active)g.globalAlpha=.4;
    rect(x-77,y-78,154,158,28,active?'#C9FBE3':th[3],active?green:ink,4);
    if(q.type==='pattern'){icon(v,x,y-14,57);label('ABC'[i],x,y+54,29)}
    else label(v,x,y+6,74);
    g.globalAlpha=1;mark(x+64,y-66,active)
   });
  }
 }
 function particles(time){
  if(time<0)return;
  for(let i=0;i<26;i++){
   const h=(time*(160+17*(i%9))+i*87)%1490-90,x=(i*317+45)%712;
   if(x>88&&x<630&&h>155&&h<1120)continue;
   g.save();g.translate(x+8*Math.sin(time*5+i),h);g.rotate(i+time*3);rect(-6,-11,12,22,3,['#FFFCEE','#FF684A',ink,'#FFE93F'][i%4]);g.restore()
  }
 }
 function footer(){
  label('G U J I',360,1204,23,ink,200,900)
 }
 function paint(video,time){
  const sec=Math.max(0,Math.min(59.999,time)),i=Math.min(3,Math.floor(sec/17)),t=sec-i*17;
  const solved=t>=13;
  ka=video.ka;th=themes[video.cfg.theme];
  g.setTransform(unit,0,0,unit,0,0);g.globalAlpha=1;backdrop();header(i);
  if(i===3){
   headline(tr('All the answers!','სწორი პასუხები'));
   video.rounds.forEach((q,j)=>{
    const y=476+j*197;
    g.save();g.translate(0,Math.pow(Math.max(0,1-(t-j*.12)/.45),3)*30);
    rect(60,y-83,600,170,34,'rgba(40,22,79,.16)');rect(60,y-90,600,170,34,milk,ink,5);
    if(['pattern','odd','count'].includes(q.type))icon(q.type==='pattern'?q.raw:q.subject,153,y-3,62,q.type==='odd');
    else{circle(150,y-3,52,th[3]);label(['sum','big'].includes(q.type)?(q.type==='sum'?q.board[1]:'>'):'?',150,y-1,66,th[2])}
    label(tr('Puzzle ','პაზლი ')+(j+1),334,y-25,33,ink,190);label(q.subline,334,y+22,25,'#635F78',215,700);
    rect(469,y-54,149,102,28,'#BEF6DA');label(q.answer,544,y+1,55,'#006A48',132,900);
    g.restore()
   });
   label(tr('Did you get 3/3?','რამდენი გამოიცანი?'),360,1064,52,ink,570);particles(t);
  }else{
   const q=video.rounds[i];headline(q.question);
   g.save();
   if(i>0&&t<.3){let scale=1-.1*Math.pow(1-t/.3,3);g.translate(360,670);g.scale(scale,scale);g.translate(-360,-670)}
   board(q,solved,t);g.restore();
   if(solved){
    g.save();g.translate(360,1060);let z=1+.075*Math.sin((t-13)*14)*Math.exp(-(t-13)*4);g.scale(z,z);
    rect(-263,-50,526,100,50,ink);
    label(tr('Answer','პასუხი')+'  '+q.answer,0,3,48,'#B3FFD8',455,900);g.restore();particles(t-13)
   }else{
    label(q.hint,360,1025,34,ink,546,800);
    rect(106,1080,508,34,17,'#FFFFFFAB',ink,4);
    const rem=Math.max(0,13-t),w=425*rem/13;
    if(w>1)rect(177,1086,w,22,Math.min(w/2,11),rem<=3?'#FA5233':ink);
    circle(129,1096,47,ink,'#FFFDF9',5);label(Math.ceil(rem),129,1100,40,'#fff',75,900)
   }
  }
  footer()
 }
 return paint
}
// An original 120 BPM instrumental, plus hand-timed ticks and answer cues.
function audio(config,rate=48000){
 const buf=new Float32Array(60*rate),seed=config.seed%4;
 function tone(when,hz,vol,len,kind=0){
  let offset=Math.round(when*rate),end=Math.min(buf.length-offset,Math.ceil(len*rate)),p=tau*hz;
  for(let j=0;j<end;j++){
   let t=j/rate,env=Math.min(1,t/.004)*Math.exp(-5*t/len),v=Math.sin(p*t);
   if(kind===1)v+=.23*Math.sin(p*2.01*t)+.07*Math.sin(p*3*t);
   if(kind===2)v=Math.sin(tau*(49*t+2.6*(1-Math.exp(-45*t))));
   buf[offset+j]+=v*vol*env
  }
 }
 const freq=m=>440*Math.pow(2,(m-69)/12);
 if(config.sound==='music'){
  const chords=[[48,55,64,67,72,76],[45,52,60,64,69,72],[41,48,60,65,69,72],[43,50,59,62,67,74]];
  for(let n=0;n<30;n++){
   const ch=chords[(n+seed)%4],t=n*2;
   tone(t,freq(ch[0]),.155,1.3,1);tone(t+1.25,freq(ch[1]),.11,.7);
   for(let a of [0,1])tone(t+a,54,.118,.24,2);
   for(let a of [.5,1.5]){tone(t+a,340,.046,.09,1);tone(t+a+.012,489,.038,.08)}
   const motif=n%2?[4,3,2,3]:[2,3,5,4];
   [.0,.375,.75,1.5].forEach((v,i)=>tone(t+v,freq(ch[motif[i]]),.077,.54,1))
  }
 }
 if(config.sound!=='off'){
  for(let j=0;j<3;j++){
   let t=j*17;
   for(let n=1;n<4;n++)tone(t+13-n,750,.115,.115,1);
   [72,76,79,84].forEach((m,k)=>tone(t+13+k*.125,freq(m),.18,.85,1))
  }
  for(let [i,m] of [67,72,76,79,84].entries())tone(51+i*.14,freq(m),.16,1.15,1);
 }
 for(let i=0;i<buf.length;i++)buf[i]*=Math.min(1,(buf.length-i)/rate*1.7);
 return buf
}
const api={build,draw,audio,themes,groups,names};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else host.Reel=api
})(typeof self!=='undefined'?self:null);
