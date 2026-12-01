// Word Match: Azure real-time TTS, globally shared Cloudflare KV cache.
// Bind KV namespace as AUDIO_CACHE. Add secret AZURE_SPEECH_KEY and var AZURE_SPEECH_REGION=eastus.
const ALLOWED_ORIGIN = 'https://442599013-source.github.io';
const VOICES = { 'en-US': ['en-US-JennyNeural','en-US-AriaNeural','en-US-GuyNeural'], 'en-GB': ['en-GB-SoniaNeural','en-GB-RyanNeural'], 'zh-CN': ['zh-CN-XiaoxiaoNeural','zh-CN-XiaoyiNeural','zh-CN-YunxiNeural','zh-CN-YunjianNeural'] };
const encoder = new TextEncoder();
function cors(){ return {'Access-Control-Allow-Origin': ALLOWED_ORIGIN, 'Vary':'Origin','Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Access-Control-Expose-Headers':'X-Microsoft-Voice, X-Audio-Cache, X-Voice-Service, Server-Timing'}; }
function json(message,status=400){return new Response(JSON.stringify({error:message}),{status,headers:{...cors(),'Content-Type':'application/json'}})}
function xmlEscape(s){return s.replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]));}
function audioResponse(data,cached,voice,timing={}){return new Response(data,{status:200,headers:{...cors(),'Content-Type':'audio/mpeg','Cache-Control':'public, max-age=31536000, immutable','X-Microsoft-Voice':voice,'X-Voice-Service':'Azure','X-Audio-Cache':cached?'HIT':'MISS','Server-Timing':Object.entries(timing).map(([key,value])=>key+';dur='+Math.round(value)).join(', ')}})}
// STT: transient WAV proxy. Never touch AUDIO_CACHE or any storage binding.
function sttJson(data,status=200){return new Response(JSON.stringify(data),{status,headers:{...cors(),'Content-Type':'application/json','Cache-Control':'no-store, max-age=0','Pragma':'no-cache'}})}
async function shortSpeech(request,env){
 if(request.headers.get('Origin')!==ALLOWED_ORIGIN)return sttJson({error:'Origin not allowed'},403);
 if(!env.AZURE_SPEECH_KEY)return sttJson({error:'Azure Speech key not configured'},503);
 if(!/^audio\/wav(?:;|$)/i.test(request.headers.get('Content-Type')||''))return sttJson({error:'16kHz mono PCM WAV required'},415);
 const limit=1440044,declared=Number(request.headers.get('Content-Length'));if(declared>limit)return sttJson({error:'Audio too long'},413);
 if(!request.body)return sttJson({error:'Empty audio'},400);const reader=request.body.getReader(),chunks=[];let size=0;
 try{while(true){const part=await reader.read();if(part.done)break;size+=part.value.byteLength;if(size>limit){await reader.cancel();return sttJson({error:'Audio too long'},413)}chunks.push(part.value)}}catch{return sttJson({error:'Audio upload failed'},400)}
 const audio=new Uint8Array(size);let at=0;for(const chunk of chunks){audio.set(chunk,at);at+=chunk.length}chunks.length=0;
 const tag=(offset)=>String.fromCharCode(...audio.slice(offset,offset+4));if(size<48||tag(0)!=='RIFF'||tag(8)!=='WAVE')return sttJson({error:'Invalid WAV'},400);
 const view=new DataView(audio.buffer);let offset=12,validFormat=false,dataBytes=0;
 while(offset+8<=size){const name=tag(offset),length=view.getUint32(offset+4,true),body=offset+8;if(body+length>size)return sttJson({error:'Truncated WAV'},400);if(name==='fmt '){if(length<16)return sttJson({error:'Invalid WAV format'},400);validFormat=view.getUint16(body,true)===1&&view.getUint16(body+2,true)===1&&view.getUint32(body+4,true)===16000&&view.getUint16(body+12,true)===2&&view.getUint16(body+14,true)===16}if(name==='data')dataBytes+=length;offset=body+length+(length%2)}
 if(!validFormat||dataBytes<4800||dataBytes>1440000||dataBytes%2)return sttJson({error:'Invalid audio duration or format'},400);
 const region=env.AZURE_SPEECH_REGION||'eastus';if(!/^[a-z0-9-]+$/.test(region))return sttJson({error:'Invalid speech region'},503);
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),22000),abort=()=>controller.abort();request.signal?.addEventListener('abort',abort,{once:true});
 try{const upstream=await fetch(`https://${region}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=en-GB&format=simple`,{method:'POST',headers:{'Ocp-Apim-Subscription-Key':env.AZURE_SPEECH_KEY,'Content-Type':'audio/wav; codecs=audio/pcm; samplerate=16000','Accept':'application/json'},body:audio,signal:controller.signal});
 if(!upstream.ok)return sttJson({error:upstream.status===429?'Speech service rate limited':upstream.status===401||upstream.status===403?'Speech resource authentication failed':'Speech service failed'},upstream.status===429?429:502);
 const result=await upstream.json();const text=result.RecognitionStatus==='Success'&&typeof result.DisplayText==='string'?result.DisplayText.trim():'';
 return sttJson({text},200);
 }catch{return sttJson({error:'Speech service connection failed'},502)}finally{clearTimeout(timer);request.signal?.removeEventListener('abort',abort);audio.fill(0)}
}
export default {
 async fetch(request,env){
  const url=new URL(request.url);
  if(request.method==='OPTIONS')return new Response(null,{headers:cors()});
  if(url.pathname==='/stt'&&request.method==='POST')return shortSpeech(request,env);
  if(url.pathname==='/health')return sttJson({service:'wordmatch-voice',version:'20261202-0251',sttReady:!!env.AZURE_SPEECH_KEY,ossAll:env.OSS_PILOT_HASHES==='all'&&!!env.OSS_BUCKET,coordinatorReady:!!env.VOICE_COORDINATOR},200);
  if(!['/tts','/tts-cache-v6493'].includes(url.pathname)||request.method!=='POST')return json('Not found',404);
  if(request.headers.get('Origin')!==ALLOWED_ORIGIN)return json('Origin not allowed',403);
  if(!env.AUDIO_CACHE||!env.AZURE_SPEECH_KEY)return json('Worker cache or Azure key not configured',503);
  let data;try{data=await request.json()}catch{return json('Invalid JSON')}
  const text=data?.text,locale=data?.locale;
  const requestedVoice=data?.voice;
  if(typeof text!=='string'||!text.trim()||text.length>1500)return json('Text must be 1–1500 characters');
  if(!VOICES[locale])return json('Unsupported language');
  const voice=typeof requestedVoice==='string'&&VOICES[locale].includes(requestedVoice)?requestedVoice:VOICES[locale][0];
  // Cache identity includes the voice and synthesis version.
  const identity='azure-v1|'+voice+'|'+text;
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',encoder.encode(identity)))).map(x=>x.toString(16).padStart(2,'0')).join('');
  const cacheKey='speech:'+hash;
  const params={hash,cacheKey,locale,voice,text,background:data.background===true};
  try {
    if(url.pathname==='/tts-cache-v6493'||data.lookupOnly){const stored=await readShared(env,params);return stored?audioResponse(stored.audio,true,voice):json('Audio not stored',404);}
    if(params.background&&(!usesOSS(env,hash)||env.OSS_PILOT_HASHES!=='all'))return json('Background requires OSS all mode',503);
    if(!env.VOICE_COORDINATOR)return json('Shared synthesis is paused until the coordinator is bound',503);
    const id=env.VOICE_COORDINATOR.idFromName('shared-voice-v1');
    return await env.VOICE_COORDINATOR.get(id).fetch('https://voice.internal/generate',{method:'POST',body:JSON.stringify(params)});
  }catch{return json('Shared audio storage unavailable',503)}
 }
};

