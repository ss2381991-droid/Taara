import os,re,shutil,json
from PIL import Image,ImageDraw
art=open('dist/taara-artifact.html').read()
def must(a,b):
    global art
    assert art.count(a)==1,(a[:60],art.count(a)); art=art.replace(a,b)
# ---- HTML additions
must('<section class="card" id="ai" hidden><h2 data-i="aiTitle"></h2><p class="muted" data-i="aiNote"></p>',
 '<section class="card" id="ai" hidden><h2 data-i="aiTitle"></h2><p class="muted" data-i="aiNote"></p>\n<div class="row" style="flex-wrap:nowrap"><input id="akey" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" data-ph="keyPh" data-al="keyPh"><button type="button" id="ksave" class="primary" data-i="keySave"></button><button type="button" id="kclear" hidden data-i="keyClear"></button></div>')
must('<p class="muted" id="cityinfo" aria-live="polite"></p>','<p class="muted" id="cityinfo" aria-live="polite"></p><button type="button" id="dlcity" hidden data-i="dlCity"></button>')
# ---- tail swap
i=art.index("// The published preview cannot download data"); endm="$('stop').onclick=()=>ctl&&ctl.abort();"
j=art.index(endm)+len(endm)
tail=r'''
// ---------- Installed app: your own API key for the AI reader, online India city list ----------
Object.assign(STR.en,{aiNote:'The AI reader uses your own Anthropic API key. The key is stored only on this phone and is sent only to Anthropic. The AI receives your birth date, the calculated chart and your questions (not the name field), and is told to give the chart reason for each point. It is a reading, not a prediction you should rely on for health, money or legal decisions.',
 keyPh:'Paste your Anthropic API key (sk-ant-...)',keySave:'Save key',keyClear:'Remove key',keyNeed:'Add your Anthropic API key above to use the AI reader. Rashifal, charts, dashas and everything else work without it.',badKey:'The key was not accepted. Check it and save it again.',net:'Could not reach the AI. Check your connection and try again.',
 reading:'Reading the chart. This can take up to a minute.',cut:'The answer was cut short. Ask a narrower question.',stopped:'Stopped.',limit:'Usage limit reached. Wait a while, then ask again.',declined:'The AI declined that question. Try asking it differently.',interrupted:'The answer was interrupted. Press Ask to try again.',
 dlCity:'Download the full India city and town list (about 8 MB, once)',dlBusy:'Downloading the city list...',dlFail:'Could not download the list. The built-in cities still work; try again on a better connection.',dlDone:n=>'Full list loaded: '+n+' places in India.'});
Object.assign(STR.hi,{aiNote:'AI पाठक आपकी अपनी Anthropic API कुंजी इस्तेमाल करता है। कुंजी केवल इसी फ़ोन में रहती है और केवल Anthropic को भेजी जाती है। AI को आपकी जन्म तारीख, गणना की गई कुंडली और आपके सवाल मिलते हैं (नाम वाला खाना नहीं), और उसे हर बात के साथ कुंडली का कारण बताने को कहा गया है। यह एक पठन है, सेहत, पैसे या क़ानूनी फ़ैसलों के लिए भरोसा करने लायक भविष्यवाणी नहीं।',
 keyPh:'अपनी Anthropic API कुंजी चिपकाएँ (sk-ant-...)',keySave:'कुंजी सहेजें',keyClear:'कुंजी हटाएँ',keyNeed:'AI पाठक के लिए ऊपर अपनी Anthropic API कुंजी जोड़ें। राशिफल, कुंडली, दशा और बाकी सब इसके बिना भी चलता है।',badKey:'कुंजी स्वीकार नहीं हुई। जाँचकर दोबारा सहेजें।',net:'AI से संपर्क नहीं हो सका। इंटरनेट जाँचकर दोबारा कोशिश करें।',
 reading:'कुंडली पढ़ी जा रही है। इसमें एक मिनट तक लग सकता है।',cut:'जवाब बीच में कट गया। छोटा सवाल पूछें।',stopped:'रोक दिया गया।',limit:'उपयोग सीमा पूरी हो गई। थोड़ी देर बाद पूछें।',declined:'AI ने इस सवाल का जवाब नहीं दिया। दूसरे ढंग से पूछें।',interrupted:'जवाब बीच में रुक गया। दोबारा "पूछें" दबाएँ।',
 dlCity:'भारत के सभी शहर और कस्बों की पूरी सूची डाउनलोड करें (लगभग 8 MB, एक बार)',dlBusy:'शहर सूची डाउनलोड हो रही है...',dlFail:'सूची डाउनलोड नहीं हो सकी। बने-बनाए शहर चलते रहेंगे; बेहतर नेटवर्क पर दोबारा कोशिश करें।',dlDone:n=>'पूरी सूची लोड हुई: भारत के '+n+' स्थान।'});
const KEYK='taara:key';let memKey=null,aiState='keyNeed';
const getKey=()=>store.get(KEYK)||memKey;
const aiButtons=()=>[$('ask'),...$('quick').children];
function syncKey(){const k=!!getKey();$('kclear').hidden=!k;$('akey').hidden=k;$('ksave').hidden=k;aiButtons().forEach(b=>b.disabled=!k);
 if(k){if(aiState==='keyNeed'||aiState==='badKey'){aiState='ready';$('status').textContent=''}}else{aiState=aiState==='badKey'?'badKey':'keyNeed';$('status').textContent=T[aiState]}}
onLang=()=>{if(aiState!=='ready')$('status').textContent=T[aiState]};
$('ksave').onclick=()=>{const v=$('akey').value.trim();if(!/^sk-ant-[A-Za-z0-9_-]{20,}$/.test(v)){aiState='badKey';$('status').textContent=T.badKey;return}
 memKey=v;store.set(KEYK,v);$('akey').value='';aiState='ready';syncKey();trRetry()};
$('kclear').onclick=()=>{memKey=null;store.del(KEYK);if(ctl)ctl.abort();aiState='keyNeed';syncKey()};
$('akey').onkeydown=e=>{if(e.key==='Enter')$('ksave').click()};
paint();syncKey();
rawComplete=async(system,user)=>{const key=getKey();if(!key)throw new Error('nokey');
 const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:'claude-haiku-5-5',max_tokens:8000,system,messages:[{role:'user',content:user}]})});
 if(!r.ok)throw new Error('http '+r.status);const j=await r.json();return (j.content||[]).map(c=>c.text||'').join('')};
visionComplete=async(system,content)=>{const key=getKey();if(!key)throw new Error('nokey');
 const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:'claude-sonnet-5-5',max_tokens:6000,system,messages:[{role:'user',content}]})});
 if(!r.ok)throw new Error('http '+r.status);const j=await r.json();return (j.content||[]).map(c=>c.text||'').join('')};
trKick();
async function ask(q){
 const key=getKey();if(!key||!q.trim())return;
 const mine=ctl=new AbortController(),chart=C,lang=LANG,fresh=()=>chart===C&&lang===LANG;
 aiButtons().forEach(b=>b.disabled=true);$('stop').hidden=false;$('status').textContent=T.reading;$('out').textContent='';
 let text='',cut=false,st='';
 try{
  const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal:mine.signal,headers:{'content-type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},
   body:JSON.stringify({model:'claude-sonnet-5-5',max_tokens:4000,stream:true,system:rulesText()+'\n\nCHART DATA\n'+facts(),messages:[...chatLog.slice(-6),{role:'user',content:q}]})});
  if(!r.ok){st=r.status===401||r.status===403?'badKey':r.status===429?'limit':'interrupted';throw new Error('http '+r.status)}
  const rd=r.body.getReader(),dec=new TextDecoder();let buf='';
  for(;;){const {done,value}=await rd.read();if(done)break;buf+=dec.decode(value,{stream:true});const lines=buf.split('\n');buf=lines.pop();
   for(const ln of lines){if(!ln.startsWith('data:'))continue;let ev;try{ev=JSON.parse(ln.slice(5))}catch(e){continue}
    if(ev.type==='content_block_delta'&&ev.delta&&ev.delta.type==='text_delta'){text+=ev.delta.text;if(fresh())$('out').textContent=text}
    else if(ev.type==='message_delta'&&ev.delta&&ev.delta.stop_reason==='max_tokens')cut=true;
    else if(ev.type==='message_delta'&&ev.delta&&ev.delta.stop_reason==='refusal')st='declined';
    else if(ev.type==='error')st='interrupted'}}
  if(st)throw new Error(st);
  if(fresh()){chatLog.push({role:'user',content:q},{role:'assistant',content:text});$('status').textContent=cut?T.cut:''}
 }catch(e){
  if(!st)st=e.name==='AbortError'?'stopped':'net';
  if(st==='badKey'){memKey=null;store.del(KEYK);aiState='badKey'}
  if(fresh()){$('status').textContent=T[st]}
 }
 if(ctl===mine){$('stop').hidden=true;syncKey();if(st==='badKey')$('status').textContent=T.badKey}
}
$('ask').onclick=()=>ask($('q').value);$('q').onkeydown=e=>{if(e.key==='Enter'&&!$('ask').disabled)ask($('q').value)};
[...$('quick').children].forEach(b=>b.onclick=()=>ask(b.dataset.q));$('stop').onclick=()=>ctl&&ctl.abort();

// India city list: country-state-city (npm). The file is world-wide (about 8 MB), so only the India rows are kept on the phone.
const INK={AN:'Andaman and Nicobar Islands',AP:'Andhra Pradesh',AR:'Arunachal Pradesh',AS:'Assam',BR:'Bihar',CH:'Chandigarh',CT:'Chhattisgarh',DH:'Dadra and Nagar Haveli and Daman and Diu',DD:'Daman and Diu',DN:'Dadra and Nagar Haveli',DL:'Delhi',GA:'Goa',GJ:'Gujarat',HP:'Himachal Pradesh',HR:'Haryana',JH:'Jharkhand',JK:'Jammu and Kashmir',KA:'Karnataka',KL:'Kerala',LA:'Ladakh',LD:'Lakshadweep',MH:'Maharashtra',ML:'Meghalaya',MN:'Manipur',MP:'Madhya Pradesh',MZ:'Mizoram',NL:'Nagaland',OR:'Odisha',PB:'Punjab',PY:'Puducherry',RJ:'Rajasthan',SK:'Sikkim',TG:'Telangana',TN:'Tamil Nadu',TR:'Tripura',UP:'Uttar Pradesh',UT:'Uttarakhand',WB:'West Bengal'};
const CITYK='taara:in1', CITY_URLS=['https://cdn.jsdelivr.net/npm/country-state-city@3.2.1/lib/assets/city.json','https://unpkg.com/country-state-city@3.2.1/lib/assets/city.json'];
function indiaRows(j){
 const out=[],num=x=>parseFloat(x);
 if(!Array.isArray(j)||!j.length)throw new Error('format');
 if(Array.isArray(j[0])){
  const nc=j[0].length,cnt=new Array(nc).fill(0);
  for(const r of j)for(let c=0;c<nc;c++)if(r[c]==='IN')cnt[c]++;
  const ci=cnt.indexOf(Math.max(...cnt));if(cnt[ci]<200)throw new Error('format');
  const rows=j.filter(r=>r[ci]==='IN');
  const frac=(c,f)=>rows.filter(r=>f(r[c])).length/rows.length;
  let si=-1,la=-1,lo=-1,ni=-1;
  for(let c=0;c<nc;c++){if(c===ci)continue;
   if(si<0&&frac(c,v=>v in INK||Object.values(INK).includes(v))>.8)si=c;
   else if(la<0&&frac(c,v=>num(v)>=6&&num(v)<=38)>.97)la=c;
   else if(lo<0&&frac(c,v=>num(v)>=67&&num(v)<=98)>.97)lo=c}
  for(let c=0;c<nc;c++)if(![ci,si,la,lo].includes(c)&&ni<0&&isNaN(num(rows[0][c])))ni=c;
  if(si<0||la<0||lo<0||ni<0)throw new Error('format');
  for(const r of rows)out.push([String(r[ni]),String(r[si]),+(+r[la]).toFixed(4),+(+r[lo]).toFixed(4)]);
 }else{
  for(const r of j)if((r.countryCode||r.country_code)==='IN')out.push([String(r.name),String(r.stateCode||r.state_code),+(+r.latitude).toFixed(4),+(+r.longitude).toFixed(4)]);
 }
 return out.filter(r=>r[0]&&isFinite(r[2])&&isFinite(r[3]));
}
function useRows(rows){const states={};for(const r of rows)states[r[1]]=INK[r[1]]||r[1];indiaData={rows,states};fillCities();$('cityinfo').textContent=($('cityinfo').textContent+' '+T.dlDone(rows.length)).trim()}
const _fc=fillCities;fillCities=function(){_fc();const s=$('state').value;$('dlcity').hidden=!!indiaData||!s||s==='world'||s==='custom'};
$('dlcity').onclick=async()=>{
 const b=$('dlcity');b.disabled=true;b.textContent=T.dlBusy;let ok=false;
 for(const u of CITY_URLS){try{const r=await fetch(u);if(!r.ok)continue;const rows=indiaRows(await r.json());if(rows.length<1000)continue;store.set(CITYK,{v:1,rows});useRows(rows);ok=true;break}catch(e){}}
 b.disabled=false;b.textContent=T.dlCity;if(!ok)$('cityinfo').textContent=T.dlFail;
};
{const c=store.get(CITYK);if(c&&c.v===1&&Array.isArray(c.rows)&&c.rows.length>1000){indiaData={rows:c.rows,states:Object.fromEntries(c.rows.map(r=>[r[1],INK[r[1]]||r[1]]))};fillCities()}}
'''
art=art[:i]+tail+art[j:]
art=art.replace('paint();off(\'connecting\');','')  # safety (already removed with tail)
os.makedirs('dist/pwa',exist_ok=True)
csp="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://api.anthropic.com https://cdn.jsdelivr.net https://unpkg.com; manifest-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'none'"
head=f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta http-equiv="Content-Security-Policy" content="{csp}"><meta name="theme-color" content="#11132a"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Taara"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="apple-touch-icon.png"></head><body>
'''
reg="\n<script>if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));</script>\n</body></html>"
art=art.replace('</body></html>','')
open('dist/pwa/index.html','w').write(head+art+reg)
V='4.7.0'
open('dist/pwa/sw.js','w').write(f'''const VERSION='{V}',CACHE='taara-'+VERSION;
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))}});
self.addEventListener('activate',e=>{{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('taara-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))}});
self.addEventListener('fetch',e=>{{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
 if(u.origin!==location.origin&&!font)return; // AI and city downloads go straight to the network
 e.respondWith(caches.match(r,{{ignoreSearch:true}}).then(hit=>hit||fetch(r).then(res=>{{if(res&&(res.ok||res.type==='opaque'))caches.open(CACHE).then(c=>c.put(r,res.clone()));return res}}).catch(()=>r.mode==='navigate'?caches.match('index.html'):Response.error())))}});
''')
open('dist/pwa/manifest.webmanifest','w').write(json.dumps({"name":"Taara AI Vedic Astrology","short_name":"Taara","description":"Vedic kundli, dashas, KP, Ashtakvarga, rashifal in English and Hindi","start_url":"./index.html","scope":"./","display":"standalone","background_color":"#11132a","theme_color":"#11132a","lang":"en","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]},indent=1))
def icon(sz,pad,fn):
    S=sz*2;im=Image.new('RGB',(S,S),'#11132a');d=ImageDraw.Draw(im)
    m=int(S*pad);a,b=m,S-m;g='#eaac42';w=max(4,S//64)
    d.rectangle([a,a,b,b],outline=g,width=w);d.line([a,a,b,b],fill=g,width=w);d.line([a,b,b,a],fill=g,width=w)
    c=S//2;d.polygon([(c,a),(b,c),(c,b),(a,c)],outline=g,fill=None,width=w)
    r=int(S*.06);d.ellipse([c-r,c-r,c+r,c+r],fill=g)
    im.resize((sz,sz),Image.LANCZOS).save('dist/pwa/'+fn)
icon(192,.22,'icon-192.png');icon(512,.22,'icon-512.png');icon(180,.2,'apple-touch-icon.png');pass
open('dist/pwa/README.md','w').write('''# Taara (Vedic astrology app)

Everything is in this one folder (flat, no sub-folders), so it can be uploaded from the GitHub website on a phone.

## Put it online (GitHub Pages)
1. On github.com create a new public repository, for example `taara`.
2. Tap Add file > Upload files and upload ALL files from this folder: index.html, sw.js, manifest.webmanifest, the five .png icons and this README. Commit.
3. Settings > Pages > Source: Deploy from a branch > main > / (root) > Save.
4. After a minute open https://YOUR-USERNAME.github.io/taara/

## Install
- Android (Chrome): menu > Install app / Add to Home screen.
- iPhone (Safari): Share > Add to Home Screen.

## AI reader
The AI tab needs your own Anthropic API key (console.anthropic.com). It is stored only in this browser and sent only to api.anthropic.com. Everything else works without a key.

## Updating
When you change any file, edit `VERSION` at the top of sw.js (for example 4.0.1), otherwise phones keep the old cached copy.

## Honest notes
Calculations are done on the phone (Lahiri ayanamsa, Meeus Moon, Standish/Schlyter planets). Planet longitudes agree with the reference app to roughly 1 arc-minute (Jupiter and Saturn up to about 3). Astrology itself is not scientifically validated.
''')
print('ok',len(art))
