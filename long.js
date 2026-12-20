/* One episode model for the preview, subtitles, production audio and server frames. */
(function(host){
'use strict';
const handle='@Gujiai', levels=['WARM UP','LEVEL UP','FINAL STRETCH'];
const stamp=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0');
const format=(h,m)=>((h+Math.floor(m/60)-1)%12+1)+':'+String(m%60).padStart(2,'0');
const num=n=>String(n).padStart(2,'0');
function episode(cfg){
 const {seed,count,minutes}=cfg;
 if(!Number.isInteger(seed)||seed<0||seed>4294967295||!Number.isInteger(count)||count<15||count>25||!Number.isInteger(minutes)||minutes<10||minutes>15)throw Error('Invalid episode settings');
 let s=seed>>>0;
 const rand=n=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return Math.floor(s/4294967296*n)};
 const int=(a,b)=>a+rand(b-a+1);
 function shuffle(arr){let a=arr.slice();for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
 const pick=arr=>arr[rand(arr.length)];
 const names=shuffle(['Mia','Leo','Zoe','Finn','Ava','Sam','Ben','Ella','Max','Tom','Kate','Amy']);
 const [a,b,c,d,e,f]=names;
 const list=[];
 function add(level,tag,q,board,answer,hint,why,others,voice,read){
  answer=String(answer);
  const decoys=others?others.map(String):[1,2,-1,-2,3,-3].map(n=>Number(answer)+n).filter(n=>n>=0).map(String);
  const options=shuffle([answer,...shuffle([...new Set(decoys)].filter(x=>x!==answer)).slice(0,2)]);
  if(options.length!==3)throw Error(tag+' has too few choices');
  list.push({level,tag,q,board,answer,hint,why,options,letter:'ABC'[options.indexOf(answer)],voice:voice||q,read:read||why});
 }
 const cards=(...items)=>({kind:'cards',items});
 const lines=(...items)=>({kind:'lines',items});
 let x=int(2,7),y=int(3,8),z=int(2,5);
 const mark=rand(12);
 add(0,'Eagle eye','Which tile is different?',{kind:'odd',mark,shape:rand(3)},mark+1,'Compare the tiny dots in each corner.','Tile '+(mark+1)+' has its dot in the opposite corner.',shuffle(Array.from({length:12},(_,i)=>i+1)).slice(0,4));
 add(0,'Ticket booth','How many seats are free?',lines(x+' rows of '+y+' seats',z+' seats are taken'),x*y-z,'Count the seats before removing the occupied ones.',x+' times '+y+' is '+x*y+'. Subtract '+z+' to get '+(x*y-z)+' free seats.',[x*y,x*y+z,x*y-z+1]);
 let step=int(2,6),n=int(1,10);
 add(0,'Number trail','Which number comes next?',cards(n,n+step,n+step*2,n+step*3,'?'),n+4*step,'Compare each pair of neighbors.','Each step adds '+step+'. One more jump gives '+(n+4*step)+'.');
 const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],day=rand(7),jump=int(2,6);
 add(0,'Calendar','What day will it be?',lines('Today is '+days[day],jump+' days from now'),days[(day+jump)%7],'Start counting with tomorrow.','Tomorrow is '+days[(day+1)%7]+'. After '+jump+' days it will be '+days[(day+jump)%7]+'.',days);
 const word=pick(['LEMON','MANGO','GRAPE','APPLE','PEACH','MELON','OLIVE','GUAVA']);
 let mixed=word;while(mixed===word)mixed=shuffle([...word]).join('');
 add(0,'Word mix','Unscramble this fruit.',cards(...mixed),word,'Use every letter exactly once.','The letters spell '+word.toLowerCase()+'.',['PEACH','OLIVE','APPLE','MANGO','BERRY','LEMON','GRAPE','MELON']);
 const big=int(3,8),small=int(1,big-1);
 add(0,'Shape code','What is the value of one circle?',lines('★  +  ★  =  '+2*big,'★  +  ●  =  '+(big+small)),small,'Start with the two identical stars.','Each star is '+big+'. Take '+big+' from '+(big+small)+' and you get '+small+'.');
 const balls=int(4,11);
 add(0,'Spot count','How many gold stars?',{kind:'stars',ids:shuffle(Array.from({length:18},(_,i)=>i)).slice(0,balls)},balls,'Work across one row at a time.','Count only the gold stars. There are '+balls+' in all.');
 const h=int(1,12),m=pick([5,10,15,20,25,30,35,40,45,50,55]);
 add(0,'Time check','What time does the clock show?',{kind:'clock',h,m},format(h,m),'The longer hand points to the minutes.','The long hand gives '+m+' minutes past '+h+'.',[format(h,m+5),format(h+1,m),format(h+2,m)]);
 let i=int(2,8),j=int(1,7);
 add(0,'Missing piece','Which number belongs in the box?',cards('?', '+',i,'=',i+j),j,'Try undoing the addition.','Subtract '+i+' from '+(i+j)+' to get '+j+'.');
 let birds=int(2,6),dogs=int(2,5);
 add(1,'Footprints','How many legs in total?',lines(birds+' birds on the fence',dogs+' dogs below'),birds*2+dogs*4,'Birds have two legs. Dogs have four.',birds*2+' bird legs plus '+dogs*4+' dog legs makes '+(birds*2+dogs*4)+'.',[birds*4+dogs*2,2*(birds+dogs),4*(birds+dogs),birds*2+dogs*4+2]);
 let p=int(2,5),r=int(2,5),t=int(3,7);
 add(1,'Operations','Which result is correct?',lines(t+'  +  '+p+'  ×  '+r),t+p*r,'Which operation takes priority?','Multiply '+p+' by '+r+' first. Add '+t+' to '+p*r+' for a total of '+(t+p*r)+'.',[(t+p)*r,t+p+r,t+p*r-1]);
 let base=int(2,6),delta=int(2,5);
 add(1,'Zigzag','Find the next term.',cards(base,base+delta,base+1,base+delta+1,base+2,'?'),base+delta+2,'Compare the terms in even positions.','The even positions increase by one, from '+(base+delta)+' to '+(base+delta+1)+' to '+(base+delta+2)+'.');
 add(1,'Finish line','Who came second?',lines(a+' finished before '+b,c+' finished after '+b,a+', '+b+' and '+c+' were the only runners.'),b,'Put the three runners in order.',a+' was first and '+c+' was last. '+b+' finished second.',[a,c]);
 let h2=int(1,12),m2=pick([35,40,45,50,55]),ride=pick([25,30,35,45,50]);
 add(1,'Last train','When does the train arrive?',{kind:'clock',h:h2,m:m2,ride},format(h2,m2+ride),'Count the minutes left until the next hour.','It takes '+(60-m2)+' minutes to the hour. The trip ends at '+format(h2,m2+ride)+'.',[format(h2+1,m2+ride),format(h2,m2+ride+5),format(h2,m2+ride-5)]);
 let g=int(2,3),groups=int(2,6);
 add(1,'Sharing','How many cookies does each person get?',lines(groups*g+' cookies shared by '+g+' people', 'Then each person gets '+z+' more.'),groups+z,'Split the first batch equally.','Each gets '+groups+' cookies, then another '+z+'. That makes '+(groups+z)+' each.');
 const side=int(3,8),w=int(4,10);
 add(1,'Garden fence','How long is the fence around this garden?',{kind:'garden',side,w},2*(side+w),'Every side needs a fence.','The two lengths total '+(w*2)+'. The two widths add '+(side*2)+'. You need '+2*(side+w)+' meters.',[side*w,side+w,2*(side+w)-2,2*(side+w)+2]);
 const orig=int(2,6),scale=int(2,4);
 add(1,'Balance','What does one blue square weigh?',lines(scale+' equal squares  =  '+scale+' equal stars + '+scale*orig,'One star weighs '+z),z+orig,'Split the extra weight across the squares.','Each square weighs '+orig+' more than a star. That makes '+(z+orig)+'.');
 let ab=int(3,7),ac=int(3,8);
 add(1,'Pathfinder','How many steps to the finish?',{kind:'grid',w:ab,h:ac},ab+ac,'Move only right or down. No diagonals.','Take '+ab+' steps right and '+ac+' down. That is '+(ab+ac)+' steps.',[ab+ac-1,ab+ac+1,Math.max(ab,ac)],'Move only right or down. How many steps to reach the finish?');
 let m3=int(2,4),tiles=m3*(m3+1)*(2*m3+1)/6;
 add(2,'Square hunt','How many squares of all sizes?',{kind:'squares',size:m3},tiles,'Include squares made of smaller squares.',Array.from({length:m3},(_,k)=>(m3-k)**2).join(' + ')+' = '+tiles+' squares. Count each size once.',[m3*m3,m3*m3+2,tiles-1,tiles+3],null,'From smallest to largest, count '+Array.from({length:m3},(_,k)=>(m3-k)**2).join(', then ')+'. That makes '+tiles+' squares.');
 let dog=int(2,6),chick=int(3,8),legs=dog*4+chick*2;
 add(2,'At the farm','How many rabbits are there?',lines('Only rabbits and chickens', (dog+chick)+' heads and '+legs+' legs'),dog,'Imagine every animal had only two legs.','Two legs each leaves '+(2*dog)+' extra legs. Each rabbit adds two, so there are '+dog+' rabbits.');
 let money=pick([10,20,30,40]),extra=pick([100,120,150,200]);
 add(2,'Price trap','How many cents does the pen cost?',lines('Pen and book together cost '+(2*money+extra)+' cents.', 'The book costs '+extra+' cents more than the pen.'),money,'Take away the price difference first.','Remove the extra '+extra+' cents. Split the remaining '+(money*2)+' equally. The pen costs '+money+' cents.',[money*2,money+5,money-5]);
 let v=int(2,7),da=int(2,6);
 add(2,'Growing gaps','What comes after the last number?',cards(v,v+da,v+2*da+1,v+3*da+3,v+4*da+6,'?'),v+5*da+10,'Watch how the gap changes.','The jumps grow by one. Add '+(da+4)+' to '+(v+4*da+6)+' to get '+(v+5*da+10)+'.');
 let old=int(6,12),gap=int(2,5);
 add(2,'Birthday','How old is '+d+' now?',lines(e+' is twice as old as '+d+'.','In '+gap+' years, their ages will total '+(3*old+2*gap)+'.'),old,'Both people get older during those years.','Take '+(gap*2)+' off the future total. Divide '+(old*3)+' by three. '+d+' is '+old+'.');
 let ra=int(2,7),rb=int(2,6),rc=int(1,7);
 add(2,'Hidden rule','Find the missing output.',lines('2    →    '+(ra*2+rb)+'       3    →    '+(ra*3+rb),'4    →    '+(ra*4+rb)+'       '+(rc+5)+'    →    ?'),ra*(rc+5)+rb,'Multiply by a fixed number, then add a constant.','Multiply by '+ra+' and add '+rb+'. For '+(rc+5)+', the answer is '+(ra*(rc+5)+rb)+'.');
 const L=int(2,4),S=pick([5,7,9]),mult=int(2,4);
 add(2,'Two bells','In how many minutes will both ring again?',lines('The bells ring together now.','One rings every '+L+' minutes, the other every '+S+'.'),L*S,'Look for the first shared multiple.',L+' and '+S+' have no common factor above one. The first match is '+L*S+'.',[L+S,L*S*2,L*S-L]);
 add(2,'Code lock','Which three-digit code fits?',lines('Middle digit  =  '+mult+'     •     First digit  =  twice the middle', 'Last digit  =  first digit minus '+(mult-1)),''+(mult*2)+mult+(mult+1),'Start in the middle and work outwards.','The digits are '+mult*2+', '+mult+', and '+(mult+1)+', in that order.',[''+mult+(2*mult)+(mult+1),''+mult*2+mult+(mult-1),''+mult*2+(mult+1)+mult]);
 let cats=int(1,4),foxes=int(2,6),total=cats+foxes;
 add(2,'Collection','How many people collect both?',lines((total+2)+' collect cards. '+(foxes+3)+' collect coins.', (total+5)+' people collect at least one of the two.'),foxes,'Adding the groups counts some people twice.',(total+foxes+5)+' memberships for '+(total+5)+' people means '+foxes+' collect both.');
 const duration=minutes*60,breaks=[0,Math.ceil(count/3),Math.ceil(count*2/3),count],rounds=[];
 for(let l=0;l<3;l++){
  const group=shuffle(list.filter(q=>q.level===l)).slice(0,breaks[l+1]-breaks[l]);
  if(!l){const j=group.findIndex(q=>['odd','stars','clock'].includes(q.board.kind));if(j>0)[group[0],group[j]]=[group[j],group[0]]}
  rounds.push(...group)
 }
 // Budget 10 seconds for the invitation and 12 seconds for the final key.
 const units=rounds.reduce((p,q)=>p+[.9,1,1.1][q.level],0);
 let cur=10,u=0;
 const cues=[],say=(at,until,text)=>cues.push({at,until,text});
 say(0,10,count+' puzzles. Three levels. Give yourself a point for each correct answer. Ready?');
 for(const [idx,q] of rounds.entries()){
  u+=[.9,1,1.1][q.level];
  q.start=cur;cur=10+Math.round((duration-22)*u/units);q.end=cur;
  q.reveal=cur-Math.min(10,Math.floor((cur-q.start)*.39));q.hintAt=q.start+Math.round((q.reveal-q.start)*.5);
  say(q.start,q.hintAt,q.voice);say(q.hintAt,q.reveal,q.hint);
  say(q.reveal,q.end,'Answer '+q.letter+'. '+q.read)
 }
 say(duration-12,duration,'Check your answers. Each correct letter is one point. Which puzzle took you the longest? Share your score below.');
 const chapter=[['00:00','How to play'],...breaks.slice(0,3).map((i,j)=>[stamp(rounds[i].start),['Warm-up','Level up','Final stretch'][j]]),[stamp(duration-12),'Answer key']];
 const hook=pick(['Can You Solve All '+count+' Puzzles?','How Far Can You Get in '+count+' Brain Teasers?',count+' Puzzles That Get Harder as You Go','Beat the Clock on These '+count+' Puzzles']);
 const challenges={'At the farm':'the Rabbit Riddle','Price trap':'the Price Trap','Growing gaps':'the Hidden Pattern','Square hunt':'the Square Hunt','Two bells':'the Two Bells Riddle','Birthday':'the Age Puzzle','Hidden rule':'the Missing Number','Code lock':'the Lock Code','Collection':'the Double Count'};
 const last=challenges[rounds.at(-1).tag];
 const meta={title:hook+' | Finish with '+last,
 description:rounds[0].q+' Start there, then try to solve '+last+' before the final buzzer. You have '+minutes+' minutes to play through all three levels.\n\nPick A, B or C before time runs out. Each answer comes with a short explanation. What was your score out of '+count+'?\n\n'+chapter.map(x=>x.join(' ')).join('\n')+'\n\n#BrainTeasers #PuzzleChallenge #LogicPuzzles'};
 return {cfg,duration,rounds,cues,breaks,meta,chapter};
}
function draw(canvas){
 const g=canvas.getContext('2d',{alpha:false}),unit=canvas.width/1920;
 const ink='#111931',paper='#FFF9EB',gold='#FBCF65',mint='#67ECD1',sky='#AAB6FF',cream='#E1E5F4',white='#FFFFFF';
 function rect(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
 function dot(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 function star(x,y,r,c,pts=5){g.beginPath();for(let i=0;i<pts*2;i++){let a=Math.PI*(i/pts-.5),l=i%2?r*.48:r;g.lineTo(x+l*Math.cos(a),y+l*Math.sin(a))}g.closePath();g.fillStyle=c;g.fill()}
 function line(x,y,x2,y2,w,c){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()}
 function label(v,x,y,size,color=ink,max=1730,align='center',weight=700){
  g.fillStyle=color;g.textAlign=align;g.textBaseline='middle';
  g.font=weight+' '+size+'px "DejaVu Sans",Arial,sans-serif';
  let ratio=Math.min(1,max/Math.max(1,g.measureText(String(v)).width));if(ratio<1)g.font=weight+' '+Math.round(size*ratio)+'px "DejaVu Sans",Arial,sans-serif';
  g.fillText(String(v),x,y+size*.025)
 }
 function board(q,solved,accent){
  const b=q.board,cy=460;
  if(b.kind==='tiles'||b.kind==='mosaic'){
   const cols=b.cols||(b.kind==='mosaic'?6:4),rows=b.vals.length/cols;
   const ww=Math.min(250,1420/cols),hh=345/rows;
   b.vals.forEach((v,i)=>{
    const x=960+(i%cols-(cols-1)/2)*ww,y=cy+(Math.floor(i/cols)-(rows-1)/2)*hh;
    const match=b.kind==='tiles'?(b.hit===i||b.ids?.includes(i)):(b.first!==undefined?b.first===i:v===b.want);
    const bg=solved&&match?mint:b.cols===3&&match?gold:'#E0E5F5';
    rect(x-ww*.46,y-hh*.435,ww*.92,hh*.87,18,bg);
    if(b.kind==='tiles'){
     if(b.cols!==3)label(i+1,x-ww*.35,y-26,21,'#5b6282');
     label(v,x,y,66,ink,ww*.64)
    }else{
     if(b.first!==undefined)label(i+1,x-ww*.32,y,33,'#444D6E');
     if(v===0)star(x,y,44,'#D3691D');
     if(v===1)dot(x,y,34,'#674FC4');
     if(v===2)rect(x-34,y-34,68,68,9,'#146E6C');
     if(v===3){g.fillStyle='#B6494F';g.beginPath();g.moveTo(x,y-38);g.lineTo(x+40,y+32);g.lineTo(x-40,y+32);g.fill()}
    }
   })
  }else if(b.kind==='bars'){
   b.vals.forEach((val,j)=>{
    const x=960+(j-1.5)*306,h=val*14;
    rect(x-100,610-h,200,h,7,solved&&val===Math.max(...b.vals)?'#0E8068':['#5D54AC','#C35628','#344A93','#287184'][j]);
    label(val,x,580-h,45);line(x-122,617,x+122,617,4,ink)
   })
  }else
  if(b.kind==='cards'){
   const w=Math.min(235,1520/b.items.length);
   b.items.forEach((v,i)=>{const x=960+(i-(b.items.length-1)/2)*w;
    rect(x-w*.43,345,w*.86,232,28,v==='?'?(solved?mint:gold):'#E5E6F3');
    label(v==='?'&&solved?q.answer:v,x,cy,102,ink,w*.73)
   });
  }else if(b.kind==='lines'){
   b.items.forEach((v,i)=>label(v,960,cy+(i-(b.items.length-1)/2)*101,b.items.length===1?138:78,ink,1490));
  }else if(b.kind==='odd'){
   for(let i=0;i<12;i++){
    const x=960+(i%6-2.5)*225,y=cy+(Math.floor(i/6)-.5)*183;
    const hit=i===b.mark;
    rect(x-98,y-80,196,160,29,solved&&hit?mint:'#E4E5F2');
    if(b.shape===0)star(x-15,y,59,'#7157CD',5);
    if(b.shape===1)dot(x-15,y,49,'#E56548');
    if(b.shape===2)rect(x-63,y-48,96,96,25,'#207D79');
    dot(x+61,y+(hit?32:-32),14,ink);
    label(i+1,x-15,y,41,white,72)
   }
  }else if(b.kind==='stars'){
   for(let i=0;i<18;i++){
    const x=960+(i%6-2.5)*186,y=cy+(Math.floor(i/6)-1)*120;
    const hit=b.ids.includes(i);
    dot(x,y,56,solved&&hit?'#147064':ink);
    star(x,y,46,hit?gold:solved?'#343F62':sky)
   }
  }else if(b.kind==='clock'){
   const x=b.ride?655:960;
   dot(x,cy,177,ink);dot(x,cy,168,white);
   for(let j=0;j<60;j++){const a=j*Math.PI/30;dot(x+Math.sin(a)*160,cy-Math.cos(a)*160,j%5===0?4:2.4,ink)}
   for(let j=1;j<=12;j++){let a=j*Math.PI/6;label(j,x+Math.sin(a)*136,cy-Math.cos(a)*136,32)}
   for(const [a,r,w,col] of [[(b.h+b.m/60)*Math.PI/6,73,16,ink],[b.m*Math.PI/30,108,10,'#D95233']])line(x,cy,x+Math.sin(a)*r,cy-Math.cos(a)*r,w,col);
   dot(x,cy,12,ink);
   if(b.ride){label('DEPARTURE  +  TRAVEL TIME',1260,400,34,'#535B78');label('+ '+b.ride+' minutes',1260,498,79,ink,580)}
  }else if(b.kind==='garden'){
   const k=260/Math.max(b.w,b.side),w=b.w*k,h=b.side*k;
   rect(960-w/2,cy-h/2,w,h,4,'#23695C');
   rect(968-w/2,cy-h/2+8,w-16,h-16,3,'#9ADAC7');
   label(b.w+' m',960,cy-h/2-34,44);label(b.side+' m',960+w/2+90,cy,44)
  }else{
   const grid=b.kind==='grid',w=grid?b.w:b.size,h=grid?b.h:b.size,k=305/h,x=960-w*k/2,y=cy-150;
   rect(x,y,w*k,h*k,1,'#C9D7FD');
   for(let i=0;i<=w;i++)line(x+i*k,y,x+i*k,y+h*k,5,ink);
   for(let i=0;i<=h;i++)line(x,y+i*k,x+w*k,y+i*k,5,ink);
   if(grid){
    if(solved){line(x,y,x+w*k,y,10,'#D85A27');line(x+w*k,y,x+w*k,y+h*k,10,'#D85A27')}
    label('START',x-115,y,32);label('FINISH',x+w*k+115,y+h*k,32);dot(x,y,12,'#275FC5');dot(x+w*k,y+h*k,13,'#B1441F');
    label('Right or down only',134,cy,32,ink,280,'left')
   }
  }
 }
 function paint(v,t){
  const time=Math.max(0,Math.min(v.duration-.001,t)),i=v.rounds.findIndex(q=>q.start<=time&&time<q.end),q=v.rounds[i],accent=q?[mint,sky,gold][q.level]:gold;
  g.setTransform(unit,0,0,unit,0,0);
  const grad=g.createLinearGradient(0,0,1900,1100);grad.addColorStop(0,['#1D2849','#143F42','#502941','#433361','#253B59','#453829'][v.skin||0]);grad.addColorStop(1,'#0D1124');rect(0,0,1920,1080,0,grad);
  for(const [x,y,r] of [[1790,180,22],[44,694,14],[1880,496,11],[126,923,19],[1310,84,11],[408,71,11]])star(x,y,r,accent,4);
  label(handle,82,73,51,gold,300,'left');label(v.place||'PUZZLE  CLUB',1840,72,30,cream,450,'right');
  if(time<10){
   for(let j=0;j<3;j++){
    const x=960+(j-1)*284;g.save();g.translate(x,j===1?290:317);g.rotate((j-1)*.15);
    rect(-113,-105,226,228,48,'#0C1126');rect(-113,-115,226,228,48,[mint,gold,sky][j]);
    if(j===0)star(0,0,74,ink);else label(j===1?'?':'7',0,0,153);g.restore()
   }
   label(typeof v.chapter==='string'?v.chapter:v.cfg.count+' puzzles. Three levels.',960,563,117,paper,1690);
   label(v.place?v.place+'   /   '+v.cfg.count+' puzzles':'Can you beat the clock?',960,705,85,gold);
   label(v.tip||'Pick A, B or C   •   One point per correct answer',960,870,45,cream,1560);
   rect(630,971,660,12,6,'#354467');rect(630,971,660*(time/10),12,6,mint);return
  }
  if(!q){
   label('How many did you get?',960,215,95,paper,1510);
   const rows=Math.ceil(v.rounds.length/5);
   v.rounds.forEach((r,j)=>{
    let x=960+((j%5)-2)*285,y=567+(Math.floor(j/5)-(rows-1)/2)*118;
    rect(x-127,y-49,254,98,22,'#283354');label(num(j+1),x-62,y,41,cream);label(r.letter,x+57,y,61,[mint,sky,gold][r.level])
   });
   label('YOUR SCORE     ___  /  '+v.cfg.count,960,927,57,gold);
   label(v.endline||'Which puzzle took the longest?',960,1010,38,cream);return
  }
  const done=time>=q.reveal,hint=time>=q.hintAt,left=Math.ceil(q.reveal-time);
  rect(630,38,660,68,34,'#2C385A');label(num(i+1)+' / '+v.cfg.count+'     •     '+levels[q.level],960,72,37,accent,595);
  label(q.q,960,196,78,paper,1660);
  rect(85,272,1750,390,48,'#080F22');rect(85,264,1750,390,48,paper);
  board(q,done,accent);
  q.options.forEach((ans,j)=>{
   const x=96+j*585,correct=done&&ans===q.answer;
   rect(x,695,555,132,27,correct?mint:done?'#202A44':'#303D60');
   dot(x+74,761,43,correct?ink:done?'#505A70':accent);
   label('ABC'[j],x+74,761,44,correct||done?white:ink);label(ans,x+322,761,65,correct?ink:done?'#ADB7CF':paper,367)
  });
  const col=done?mint:hint?gold:sky;
  rect(90,871,204,82,26,col);
  label(done?'SOLVED':hint?'HINT':'THINK',192,912,34,ink,170);
  label(done?q.why:hint?q.hint:q.tag+'   /   Choose A, B or C',335,912,46,paper,1290,'left');
  dot(1750,909,68,done?mint:left<=3?'#FE987C':'#364564');
  label(done?q.letter:num(left),1750,910,60,done||left<=3?ink:paper);
  rect(95,1008,1730,15,7,'#374161');
  rect(95,1008,1730*(done?(q.end-time)/(q.end-q.reveal):(q.reveal-time)/(q.reveal-q.start)),15,7,done?mint:accent)
 }
 paint.board=board;return paint
}
const api={episode,draw,stamp,handle};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else host.PuzzleShow=api;
})(typeof self!=='undefined'?self:null);