async function boundedFetch(url,options,ms,consume){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),ms);
 try{const response=await fetch(url,{...options,signal:controller.signal});return await consume(response)}finally{clearTimeout(timer)}
}
async function synthesize(env,{text,locale,voice}){
  const ssml=`<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${locale}"><voice name="${voice}">${xmlEscape(text)}</voice></speak>`;
  try{return await boundedFetch(`https://${env.AZURE_SPEECH_REGION||'eastus'}.tts.speech.microsoft.com/cognitiveservices/v1`,{method:'POST',headers:{'Ocp-Apim-Subscription-Key':env.AZURE_SPEECH_KEY,'Content-Type':'application/ssml+xml','X-Microsoft-OutputFormat':'audio-24khz-48kbitrate-mono-mp3','User-Agent':'wordmatch-tts'},body:ssml},15000,async response=>{
    if(!response.ok)return json(response.status===429?'Azure free tier is rate-limited; try again later':`Azure returned ${response.status}`,response.status===429?429:502);
    const audio=await response.arrayBuffer();return audio.byteLength?audio:json('Azure returned empty audio',502);
  })}catch{return json('Azure connection failed or timed out',502)}
}

// All OSS credentials stay in Worker secrets. A custom HTTPS host can point at a private bucket.
const hex=buf=>Array.from(new Uint8Array(buf),b=>b.toString(16).padStart(2,'0')).join('');
async function hmac(key,value){
 const secret=await crypto.subtle.importKey('raw',key,{name:'HMAC',hash:'SHA-256'},false,['sign']);
 return crypto.subtle.sign('HMAC',secret,encoder.encode(value));
}
async function oss(env,method,hash,body){
 const region=env.OSS_REGION, bucket=env.OSS_BUCKET;
 const path='voice/'+hash+'.mp3';
 const date=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+Z$/,'Z');
 const day=date.slice(0,8),scope=day+'/'+region+'/oss/aliyun_v4_request';
 const headers={'x-oss-content-sha256':'UNSIGNED-PAYLOAD','x-oss-date':date};
 if(method==='PUT')headers['content-type']='audio/mpeg';
 const canonicalHeaders=Object.keys(headers).sort().map(k=>k+':'+headers[k]+'\n').join('');
 const canonical=[method,'/'+bucket+'/'+path,'',canonicalHeaders,'','UNSIGNED-PAYLOAD'].join('\n');
 const digest=hex(await crypto.subtle.digest('SHA-256',encoder.encode(canonical)));
 let key=encoder.encode('aliyun_v4'+env.OSS_ACCESS_KEY_SECRET);
 for(const component of [day,region,'oss','aliyun_v4_request'])key=await hmac(key,component);
 const signature=hex(await hmac(key,['OSS4-HMAC-SHA256',date,scope,digest].join('\n')));
 headers.Authorization='OSS4-HMAC-SHA256 Credential='+env.OSS_ACCESS_KEY_ID+'/'+scope+',Signature='+signature;
 return boundedFetch('https://'+env.OSS_HOST+'/'+path,{method,headers,body,redirect:'error'},method==='GET'?3500:10000,async response=>({ok:response.ok,status:response.status,data:response.ok&&method==='GET'?await response.arrayBuffer():null}));
}
function usesOSS(env,hash){
 return !!env.OSS_BUCKET&&((env.OSS_PILOT_HASHES==='all')||String(env.OSS_PILOT_HASHES||'').split(',').map(s=>s.trim()).includes(hash));
}
async function readShared(env,p){
 if(usesOSS(env,p.hash)){
  try{
   let response;
   for(let attempt=0;attempt<2;attempt++){
     try{response=await oss(env,'GET',p.hash);if(response.ok||response.status===404)break;if(![500,502,503,504].includes(response.status))break;}
     catch(error){if(attempt)throw error;}
   }
   if(response?.ok)return {audio:response.data,source:'oss'};
   if(response?.status!==404)throw Error('OSS read failed');
  }catch(error){
   const legacy=await env.AUDIO_CACHE.get(p.cacheKey,'arrayBuffer');
   if(legacy)return {audio:legacy,source:'kv-fallback'};
   throw error; // An uncertain read is not a confirmed cache miss. Avoid duplicate synthesis.
  }
 }
 const audio=await env.AUDIO_CACHE.get(p.cacheKey,'arrayBuffer');
 return audio?{audio,source:usesOSS(env,p.hash)?'kv-migrate':'kv'}:null;
}
async function writeShared(env,p,audio){
 if(usesOSS(env,p.hash)){
  const response=await oss(env,'PUT',p.hash,audio);
  if(!response.ok)throw Error('OSS write failed');
 }else await env.AUDIO_CACHE.put(p.cacheKey,audio);
}
// Coordinate misses across regions, keep successfully generated files until shared writes recover.
export class VoiceCoordinator{
 constructor(state,env){this.state=state;this.db=state.storage;this.env=env;this.inflight=new Map();this.writes=new Map();this.background=new Set();this.lastBackground=0}
 async fetch(request){
  const p=await request.json();
  let job=this.inflight.get(p.hash);
  if(!job){
   if(p.background&&(this.background.size||this.inflight.size||Date.now()-this.lastBackground<3000))return json('Foreground or background busy',429);
   if(p.background)this.lastBackground=Date.now();
   if(p.background)this.background.add(p.hash);
   job=this.generate(p).finally(()=>{this.inflight.delete(p.hash);this.background.delete(p.hash);});
   this.inflight.set(p.hash,job);
  }
  try{
   const result=await job;
   return result instanceof Response?result.clone():audioResponse(result,false,p.voice);
  }catch{return json('Shared audio temporarily unavailable',503)}
 }
 async pendingAudio(hash){
   const prefix='pending:'+hash+':',count=await this.db.get(prefix+'count');
   if(!count)return null;
   const keys=Array.from({length:count},(_,i)=>prefix+i),parts=await this.db.get(keys);
   if(keys.some(key=>!parts.get(key)))throw Error('Pending audio incomplete');
   return new Blob(keys.map(key=>parts.get(key))).arrayBuffer();
 }
 async scheduleAlarm(time){
   const previous=await this.db.getAlarm();if(previous==null||previous>time)await this.db.setAlarm(time);
 }
 async queueWrite(p,audio){
   const retry={hash:p.hash,cacheKey:p.cacheKey,next:Date.now()+1000};
   await this.db.put('retry:'+p.hash,retry);await this.scheduleAlarm(retry.next);
   this.state.waitUntil(this.flush(p,audio));
 }
 async flush(p,audio){
   if(this.writes.has(p.hash))return this.writes.get(p.hash);
   const job=(async()=>{
     const pauseKey=usesOSS(this.env,p.hash)?'pause:oss':'pause:kv',start=Date.now();
     try{
       await writeShared(this.env,p,audio);console.log(JSON.stringify({event:'voice-storage',hash:p.hash,storage:usesOSS(this.env,p.hash)?'oss':'kv',ms:Date.now()-start,ok:true}));
       await this.db.delete('retry:'+p.hash);
       if(usesOSS(this.env,p.hash))await this.db.delete(pauseKey);
       if(!usesOSS(this.env,p.hash)){
         const expiry=Date.now()+180000;await this.db.put('expiry:'+p.hash,expiry);await this.scheduleAlarm(expiry);
       }else await this.clearPending(p.hash);
     }catch{
       console.log(JSON.stringify({event:'voice-storage',hash:p.hash,storage:usesOSS(this.env,p.hash)?'oss':'kv',ms:Date.now()-start,ok:false}));
       const next=usesOSS(this.env,p.hash)?Date.now()+60000:(Math.floor(Date.now()/86400000)+1)*86400000;
       await this.db.put(pauseKey,next);await this.db.put('retry:'+p.hash,{hash:p.hash,cacheKey:p.cacheKey,next});await this.scheduleAlarm(next);
     }
   })().finally(()=>this.writes.delete(p.hash));
   this.writes.set(p.hash,job);return job;
 }
 async generate(p){
   // The durable pending copy is checked first, avoiding duplicate synthesis while OSS writes.
   const timing={};let start=Date.now();let audio=await this.pendingAudio(p.hash);timing.pending=Date.now()-start;
   if(audio){const retry=await this.db.get('retry:'+p.hash);if(retry&&retry.next<=Date.now()&&!this.writes.has(p.hash))this.state.waitUntil(this.flush(p,audio));else if(!retry&&!await this.db.get('expiry:'+p.hash))await this.queueWrite(p,audio);return audioResponse(audio,true,p.voice,timing);}
   start=Date.now();const stored=await readShared(this.env,p);timing[usesOSS(this.env,p.hash)?'oss_read':'kv_read']=Date.now()-start;if(stored){
    if(stored.source==='kv-migrate'){
      const pending=await this.db.list({prefix:'retry:',limit:32});
      if(pending.size+this.inflight.size<=32){start=Date.now();await this.persistPending(p,stored.audio);timing.journal=Date.now()-start;}
    }
    return audioResponse(stored.audio,true,p.voice,timing);
   }
   const pauseKey=usesOSS(this.env,p.hash)?'pause:oss':'pause:kv';
   if(usesOSS(this.env,p.hash)){
     // A failed upload must not block unrelated new words for 60 seconds.
     // Bound durable pending writes and active requests to protect storage and Azure usage.
     const pending=await this.db.list({prefix:'retry:',limit:32});
     if(pending.size+this.inflight.size>32)return json('Shared audio backlog full; try again later',503);
   }else if(Number(await this.db.get(pauseKey))>Date.now())return json('Shared storage full; generation paused',503);
   // Durable global counters reserve headroom for foreground and never start a paid-tier service.
   // Count attempted characters conservatively, including failed upstream synthesis.
   const month=new Date().toISOString().slice(0,7),quotaKey='quota:'+month;
   const billable=p.text.replace(/[<>&"']/g,'xxxxxx').length;
   const allowed=await this.db.transaction(async tx=>{
    const q=await tx.get(quotaKey)||{total:0,background:0};
    if(q.total+billable>450000||(p.background&&q.background+billable>300000))return false;
    q.total+=billable;if(p.background)q.background+=billable;await tx.put(quotaKey,q);return true;
   });
   if(!allowed)return json('Monthly synthesis safety budget reached',429);
   start=Date.now();audio=await synthesize(this.env,p);timing.azure=Date.now()-start;if(audio instanceof Response)return audio;
   start=Date.now();await this.persistPending(p,audio);timing.journal=Date.now()-start;
   return audioResponse(audio,false,p.voice,timing);
 }
 async persistPending(p,audio){
   const prefix='pending:'+p.hash+':',chunks={};
   for(let i=0;i<audio.byteLength;i+=65536)chunks[prefix+i/65536]=audio.slice(i,i+65536);
   chunks[prefix+'count']=Math.ceil(audio.byteLength/65536);
   // Persist audio and retry metadata atomically; never await remote OSS/KV upload.
   const retry={hash:p.hash,cacheKey:p.cacheKey,next:Date.now()+1000};
   chunks['retry:'+p.hash]=retry;
   await this.db.put(chunks);await this.scheduleAlarm(retry.next);
   this.state.waitUntil(this.flush(p,audio));
 }
 async clearPending(hash){
  const rows=await this.db.list({prefix:'pending:'+hash+':'});
  if(rows.size)await this.db.delete([...rows.keys()]);
 }
 async alarm(){
  const now=Date.now(),rows=await this.db.list({prefix:'expiry:'});
  for(const [key,time] of rows)if(time<=now){await this.clearPending(key.slice(7));await this.db.delete(key);}
  const retry=await this.db.list({prefix:'retry:'});let next=Infinity;
  for(const [key,p] of retry){if(p.next<=now){const audio=await this.pendingAudio(p.hash);if(audio)await this.flush(p,audio);else await this.db.delete(key);}else next=Math.min(next,p.next);}
  for(const [,time] of await this.db.list({prefix:'expiry:'}))next=Math.min(next,time);
  for(const [,p] of await this.db.list({prefix:'retry:'}))next=Math.min(next,p.next);
  if(Number.isFinite(next))await this.db.setAlarm(Math.max(Date.now()+1000,next));

 }
}

