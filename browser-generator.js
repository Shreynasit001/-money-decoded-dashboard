/* Money Decoded: GPU-free browser motion-graphics renderer.
   Output is WebM. It is not a diffusion/video-foundation model and does not synthesize realistic footage or speech. */
(function(){
  "use strict";
  const button=document.getElementById("generateVideo");
  const promptInput=document.getElementById("videoPrompt");
  const durationInput=document.getElementById("videoDuration");
  const ratioInput=document.getElementById("videoRatio");
  const status=document.getElementById("generatorStatus");
  if(!button||!promptInput||!status)return;
  function draw(ctx,w,h,t,duration,prompt,phrases){
    const progress=Math.min(1,t/duration);
    const index=Math.min(phrases.length-1,Math.floor(progress*phrases.length));
    const local=progress*phrases.length-index;
    const alpha=Math.max(.2,Math.min(1,local*5,(1-local)*5));
    const bg=ctx.createLinearGradient(0,0,w,h);
    bg.addColorStop(0,"#071426");bg.addColorStop(.56,"#123454");bg.addColorStop(1,"#241a42");
    ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
    const x=w*(.77+.065*Math.sin(t*1.1)),y=h*(.22+.05*Math.cos(t*.8));
    const glow=ctx.createRadialGradient(x,y,2,x,y,w*.5);
    glow.addColorStop(0,"rgba(55,190,255,.24)");glow.addColorStop(1,"rgba(55,190,255,0)");
    ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
    ctx.save();ctx.globalAlpha=.12;
    for(let i=0;i<7;i++){ctx.beginPath();ctx.arc(x,y,w*(.12+i*.065)+Math.sin(t+i)*10,0,Math.PI*2);ctx.strokeStyle="#9ddfff";ctx.lineWidth=2;ctx.stroke();}
    ctx.restore();
    ctx.fillStyle="#8ccfff";ctx.font="600 "+Math.round(w*.025)+"px Arial";ctx.fillText("MONEY DECODED",w*.09,h*.13);
    ctx.fillStyle="rgba(255,255,255,.24)";ctx.fillRect(w*.09,h*.17,w*.2,3);
    const words=phrases[index].split(/\s+/),lines=[];let line="";
    ctx.font="700 "+Math.round(w*.073)+"px Arial";
    for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>w*.81&&line){lines.push(line);line=word;}else line=test;}
    if(line)lines.push(line);
    ctx.save();ctx.globalAlpha=alpha;ctx.translate(0,Math.sin(t*1.5)*h*.005);
    ctx.fillStyle="#fff";const lineHeight=h*.095,start=h*.44-(Math.min(lines.length,4)-1)*lineHeight/2;
    lines.slice(0,4).forEach((value,i)=>ctx.fillText(value,w*.09,start+i*lineHeight));
    ctx.restore();
    ctx.fillStyle="rgba(255,255,255,.68)";ctx.font="400 "+Math.round(w*.024)+"px Arial";
    const sub=prompt.length>95?prompt.slice(0,92)+"...":prompt;ctx.fillText(sub,w*.09,h*.79);
    ctx.fillStyle="rgba(255,255,255,.3)";ctx.fillRect(w*.09,h*.88,w*.82,4);
    ctx.fillStyle="#63d3ff";ctx.fillRect(w*.09,h*.88,w*.82*progress,4);
    ctx.fillStyle="rgba(255,255,255,.55)";ctx.font="500 "+Math.round(w*.019)+"px Arial";ctx.fillText("ORIGINAL MOTION GRAPHICS",w*.09,h*.93);
  }
  async function run(){
    const prompt=(promptInput.value||"").trim();
    if(prompt.length<8){status.textContent="Enter at least 8 characters in the prompt.";promptInput.focus();return;}
    if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){status.textContent="This Chrome browser does not support canvas video recording.";return;}
    const duration=Math.max(8,Math.min(30,Number(durationInput.value)||12));
    const vertical=ratioInput.value==="9:16",w=vertical?720:1280,h=vertical?1280:720;
    const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
    const ctx=canvas.getContext("2d");
    if(!ctx){status.textContent="Canvas rendering is unavailable.";return;}
    const phrases=prompt.split(/[.!?;\n]+|,\s*/).map(s=>s.trim()).filter(Boolean).slice(0,5);
    if(!phrases.length)phrases.push(prompt);
    const stream=canvas.captureStream(24);
    const types=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"];
    const mime=types.find(type=>MediaRecorder.isTypeSupported(type));
    if(!mime){stream.getTracks().forEach(track=>track.stop());status.textContent="No supported WebM recording format was found.";return;}
    let recorder;
    try{recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:2200000});}
    catch(error){stream.getTracks().forEach(track=>track.stop());status.textContent="Could not start video recorder: "+error.message;return;}
    button.disabled=true;button.textContent="Rendering...";
    status.textContent="Rendering in Chrome. Keep this tab open until the video is saved.";
    const chunks=[];recorder.ondataavailable=event=>{if(event.data&&event.data.size)chunks.push(event.data);};
    recorder.onerror=event=>{status.textContent="Recording error: "+(event.error&&event.error.message||"unknown browser error");};
    recorder.onstop=async()=>{
      stream.getTracks().forEach(track=>track.stop());
      try{
        const blob=new Blob(chunks,{type:recorder.mimeType||"video/webm"});
        if(blob.size<12000)throw new Error("The browser returned an incomplete video.");
        if(!window.MoneyDecoded||!window.MoneyDecoded.addGeneratedVideo)throw new Error("Dashboard storage bridge is not ready. Reload and try again.");
        await window.MoneyDecoded.addGeneratedVideo(blob,{prompt:prompt,source:"browser-motion-generator"});
        status.textContent="Created and saved automatically ("+(blob.size/1048576).toFixed(1)+" MB). Open Generated Videos to preview or download.";
      }catch(error){status.textContent="Render finished, but saving failed: "+error.message;}
      button.disabled=false;button.textContent="Generate Video";
    };
    let start=0,raf=0;
    const frame=now=>{
      if(!start)start=now;
      const elapsed=(now-start)/1000;
      draw(ctx,w,h,elapsed,duration,prompt,phrases);
      if(elapsed>=duration){cancelAnimationFrame(raf);if(recorder.state!=="inactive")recorder.stop();return;}
      raf=requestAnimationFrame(frame);
    };
    draw(ctx,w,h,0,duration,prompt,phrases);
    recorder.start(500);raf=requestAnimationFrame(frame);
  }
  button.addEventListener("click",run);
})();