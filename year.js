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
/* Only apply to a new, unscheduled Short after queue reconciliation. */
const dailyOffsets=[];
for(let a=1;a<6;a++)for(let b=1;b<6;b++)if(a!==b)dailyOffsets.push([a,b]);
function dailyVisuals(day){
 if(!Number.isInteger(day)||day<0)throw Error('Invalid day');
 if(day<4||day===7){const start=day%6,[a,b]=dailyOffsets[Math.floor(day/6)%20];return [start,(start+a)%6,(start+b)%6]}
 // New approved art directions first; keep original six in rotation. Shift the order
 // after each six-day block so consecutive days and weekly patterns differ.
 const d=day-4-(day>7?1:0),cycle=Math.floor(d/6),offset=d%6;
 const order=[6,7,8,9,10,11,12,13,14,15,16,17,0,1,2,3,4,5];
 return [0,1,2].map(j=>order[(offset*3+j+cycle*5)%18])
}
function prepareFutureShort(video){
 if(!video||![1,2,3].includes(video.slot)||!Number.isInteger(video.day)||video.day<0)throw Error('FutureShort requires an identified Short slot and day');
 const d=video.day,slot=video.slot,level=slot-1;
 const labels=['Very easy','Medium','Hard'];
 const visualSkin=dailyVisuals(d)[slot-1];
 const q=(tag,prompt,items,answer,why,hint,kind='lines')=>({tag,q:prompt,board:{kind,items},answer:String(answer),why,hint});
 const eq=(tag,a,op,b,answer,why)=>q(tag,'What is the answer?',[a+' '+op+' '+b+' = ?'],answer,why,'Work out the operation.');
 let tasks;
 if(level===0){
  const a=1+d%9,b=1+Math.floor(d/9)%9,x=8+d%9,y=1+Math.floor(d/9)%7,m=2+d%8,n=2+Math.floor(d/8)%8;
  tasks=[eq('Easy addition',a,'+',b,a+b,a+' + '+b+' = '+(a+b)),eq('Easy subtraction',x,'−',y,x-y,x+' − '+y+' = '+(x-y)),eq('Easy multiplication',m,'×',n,m*n,m+' × '+n+' = '+m*n)]
 }else if(level===1){
  const a=21+d%40,b=12+d*7%29,x=60+d%31,y=15+d*5%30,m=11+d%30,n=3+d%7;
  tasks=[eq('Two-digit addition',a,'+',b,a+b,'Add the tens, then the ones. '+(a+b)+'.'),eq('Two-digit subtraction',x,'−',y,x-y,'Subtract the tens, then the ones. '+(x-y)+'.'),eq('Multiplication',m,'×',n,m*n,m+' groups of '+n+' = '+m*n+'.')]
 }else{
  const a=3+d%12,b=2+Math.floor(d/3)%8,c=2+d*5%9,x=3+d%15,m=3+d%7,n=2+Math.floor(d/5)%6;
  const z=4+d%9,step=2+Math.floor(d/9)%7,inc=1+d%5;
  tasks=[
   q('Order of operations','Solve without a calculator',[a+' + '+b+' × '+c+' = ?'],a+b*c,'Multiply first: '+b+' × '+c+' = '+b*c+'. Then add '+a+'.','Multiplication comes first.'),
   q('Missing number','Which number replaces the question mark?',['? × '+m+' + '+n+' = '+(x*m+n)],x,'Subtract '+n+', then divide by '+m+'. Answer '+x+'.','Undo the addition first.'),
   q('Growing gaps','Find the next number',[z,z+step,z+2*step+inc,z+3*step+3*inc,'?'],z+4*step+6*inc,'The differences grow by '+inc+' each time; next add '+(step+3*inc)+'.','Look at the gaps.','cards')
  ]
 }
 // The extended season starts with new arithmetic ranges and new division/missing-number formats.
 if(d>=31){
  const k=d-31;
  if(level===0){
   const a=10+k%11,b=1+Math.floor(k/11),x=18+Math.floor(k/9),y=1+k%9,m=2+k%10,n=2+Math.floor(k/10);
   tasks=[eq('Easy addition',a,'+',b,a+b,a+' + '+b+' = '+(a+b)),eq('Easy subtraction',x,'−',y,x-y,x+' − '+y+' = '+(x-y)),eq('Easy division',m*n,'÷',m,n,m+' × '+n+' = '+m*n)]
  }else if(level===1){
   const a=101+k,b=12+k%29,x=120+k,y=20+k%19,m=25+k,n=12+k%25;
   tasks=[eq('Three-digit addition',a,'+',b,a+b,'Add in parts. '+a+' plus '+b+' equals '+(a+b)+'.'),eq('Three-digit subtraction',x,'−',y,x-y,'Subtract '+y+' from '+x+'. Answer '+(x-y)+'.'),q('Missing addend','Which number replaces the question mark?',['? + '+n+' = '+(m+n)],m,'Subtract '+n+' from '+(m+n)+'. Answer '+m+'.','Work backwards.')]
  }else{
   const a=20+k,b=2+k%8,c=3+k%8,x=20+k,m=3+k%7,n=2+k%6,z=20+k,step=4+k%8,inc=1+k%5;
   tasks=[q('Order of operations','Solve without a calculator',[a+' + '+b+' × '+c+' = ?'],a+b*c,'Multiply first: '+b+' × '+c+' = '+b*c+'. Then add '+a+'.','Multiplication comes first.'),q('Missing number','Which number replaces the question mark?',['? × '+m+' + '+n+' = '+(x*m+n)],x,'Subtract '+n+', then divide by '+m+'. Answer '+x+'.','Undo the addition first.'),q('Growing gaps','Find the next number',[z,z+step,z+2*step+inc,z+3*step+3*inc,'?'],z+4*step+6*inc,'The differences grow by '+inc+' each time; next add '+(step+3*inc)+'.','Look at the gaps.','cards')]
  }
 }
 // Rotate the set within each difficulty, without changing its level.
 const order=d%3;tasks=tasks.slice(order).concat(tasks.slice(0,order));
 // Match the approved fruit and pyramid examples with distinct, solvable
 // puzzle structures, without lowering the approved slot difficulty.
 if(visualSkin===10){
  const a=level===0?1+d%9:2+d+(level*5),b=level===0?1+Math.floor(d/9)%9:3+Math.floor(d/9)+slot,m=level===0?1:level===1?2:3,n=level===0?1:level===1?3:2;
  const ans=a*m+b*n;
  const aLine='2 apples = '+(2*a),bLine='2 pears = '+(2*b),ask=m+' apple'+(m===1?'':'s')+' + '+n+' pear'+(n===1?'':'s')+' = ?';
  tasks[0]=q('Fruit values','Find the value of the fruit.',[aLine,bLine,ask],ans,'Apple = '+a+', pear = '+b+'. Total '+ans+'.','Divide each pair by 2.','fruit');
  tasks[0].board.fruit={a,b,m,n};
 }else if(visualSkin===17){
  const a=level===0?1+d%9:(level===1?10:21)+d,b=level===0?1+Math.floor(d/9)%9:(level===1?6:11)+d%11,c=level===0?1+Math.floor(d/81): (level===1?8:13)+Math.floor(d/8);
  const upper=a+b+c+b;
  // Missing top is obtained by adding adjacent values. The large-base hard
  // numbers keep the third daily slot an arithmetic challenge.
  tasks[0]=q('Number pyramid','Add neighbors to find the top.',[a,b,c,a+b,b+c,'?'],upper, (a+b)+' + '+(b+c)+' = '+upper+'.',level===2?'Build both middle blocks first.':'Add the two blocks below.','pyramid');
 }
 const rounds=tasks.map((r,i)=>{
  const answer=Number(r.answer),distance=level===0?1:level===1?2:3;
  const distractors=[answer+distance,answer+distance*2,answer-distance].filter(x=>x>=0&&x!==answer);
  const position=(d+slot+i)%3,options=distractors.slice(0,2).map(String);
  options.splice(position,0,r.answer);
  return {...r,k:'future-arithmetic',level,options,letter:'ABC'[position],start:i*17,reveal:i*17+13,end:(i+1)*17,hintAt:i*17+6,voice:r.q,read:r.why}
 });
 const place=video.place||'Daily Challenge',date=d+1;
 const hooks=[['Easy Math: Can You Get 3/3?','Quick Math Challenge','Three Easy Questions','Your 13-Second Math Test','Easy Mental Math','Can You Solve All 3?'],['Can You Do It in Your Head?','Mental Math: Beat the Timer','Three Mental Math Challenges','No Calculator Math Quiz','Can You Score 3/3?','Medium Math: 13 Seconds'],['Can You Solve This Without a Calculator?','Hard Math: Beat the Timer','Think Before You Answer','Three Tough Number Puzzles','Order of Operations Challenge','Hard Brain Teaser: Can You Get 3/3?']];
 const first=rounds[0].board;
 const hook=first.kind==='fruit'?'Fruit Math: '+first.items.slice(0,2).join(', '):first.kind==='pyramid'?'Number Pyramid: '+first.items.slice(0,3).join(', '):first.items.join(', ');
 const title=hook+' | '+hooks[level][(d+slot)%6]+' #Shorts';
 const topicTags=level===0?['easy math','addition','subtraction',d>=31?'division':'multiplication','basic arithmetic']:level===1?(d>=31?['three digit addition','three digit subtraction','missing number puzzle','mental arithmetic']:['two digit addition','two digit subtraction','multiplication challenge','mental arithmetic']):['order of operations','missing number puzzle','number sequence','PEMDAS','hard math challenge'];
 const tags=['math puzzle','mental math','brain teaser','math challenge','puzzle shorts','gujiai',...topicTags,...(first.kind==='fruit'?['fruit math puzzle']:first.kind==='pyramid'?['number pyramid']:[])];
 const hash=level===0?'#EasyMath #MentalMath':level===1?'#MentalMath #MathChallenge':'#BrainTeaser #NumberPuzzle';
 const endings=['Comment your score out of 3.','Which round made you think the longest?','Challenge a friend to beat your score.','Try all three before checking the solutions.','Were you able to get all three right?','Share your score below without spoiling the answers.'];
 const prompts=['Three quick arithmetic puzzles to sharpen your mental math.',d>=31?'Give your brain a short workout with mental arithmetic and a missing number.':'Give your brain a short workout with two-digit arithmetic.','Put your number skills to the test with multi-step equations and a sequence.'];
 const description='Can you solve '+hook+' before the timer runs out? '+prompts[level]+' Each round gives you 13 seconds, then shows the correct answer and the reasoning. Rounds today: '+rounds.map(r=>r.tag.toLowerCase()).join(', ')+'. '+endings[(d+slot)%endings.length]+'\n\n'+hash+' #MathPuzzle #Shorts';
 return {...video,rounds,cues:[],duration:60,meta:{title,description,tags},cfg:{...video.cfg,visualDesign:'varied-v1',visualSkin,visualRotateRounds:false,difficulty:labels[level]},skin:visualSkin}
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
 // Varied short preset: opt-in. The old renderer and all calendar data remain intact.
 const variedSkins=[
  {name:'CHALKBOARD',bg:'#132b27',fg:'#fff9e6',accent:'#e9cf75',card:'#f0e9ce',dark:'#17362f',style:'row'},
  {name:'GAME SHOW',bg:'#2b145d',fg:'#fff8ff',accent:'#ffcf52',card:'#fff5d5',dark:'#301654',style:'rail'},
  {name:'NUMBER LAB',bg:'#edf5fa',fg:'#142a46',accent:'#167a9c',card:'#ffffff',dark:'#173354',style:'split'},
  {name:'ARCADE',bg:'#0a152a',fg:'#e5f7ff',accent:'#5df4d0',card:'#ddfcf8',dark:'#0a2033',style:'tiles'},
  {name:'QUIZ TICKET',bg:'#e9dcc8',fg:'#382b21',accent:'#a64b34',card:'#fff9ec',dark:'#382b21',style:'ticket'},
  {name:'SPEED ROUND',bg:'#6e244a',fg:'#fff8ec',accent:'#ffc8a3',card:'#fff3df',dark:'#462139',style:'stack'}
 ];
 // Twelve separately approved visual identities. The actual question, options, timer,
 // difficulty and answer are still supplied by the existing verified catalog.
 const conceptSkins=[
  ['SWISS EDITORIAL','#f2efe8','#151616','#e73d33','#ffffff','THINK FAST.'],
  ['3D TOY BLOCKS','#a6dcff','#163963','#f5bd38','#ffffff','LET’S PLAY!'],
  ['DETECTIVE FILE','#e2d4b8','#48382e','#b34a3b','#f8f2de','THE MISSING NUMBER'],
  ['SPACE EXPEDITION','#10132e','#e8efff','#bca4ee','#172040','ORBIT THE ANSWER'],
  ['FRUIT MARKET','#ffe7ad','#315a38','#c94842','#fff8dd','FRUIT MATH'],
  ['SPORTS SCOREBOARD','#251a1b','#f6e5c4','#f59246','#303438','FINAL SHOT'],
  ['STAINED GLASS','#162832','#fff6df','#e4b760','#142731','FIND THE PATTERN'],
  ['UNDERWATER','#104e70','#e6fdfb','#a1e5eb','#124a69','DIVE IN'],
  ['METRO LINE','#f7f7f1','#24313b','#275e9a','#ffffff','NEXT STOP?'],
  ['GRAND ART DECO','#682f3e','#f6e5cf','#c69970','#f3e1c4','THE GRAND RIDDLE'],
  ['ZEN INK','#eee4cf','#233a35','#b14335','#f3ead7','ONE MINDFUL PUZZLE'],
  ['CUT-PAPER PYRAMID','#ffcfaa','#573a44','#9b4f78','#fcf0dc','CLIMB THE PYRAMID']
 ];
 function concept(v,sec,i,s,solved,index){
  const [name,bg,fg,ac,card,headline]=conceptSkins[index],r=v.rounds[Math.min(i,2)],green='#66e4ba';
  const dark=[0,1,2,4,8,10,11].includes(index),panelInk=[3,5,6,7].includes(index)?fg:index===9?'#682f3e':fg;
  const titleY=245, cx=334, eqText=r.board.items.map(String).join(r.board.kind==='cards'?'  •  ':' ');
  const simple=r.board.kind==='lines'&&eqText.match(/^\s*(\d+)\s*([+−–×÷*\-])\s*(\d+)\s*=\s*\?\s*$/);
  const items=r.board.items.map(String),a=simple?.[1],op=simple?.[2],b=simple?.[3];
  function circle(x,y,rad,c,stroke,width=3){g.beginPath();g.arc(x,y,rad,0,Math.PI*2);g.fillStyle=c;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}}
  function polygon(ps,c,stroke,width=2){g.beginPath();ps.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=c;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}}
  function line(ps,c,w=3){g.beginPath();ps.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=c;g.lineWidth=w;g.stroke()}
  function arc(x,y,rx,ry,c,w=3){g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
  function type(text,x,y,size,c,max=550,face='serif',weight=700){
   g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;
   g.font=weight+' '+size+'px '+face;
   const width=g.measureText(String(text)).width;if(width>max)g.font=weight+' '+Math.floor(size*max/width)+'px '+face;
   g.fillText(String(text),x,y)
  }
  function grad(c1,c2){const gr=g.createLinearGradient(0,0,0,1280);gr.addColorStop(0,c1);gr.addColorStop(1,c2);rect(0,0,720,1280,0,gr)}
  const answer=solved?r.answer:'?';
  function formula(x,y,color,size=76,max=550){if(simple){label(a+' '+op+' '+b,x,y,size,color,max);label('= '+answer,x,y+105,size*.86,color,max)}else if(r.board.kind==='cards'){const n=items.length,step=520/n;items.forEach((value,j)=>{let xx=x+(j-(n-1)/2)*step;rect(xx-step*.44,y-48,step*.88,96,12,value==='?'?ac:card);label(value==='?'&&solved?answer:value,xx,y,46,value==='?'?'#18222b':panelInk,step*.82)})}else{multiline(solved?eqText.replace('?',answer):eqText,x,y+20,size*.78,color,max,3)}}
  // Distinct motifs and geometry, not simply palette swaps.
  rect(0,0,720,1280,0,bg);
  switch(index){
   case 0:
    rect(38,151,572,8,0,ac);rect(38,997,572,5,0,fg);break;
   case 1:
    grad('#91d7ff','#effbff');circle(585,338,140,'#d7f0ff');circle(75,1050,175,'#c8edff');break;
   case 2:
    for(let j=0;j<90;j++){const x=(j*137+17)%720,y=(j*317+54)%1280;rect(x,y,2,3,0,'#cbbca1')}
    rect(34,150,590,810,7,card);line([[48,319],[609,319]],'#a8977b');line([[48,690],[609,690]],'#a8977b');break;
   case 3:
    grad('#090b22','#25264c');for(let j=0;j<100;j++){let x=(j*127+13)%720,y=(j*233+27)%1280;circle(x,y,j%7===0?2.3:1.2,j%3===0?'#bbc8e8':'#53608b')}
    [164,144,122,102].forEach((radius,j)=>circle(540,277,radius,['#2d305b','#3a3b71','#6557a0','#8576bf'][j]));
    arc(540,287,194,61,'#bfabea',4);break;
   case 4:
    for(let j=0;j<10;j++){rect(j*80,159,40,28,0,ac);rect(j*80+40,159,40,28,0,'#fff5d5')}
    rect(30,320,600,350,18,card);break;
   case 5:
    for(let y=0;y<1280;y+=55)rect(0,y,720,48,0,(y/55)%2?'#281e20':'#251a1b');
    circle(330,1034,74,'#e1853d','#38261d',5);line([[256,1034],[404,1034]],'#38261d',5);arc(330,1034,37,74,'#38261d',5);break;
   case 6:
    polygon([[0,0],[720,0],[490,430],[0,526]],'#2e7775',bg,13);polygon([[0,526],[490,430],[720,660],[0,1060]],'#e4b760',bg,13);polygon([[0,1060],[720,660],[720,1280],[315,1280]],'#b84958',bg,13);polygon([[0,1060],[315,1280],[0,1280]],'#355580',bg,13);break;
   case 7:
    grad('#279cae','#063d61');for(let j=0;j<4;j++)polygon([[j*190,0],[j*190+35,0],[j*190+180,520],[j*190+118,520]],'#59bfc7');
    for(let j=0;j<35;j++)arc((j*197+19)%720,90+(j*279)%1140,3+j%9,3+j%9,'#94dadd',1.5);
    for(let x of [38,83,590,640])line([[x,1280],[x-12,1180],[x+10,1100],[x-8,1032]],'#33787a',12);break;
   case 8:
    rect(35,155,580,6,0,ac);break;
   case 9:
    for(let k=0;k<8;k++)line([[0,210+k*41],[360,20+k*41],[720,210+k*41]],ac,2);
    rect(36,155,582,810,4,card);g.strokeStyle=ac;g.lineWidth=6;g.strokeRect(43,162,568,796);
    for(let x of [62,592])for(let y of [187,935]){circle(x,y,10,'#682f3e');circle(x,y,4,ac)}
    break;
   case 10:
    circle(489,255,124,'#bd493c');polygon([[0,415],[160,248],[276,388],[428,228],[720,442],[720,540],[0,540]],'#929d97');
    polygon([[0,505],[195,372],[375,489],[560,370],[720,490],[720,650],[0,650]],'#5d746e');break;
   case 11:
    grad('#ffbc8f','#ffd9b6');polygon([[0,638],[167,470],[330,630],[510,430],[720,650],[720,1280],[0,1280]],'#e69583');
    polygon([[0,849],[210,651],[442,805],[580,600],[720,765],[720,1280],[0,1280]],'#984e76');
    polygon([[0,1010],[201,850],[420,990],[590,780],[720,900],[720,1280],[0,1280]],'#563b68');break
  }
  const headerFG=index===9?fg:index===6?'#fff':fg;
  label('@Gujiai',cx,51,28,headerFG,325);
  label(name,cx,89,26,headerFG,565);
  const status=solved?'ANSWER '+r.letter+' · '+r.answer:Math.ceil(13-s)+' SEC  /  '+(i+1)+' OF 3';
  // Distinct circular clock marker plus prominent clear answer above the puzzle.
  const hot=solved?green:ac,stColor=solved?'#123d35':[0,2,4,5,8,10,11].includes(index)?'#fff':'#142537';
  const stFill=solved?green:ac;
  if(i===3){
   rect(45,180,580,708,index===9?4:24,card);
   label('SCORE CHECK',cx,239,49,panelInk,530);
   v.rounds.forEach((q,j)=>{let yy=385+j*174;line([[85,yy+71],[583,yy+71]],ac,2);label((j+1)+' · '+q.tag,cx,yy-44,24,panelInk,500);label(q.letter+' · '+q.answer,cx,yy+19,64,panelInk,485)});
   label('How many did you solve?',cx,847,32,panelInk,525);return
  }
  rect(86,109,496,65,21,stFill);
  label(status,cx,141,34,stColor,470);
  const styleTitle=[2,4,9,10].includes(index);
  const onPanel=index===9?'#682f3e':fg;
  type(headline,cx,titleY,index===2||index===11?44:52,onPanel,570,styleTitle?'Georgia, DejaVu Serif, serif':'Arial, DejaVu Sans, sans-serif');
  multiline(r.q,cx,302,29,index===3?'#e4e9ff':index===10?'#203b36':onPanel,568,2);
  if(index===0){
   if(simple){label(a,155,446,150,fg,210);label(op,333,446,74,ac,120);label(b,510,446,145,fg,220);line([[57,541],[610,541]],fg,6);label('= '+answer,cx,602,78,ac,530)}
   else formula(cx,458,fg,86,540);
  }else if(index===1){
   if(simple){[a,b].forEach((val,j)=>{let x=j?379:67,c=j?'#ff7a66':'#ffcf4b';rect(x+9,370+16,220,171,31,j?'#c74d40':'#d39820');rect(x,370,220,171,31,c);g.strokeStyle='#fff9';g.lineWidth=4;g.strokeRect(x+14,384,192,140);label(val,x+110,455,90,fg,190)});label(op,cx,455,59,fg,78);rect(235,575,201,83,22,'#67cdbc');label(answer,cx,617,65,fg,190)}
   else{rect(56,354,560,311,32,'#d4f0ff');formula(cx,468,fg,70)}
  }else if(index===2){
   type('CASE FILE  ·  '+(i+1),cx,362,26,ac,530,'monospace');
   if(simple){type(a+' '+op+' '+b,cx,455,76,fg,535,'Georgia, DejaVu Serif, serif');type('= '+answer,cx,570,65,ac,530,'Georgia, DejaVu Serif, serif')}
   else formula(cx,464,fg,65);
   rect(82,623,224,45,6,ac);label(solved?'SOLVED':'UNSOLVED',194,645,23,'#fffdf5',205);
  }else if(index===3){
   rect(52,347,569,319,38,'#121935');g.strokeStyle='#8098ca';g.lineWidth=3;g.strokeRect(68,362,537,289);
   label('MISSION EQUATION',cx,393,22,'#a7bde6',490);formula(cx,475,fg,78);
  }else if(index===4){
   function apple(x,y){circle(x-12,y,31,'#d34a3c');circle(x+11,y,31,'#e75647');line([[x,y-28],[x+5,y-50]],'#65452c',4);g.fillStyle='#438046';g.beginPath();g.ellipse(x+19,y-40,19,9,-.35,0,Math.PI*2);g.fill()}
   if(r.board.kind==='fruit'){
    const {a,b,m,n}=r.board.fruit;
    function pear(x,y){circle(x,y+5,23,'#99a93d');circle(x,y-15,17,'#b3c453');line([[x,y-30],[x+3,y-43]],'#78532f',4)}
    for(let j=0;j<3;j++)rect(57,345+j*103,556,86,13,'#fff8dd');
    g.save();g.translate(101,388);g.scale(.68,.68);apple(0,0);g.restore();label('× 2 = '+(a*2),360,388,49,fg,465);
    pear(101,491);label('× 2 = '+(b*2),360,491,49,fg,465);
    g.save();g.translate(91,594);g.scale(.55,.55);apple(0,0);g.restore();
    label('× '+m,159,594,31,fg,94);label('+',230,594,38,fg,75);pear(286,594);label('× '+n,351,594,31,fg,94);label('= '+answer,497,594,47,ac,187);
   }else if(simple){apple(100,409);apple(565,409);label(a,188,410,73,fg,125);label(op,cx,410,52,ac,105);label(b,480,410,73,fg,125);line([[64,473],[604,473]],'#d9ba84',3);rect(151,503,366,119,17,'#f2dfb6');label('= '+answer,cx,562,71,ac,350)}
   else{apple(103,377);apple(566,377);formula(cx,485,fg,64)}
  }else if(index===5){
   rect(46,345,577,320,4,'#16191a');g.strokeStyle=ac;g.lineWidth=5;g.strokeRect(48,347,573,316);
   if(simple){type('HOME',158,390,23,fg,160,'monospace');type('AWAY',510,390,23,fg,160,'monospace');type(a,158,469,95,ac,192,'monospace');type(op,cx,469,55,fg,110,'monospace');type(b,510,469,95,ac,192,'monospace');rect(92,555,484,76,3,'#303438');type('ANSWER = '+answer,cx,593,42,fg,465,'monospace')}
   else formula(cx,463,ac,73);
  }else if(index===6){
   rect(51,345,567,316,22,'#142731');g.strokeStyle='#fff6df';g.lineWidth=3;g.strokeRect(63,359,543,288);
   if(simple){[a,op,b].forEach((val,j)=>{const xx=150+j*183;polygon([[xx,395],[xx+70,435],[xx+70,505],[xx,546],[xx-70,505],[xx-70,435]],['#64b4ac','#e9bf68','#da6974'][j]);label(val,xx,470,60,'#142731',126)});label('= '+answer,cx,602,67,fg,520)}
   else if(r.board.kind==='cards'){let n=items.length,step=530/n;items.forEach((val,j)=>{let x=cx+(j-(n-1)/2)*step;polygon([[x,415],[x+step*.45,448],[x+step*.45,500],[x,533],[x-step*.45,500],[x-step*.45,448]],['#64b4ac','#e9bf68','#da6974','#8cb3d3'][j%4]);label(val==='?'&&solved?answer:val,x,472,45,'#142731',step*.8)});label('WHAT COMES NEXT?',cx,594,31,fg,535)}
   else formula(cx,465,fg,75);
  }else if(index===7){
   rect(56,345,559,329,38,card);
   if(simple){circle(173,437,85,'#1b748d',ac,4);circle(494,437,85,'#1b748d',ac,4);label(a,173,437,70,fg,153);label(op,cx,437,64,fg,100);label(b,494,437,70,fg,153);circle(cx,589,68,'#124060',ac,3);label(answer,cx,589,59,fg,124)}
   else formula(cx,478,fg,73);
  }else if(index===8){
   if(simple){line([[130,398],[130,505],[534,505],[534,398]],ac,17);line([[130,398],[130,505],[534,505],[534,398]],'#fff',3);circle(130,398,62,'#fff',ac,7);circle(534,398,62,'#fff',ac,7);label(a,130,398,56,fg,108);label(b,534,398,56,fg,108);label(op,cx,505,52,ac,100);circle(cx,608,55,'#fff',ac,7);label(answer,cx,608,55,fg,100)}
   else if(r.board.kind==='cards'){let n=items.length,step=520/n,pts=items.map((_,j)=>[cx+(j-(n-1)/2)*step,j%2?513:405]);line(pts,ac,14);pts.forEach(([x,y],j)=>{circle(x,y,step*.4,'#fff',ac,5);label(items[j]==='?'&&solved?answer:items[j],x,y,45,fg,step*.7)});label('NEXT STATION?',cx,620,27,ac)}
   else{line([[73,404],[73,612],[600,612]],ac,10);formula(cx,467,fg,74)}
  }else if(index===9){
   line([[85,351],[584,351]],ac,3);
   if(simple){type(a+' '+op+' '+b,cx,456,89,'#3e2e33',535,'Georgia, DejaVu Serif, serif');type('= '+answer,cx,566,74,'#682f3e',530,'Georgia, DejaVu Serif, serif')}
   else formula(cx,468,'#682f3e',76);
   line([[85,653],[584,653]],ac,3);
  }else if(index===10){
   rect(52,356,565,318,5,card);
   if(simple){type(a+' '+op+' '+b,cx,456,85,fg,535,'Georgia, DejaVu Serif, serif');type('= '+answer,cx,566,69,ac,530,'Georgia, DejaVu Serif, serif')}
   else formula(cx,468,fg,73);
  }else if(index===11){
   function tile(x,y,z,w=126){polygon([[x-w/2+7,y-50+9],[x+w/2+7,y-50+9],[x+w/2-3,y+50+9],[x-w/2+17,y+50+9]],'#4b3b56');polygon([[x-w/2,y-50],[x+w/2,y-50],[x+w/2-10,y+50],[x-w/2+10,y+50]],card);label(z,x,y,55,fg,w-18)}
   if(r.board.kind==='pyramid'){tile(cx,389,answer,148);tile(246,507,r.level===2&&!solved?'…':items[3],153);tile(422,507,r.level===2&&!solved?'…':items[4],153);tile(158,626,items[0],153);tile(334,626,items[1],153);tile(510,626,items[2],153)}else if(simple){tile(cx,403,answer,178);tile(173,568,a,175);tile(495,568,b,175);label(op,cx,568,67,'#fff4dc',105);line([[173,503],[284,453]],'#735071',3);line([[495,503],[384,453]],'#735071',3)}
   else if(r.board.kind==='cards'){let n=items.length,step=520/n;items.forEach((val,j)=>tile(cx+(j-(n-1)/2)*step,450+(j%2)*77,val==='?'&&solved?answer:val,step*.88));label('NEXT NUMBER?',cx,635,30,'#fff3dc',535)}
   else{rect(55,354,560,312,17,card);formula(cx,466,fg,70)}
  }
  // Existing choices and hints remain fully legible above the mobile title overlay.
  const optCard=index===5?'#303438':index===3?'#172040':index===6?'#142731':index===7?'#104362':card;
  const optInk=[3,5,6,7].includes(index)?fg:panelInk;
  r.options.forEach((o,j)=>{let x=54+j*185,yes=solved&&o===r.answer;rect(x,711,172,111,[0,2,5,8,9,10].includes(index)?6:24,yes?green:optCard);label('ABC'[j],x+86,740,23,yes?'#123d35':optInk,150);label(o,x+86,785,40,yes?'#123d35':optInk,150)});
  let p=Math.max(0,Math.min(1,solved?(17-s)/4:(13-s)/13));
  rect(70,854,526,9,4,[0,1,2,4,8,9,10].includes(index)?'#c2baae':'#81888c');rect(70,854,526*p,9,4,hot);
  const hintBG=index===4||index===10||index===9||index===11||index===6?card:bg;
  rect(42,875,585,76,12,hintBG);
  multiline(solved?r.why:s>=6?r.hint:'Pick A, B or C',cx,912,26,panelInk===fg?([3,5,6,7].includes(index)?fg:fg):panelInk,552,2);
 }
 function varied(v,sec,i,s,solved){
  const skin=Number(v.cfg?.visualSkin??v.skin??0);
  if(skin>=6&&skin<18)return concept(v,sec,i,s,solved,skin-6);
  const k=variedSkins[(skin+(v.cfg?.visualRotateRounds===false?0:Math.min(i,2)))%6],hot=solved?'#66e4ba':k.accent;
  rect(0,0,720,1280,0,k.bg);
  // Strongly different page motifs; essential content stays within x55–620, y72–928.
  if(k.style==='row'){g.strokeStyle='#6b8c7934';g.lineWidth=2;for(let y=320;y<900;y+=58){g.beginPath();g.moveTo(0,y);g.lineTo(720,y);g.stroke()}}
  if(k.style==='rail'){rect(0,0,32,1280,0,k.accent);rect(625,0,95,1280,0,'#1b103d');rect(45,305,575,565,35,'#413081')}
  if(k.style==='split'){rect(0,0,720,303,0,'#d7e8f4');rect(0,328,720,415,0,'#c9e6ef');rect(35,0,9,950,0,k.accent)}
  if(k.style==='tiles'){g.strokeStyle='#5df4d019';g.lineWidth=2;for(let y=0;y<1280;y+=50){g.beginPath();g.moveTo(0,y);g.lineTo(720,y);g.stroke()}for(let x=0;x<720;x+=50){g.beginPath();g.moveTo(x,0);g.lineTo(x,1280);g.stroke()}}
  if(k.style==='ticket'){rect(30,40,660,925,35,'#f9f0e1');for(let x=52;x<669;x+=26){rect(x,318,13,3,1,'#c8af97');rect(x,705,13,3,1,'#c8af97')}}
  if(k.style==='stack'){rect(0,315,720,655,0,'#55213c');rect(60,0,11,1280,0,k.accent);rect(91,70,485,67,9,'#8b335c')}
  label('@Gujiai',335,64,28,k.fg,400);
  label(k.name,335,107,30,k.style==='ticket'?k.accent:k.fg,490);
  if(i===3){
   label('SCORE CHECK',335,184,47,k.fg,520);
   v.rounds.forEach((q,j)=>{
    const y=275+j*192;rect(75,y,520,154,k.style==='ticket'?8:28,k.card);
    label((j+1)+' · '+q.tag,335,y+38,25,k.dark,475);
    label(q.letter+' · '+q.answer,335,y+99,49,k.dark,475)
   });
   label('How many did you solve?',335,906,34,k.fg,550);return;
  }
  const r=v.rounds[i],isRail=k.style==='rail'||k.style==='stack';
  // Answer and timer are deliberately above the puzzle instead of below the UI overlay.
  const status=solved?'ANSWER '+r.letter+'  ·  '+r.answer:Math.ceil(13-s)+' SEC   /   '+(i+1)+' OF 3';
  const statusFill=solved?'#66e4ba':k.accent;
  rect(78,133,514,65,k.style==='ticket'?7:32,statusFill);
  label(status,335,166,35,solved?'#113d35':(k.style==='split'||k.style==='ticket'?'#ffffff':k.dark),480);
  multiline(r.q,335,257,42,k.fg,545,2);
  const eq=r.board.kind==='lines'&&r.board.items.length===1?String(r.board.items[0]).match(/^\s*(\d+)\s*([+−–×÷*\-])\s*(\d+)\s*=\s*\?\s*$/):null;
  const answer=solved?r.answer:'?';
  function mathBoard(cx,cy){
   const [,a,op,b]=eq;
   if(k.style==='row'){
    rect(53,329,565,346,28,'#183b31');g.strokeStyle='#d5bc6b';g.lineWidth=3;g.strokeRect(70,346,531,310);
    label(a+' '+op+' '+b,cx,463,84,'#fff6ce',510);label('= '+answer,cx,578,70,hot,490);
   }else if(k.style==='rail'||k.style==='stack'){
    const left=250,sy=405;
    label(a,left+40,sy,78,k.dark,200);label(op,left-96,sy+94,54,k.dark,90);label(b,left+40,sy+94,78,k.dark,200);
    rect(135,sy+151,232,5,2,k.dark);label(answer,left+40,sy+211,71,k.dark,170);
   }else if(k.style==='split'){
    [a,op,b].forEach((value,j)=>{const x=158+j*177;g.beginPath();g.arc(x,442,j===1?44:75,0,Math.PI*2);g.fillStyle=j===1?'#167a9c':'#d7e8f4';g.fill();label(value,x,442,j===1?47:66,j===1?'#fff':k.dark,135)});
    label('= '+answer,cx,579,79,k.dark,510)
   }else if(k.style==='tiles'){
    rect(55,330,560,345,12,'#102b3e');g.strokeStyle='#5df4d0';g.lineWidth=4;g.strokeRect(65,340,540,325);
    label(a+' '+op+' '+b,cx,457,92,'#e5f7ff',510);label('= '+answer,cx,575,83,hot,510)
   }else{
    label(a+' '+op+' '+b,cx,450,86,k.dark,510);
    for(let j=0;j<20;j++)rect(76+j*26,531,12,3,1,'#c8af97');
    rect(219,554,232,91,8,'#ede2cb');label(answer,cx,599,68,k.dark,203)
   }
  }
  if(isRail){
   rect(56,335,388,385,25,k.card);
   if(eq)mathBoard(250,524);else{g.save();g.translate(250,524);g.scale(.64,.64);g.translate(-360,-492);drawBoard(r,solved);g.restore()}
   r.options.forEach((opt,n)=>{
    const x=458,y=347+n*127,yes=solved&&opt===r.answer;
    rect(x,y,147,111,k.style==='stack'?8:25,yes?'#66e4ba':k.card);
    label('ABC'[n],x+73,y+31,24,k.dark,115);label(opt,x+73,y+73,35,k.dark,125)
   })
  }else{
   const bw=k.style==='ticket'?556:566, bx=335-bw/2;
   rect(bx,330,bw,345,k.style==='tiles'?8:k.style==='ticket'?5:30,k.card);
   if(eq)mathBoard(335,501);else{g.save();g.translate(335,501);g.scale(.88,.88);g.translate(-360,-492);drawBoard(r,solved);g.restore()}
   r.options.forEach((opt,n)=>{
    const x=66+n*179,y=k.style==='tiles'?710+(n===1?-12:12):719,yes=solved&&opt===r.answer;
    rect(x,y,166,101,k.style==='tiles'?8:k.style==='ticket'?6:28,yes?'#66e4ba':k.card);
    label('ABC'[n],x+83,y+27,23,k.dark,148);label(opt,x+83,y+67,37,k.dark,148)
   })
  }
  const y=isRail?754:843;
  rect(78,y,514,10,5,k.style==='ticket'?'#c3ab97':'#828a9b');
  rect(78,y,514*Math.max(0,solved?(17-s)/4:(13-s)/13),10,5,hot);
  multiline(solved?r.why:s>=6?r.hint:'Pick A, B or C',335,isRail?845:904,26,k.fg,535,2);
 }

 return (v,t)=>{
  const sec=Math.max(0,Math.min(59.999,t)),i=Math.floor(sec/17),s=sec%17,solved=s>=13;
  g.setTransform(unit,0,0,unit,0,0);
  if(v.cfg?.visualDesign==='varied-v1')return varied(v,sec,i,s,solved);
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
const api={make,dateFor,slots,release,groups,vertical,dailyVisuals,prepareFutureShort};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else host.YearClub=api
})(typeof self!=='undefined'?self:null);
