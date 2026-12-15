/* Drawing helpers (from Doodle Relay). Ops live in an 800x600 space: stroke {c,w,p:[x,y,...]} */
function floodFill(ctx,W,H,fx,fy,hexc){
  const x0=Math.floor(fx),y0=Math.floor(fy);if(x0<0||y0<0||x0>=W||y0>=H)return;
  const img=ctx.getImageData(0,0,W,H),d=new Uint32Array(img.data.buffer);
  const r=parseInt(hexc.slice(1,3),16),g=parseInt(hexc.slice(3,5),16),b=parseInt(hexc.slice(5,7),16);
  const fc=((255<<24)|(b<<16)|(g<<8)|r)>>>0;
  const t=d[y0*W+x0],tr=t&255,tg=(t>>>8)&255,tb=(t>>>16)&255;
  const near=v=>Math.abs((v&255)-tr)+Math.abs(((v>>>8)&255)-tg)+Math.abs(((v>>>16)&255)-tb)<=90;
  const done=new Uint8Array(W*H);const st=[x0,y0];
  while(st.length){
    const y=st.pop();let x=st.pop();let i=y*W+x;
    while(x>0&&!done[i-1]&&near(d[i-1])){x--;i--}
    let up=false,dn=false;
    for(;x<W&&!done[i]&&near(d[i]);x++,i++){
      done[i]=1;
      if(y>0){const j=i-W;if(!done[j]&&near(d[j])){if(!up){st.push(x,y-1);up=true}}else up=false}
      if(y<H-1){const j=i+W;if(!done[j]&&near(d[j])){if(!dn){st.push(x,y+1);dn=true}}else dn=false}
    }
  }
  // paint, and grow 1px so no pale halo is left against anti-aliased lines
  for(let i=0;i<d.length;i++)if(done[i]){d[i]=fc;const x=i%W;
    if(x>0&&!done[i-1])d[i-1]=fc;if(x<W-1&&!done[i+1])d[i+1]=fc;if(i>=W&&!done[i-W])d[i-W]=fc;if(i+W<d.length&&!done[i+W])d[i+W]=fc}
  ctx.putImageData(img,0,0);
}
const BRUSHES=['pen','crayon','spray','marker','neon'];
function rng(seed){let x=(seed|0)^0x9e3779b9;return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return(x>>>0)/4294967296}}
// Paint one piece of a stroke from point i-1 to point i (canvas pixels). Textured brushes are
// stamped with a seeded random so the phone and the TV draw exactly the same picture.
function paintSeg(ctx,k,i,s){
  const p=k.p,b=k.b||'pen',w=k.w*s;
  const x1=p[i*2]*s,y1=p[i*2+1]*s,x0=i?p[i*2-2]*s:x1,y0=i?p[i*2-1]*s:y1;
  const seed=p[0]*7919+p[1]*31+i*104729;
  ctx.fillStyle=k.c;ctx.strokeStyle=k.c;
  if(b==='pen'){
    if(!i){ctx.beginPath();ctx.arc(x1,y1,w/2,0,7);ctx.fill();return}
    ctx.lineCap='round';ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();return}
  if(b==='neon'){
    ctx.save();ctx.lineCap='round';ctx.shadowColor=k.c;ctx.shadowBlur=w*1.3;ctx.lineWidth=w;
    ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1+(i?0:.01),y1);ctx.stroke();
    ctx.shadowBlur=0;ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=Math.max(1,w*.3);
    ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1+(i?0:.01),y1);ctx.stroke();ctx.restore();return}
  const d=Math.hypot(x1-x0,y1-y0),step=Math.max(1,w*(b==='spray'?.5:b==='marker'?.15:.3)),n=Math.max(1,Math.ceil(d/step));
  for(let j=i?1:0;j<=n;j++){
    const t=j/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t,R=rng(seed+j*977);
    if(b==='marker'){ctx.beginPath();ctx.ellipse(x,y,w/2,Math.max(1,w/7),-Math.PI/4,0,7);ctx.fill()}
    else if(b==='crayon'){ctx.globalAlpha=.75;const sz=Math.max(1,w*.14);for(let m=0;m<7;m++){const a=R()*6.283,r=Math.sqrt(R())*w/2;ctx.fillRect(x+Math.cos(a)*r,y+Math.sin(a)*r,sz,sz)}ctx.globalAlpha=1}
    else{const sz=Math.max(1,s*1.3);for(let m=0;m<12;m++){const a=R()*6.283,r=Math.sqrt(R())*w*.9;ctx.fillRect(x+Math.cos(a)*r,y+Math.sin(a)*r,sz,sz)}}
  }
}
function makeDrawer(ctx,ops,W,H){
  ctx.save();ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.restore();
  const s=W/800;let oi=0,pi=0;
  const total=ops.reduce((a,k)=>a+(k.f?1:k.p.length/2),0);
  function step(units){
    ctx.lineCap='round';ctx.lineJoin='round';
    while(units>0&&oi<ops.length){
      const k=ops[oi];
      if(k.f){floodFill(ctx,W,H,k.p[0]*s,k.p[1]*s,k.c);oi++;pi=0;units--;continue}
      const n=k.p.length/2;
      if(k.b&&k.b!=='pen'){const end=Math.min(n,pi+units);for(let i=pi;i<end;i++)paintSeg(ctx,k,i,s);units-=Math.max(1,end-pi);pi=end;if(pi>=n){oi++;pi=0}continue}
      ctx.strokeStyle=k.c;ctx.fillStyle=k.c;ctx.lineWidth=k.w*s;
      if(pi===0){ctx.beginPath();ctx.arc(k.p[0]*s,k.p[1]*s,k.w*s/2,0,7);ctx.fill();pi=1;units--;if(pi>=n){oi++;pi=0}continue}
      const end=Math.min(n,pi+units);
      ctx.beginPath();ctx.moveTo(k.p[(pi-1)*2]*s,k.p[(pi-1)*2+1]*s);
      for(let i=pi;i<end;i++)ctx.lineTo(k.p[i*2]*s,k.p[i*2+1]*s);
      ctx.stroke();units-=end-pi;pi=end;if(pi>=n){oi++;pi=0}
    }
  }
  return{total,step};
}
function drawStrokes(ctx,ops,W,H){makeDrawer(ctx,ops,W,H).step(Infinity)}
function paintCanvas(cv,ops,animate){
  const r=cv.getBoundingClientRect();const dpr=Math.min(2,window.devicePixelRatio||1);
  const W=Math.max(200,Math.round((r.width||400)*dpr));const H=Math.round(W*.75);
  cv.width=W;cv.height=H;const ctx=cv.getContext('2d');
  const dr=makeDrawer(ctx,ops,W,H);
  if(!animate||matchMedia('(prefers-reduced-motion:reduce)').matches){dr.step(Infinity);return}
  const t0=performance.now(),dur=Math.min(2600,700+dr.total*1.5);let did=0;
  const tick=t=>{const f=Math.min(1,(t-t0)/dur);const want=f>=1?Infinity:Math.floor(dr.total*f);if(want>did){dr.step(want-did);did=want}if(f<1)requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
}
