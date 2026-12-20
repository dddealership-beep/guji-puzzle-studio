/* @Gujiai's annual puzzle book. Deterministic, no network sources or remote assets. */
(function(host){
'use strict';
const themeText=`Harbor Market|crates|boats
Mountain Rescue|ropes|tents
Moon Outpost|sensors|rovers
Glass Garden|seeds|pots
Coral Reef|shells|reefs
Midnight Bakery|loaves|trays
Silver Railway|tickets|trains
Firefly Camp|lanterns|cabins
Arctic Crossing|packs|sleds
Music Hall|drums|stages
Star Observatory|lenses|towers
City Library|books|shelves
Canal Festival|flags|barges
Desert Caravan|flasks|carts
Map Workshop|maps|desks
Hidden Museum|coins|cases
Wildlife Park|apples|baskets
Hot Air Rally|bags|balloons
Clifftop Lighthouse|lights|boats
Clockwork Factory|gears|boxes
Pine Forest|cones|trees
Winter Arena|skates|lockers
Treasure Island|pearls|chests
Candle Studio|candles|racks
River Regatta|oars|boats
Crystal Cavern|gems|bags
Robot Lab|chips|robots
Skyline Cinema|tickets|screens
Sunrise Orchard|pears|trees
Ocean Station|buoys|ships
Old Town Post|letters|vans
Hilltop Cafe|cups|tables
Rainbow Studio|brushes|easels
Ice Bridge|blocks|arches
Paper Theater|masks|seats
Cloud Airport|cases|planes
Sailing School|sails|yachts
Valley Farm|eggs|nests
Fountain Plaza|tiles|pools
Night Safari|lamps|jeeps
Copper Mine|stones|carts
Marble Palace|vases|halls
Kite Parade|kites|teams
Toy Workshop|wheels|wagons
Canyon Trail|signs|paths
Honey Farm|jars|hives
Lantern Pier|bulbs|posts
Snow Hotel|keys|rooms
Planet Garden|plants|domes
Stadium Gate|passes|gates
Puzzle Depot|pieces|bins
Northern Lights|cameras|camps
Atlas Expedition|stamps|albums`;
const themes=themeText.split('\n').map(s=>s.split('|'));
const lessons=[
 ['Spot the Outlier','Scan one row at a time. Watch for a single change.','Look at the grid before doing the arithmetic.'],
 ['Work Backwards','Start with the total and undo the last step.','Can you reverse the final move?'],
 ['Follow the Pattern','Separate what repeats from what changes.','Compare neighboring values before you decide.'],
 ['Time and Motion','Count the gaps between stops, including the last one.','An hour boundary can hide a missing minute.'],
 ['Compare the Clues','Write down one quantity before comparing the others.','Equal totals can hide very different groups.'],
 ['Build a Strategy','Break a large problem into smaller, easier parts.','Can two short calculations beat a long one?'],
 ['The Final Mix','Use all six strategies. Save a point for the final puzzle.','Try the last round without a hint.']
];
const names='Ada Ben Coco Dan Eve Finn Gia Hugo Ivy Jon Kate Leo Mia Nora Owen Pia Quinn Rosa Sam Theo Uma Vera Will Zoe'.split(' ');
const stamp=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
const fmt=t=>((Math.floor(t/60)+11)%12+1)+':'+String(t%60).padStart(2,'0');
const wrap=(v,m)=>(v%m+m)%m;
const ints=n=>Array.from({length:n},(_,i)=>i);
const sum=a=>a.reduce((x,y)=>x+y,0);
const pad=n=>String(n).padStart(2,'0');
const slots=['12:00','13:30','17:30','21:00'];
const existing=[
 'Monday Maths Warm-Up ☀️ 13 Seconds per Round #Shorts','How Sharp Are Your Eyes? 🔍 Three Tiny Challenges #Shorts','Numbers or Pictures? Try Both in 60 Seconds 🧩 #Shorts',
 'Three Number Puzzles, No Calculator 🧠 #Shorts','One of These Faces Is Different. Can You Spot It? 👀 #Shorts','A 60-Second Brain Break | Can You Score 3/3? #Shorts',
 'Can You Spot the Biggest Number Before Time Runs Out? ⚡ #Shorts','Blink and You’ll Miss the Wink 😉 | 3 Picture Puzzles #Shorts','Three Puzzles in a Minute ⏳ Which One Slowed You Down? #Shorts',
 'Christmas Eve Maths 🎄 Can You Find the Next Number? #Shorts','Who Winked? 😉 A Christmas Eve Picture Quiz #Shorts','Christmas Eve Countdown 🎄 Can You Beat 3 Timers? #Shorts',
 'A Christmas Morning Maths Challenge 🎁 Can You Go 3 for 3? #Shorts','Christmas Picture Challenge 🎄 Who Spots the Odd One First? #Shorts','Christmas Quiz 🎁 Who Gets the Perfect Score Tonight? #Shorts',
 'St Stephen’s Day Challenge ☘️ 3 Number Puzzles in 60 Seconds #Shorts','Spot It, Count It, Complete It 👀 3 Puzzles in 60 Seconds #Shorts','Can You Finish the Week With a Perfect 3/3? 🧩 #Shorts'
];
const release='club-01';
const tags=['VisualPuzzle','MentalMath','NumberPuzzle','TimePuzzle','LogicPuzzle','MathRiddle','BrainTeaser'];
const groups=[['tiles','mirror','dots','path','shape','twin'],['missing','payment','packages','middle','area','tickets'],['sequence','bounce','climb','divide','repeat','alternating'],['journey','clock','interval','speed','alarm','wait'],['ranking','scale','overlap','difference','scores','balance'],['fence','corners','stairs','coins','average','discount']];
const families=groups.flat();
const tf=Object.fromEntries(groups.flatMap((g,i)=>g.map(k=>[k,i])));
function make(){
 let state=43170229;
 const roll=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return Math.floor(state*n/4294967296)};
 const N=(a,b)=>a+roll(b-a+1);
 const pick=a=>a[roll(a.length)];
 function mix(a){const z=a.slice();for(let i=z.length-1;i>0;i--){const j=roll(i+1);[z[i],z[j]]=[z[j],z[i]]}return z}
 const unique=new Set(),titles=new Set(),videos=[],boards=new Set(),outlines=new Set();
 const line=(...items)=>({kind:'lines',items}),cards=(...items)=>({kind:'cards',items});
 function puzzle(k,theme,level){
  const [,stuff,bins]=theme;
  for(let tries=0;tries<3000;tries++){
   const x=N(3,16),y=N(2,10),z=N(1,8),a=N(12,57),b=N(2,11),c=N(2,9);
   const p=N(1,12),m=roll(60),t=60*p+m,dt=N(11,99);
   const [u,v,w]=mix(names);
   const step=N(2,12),extra=N(2,8),pair=mix(ints(19).map(i=>i+1));
   let data;
   function set(tag,q,board,answer,hint,why,proof,other,read){
    data={level,k,tag,q,board,answer:String(answer),hint,why,proof,other,read:read||why}
   }
   if(k==='tiles'||k==='mirror'){
    const vals=mix(ints(49).map(n=>n+11)).slice(0,12);
    const high=k==='tiles',ans=(high?Math.max:Math.min)(...vals);
    set(high?'Top tile':'Low tile',high?'Which tile is worth the most?':'Which tile is worth the least?',{kind:'tiles',vals,hit:vals.indexOf(ans)},ans,
    high?'Compare the tens before the ones.':'Start with the smallest tens digit.','Row '+(Math.floor(vals.indexOf(ans)/4)+1)+' contains '+ans+', the '+(high?'largest':'smallest')+' value.',vals,vals)
   }else if(k==='dots'){
    let vals=ints(18).map(()=>roll(4)),want=roll(4),n=vals.filter(v=>v===want).length;
    if(n<2)continue;
    const goal=['stars','circles','squares','triangles'][want];
    set('Shape search','How many '+goal+' can you see?',{kind:'mosaic',vals,want},n,'Count one row at a time.','The three rows contain '+[0,6,12].map(i=>vals.slice(i,i+6).filter(v=>v===want).length).join(', ')+' '+goal+'. Total '+n+'.',[want,...vals])
   }else if(k==='path'){
    let vals=ints(9).map(()=>N(1,9)),down=roll(2),ids=down?[0,4,8]:[2,4,6],a=ids.map(i=>vals[i]);
    set('Diagonal trail','Add the three gold tiles.',{kind:'tiles',cols:3,vals,ids},sum(a),'Start from the gold corner.','The path is '+a.join(' + ')+' = '+sum(a)+'.', [down,...vals],null,'Add '+a.join(', ')+'. The total is '+sum(a)+'.')
   }else if(k==='shape'){
    const vals=ints(12).map(()=>roll(4)),sign=roll(4),at=N(0,11);
    vals[at]=sign;
    const goal=['star','circle','square','triangle'][sign];
    const hit=vals.indexOf(sign);
    set('First sight','Where is the first '+goal+'?',{kind:'mosaic',vals,want:sign,first:hit},hit+1,'Read across each row from left to right.','The first '+goal+' appears in position '+(hit+1)+'.',[sign,...vals],ints(12).map(i=>i+1))
   }else if(k==='twin'){
    let vals=mix(ints(65).map(i=>i+10)).slice(0,11),dup=pick(vals);
    vals=mix([...vals,dup]);
    set('Find the twin','Which number appears twice?',{kind:'tiles',vals,ids:vals.flatMap((v,i)=>v===dup?[i]:[])},dup,'Cross off each number as you read.','Look at tiles '+vals.map((v,i)=>v===dup?i+1:null).filter(Boolean).join(' and ')+'. Both show '+dup+'.',vals,vals)
   }else if(k==='missing'){
    set('Reverse it','What belongs in the box?',line('?  ×  '+y+'  +  '+z+'  =  '+(a*y+z)),a,'Undo the addition first.','Remove '+z+' to get '+a*y+'. Divide by '+y+' to get '+a+'.',[a*y+z,z,y])
   }else if(k==='payment'){
    set('Market change','How much change is due?',line(x+' '+stuff+' at '+y+' coins each','Paid with '+(x*y+a)+' coins'),a,'Work out the full cost first.','The cost is '+x*y+' coins. Take it from '+(x*y+a)+' to leave '+a+'.',[x*y+a,x,y])
   }else if(k==='packages'){
    set('Fair shares','How many '+stuff+' per group?',line(x*y+z+' '+stuff+' in all, set aside '+z,'Share the rest across '+y+' teams.'),x,'Remove the spare items before dividing.','That leaves '+x*y+' for '+y+' groups, or '+x+' each.',[x*y+z,y,z])
   }else if(k==='middle'){
    const mid=a+b;
    set('Missing middle','The gaps are equal. What is missing?',cards(a,'?',a+2*b,a+3*b),mid,'Measure the last jump.','Each step adds '+b+'. The missing value is '+mid+'.',[a,b])
   }else if(k==='area'){
    set('Floor plan','How many tiles wide is the floor?',line('Rectangle with '+a*b+' unit tiles',a+' tiles long'),b,'Area equals length times width.',a*b+' tiles in '+a+' equal columns gives a width of '+b+'.',[a*b,a])
   }else if(k==='tickets'){
    set('Last seats','How many people are still waiting?',line(a+x*y+' people in line',x+' groups of '+y+' have entered.'),a,'How many went in altogether?',x*y+' entered. Subtract them from '+(a+x*y)+' to leave '+a+'.',[a+x*y,x,y])
   }else if(k==='sequence'){
    set('Steady steps','Which number comes next?',cards(a,a+step,a+2*step,a+3*step,'?'),a+4*step,'Check for a constant difference.','The gap is '+step+'. Add it to '+(a+3*step)+' for '+(a+4*step)+'.',[a,step])
   }else if(k==='bounce'){
    set('Two tracks','Continue the two interleaved rows.',cards(x,a+5,x+z,a+5+z,x+2*z,'?'),a+5+2*z,'Read positions two, four and six.','The second track starts at '+(a+5)+' and adds '+z+' twice. It ends at '+(a+5+2*z)+'.',[x,a+5,z])
   }else if(k==='climb'){
    const seq=[x,x+b,x+2*b+z,x+3*b+3*z];
    set('Growing gaps','What follows the fourth term?',cards(...seq,'?'),x+4*b+6*z,'Each jump grows by the same amount.','Jumps start at '+b+' and grow by '+z+'. Add '+(b+3*z)+' to get '+(x+4*b+6*z)+'.',[x,b,z])
   }else if(k==='divide'){
    set('Scale down','Apply the rule one more time.',line('Divide by '+y+', then add '+z,a*y+'   →   ?'),a+z,'Divide before you add.','Division gives '+a+'. Add '+z+' for a result of '+(a+z)+'.',[a*y,y,z])
   }else if(k==='repeat'){
    const motif=mix(ints(24)).slice(0,4).map(n=>String.fromCharCode(65+n)),pos=N(6,23);
    set('Letter loop','Which letter is in place '+pos+'?',cards(...motif),motif[(pos-1)%4],'Repeat these four letters in order.','After '+Math.floor((pos-1)/4)+' full sets, choose letter '+((pos-1)%4+1)+' in the pattern.',[pos,...motif],motif)
   }else if(k==='alternating'){
    set('Double hop','Which number completes the trail?',cards(x,x+b,x+b+c,x+2*b+c,x+2*b+2*c,'?'),x+3*b+2*c,'Repeat the first two jumps.','Add '+b+', then '+c+'. The next jump adds '+b+' to reach '+(x+3*b+2*c)+'.',[x,b,c])
   }else if(k==='journey'){
    set('Arrival','When does the ride end?',{kind:'clock',h:p,m,ride:dt},fmt(t+dt),'Count to the next hour if needed.','Start at '+fmt(t)+'. After '+dt+' minutes it is '+fmt(t+dt)+'.',[t,dt],[fmt(t+dt+5),fmt(t+dt-5),fmt(t+dt+60)])
   }else if(k==='clock'){
    set('Read the hands','What time is it?',{kind:'clock',h:p,m},fmt(t),'Each number on the dial is five minutes apart.','The short hand gives the hour. The minute hand adds '+m+' minutes.',[t],[fmt(t+5),fmt(t+60),fmt(t-5)])
   }else if(k==='interval'){
    set('Elapsed time','How many minutes pass?',line('From '+fmt(t)+' to '+fmt(t+dt),'The next stop is less than two hours away.'),dt,'Split the trip at the hour mark.','Move forward from '+fmt(t)+' to '+fmt(t+dt)+'. The gap is '+dt+' minutes.',[t,t+dt])
   }else if(k==='speed'){
    set('Conveyor','How many '+stuff+' will arrive?',line(x+' '+stuff+' every '+y+' minutes','Run for '+y*b+' minutes. Start empty.'),x*b,'Find the number of complete batches.','There are '+b+' batches of '+x+', for a total of '+x*b+'.',[x,y,y*b])
   }else if(k==='alarm'){
    set('Before dawn','When must the alarm ring?',line('Leave at '+fmt(t),'Allow '+dt+' minutes to get ready.'),fmt(t-dt+720),'Count back from departure.','Move back '+dt+' minutes from '+fmt(t)+' to '+fmt(t-dt+720)+'.',[t,dt],[fmt(t-dt+725),fmt(t-dt+715),fmt(t-dt+780)])
   }else if(k==='wait'){
    set('Time slots','Minutes from the first to the last?',line(x+' arrivals, '+y+' minutes apart','One extra delay of '+a+' minutes'),(x-1)*y+a,'One fewer gap than arrivals.','The '+(x-1)+' gaps take '+((x-1)*y)+' minutes. Add '+a+' for '+((x-1)*y+a)+'.',[x,y,a])
   }else if(k==='ranking'){
    const actors=mix([u,v,w]);
    set('Finish order','Who finished second?',line(u+' beat '+v,w+' finished after '+v,'Only these three competed.'),v,'Place the first and last finishers.',u+' leads and '+w+' trails. That puts '+v+' in the middle.',[u,v,w],actors)
   }else if(k==='scale'){
    set('Equal weights','What does one star weigh?',line(x+' stars and '+z+' grams', 'Total weight is '+(a*x+z)+' grams.'),a,'Subtract the loose weight first.','The stars weigh '+(a*x)+' together. Divide by '+x+' for '+a+' grams.',[x,a*x+z,z])
   }else if(k==='overlap'){
    set('Two teams','How many joined both teams?',line((x+z)+' on red, '+(y+z)+' on blue',(x+y+z)+' players on at least one team'),z,'Add the team lists. Who was counted twice?','The lists total '+(x+y+2*z)+'. Subtract '+(x+y+z)+' distinct players to get '+z+'.',[x+z,y+z,x+y+z])
   }else if(k==='difference'){
    set('Shared total','How many does '+v+' have?',line(u+' and '+v+' have '+(a*2+x)+' '+stuff,u+' has '+x+' more than '+v+'.'),a,'Remove the difference, then split equally.','Take away '+x+'. Half of '+(a*2)+' is '+a+', the smaller share.',[2*a+x,x])
   }else if(k==='scores'){
    const vals=pair.slice(0,4);
    set('Scoreboard','How large is the lead over second?',{kind:'bars',vals},Math.max(...vals)-Math.max(...vals.filter(n=>n!==Math.max(...vals))),'Use the two tallest bars.','The top two scores are '+vals.slice().sort((a,b)=>b-a).slice(0,2).join(' and ')+'. Subtract the second from the first.',vals)
   }else if(k==='balance'){
    set('Pair swap','What is one circle worth?',line('★  +  ★  =  '+2*a,'★  +  ●  =  '+(a+x)),x,'Use the equal pair to value a star.','A star is worth '+a+'. Remove it from '+(a+x)+' to get '+x+'.',[a*2,a+x])
   }else if(k==='fence'){
    set('The boundary','How long is the fence after the gap?',line('Rectangle of '+a+' by '+x+' meters','Leave '+z+' meters open.'),2*(a+x)-z,'Go around all four sides before removing the gap.','The perimeter is '+2*(a+x)+'. Remove '+z+' for '+(2*(a+x)-z)+' meters.',[a,x,z])
   }else if(k==='corners'){
    set('Border tiles','Count the tiles on the outside edge.',line('A grid of '+a+' rows and '+x+' columns','The border is one tile thick.'),2*(a+x)-4,'Count the corner tiles only once.','Two full rows and two shorter columns give '+2*x+' plus '+2*(a-2)+'.',[a,x])
   }else if(k==='stairs'){
    const total=x*y+z*x*(x-1)/2;
    set('Stacked rows','How many '+stuff+' altogether?',line(x+' rows, starting with '+y+' '+stuff,'Each new row adds '+z+' more.'),total,'Pair the first and last rows.','The last row holds '+(y+(x-1)*z)+'. Multiply the average row by '+x+' to get '+total+'.',[x,y,z])
   }else if(k==='coins'){
    set('Coin purse','How much is the purse worth?',line(x+' coins worth '+b+' each',a+' coins worth one each'),x*b+a,'Price the larger coins as a group.','The first coins total '+x*b+'. Add '+a+' single units to get '+(x*b+a)+'.',[x,b,a])
   }else if(k==='average'){
    const vals=[a-x,a+y,a+x-y];
    set('Find the mean','What is the average score?',cards(...vals),a,'Add all three numbers. Divide by three.','The total is '+3*a+'. Split it three ways to get '+a+'.',vals)
   }else if(k==='discount'){
    const price=10*a,rate=10*z;
    set('Sale price','How many coins do you pay?',line('Price before sale   '+price+' coins','Discount   '+rate+'%'),price-a*z,'Work out ten percent first.','Ten percent is '+a+'. Save '+(a*z)+' and pay '+(price-a*z)+' coins.',[price,rate])
   }
   if(!data)throw Error('Missing puzzle '+k);
   const key=JSON.stringify([k,...data.proof]);
   const signature=JSON.stringify([data.q,data.board.kind,data.board.items||data.proof]);
   if(unique.has(key)||boards.has(signature))continue;
   const ans=data.answer,num=Number(ans);
   const distractors=mix([...new Set((data.other||[num+1,num-1,num+2,num+3,num-2,num-3]).map(String))].filter(v=>v!==ans&&!(Number(v)<0)));
   if(distractors.length<2)continue;
   data.options=mix([ans,...distractors.slice(0,2)]);
   data.letter='ABC'[data.options.indexOf(ans)];
   delete data.other;
   data.voice=data.q;
   unique.add(key);boards.add(signature);
   return data
  }
  throw Error('Topic pool exhausted for '+k)
 }
 const captions=['Choose your answer before the reveal.','Use the halfway hint if you get stuck.','Keep a point for each correct answer.','Play along and check the reasoning after each round.','Can you explain your last answer?'];
 
 const usedOrders=new Set();
 for(let day=0;day<365;day++){
  const theme=themes[Math.floor(day/7)],lesson=day%7,[place]=theme;
  const [chapter,tip,endline]=lessons[lesson];
  const each=[17,19,16,20,18,21,22][lesson],minutes=[11,12,10,13,12,14,14][lesson];
  let order;
  do{
   const first=lesson===6?mix(families).slice(0,4):mix(groups[lesson]).slice(0,4);
   const other=mix(families.filter(k=>!first.includes(k)));
   order=[...first.slice(0,2),...other.slice(0,each-4),...first.slice(2)];
  }while(usedOrders.has(order.join('/')));
  usedOrders.add(order.join('/'));
  const leftover=mix(families.filter(k=>!order.includes(k)));
  const shorts=[[0,1],[2,3],[4,5]].map((g,j)=>{
   let a;
   do{
    a=mix([pick(groups[g[0]]),pick(groups[g[1]]),pick(leftover)]);
   }while(new Set(a).size<3||usedOrders.has(a.join('/')));
   usedOrders.add(a.join('/'));return a
  });
  const sequence=[order,...shorts];
  for(let slot=0;slot<4;slot++){
   const isShort=slot>0,seq=sequence[slot],count=seq.length,duration=isShort?60:minutes*60;
   const breaks=[0,Math.ceil(count/3),Math.ceil(count*2/3),count];
   const rounds=seq.map((k,i)=>puzzle(k,theme,i<breaks[1]?0:i<breaks[2]?1:2));
   const cues=[],say=(at,until,text)=>cues.push({at,until,text});
   if(!isShort)say(0,10,'Welcome to '+place+'. '+chapter+'. '+tip);
   let pos=isShort?0:10;
   const weights=rounds.map(r=>[.88,1,1.12][r.level]);
   for(const [i,r] of rounds.entries()){
    r.start=pos;
    pos=isShort?pos+17:10+Math.round((duration-22)*sum(weights.slice(0,i+1))/sum(weights));
    r.end=pos;r.reveal=pos-(isShort?4:10);r.hintAt=r.start+Math.floor((r.reveal-r.start)/2);
    if(!isShort){
     say(r.start,r.hintAt,r.voice);
     say(r.hintAt,r.reveal,r.hint);
     say(r.reveal,r.end,'Answer '+r.letter+'. '+r.read)
    }
   }
   if(!isShort)say(duration-12,duration,'Check your answers. '+endline+' How many did you solve out of '+count+'?');
   const index=day*4+slot,id=release+'-d'+String(day+1).padStart(3,'0')+'-'+(slot?'s'+slot:'full');
   const open=rounds[0],last=rounds.at(-1),middle=rounds[breaks[1]];
   let title=isShort?open.q+' | '+place+' • '+last.tag+' #Shorts':place+' • '+chapter+' | '+count+' Puzzles with Solutions';
   if(titles.has(title))title=open.tag+' and '+middle.tag+' | '+place+' • '+last.tag+' #Shorts';
   if(titles.has(title))title=place+' • '+open.tag+' / '+middle.tag+' / '+last.tag+' #Shorts';
   if(titles.has(title)||title.length>100)throw Error('Title conflict '+title);
   titles.add(title);
   const parts=isShort?[]:[['00:00',chapter],...breaks.slice(0,3).map((idx,j)=>[stamp(rounds[idx].start),['Warm-up','Practice','Final test'][j]+' • '+rounds[idx].tag]),[stamp(duration-12),'Answer key']];
   const desc=isShort?'Try these three rounds at '+place+'. '+open.tag+', '+middle.tag+' and '+last.tag+'. '+pick(captions)+' See the answer key at 0:51.\n\n#'+tags[tf[open.k]]+' #PuzzleChallenge #Shorts':tip+'\n\nPlay through '+count+' puzzles at '+place+'. Start with '+open.tag.toLowerCase()+', tackle '+middle.tag.toLowerCase()+' and finish with '+last.tag.toLowerCase()+'. Each solution includes a short explanation.\n\n'+parts.map(p=>p.join(' ')).join('\n')+'\n\n#'+tags[lesson]+' #PuzzleChallenge #LogicGames';
   const outline=JSON.stringify(rounds.map(q=>[q.k,q.proof]));if(outlines.has(outline))throw Error('Duplicate puzzle set');outlines.add(outline);
   const companion=isShort?videos[day*4].meta.title:'';
   const description=isShort?desc.replace('\n\n#','\n\nFor the full challenge, find “'+companion+'” on @Gujiai.\n\n#'):desc;
   videos.push({id,index,day,slot,time:slots[slot],place,chapter,tip,endline,duration,rounds,cues,breaks,meta:{title,description},cfg:{kind:'year',index,seed:state,count,minutes:isShort?1:minutes,sound:'song'+((day*3+(slot||4)-1)%6)},skin:(day+slot)%6});
  }
 }
 // Keep the published Harbor Market edition intact on December 27.
 videos.unshift(...videos.splice(-24));
 const stops=['Alaska Lights','Denver Snow Day','Boston Harbor','Chicago Lights','New York Snow','San Diego Bay','Harbor Market','Seattle Pier','Boston Wharf','Key West','Miami Beach','Tampa Bay','Long Beach','Rocky Trail','Tahoe Ridge','Aspen Pass','Zion Trail','Blue Ridge','Mt. Hood','Grand Canyon','Houston Lab','Florida Launch','Orbit Lab','Lunar Base','Rocket Lab','Space Camp','Moon Mission','Desert Garden','Palm Springs','Brooklyn Park','Rose Garden'];
 videos.forEach((v,index)=>{
  const d=v.day=Math.floor(index/4);
  v.index=v.cfg.index=index;
  v.id=release+'-d'+String(d+1).padStart(3,'0')+'-'+(v.slot?'s'+v.slot:'full');
  if(d>=31||d===6)return;
  const old=v.place,place=v.place=stops[d];
  const us=s=>s.replaceAll(old,place).replace(/\bmeters\b/g,'feet');
  for(const key of ['title','description'])v.meta[key]=us(v.meta[key]);
  v.cues.forEach(c=>c.text=us(c.text));
  v.rounds.forEach(q=>{if(q.board.kind==='lines')q.board.items=q.board.items.map(x=>us(String(x)));for(const k of ['q','why','read','hint','voice'])if(q[k])q[k]=us(q[k])});
  if(d<6&&v.slot)v.originalTitle=existing[3*d+v.slot-1];
 });
 return {items:videos,days:365,total:videos.length,rounds:unique.size,release}
}
function dateFor(start,offset){
 const t=Date.parse(start+'T12:00:00Z');
 if(!Number.isFinite(t)||new Date(t).toISOString().slice(0,10)!==start)throw Error('Invalid date');
 return new Date(t+offset*86400000).toISOString().slice(0,10)
}
function vertical(canvas){
 const g=canvas.getContext('2d',{alpha:false}),unit=canvas.width/720;
 const show=typeof module!=='undefined'&&module.exports?require('./long.js'):host.PuzzleShow;
 const board=show.draw(canvas).board;
 const ink='#111931',paper='#FFF9EB',gold='#FBCF65',mint='#67ECD1';
 function rect(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
 function label(v,x,y,size,color=ink,max=640){
  g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.font='700 '+size+'px "DejaVu Sans",Arial,sans-serif';
  let ratio=Math.min(1,max/Math.max(1,g.measureText(String(v)).width));if(ratio<1)g.font='700 '+Math.round(size*ratio)+'px "DejaVu Sans",Arial,sans-serif';
  g.fillText(String(v),x,y+size*.025)
 }
 function multiline(s,x,y,size,col,limit,lines){
  let group=[],words=s.split(' '),top=0;
  while(size>14){
   g.font='700 '+size+'px "DejaVu Sans",Arial,sans-serif';let str='';group=[];
   for(let word of words){
    const longer=(str+' '+word).trim();
    if(str&&g.measureText(longer).width>limit){group.push(str);str=word}else str=longer
   }
   if(str)group.push(str);if(group.length<=lines)break;size-=1
  }
  group.forEach((s,j)=>label(s,x,y+(j-(group.length-1)/2)*size*1.25,size,col,limit))
 }
 function drawBoard(q,past){
  const b=q.board;
  if(['mosaic','tiles','bars','clock'].includes(b.kind)){
   const wide=b.kind==='mosaic',zoom=b.kind==='clock'&&!b.ride?.77:b.kind==='tiles'?.574:b.kind==='bars'?.49:.45;
   g.save();g.translate(360,492);g.scale(zoom,zoom);g.translate(-960,-460);board(q,past,mint);g.restore()
  }else if(b.kind==='lines'){
   const n=b.items.length;
   b.items.forEach((s,i)=>multiline(s,360,485+(i-(n-1)/2)*(n===3?98:140),n===1?65:n===3?35:41,ink,561,n===3?2:2))
  }else{
   const n=b.items.length,step=570/n;
   b.items.forEach((a,i)=>{
    const x=360+step*(i-(n-1)/2);
    rect(x-step*.46,410,step*.92,150,18,a==='?'?(past?mint:gold):'#DDE4F4');
    label(a==='?'&&past?q.answer:a,x,485,58,ink,step*.79)
   })
  }
 }
 return (v,t)=>{
  const sec=Math.max(0,Math.min(59.999,t)),i=Math.floor(sec/17),s=sec%17,solved=s>=13;
  g.setTransform(unit,0,0,unit,0,0);
  const grad=g.createLinearGradient(0,0,690,1200);grad.addColorStop(0,['#334982','#15605C','#873A57','#64479B','#29567E','#70502F'][v.skin]);grad.addColorStop(1,'#0D1124');rect(0,0,720,1280,0,grad);
  label('@Gujiai',360,73,36,gold,300);
  if(i===3){
   label('Your score   __ / 3',360,195,61,paper,570);
   v.rounds.forEach((q,j)=>{
    const y=350+j*205;
    rect(54,y-85,612,181,31,paper);
    label(pad(j+1)+'   /   '+q.tag,360,y-35,31,ink,540);label(q.letter+'   ·   '+q.answer,360,y+40,56,'#006B58',526)
   });
   label('FULL EPISODE ON @Gujiai',360,929,29,gold,534);
   label(v.place,360,990,48,mint,535);label(v.chapter,360,1051,36,paper,523);return
  }
  const r=v.rounds[i];
  rect(160,115,400,58,29,ink);label((i+1)+' / 3    •    '+r.tag,360,144,26,paper,364);
  multiline(r.q,360,249,50,paper,612,2);
  rect(34,322,652,336,39,paper);drawBoard(r,solved);
  r.options.forEach((opt,n)=>{
   const x=52+n*207,yes=solved&&opt===r.answer;
   rect(x,689,192,153,23,yes?mint:'#273759');
   label('ABC'[n],x+96,729,32,yes?ink:gold);label(opt,x+96,793,51,yes?ink:paper,166)
  });
  const hot=solved?mint:gold;
  label(solved?'Answer  '+r.letter+'   ·   '+r.answer:Math.ceil(13-s)+' seconds',360,914,43,hot,545);
  rect(99,962,522,10,5,'#465171');rect(99,962,522*(solved?(17-s)/4:(13-s)/13),10,5,hot);
  multiline(solved?r.why:s>=6?r.hint:'Pick A, B or C',360,1064,33,paper,569,3);
  label(v.place,360,1185,26,'#B6C5DE',500)
 }
}
const api={make,dateFor,slots,release,groups,vertical};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else host.YearClub=api
})(typeof self!=='undefined'?self:null);
