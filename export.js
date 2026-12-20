/* Local export for guests, or if the private renderer is unavailable. */
async function localMovie(video, report, signal) {
 if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)throw Error('ვიდეოს ჩასაწერად გახსენი Chrome ან Edge.');
 const c=document.createElement('canvas');c.width=1080;c.height=1920;
 const paint=Reel.draw(c);paint(video,0);
 const stream=c.captureStream(24),chunks=[];
 let ctx,node,rec,timer,id;
 try{
  if(video.cfg.sound!=='off'){
   ctx=new AudioContext({sampleRate:48000});await ctx.resume();
   const dest=ctx.createMediaStreamDestination(),buf=ctx.createBuffer(1,60*48000,48000);
   buf.copyToChannel(Reel.audio(video.cfg),0);node=ctx.createBufferSource();node.buffer=buf;node.connect(dest);
   stream.addTrack(dest.stream.getAudioTracks()[0])
  }
  const opts=ctx?['video/mp4;codecs=avc1.420028,mp4a.40.2','video/mp4','video/webm;codecs=vp8,opus','video/webm']:['video/mp4;codecs=avc1.420028','video/mp4','video/webm;codecs=vp8','video/webm'];
  for(const mimeType of opts){
   try{if(MediaRecorder.isTypeSupported(mimeType)){rec=new MediaRecorder(stream,{mimeType,videoBitsPerSecond:4500000});break}}catch{}
  }
  if(!rec)throw Error('ბრაუზერს ვიდეოს ჩაწერა არ შეუძლია.');
  await new Promise((ok,fail)=>{
   rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
   rec.onstop=ok;rec.onerror=()=>fail(Error('ჩაწერა შეწყდა. სცადე Chrome ან Edge.'));
   function stop(){if(rec.state==='recording')rec.stop()}
   function abort(){stop();fail(Error('შეჩერებულია'))}
   if(signal.aborted)return abort();
   signal.addEventListener('abort',abort,{once:true});
   const start=performance.now();rec.start(1000);node?.start();
   let last=-1;
   function frame(now){
    if(signal.aborted||rec.state==='inactive')return;
    if(document.hidden){stop();fail(Error('ჩაწერისას დატოვე ეს ჩანართი ღია და აქტიური.'));return}
    const t=Math.max(0,(now-start)/1000);
    if(Math.floor(t*24)!==last){paint(video,t);last=Math.floor(t*24);report(Math.min(99,Math.round(t*100/60)))}
    if(t>=60)stop();else id=requestAnimationFrame(frame)
   }
   timer=setTimeout(()=>{if(document.hidden)fail(Error('ჩაწერა შეჩერდა. დატოვე ჩანართი აქტიური.'));stop()},60300);
   id=requestAnimationFrame(frame)
  });
  const ext=rec.mimeType.includes('mp4')?'mp4':'webm',blob=new Blob(chunks,{type:'video/'+ext});
  if(blob.size<30000||signal.aborted)throw Error('ვიდეო ვერ შეინახა.');
  report(100);return {blob,ext}
 }finally{
  cancelAnimationFrame(id);clearTimeout(timer);
  if(rec?.state==='recording')rec.stop();
  stream.getTracks().forEach(t=>t.stop());if(ctx)await ctx.close()
 }
}


