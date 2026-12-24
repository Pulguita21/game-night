/* Game Night shared room. The menu on the TV opens one room; phones join it once.
   The TV says which game it is on, and phones follow it there and back.
   Same encrypted relay as the games: messages are AES-GCM sealed with a key made from
   the room code, so the public relay only ever sees noise. */
(()=>{
const NOW=()=>(window.GN_NOW||Date.now)(); // real time, even while a game is paused
const LOCAL=new URLSearchParams(location.search).get('local')==='1';
const BROKERS=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const enc=new TextEncoder(),dec=new TextDecoder();
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
  function dial(url){return new Promise((res,rej)=>{
    const subs=new Set(),ev={message:[],connect:[]};let ws=null,buf=new Uint8Array(0),ping=null,first=true,closed=false,pid=1;
    const str=t=>{const b=enc.encode(t);return[b.length>>8,b.length&255,...b]};
    const pkt=(h,body)=>{const len=[];let n=body.length;do{let d=n%128;n=Math.floor(n/128);if(n)d|=128;len.push(d)}while(n);const o=new Uint8Array(1+len.length+body.length);o[0]=h;o.set(len,1);o.set(body,1+len.length);return o};
    const tx=p=>{try{if(ws&&ws.readyState===1)ws.send(p)}catch(e){}};
    const sub=t=>{const id=pid++&65535||1;tx(pkt(0x82,new Uint8Array([id>>8,id&255,...str(t),0])))};
    const api={
      on(k,f){ev[k].push(f)},
      subscribe(t){subs.add(t);sub(t)},
      publish(t,payload){const tb=str(t);const body=new Uint8Array(tb.length+payload.length);body.set(tb);body.set(payload,tb.length);tx(pkt(0x30,body))},
      end(){closed=true;clearInterval(ping);try{ws.close()}catch(e){}},
      // after a phone sleeps the socket can look open but be dead: drop it and dial again
      kick(){if(closed||first)return;try{ws.close()}catch(e){}}};
    let hidAt=0;document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')hidAt=NOW();else if(hidAt&&NOW()-hidAt>4000){hidAt=0;api.kick()}});
    const open=()=>{
      try{ws=new WebSocket(url,'mqtt')}catch(e){if(first){first=false;rej(e)}return}
      ws.binaryType='arraybuffer';buf=new Uint8Array(0);
      const t=setTimeout(()=>{if(first){first=false;try{ws.close()}catch(e){}rej(new Error('timeout'))}},8000);
      ws.onopen=()=>tx(pkt(0x10,new Uint8Array([...str('MQTT'),4,2,0,40,...str('gn_'+Math.random().toString(36).slice(2,12))])));
      ws.onmessage=e=>{
        const nb=new Uint8Array(buf.length+e.data.byteLength);nb.set(buf);nb.set(new Uint8Array(e.data),buf.length);buf=nb;
        for(;;){
          if(buf.length<2)break;let mul=1,len=0,i=1,d;
          do{if(i>=buf.length)return;d=buf[i++];len+=(d&127)*mul;mul*=128}while(d&128);
          if(buf.length<i+len)break;
          const type=buf[0]>>4,flags=buf[0]&15,body=buf.slice(i,i+len);buf=buf.slice(i+len);
          if(type===2){clearTimeout(t);if(body[1]!==0){if(first){first=false;rej(new Error('refused'))}return}
            subs.forEach(sub);clearInterval(ping);ping=setInterval(()=>tx(new Uint8Array([0xC0,0])),25000);
            if(first){first=false;res(api)}else ev.connect.forEach(f=>f())}
          else if(type===3){const tl=(body[0]<<8)|body[1];const topic=dec.decode(body.slice(2,2+tl));let o=2+tl;
            const q=(flags>>1)&3;if(q){const id=[body[o],body[o+1]];o+=2;if(q===1)tx(new Uint8Array([0x40,2,...id]))}
            ev.message.forEach(f=>f(topic,body.slice(o)))}
        }
      };
      ws.onclose=()=>{clearTimeout(t);clearInterval(ping);if(first){first=false;rej(new Error('closed'));return}if(!closed)setTimeout(open,2000)};
      ws.onerror=()=>{};
    };
    open();
  })}

async function room(code){
  const raw=await crypto.subtle.importKey('raw',enc.encode(code),'PBKDF2',false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:enc.encode('game-night-hub-v1'),iterations:100000,hash:'SHA-256'},raw,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  const topic='gamenight1/'+hex(await crypto.subtle.digest('SHA-256',enc.encode('gn1-topic:'+code))).slice(0,24);
  return{topic,
    async seal(o){const iv=crypto.getRandomValues(new Uint8Array(12));const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify(o))));const out=new Uint8Array(12+ct.length);out.set(iv);out.set(ct,12);return out},
    async open(buf){const u=new Uint8Array(buf);return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},key,u.slice(12))))}};
}
// open(code, onMsg) -> {send(obj)}. Uses both relays at once, so phones and TV always meet.
function open(code,onMsg){
  if(LOCAL){const bc=new BroadcastChannel('gn-hub-'+code);bc.onmessage=e=>onMsg(e.data);return{send:o=>bc.postMessage(JSON.parse(JSON.stringify(o))),kick(){}}}
  let R=null;const conns=[],seen=new Set(),queue=[];
  const send=async o=>{if(!R){queue.push(o);return}const m={...o,_n:Math.random().toString(36).slice(2,10)};const b=await R.seal(m);conns.forEach(c=>c.publish(R.topic,b))};
  (async()=>{R=await room(code);
    const join=async(u,tries)=>{try{const c=await dial(u);c.on('message',async(t,buf)=>{let m;try{m=await R.open(buf)}catch(e){return}
      if(m._n){if(seen.has(m._n))return;seen.add(m._n);if(seen.size>300)seen.clear()}onMsg(m)});c.subscribe(R.topic);conns.push(c)}
      catch(e){if(tries<20)setTimeout(()=>join(u,tries+1),3000)}}; // a relay that was down at first is tried again
    BROKERS.forEach(u=>join(u,0));
    queue.splice(0).forEach(send)})();
  return{send,kick:()=>conns.forEach(c=>c.kick())};
}
window.GNHub={open};
})();
