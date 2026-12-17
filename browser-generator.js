/* Money Decoded: GPU-free cinematic motion-graphics renderer.
   This creates original animated graphics, not realistic AI footage or speech. */
(function(){
  "use strict";
  const button=document.getElementById("generateVideo");
  const promptInput=document.getElementById("videoPrompt");
  const durationInput=document.getElementById("videoDuration");
  const ratioInput=document.getElementById("videoRatio");
  const status=document.getElementById("generatorStatus");
  if(!button||!promptInput||!status)return;
  const GOLD="#d8bd82", PALE="#f5ecd9", MUTED="rgba(245,236,217,.62)";
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function rounded(ctx,x,y,w,h,r){
    ctx.beginPath();ctx.roundRect(x,y,w,h,r);
  }
  function wrap(ctx,text,maxWidth,maxLines){
    const words=text.split(/\s+/),lines=[];let line="";
    for(const word of words){
      const test=line?line+" "+word:word;
      if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word;}else line=test;
    }
    if(line)lines.push(line);
    return lines.slice(0,maxLines);
  }
  function background(ctx,w,h,t){
    const g=ctx.createLinearGradient(0,0,w,h);
    g.addColorStop(0,"#080b10");g.addColorStop(.52,"#111820");g.addColorStop(1,"#17130f");
    ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    ctx.save();ctx.globalAlpha=.12;ctx.strokeStyle="#b99b65";ctx.lineWidth=1;
    const gap=Math.max(34,Math.round(w*.045));
    for(let x=0;x<w;x+=gap){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke();}
    for(let y=0;y<h;y+=gap){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
    ctx.restore();
    const x=w*(.82+.035*Math.sin(t*.45)),y=h*.16;
    const glow=ctx.createRadialGradient(x,y,2,x,y,w*.42);
    glow.addColorStop(0,"rgba(198,160,91,.16)");glow.addColorStop(1,"rgba(198,160,91,0)");
    ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
    ctx.fillStyle=GOLD;ctx.fillRect(w*.075,h*.09,w*.055,3);
    ctx.fillStyle=MUTED;ctx.font="600 "+Math.round(w*.018)+"px Arial";
    ctx.fillText("MONEY DECODED  /  FINANCIAL FIELD NOTES",w*.145,h*.095);
    ctx.strokeStyle="rgba(216,189,130,.28)";ctx.lineWidth=1;
    ctx.beginPath();ctx.moveTo(w*.075,h*.125);ctx.lineTo(w*.925,h*.125);ctx.stroke();
  }
  function chart(ctx,w,h,t,seed){
    const x=w*.13,y=h*.58,cw=w*.72,ch=h*.19;
    ctx.fillStyle="rgba(255,255,255,.035)";rounded(ctx,x,y,cw,ch,14);ctx.fill();
    ctx.strokeStyle="rgba(216,189,130,.22)";ctx.stroke();
    for(let i=1;i<=3;i++){ctx.strokeStyle="rgba(255,255,255,.09)";ctx.beginPath();ctx.moveTo(x+16,y+ch*i/4);ctx.lineTo(x+cw-16,y+ch*i/4);ctx.stroke();}
    const vals=Array.from({length:9},(_,i)=>.25+.55*(.5+.5*Math.sin(i*.78+seed))*(i/9+.25));
    ctx.beginPath();
    vals.forEach((v,i)=>{const px=x+24+(cw-48)*i/(vals.length-1),py=y+ch-18-v*(ch-38);i?ctx.lineTo(px,py):ctx.moveTo(px,py);});
    ctx.strokeStyle=GOLD;ctx.lineWidth=Math.max(3,w*.004);ctx.lineJoin="round";ctx.stroke();
    const pulse=(t%2)/2,idx=Math.min(8,Math.floor(pulse*9)),v=vals[idx];
    const px=x+24+(cw-48)*idx/8,py=y+ch-18-v*(ch-38);
    ctx.beginPath();ctx.arc(px,py,w*.009,0,Math.PI*2);ctx.fillStyle=PALE;ctx.fill();
  }
  function scene(ctx,w,h,t,duration,prompt,phrases,index){
    const count=phrases.length,segment=duration/count,local=clamp((t-index*segment)/segment,0,1);
    const fade=Math.min(1,local*4,(1-local)*4);
    background(ctx,w,h,t);
    const phrase=phrases[index]||prompt;
    const isNumber=/\$|%|\d|credit|score|rate|interest|debt|saving|budget|retire|tax/i.test(phrase);
    const titleSize=Math.round(w*(phrase.length>60?.052:.067));
    ctx.save();ctx.globalAlpha=fade;
    ctx.fillStyle=GOLD;ctx.font="600 "+Math.round(w*.018)+"px Arial";
    ctx.fillText("INSIGHT  "+String(index+1).padStart(2,"0"),w*.09,h*.22);
    ctx.fillStyle=PALE;ctx.font="700 "+titleSize+"px Georgia";
    const lines=wrap(ctx,phrase,w*.8,3),lineH=titleSize*1.18;
    const startY=h*(isNumber?.43:.48)-(lines.length-1)*lineH/2;
    lines.forEach((line,i)=>ctx.fillText(line,w*.09,startY+i*lineH));
    ctx.fillStyle=MUTED;ctx.font="400 "+Math.round(w*.021)+"px Arial";
    const subtitle=wrap(ctx,prompt,w*.77,2);
    subtitle.forEach((line,i)=>ctx.fillText(line,w*.09,h*.79+i*h*.033));
    ctx.restore();
    if(isNumber)chart(ctx,w,h,t,index*1.7);
    else{
      const cx=w*.79,cy=h*.68;
      ctx.save();ctx.globalAlpha=.18;
      for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(cx,cy,w*(.075+i*.035)+Math.sin(t+i)*4,0,Math.PI*2);ctx.strokeStyle=GOLD;ctx.lineWidth=2;ctx.stroke();}
      ctx.restore();
    }
    ctx.fillStyle="rgba(255,255,255,.12)";ctx.fillRect(w*.09,h*.91,w*.82,3);
    ctx.fillStyle=GOLD;ctx.fillRect(w*.09,h*.91,w*.82*clamp(t/duration,0,1),3);
    ctx.fillStyle=MUTED;ctx.font="500 "+Math.round(w*.015)+"px Arial";
    ctx.fillText("EDUCATIONAL CONTENT  •  ORIGINAL MOTION GRAPHICS",w*.09,h*.95);
  }
  async function run(){
    const prompt=(promptInput.value||"").trim();
    if(prompt.length<8){status.textContent="Enter at least 8 characters in the prompt.";promptInput.focus();return;}
    if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){status.textContent="This Chrome browser does not support canvas video recording.";return;}
    const duration=clamp(Number(durationInput.value)||12,8,30);
    const vertical=ratioInput.value==="9:16",w=vertical?720:1280,h=vertical?1280:720;
    const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
    const ctx=canvas.getContext("2d");
    if(!ctx){status.textContent="Canvas rendering is unavailable.";return;}
    const phrases=prompt.split(/[.!?;\n]+|,\s*/).map(s=>s.trim()).filter(Boolean).slice(0,6);
    if(!phrases.length)phrases.push(prompt);
    const stream=canvas.captureStream(24);
    const types=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"];
    const mime=types.find(type=>MediaRecorder.isTypeSupported(type));
    if(!mime){stream.getTracks().forEach(track=>track.stop());status.textContent="No supported WebM recording format was found.";return;}
    let recorder;
    try{recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:3500000});}
    catch(error){stream.getTracks().forEach(track=>track.stop());status.textContent="Could not start video recorder: "+error.message;return;}
    button.disabled=true;button.textContent="Rendering...";
    status.textContent="Rendering luxury finance motion graphics. Keep Chrome open in the foreground.";
    const chunks=[];recorder.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data);};
    recorder.onerror=e=>{status.textContent="Recording error: "+(e.error&&e.error.message||"unknown browser error");};
    recorder.onstop=async()=>{
      stream.getTracks().forEach(track=>track.stop());
      try{
        const blob=new Blob(chunks,{type:recorder.mimeType||"video/webm"});
        if(blob.size<12000)throw new Error("The browser returned an incomplete video.");
        if(!window.MoneyDecoded||!window.MoneyDecoded.addGeneratedVideo)throw new Error("Dashboard storage bridge is not ready. Reload and try again.");
        await window.MoneyDecoded.addGeneratedVideo(blob,{prompt,source:"luxury-finance-motion-graphics"});
        status.textContent="Rendered and saved to Generated Videos ("+(blob.size/1048576).toFixed(1)+" MB). Preview or download it there.";
      }catch(error){status.textContent="Render finished, but saving failed: "+error.message;}
      button.disabled=false;button.textContent="Generate Video";
    };
    let start=0,raf=0;
    const frame=now=>{
      if(!start)start=now;
      const elapsed=(now-start)/1000;
      const segment=duration/phrases.length;
      const idx=Math.min(phrases.length-1,Math.floor(elapsed/segment));
      scene(ctx,w,h,elapsed,duration,prompt,phrases,idx);
      if(elapsed>=duration){cancelAnimationFrame(raf);if(recorder.state!=="inactive")recorder.stop();return;}
      raf=requestAnimationFrame(frame);
    };
    scene(ctx,w,h,0,duration,prompt,phrases,0);
    recorder.start(500);raf=requestAnimationFrame(frame);
  }
  button.addEventListener("click",run);
})();