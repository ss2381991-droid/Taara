// ---------- Palm reading: photo from camera or gallery, AI traces each line, overlay + detailed reading ----------
Object.assign(STR.en,{navPalm:'Palm reading'});Object.assign(STR.hi,{navPalm:'हस्तरेखा'});
let visionComplete=null;
const PALM={hand:store.get('taara:hand')||'right',img:null,res:null,sel:null,busy:false,err:'',ans:store.get('taara:palmans')||{},show:false,qa:[],qbusy:false,qerr:'',qtext:'',aiFilled:false,autoFilled:false,autoKeys:[],auto:'',box:null,marking:false,thumb:null};
const PL_LINES=[
 {id:'life',c:'#e8590c',n:['Life line','जीवन रेखा'],w:['Vitality, energy and the big changes in life. Its length does not show how long a person lives.','जीवन शक्ति, ऊर्जा और जीवन के बड़े बदलाव। इसकी लंबाई उम्र नहीं बताती।']},
 {id:'head',c:'#1c7ed6',n:['Head line','मस्तिष्क रेखा'],w:['Way of thinking: logic, imagination, focus and how you learn.','सोचने का ढंग: तर्क, कल्पना, एकाग्रता और सीखने का तरीका।']},
 {id:'heart',c:'#e03131',n:['Heart line','हृदय रेखा'],w:['Emotions and relationships: how you give and receive affection.','भावनाएँ और रिश्ते: आप स्नेह कैसे देते और लेते हैं।']},
 {id:'fate',c:'#2f9e44',n:['Fate line','भाग्य रेखा'],w:['Career path, responsibility and sense of direction. Many people do not have a clear one.','करियर की राह, ज़िम्मेदारी और दिशा की समझ। कई लोगों में यह साफ़ नहीं होती।']},
 {id:'sun',c:'#9c36b5',n:['Sun line','सूर्य रेखा'],w:['Recognition, creativity and the wish to be seen for your work.','पहचान, रचनात्मकता और अपने काम के लिए सराहना की चाह।']},
 {id:'mercury',c:'#0c8599',n:['Mercury line','बुध रेखा'],w:['Communication, business sense and everyday wellbeing habits.','संवाद, व्यापार बुद्धि और रोज़मर्रा की सेहत की आदतें।']},
 {id:'marriage',c:'#d6336c',n:['Marriage lines','विवाह रेखाएँ'],w:['Close partnerships and how important they are in your life.','निकट साझेदारी और जीवन में उनका महत्त्व।']}];
const PL_PATH={life:'M130 188 C100 225 96 280 130 330',head:'M126 200 C165 212 205 225 247 248',heart:'M248 182 C214 164 170 160 132 170',fate:'M172 332 C165 290 178 245 174 205',sun:'M207 300 C209 260 207 235 206 200',mercury:'M152 322 C190 285 222 240 240 200',marriage:'M252 168 L233 170 M252 176 L236 177'};
const PL_MOUNTS={jupiter:['Mount of Jupiter (under the index finger)','बृहस्पति पर्वत (तर्जनी के नीचे)'],saturn:['Mount of Saturn (under the middle finger)','शनि पर्वत (मध्यमा के नीचे)'],apollo:['Mount of Apollo or Sun (under the ring finger)','सूर्य पर्वत (अनामिका के नीचे)'],mercury:['Mount of Mercury (under the little finger)','बुध पर्वत (कनिष्ठा के नीचे)'],venus:['Mount of Venus (thumb base)','शुक्र पर्वत (अंगूठे का आधार)'],luna:['Mount of the Moon (palm edge near the wrist)','चंद्र पर्वत (कलाई के पास हथेली का किनारा)'],mars:['Mounts of Mars (inner and outer palm)','मंगल पर्वत (हथेली के अंदर और बाहर)']};
function palmDiagram(sel){
 const dim=sel?'.22':'1';
 let s='<svg viewBox="0 0 300 360" role="img" aria-label="'+B('Typical positions of the main palm lines','हथेली की मुख्य रेखाओं की सामान्य जगह')+'"><g style="fill:#f3dcc8;stroke:#c9a68c;stroke-width:2">'
  +'<rect x="100" y="48" width="34" height="108" rx="17"/><rect x="138" y="28" width="36" height="128" rx="18"/><rect x="178" y="44" width="34" height="112" rx="17"/><rect x="216" y="82" width="30" height="74" rx="15"/>'
  +'<path d="M95 150 L95 285 Q95 336 150 341 L200 341 Q252 336 252 285 L252 150 Z"/><path d="M98 262 Q44 232 48 188 Q52 160 74 166 Q94 172 104 206 Z"/></g><g style="fill:none;stroke-linecap:round;stroke-linejoin:round">';
 for(const l of PL_LINES){const on=sel===l.id;s+=`<path d="${PL_PATH[l.id]}" style="stroke:#fff;stroke-width:${on?9:7};opacity:${sel&&!on?'.15':'.9'}"/><path data-id="${l.id}" d="${PL_PATH[l.id]}" style="stroke:${l.c};stroke-width:${on?6:4};opacity:${sel&&!on?dim:'1'};cursor:pointer"/>`}
 return s+'</g></svg>'}
function palmLegend(host,onPick,sel){
 for(const l of PL_LINES){const r=el('button',null,'palmrow');r.type='button';r.setAttribute('aria-pressed',sel===l.id?'true':'false');
  const d=document.createElement('i');d.style.background=l.c;r.append(d);const t=document.createElement('span');const b=document.createElement('b');b.textContent=l.n[LANG==='hi'?1:0];t.append(b,document.createTextNode(' '+l.w[LANG==='hi'?1:0]));r.append(t);r.onclick=()=>onPick(sel===l.id?null:l.id);host.append(r)}}
// photo -> small JPEG
function palmPrep(file){return new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();
 im.onload=()=>{const m=1280,k=Math.min(1,m/Math.max(im.naturalWidth,im.naturalHeight)),w=Math.round(im.naturalWidth*k),h=Math.round(im.naturalHeight*k),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);URL.revokeObjectURL(u);ok({url:c.toDataURL('image/jpeg',.85),w,h,im:c})};
 im.onerror=()=>{URL.revokeObjectURL(u);no(new Error('img'))};im.src=u})}
function palmDraw(cv,P,sel){
 const W=Math.min(cv.parentElement.clientWidth||360,560),H=Math.round(W*P.img.h/P.img.w);cv.width=W*2;cv.height=H*2;cv.style.width=W+'px';cv.style.height=H+'px';
 const g=cv.getContext('2d');g.scale(2,2);g.drawImage(P.img.im,0,0,W,H);
 if(P.box){g.save();g.setLineDash([7,5]);g.lineWidth=2.5;g.strokeStyle='#37d67a';g.strokeRect(P.box.x0*W,P.box.y0*H,(P.box.x1-P.box.x0)*W,(P.box.y1-P.box.y0)*H);g.restore()}
 if(!P.res)return;
 let n=0;
 for(const l of PL_LINES){n++;const r=(P.res.lines||[]).find(x=>x.id===l.id);if(!r||!r.visible||!Array.isArray(r.paths))continue;
  const on=sel===l.id;g.globalAlpha=sel&&!on?.22:1;g.lineCap='round';g.lineJoin='round';
  let lab=null;
  for(const p of r.paths){const q=(p||[]).filter(a=>Array.isArray(a)&&a.length>=2&&isFinite(a[0])&&isFinite(a[1])).map(a=>[Math.max(0,Math.min(1,+a[0]))*W,Math.max(0,Math.min(1,+a[1]))*H]);if(q.length<2)continue;
   const tr=()=>{g.beginPath();g.moveTo(q[0][0],q[0][1]);for(let i=1;i<q.length-1;i++){g.quadraticCurveTo(q[i][0],q[i][1],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2)}g.lineTo(q[q.length-1][0],q[q.length-1][1])};
   tr();g.strokeStyle='#fff';g.lineWidth=on?8:6;g.stroke();tr();g.strokeStyle=l.c;g.lineWidth=on?5:3.4;g.stroke();
   if(!lab)lab=q[Math.floor(q.length/2)]}
  if(lab){g.beginPath();g.arc(lab[0],lab[1],10,0,7);g.fillStyle=l.c;g.fill();g.lineWidth=2;g.strokeStyle='#fff';g.stroke();g.fillStyle='#fff';g.font='bold 12px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(String(n),lab[0],lab[1]+.5)}
  g.globalAlpha=1}}

function palmFeatList(){let s='';for(const l of PL_LINES){s+=l.id+': '+PR[l.id].q.map(q=>q.id+'='+q.o.map(o=>o.id).join('|')).join('; ')+'\n'}return s}
function palmPrompt(){
 const lang=LNAME[UL]||'English';
 return `You are a careful, kind palmistry (hasta samudrika) reader inside a Vedic astrology app. You are shown a photo of a palm. Reply with ONLY one JSON object, no other text, no code fences. Write every text field in ${lang}. Keep the "id" values and enum values exactly as given in English.
Schema:
{"photo":{"ok":true|false,"issue":"why the photo cannot be read (not a palm, too dark, blurry, fingers cut off), or empty"},
"hand_shape":{"type":"earth|air|fire|water","reading":"1-2 sentences"},
"lines":[{"id":"life|head|heart|fate|sun|mercury|marriage","visible":true|false,"strength":"strong|medium|faint","paths":[[[x,y],...]],"f":{"<feature id>":"<option id>"},"traits":["short phrases"],"reading":"2-4 plain sentences"}],
"mounts":[{"id":"jupiter|saturn|apollo|mercury|venus|luna|mars","prominence":"high|normal|low","reading":"one sentence"}],
"summary":"3-5 sentences","caution":"one sentence"}
Rules for paths: x is the fraction of image width from the left (0 to 1), y the fraction of image height from the top (0 to 1). Trace each clearly visible line with 6 to 12 points from start to end, following the line itself. "marriage" may have several short paths; every other line has one path. If a line cannot be seen, set visible false and paths []. Never invent lines that are not in the photo. Include all seven line ids in "lines" and all seven mount ids in "mounts".
Rules for "f": for each line give the features you can judge from the photo using ONLY these feature=option ids (omit a feature you cannot judge):
${palmFeatList()}
Rules for readings: describe what the line looks like, then what tradition says it suggests, using hedged wording ("traditionally taken to suggest"). Do not predict death or lifespan, diagnose illness, predict pregnancy or specific events, or frighten the person. The length of the life line does not show how long a person lives. Be warm and specific to what is visible.`}
function palmErrMsg(e){const m=String(e&&e.message||e);
 return m==='nokey'||m==='novision'?B('This part needs the AI. Add your Anthropic key in the AI section of My Kundli, then try again. The guided reading above works without a key.','यह भाग AI से चलता है। My Kundli के AI भाग में अपनी Anthropic कुंजी जोड़ें, फिर दोबारा कोशिश करें। ऊपर का गाइडेड पठन बिना कुंजी के चलता है।'):m.startsWith('http')?B('The AI service refused the request ('+m+'). Check your key and try again.','AI सेवा ने अनुरोध अस्वीकार किया ('+m+')। कुंजी जाँचकर फिर कोशिश करें।'):B('That could not be completed. Try again, or use a clearer photo.','यह पूरा नहीं हो सका। दोबारा कोशिश करें या साफ़ फ़ोटो लें।')}
function palmPrefill(res){const a=PALM.ans;
 for(const r of res.lines||[]){if(!PR[r.id])continue;
  if(r.f&&typeof r.f==='object')for(const [k,v] of Object.entries(r.f)){if(palmOpt(r.id,k,v))a[r.id+'.'+k]=v}
  if(r.visible===false){const k=r.id==='marriage'?'count':'pres',v=r.id==='marriage'?'none':'absent';if(palmOpt(r.id,k,v))a[r.id+'.'+k]=v}}
 if(res.hand_shape&&PR_HAND.o.some(o=>o.id===res.hand_shape.type))a.hand=res.hand_shape.type;
 for(const m of res.mounts||[])if(PR_MOUNT[m.id]&&['high','normal','low'].includes(m.prominence))a['m.'+m.id]=m.prominence;
 store.set('taara:palmans',a);PALM.aiFilled=true;PALM.autoFilled=false;PALM.autoKeys=[];PALM.show=true}

function palmRotate(dir){const s=PALM.img.im,c=document.createElement('canvas');c.width=s.height;c.height=s.width;const g=c.getContext('2d');if(dir<0){g.translate(0,c.height);g.rotate(-Math.PI/2)}else{g.translate(c.width,0);g.rotate(Math.PI/2)}g.drawImage(s,0,0);PALM.img={url:c.toDataURL('image/jpeg',.85),w:c.width,h:c.height,im:c};PALM.box=null;PALM.res=null;paintPalm()}
function palmLocal(){
 if(!PALM.img||PALM.busy)return;
 const bx=PALM.box;
 if(!bx||bx.x1-bx.x0<.12||bx.y1-bx.y0<.1){PALM.err=B('First draw a box around your palm on the photo (tap "Draw the palm box", then drag).','पहले फ़ोटो पर अपनी हथेली के चारों ओर एक बॉक्स बनाएँ ("हथेली का बॉक्स बनाएँ" दबाकर खींचें)।');paintPalm();return}
 PALM.busy=true;PALM.err='';PALM.auto='';PALM.marking=false;paintPalm();
 setTimeout(()=>{
  let a=null;try{if(PALM.thumb)a=palmAnalyseBox(PALM.img.im,bx,PALM.thumb);else{const x=palmAnalyseBox(PALM.img.im,bx,'L'),y=palmAnalyseBox(PALM.img.im,bx,'R');a=x.ok&&y.ok?(y.score>x.score?y:x):(x.ok?x:y)}}catch(e){a={ok:false,code:'error'}}
  PALM.busy=false;
  if(!a.ok){PALM.err=B('The box is too small or could not be read. Draw it around the whole palm and try again.','बॉक्स बहुत छोटा है या पढ़ा नहीं जा सका। पूरी हथेली के चारों ओर बनाकर फिर कोशिश करें।');paintPalm();return}
  const SHOW=['life','head'];PALM.res={offline:true,photo:{ok:true},lines:PL_LINES.map(l=>({id:l.id,visible:SHOW.includes(l.id)&&!!a.paths[l.id],paths:SHOW.includes(l.id)?(a.paths[l.id]||[]):[]}))};PALM.sel=null;
  for(const k of PALM.autoKeys)delete PALM.ans[k];PALM.autoKeys=[];PALM.aiFilled=false;
  if(a.found<1){PALM.autoFilled=false;PALM.auto=B('The main lines could not be found clearly inside the box, so nothing was filled in. Check that the box covers the palm and the photo is sharp and evenly lit, or answer the questions yourself below.','बॉक्स के अंदर मुख्य रेखाएँ साफ़ नहीं मिलीं, इसलिए कुछ नहीं भरा गया। देखें कि बॉक्स हथेली को ढकता है और फ़ोटो साफ़ व बराबर रोशनी वाली है, या नीचे ख़ुद जवाब चुनें।')}
  else{let n=0;for(const [k,v] of Object.entries(a.F)){if(k!=='life.len'&&k!=='head.len')continue;const [ln,q]=k.split('.');if(palmOpt(ln,q,v)&&!PALM.ans[k]){PALM.ans[k]=v;PALM.autoKeys.push(k);n++}}
   store.set('taara:palmans',PALM.ans);PALM.autoFilled=n>0;PALM.show=n>0;
   const names=['life','head'].filter(id=>a.paths[id]).map(id=>PL_LINES.find(l=>l.id===id).n[LANG==='hi'?1:0]).join(', ');
   PALM.auto=B('Found on your phone: '+(names||'no main line')+'. Filled in '+n+' answers from them. The drawn lines are only approximate (tested on a few photos: angle changes can shift them) and only the line lengths are filled; everything else (shape, depth, heart line, marks) is left for you or for the AI button, which is far more accurate.','आपके फ़ोन पर मिलीं: '+(names||'कोई मुख्य रेखा नहीं')+'। इनसे '+n+' जवाब भरे गए। खींची गई रेखाएँ सिर्फ़ अनुमानित हैं (कुछ ही फ़ोटो पर परखी गई हैं; कोण बदलने पर खिसक सकती हैं) और सिर्फ़ रेखाओं की लंबाई भरी गई है; बाक़ी सब (आकार, गहराई, हृदय रेखा, चिह्न) आप ख़ुद भरें या कहीं ज़्यादा सटीक AI बटन से पढ़वाएँ।')}
  paintPalm()},40)}
async function palmRun(){
 if(!PALM.img||PALM.busy)return;
 PALM.busy=true;PALM.err='';PALM.res=null;paintPalm();
 try{
  if(!visionComplete)throw new Error('novision');
  if(typeof hasKeyNow==='function'&&!hasKeyNow())throw new Error('nokey');
  const data=PALM.img.url.split(',')[1];
  const txt=await visionComplete(palmPrompt(),[{type:'image',source:{type:'base64',media_type:'image/jpeg',data}},{type:'text',text:`This is the ${PALM.hand==='left'?'left':'right'} hand. Read the palm.`}]);
  const a=txt.indexOf('{'),b=txt.lastIndexOf('}');const res=JSON.parse(txt.slice(a,b+1));
  if(!res||!res.photo)throw new Error('shape');
  if(res.photo.ok===false){PALM.err=B('This photo could not be read: ','इस फ़ोटो को पढ़ा नहीं जा सका: ')+(res.photo.issue||'');PALM.busy=false;paintPalm();return}
  PALM.res=res;PALM.sel=null;palmPrefill(res)}
 catch(e){PALM.err=palmErrMsg(e)}
 PALM.busy=false;paintPalm()}
// ----- guided reading (no AI) -----
function palmQuestion(host,key,q,ix){
 const row=el('div',null,'palmq');row.append(el('b',q.t[ix]));const g=el('div',null,'row');
 q.o.forEach(o=>{const b=button(o.l[ix],()=>{PALM.autoKeys=PALM.autoKeys.filter(x=>x!==key);if(PALM.ans[key]===o.id)delete PALM.ans[key];else PALM.ans[key]=o.id;store.set('taara:palmans',PALM.ans);[...g.children].forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.o===PALM.ans[key])))},PALM.ans[key]===o.id);b.dataset.o=o.id;g.append(b)});
 row.append(g);host.append(row)}
const PR_PRESENT_Q={fate:'pres',sun:'pres',mercury:'pres',marriage:'count'};
function palmRead(host){
 const ix=LANG==='hi'?1:0,a=PALM.ans;host.textContent='';
 if(!Object.keys(a).some(k=>a[k])){host.append(el('p',B('Pick a few answers above first, then press Read my palm.','पहले ऊपर कुछ जवाब चुनें, फिर "मेरी हथेली पढ़ें" दबाएँ।'),'note'));return}
 host.append(el('h3',B('Your reading','आपका पठन')));
 if(PALM.autoFilled)host.append(el('p',B('Some answers were detected from your photo on this phone (experimental). Compare them with your own palm and change anything that looks wrong, then press the button again.','कुछ जवाब आपकी फ़ोटो से इसी फ़ोन पर पहचाने गए हैं (प्रयोगात्मक)। उन्हें अपनी हथेली से मिलाएँ, कुछ ग़लत लगे तो बदलें और बटन फिर दबाएँ।'),'muted'));
 if(PALM.aiFilled)host.append(el('p',B('Some answers were filled in by the AI from your photo. Compare them with your own palm and change anything that looks wrong, then press the button again.','कुछ जवाब AI ने आपकी फ़ोटो से भरे हैं। उन्हें अपनी हथेली से मिलाएँ, कुछ ग़लत लगे तो बदलें और बटन फिर दबाएँ।'),'muted'));
 host.append(el('h3',B('Overall picture','कुल तस्वीर'),'gap'));
 const ho=a.hand&&PR_HAND.o.find(o=>o.id===a.hand);if(ho)host.append(el('p',ho.x[ix]));
 const cb=palmCombine(a);for(const c of cb)host.append(el('p',c[ix]));
 if(!ho&&!cb.length)host.append(el('p',B('Answer more questions about two or more lines to see how they work together.','दो या ज़्यादा रेखाओं के बारे में और जवाब चुनें, तब पता चलेगा कि वे साथ में क्या बताती हैं।'),'muted'));
 host.append(el('h3',B('Line by line','रेखा दर रेखा'),'gap'));
 PL_LINES.forEach((l,i)=>{const ln=PR[l.id],d=el('details');d.open=true;
  const sm=document.createElement('summary'),dot=document.createElement('i');dot.className='palmdot';dot.style.background=l.c;sm.append(dot,document.createTextNode(`${i+1}. ${l.n[ix]}`));d.append(sm);
  d.append(el('p',B('What it shows: ','यह क्या दिखाती है: ')+l.w[ix],'muted'));
  const pk=PR_PRESENT_Q[l.id],pv=pk&&a[l.id+'.'+pk],absent=pv==='absent'||pv==='none';
  let n=0;
  for(const q of ln.q){const v=a[l.id+'.'+q.id];if(!v)continue;if(absent&&q.id!==pk)continue;const o=q.o.find(x=>x.id===v);if(!o)continue;n++;
   const p=el('p'),bb=document.createElement('b');bb.textContent=q.t[ix]+' '+o.l[ix]+': ';p.append(bb,document.createTextNode(o.x[ix]));d.append(p)}
  if(!n)d.append(el('p',B('No answers for this line yet. Answer its questions above to read it.','इस रेखा के जवाब अभी नहीं चुने। इसे पढ़ने के लिए ऊपर इसके सवाल चुनें।'),'muted'));
  else d.append(el('p',B('To reflect on: ','सोचने के लिए: ')+ln.refl[ix],'note'));
  host.append(d)});
 const ms=Object.keys(PR_MOUNT).filter(k=>a['m.'+k]==='high'||a['m.'+k]==='low');
 if(ms.length){host.append(el('h3',B('Mounts of the palm','हथेली के पर्वत'),'gap'));for(const k of ms){const t=PR_MOUNT[k][a['m.'+k]][ix],p=el('p'),bb=document.createElement('b');bb.textContent=PL_MOUNTS[k][ix]+' · '+(a['m.'+k]==='high'?B('high','उभरा'):B('low','दबा'))+': ';p.append(bb,document.createTextNode(t));host.append(p)}}
 host.append(el('p',B('Palmistry is a traditional art with no scientific support for predicting events, health or lifespan. Treat this reading as a mirror for reflection, and speak to a doctor or trusted adviser for real decisions.','हस्तरेखा एक पारंपरिक कला है; घटनाओं, स्वास्थ्य या उम्र की भविष्यवाणी का कोई वैज्ञानिक आधार नहीं है। इस पठन को सोचने का दर्पण मानें और असली फ़ैसलों के लिए डॉक्टर या भरोसेमंद सलाहकार से बात करें।'),'note'))}
// ----- ask the AI -----
function palmContext(){const a=PALM.ans,out=[];
 for(const l of PL_LINES){const ln=PR[l.id],bits=[];for(const q of ln.q){const v=a[l.id+'.'+q.id],o=v&&q.o.find(x=>x.id===v);if(o)bits.push(q.t[0]+' '+o.l[0])}if(bits.length)out.push(l.n[0]+': '+bits.join('; '))}
 if(a.hand){const o=PR_HAND.o.find(x=>x.id===a.hand);if(o)out.push('Hand: '+o.l[0])}
 const ms=Object.keys(PR_MOUNT).filter(k=>a['m.'+k]==='high'||a['m.'+k]==='low').map(k=>PL_MOUNTS[k][0]+' '+a['m.'+k]);if(ms.length)out.push('Mounts: '+ms.join(', '));
 if(PALM.res&&PALM.res.summary)out.push('AI photo summary: '+PALM.res.summary);
 return out.length?'The person described their '+PALM.hand+' palm:\n'+out.join('\n'):'The person has not described their palm yet.'}
async function palmAsk(q){
 q=(q||'').trim();if(!q||PALM.qbusy)return;PALM.qbusy=true;PALM.qerr='';paintAsk();
 try{if(!visionComplete)throw new Error('novision');if(typeof hasKeyNow==='function'&&!hasKeyNow())throw new Error('nokey');
  const sys=`You are a careful, kind palmistry guide inside a Vedic astrology app. The person has described their palm and now asks a question. Answer in ${LNAME[UL]||'English'}, in plain language, in about 4 to 8 sentences unless they ask for more. Ground the answer in the palm details given and in traditional palmistry, using hedged wording. If a detail they ask about was not described, say so and tell them what to look for. Do not predict death, lifespan, illness, pregnancy or specific events, and do not diagnose: if asked, say gently that palmistry cannot tell this and suggest a professional. Briefly answer related astrology questions if you can; otherwise say it is outside palm reading.`;
  const txt=await visionComplete(sys,[{type:'text',text:palmContext()+'\n\nQuestion: '+q}]);
  PALM.qa.push({q,a:String(txt).trim()});PALM.qtext=''}
 catch(e){PALM.qerr=palmErrMsg(e)}
 PALM.qbusy=false;paintAsk()}
function paintAsk(){
 const h=document.getElementById('palmask');if(!h)return;h.textContent='';
 const chips=LANG==='hi'?['मेरी हथेली करियर के बारे में क्या कहती है?','मेरी मस्तिष्क और हृदय रेखा साथ में क्या बताती हैं?','मेरी ताक़त क्या हैं?','मुझे किस पर काम करना चाहिए?']:['What does my palm say about my career?','How do my head and heart lines work together?','What are my strengths?','What should I work on?'];
 const cr=el('div',null,'row');chips.forEach(c=>cr.append(button(c,()=>palmAsk(c))));h.append(cr);
 const ta=document.createElement('textarea');ta.rows=3;ta.value=PALM.qtext;ta.placeholder=B('Ask anything about your palm…','अपनी हथेली के बारे में कुछ भी पूछें…');ta.setAttribute('aria-label',ta.placeholder);ta.oninput=()=>{PALM.qtext=ta.value};h.append(ta);
 const r=el('div',null,'row'),go=button(PALM.qbusy?B('Thinking…','सोच रहा है…'):B('Ask AI','AI से पूछें'),()=>palmAsk(ta.value));go.classList.add('primary');go.disabled=PALM.qbusy;r.append(go);h.append(r);
 if(PALM.qerr){const p=el('p',PALM.qerr,'note');p.setAttribute('role','alert');h.append(p)}
 for(const x of PALM.qa.slice().reverse()){const d=el('div',null,'palmqa'),p=el('p'),b=document.createElement('b');b.textContent=x.q;p.append(b);d.append(p);x.a.split(/\n\s*\n/).forEach(t=>d.append(el('p',t)));h.append(d)}}
function palmInit(){
 const nav=document.querySelector('.main-nav'),kv=document.getElementById('kundliview');if(!nav||!kv)return;
 const b=document.createElement('button');b.type='button';b.dataset.view='palmview';b.setAttribute('aria-pressed','false');b.dataset.i='navPalm';nav.append(b);
 const v=document.createElement('div');v.id='palmview';v.className='view';v.hidden=true;(document.getElementById('milanview')||kv).after(v)}
palmInit();
function paintPalm(){
 const v=document.getElementById('palmview');if(!v)return;const ix=LANG==='hi'?1:0;v.textContent='';
 const intro=el('section',null,'card');intro.append(el('h2',B('Palm reading','हस्तरेखा पठन')),
  el('p',B('Two ways to read your palm. The guided reading works without any key: look at your palm, pick what you see for each line, and the app explains every line in detail from traditional palmistry rules. Optionally, the AI can read your photo, fill the answers for you, draw the lines on the photo and answer your own questions. Palmistry is a traditional art, not a science: use it for reflection, not as a prediction of facts.','हस्तरेखा पढ़ने के दो तरीक़े हैं। गाइडेड पठन बिना किसी कुंजी के चलता है: अपनी हथेली देखें, हर रेखा के लिए जो दिखे वह चुनें, और ऐप पारंपरिक हस्तरेखा नियमों से हर रेखा को विस्तार से समझाता है। चाहें तो AI आपकी फ़ोटो पढ़कर जवाब भर सकता है, फ़ोटो पर रेखाएँ बना सकता है और आपके सवालों के जवाब दे सकता है। हस्तरेखा एक पारंपरिक कला है, विज्ञान नहीं: इसे आत्म-चिंतन के लिए देखें, तथ्यों की भविष्यवाणी की तरह नहीं।')));
 v.append(intro);
 // 1 photo
 const c1=el('section',null,'card');c1.append(el('h3',B('1. Your palm photo (optional)','1. आपकी हथेली की फ़ोटो (वैकल्पिक)')));
 const hr=el('div',null,'row');
 hr.append(button(B('Right hand','दायाँ हाथ'),()=>{PALM.hand='right';store.set('taara:hand','right');paintPalm()},PALM.hand==='right'),button(B('Left hand','बायाँ हाथ'),()=>{PALM.hand='left';store.set('taara:hand','left');paintPalm()},PALM.hand==='left'));c1.append(hr);
 c1.append(el('p',B('Tradition reads the dominant hand (the one you write with) for your present and future, and the other hand for what you were born with.','परंपरा में प्रमुख हाथ (जिससे आप लिखते हैं) वर्तमान और भविष्य के लिए और दूसरा हाथ जन्मजात बातों के लिए देखा जाता है।'),'muted'));
 c1.append(el('p',B('Tips: open the palm flat with fingers slightly apart, use soft daylight without flash glare, hold the phone straight above and fill the frame with the whole palm.','सुझाव: हथेली सपाट खोलें, उँगलियाँ थोड़ी अलग रखें, फ़्लैश की चमक के बिना हल्की रोशनी लें, फ़ोन सीधा ऊपर रखें और पूरी हथेली फ़्रेम में लाएँ।'),'muted'));
 const mkIn=cap=>{const i=document.createElement('input');i.type='file';i.accept='image/*';if(cap)i.setAttribute('capture','environment');i.hidden=true;
  i.onchange=async()=>{const f=i.files&&i.files[0];if(!f)return;try{PALM.img=await palmPrep(f);PALM.res=null;PALM.err='';PALM.sel=null;paintPalm()}catch(e){PALM.err=B('This file could not be opened as a photo.','यह फ़ाइल फ़ोटो के रूप में नहीं खुल सकी।');paintPalm()}};return i};
 const cam=mkIn(true),gal=mkIn(false);
 const br=el('div',null,'row');br.append(button(B('Take a photo','कैमरे से फ़ोटो लें'),()=>cam.click()),button(B('Choose from gallery','गैलरी से चुनें'),()=>gal.click()),cam,gal);c1.append(br);

 const cvBox=el('div',null,'palmcv');c1.append(cvBox);
 if(PALM.img){const cv=document.createElement('canvas');cv.setAttribute('role','img');cv.setAttribute('aria-label',B('Your palm photo','आपकी हथेली की फ़ोटो'));cv.style.touchAction=PALM.marking?'none':'auto';cvBox.append(cv);requestAnimationFrame(()=>palmDraw(cv,PALM,PALM.sel));
  let drag=null;const pt=e=>{const r=cv.getBoundingClientRect();return [Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))]};
  cv.onpointerdown=e=>{if(!PALM.marking)return;drag=pt(e);cv.setPointerCapture(e.pointerId);e.preventDefault()};
  cv.onpointermove=e=>{if(!drag)return;const q=pt(e);PALM.box={x0:Math.min(drag[0],q[0]),y0:Math.min(drag[1],q[1]),x1:Math.max(drag[0],q[0]),y1:Math.max(drag[1],q[1])};PALM.res=null;palmDraw(cv,PALM,null)};
  cv.onpointerup=()=>{drag=null};
  const tr=el('div',null,'row');tr.append(button(B('Rotate ↺','घुमाएँ ↺'),()=>palmRotate(-1)),button(B('Rotate ↻','घुमाएँ ↻'),()=>palmRotate(1)),button(PALM.marking?B('Done drawing','बॉक्स पूरा हुआ'):B('Draw the palm box','हथेली का बॉक्स बनाएँ'),()=>{PALM.marking=!PALM.marking;paintPalm()},PALM.marking));c1.append(tr);
  const th=PALM.thumb,tt=el('div',null,'row');tt.append(button(B('Thumb on the left','अंगूठा बाईं ओर'),()=>{PALM.thumb='L';paintPalm()},th==='L'),button(B('Thumb on the right','अंगूठा दाईं ओर'),()=>{PALM.thumb='R';paintPalm()},th==='R'));c1.append(tt);
  c1.append(el('p',B('For on-phone analysis: 1) rotate the photo until the fingers point up, 2) optionally tell it which side your thumb is on (it works this out itself if you do not), 3) tap Draw the palm box and drag a box on the photo: top edge along the line where the fingers meet the palm, bottom edge at the wrist crease, left and right edges at the sides of the palm (not including the thumb). Then press Analyse.','फ़ोन पर जाँच के लिए: 1) फ़ोटो घुमाएँ ताकि उँगलियाँ ऊपर हों, 2) चाहें तो बताएँ कि अंगूठा किस तरफ़ है (न बताएँ तो ऐप ख़ुद पता लगाता है), 3) "हथेली का बॉक्स बनाएँ" दबाकर फ़ोटो पर बॉक्स खींचें: ऊपर का किनारा उस रेखा पर जहाँ उँगलियाँ हथेली से मिलती हैं, नीचे का किनारा कलाई की रेखा पर, और दाएँ-बाएँ किनारे हथेली के दोनों तरफ़ (अंगूठे को छोड़कर)। फिर "जाँचें" दबाएँ।'),'muted'));
  c1.append(el('p',B('The photo is sent to Anthropic only if you press the AI button, and it is never saved.','फ़ोटो केवल AI बटन दबाने पर Anthropic को भेजी जाती है और कभी सहेजी नहीं जाती।'),'muted'));
  const ar=el('div',null,'row');const lo=button(PALM.busy?B('Working…','काम चल रहा है…'):B('Analyse photo on this phone (no key)','इसी फ़ोन पर फ़ोटो जाँचें (कुंजी नहीं चाहिए)'),palmLocal);lo.classList.add('primary');lo.disabled=PALM.busy;const go=button(B('Let AI read it instead (more accurate)','इसके बदले AI से पढ़वाएँ (ज़्यादा सटीक)'),palmRun);go.disabled=PALM.busy;ar.append(lo,go);c1.append(ar);
  if(PALM.auto){c1.append(el('p',PALM.auto,'note'))}}
 if(PALM.err){const p=el('p',PALM.err,'note');p.setAttribute('role','alert');c1.append(p)}
 v.append(c1);
 // 2 describe
 const c2=el('section',null,'card');c2.append(el('h3',B('2. Describe your lines','2. अपनी रेखाएँ बताएँ')));
 c2.append(el('p',B('Open each line, find it on your palm using the drawing, and tap what matches. Skip anything you are not sure about: tap again to clear an answer.','हर रेखा खोलें, चित्र की मदद से उसे अपनी हथेली पर ढूँढें और जो मेल खाए उस पर टैप करें। जिस बात का यक़ीन न हो उसे छोड़ दें: जवाब हटाने के लिए फिर टैप करें।'),'muted'));
 PL_LINES.forEach((l,i)=>{const d=el('details'),sm=document.createElement('summary'),dot=document.createElement('i');dot.className='palmdot';dot.style.background=l.c;sm.append(dot,document.createTextNode(`${i+1}. ${l.n[ix]}`));d.append(sm);
  const mini=el('div',null,'palmmini');mini.innerHTML=palmDiagram(l.id);d.append(mini);
  d.append(el('p',B('Where to find it: ','कहाँ मिलेगी: ')+PR[l.id].find[ix],'muted'));
  for(const q of PR[l.id].q)palmQuestion(d,l.id+'.'+q.id,q,ix);
  c2.append(d)});
 const dh=el('details'),sh=document.createElement('summary');sh.textContent=B('Hand shape and mounts','हाथ का आकार और पर्वत');dh.append(sh);
 palmQuestion(dh,'hand',PR_HAND,ix);
 dh.append(el('p',B('Mounts are the soft pads of the palm. Tap High if the pad looks full and raised, Low if it looks flat or hollow.','पर्वत हथेली के मुलायम उभार हैं। उभार भरा और ऊँचा दिखे तो "उभरा", सपाट या धँसा दिखे तो "दबा" चुनें।'),'muted'));
 for(const k of Object.keys(PR_MOUNT))palmQuestion(dh,'m.'+k,{t:PL_MOUNTS[k],o:[{id:'high',l:['High','उभरा']},{id:'normal',l:['Normal','सामान्य']},{id:'low',l:['Low','दबा']}]},ix);
 c2.append(dh);
 const ar=el('div',null,'row'),rd=button(B('Read my palm','मेरी हथेली पढ़ें'),()=>{PALM.show=true;palmRead(rh);rh.scrollIntoView({behavior:'smooth',block:'start'})});rd.classList.add('primary');
 ar.append(rd,button(B('Clear answers','जवाब हटाएँ'),()=>{PALM.ans={};PALM.aiFilled=false;PALM.show=false;store.set('taara:palmans',{});paintPalm()}));c2.append(ar);
 v.append(c2);
 const rs=el('section',null,'card'),rh=el('div');rh.id='palmread';rs.append(rh);rs.hidden=!PALM.show;v.append(rs);
 if(PALM.show)palmRead(rh);
 rd.addEventListener('click',()=>{rs.hidden=false});
 // AI photo reading
 if(PALM.res){const R=PALM.res,c3=el('section',null,'card');c3.append(el('h3',R.offline?B('Lines found on your photo (on this phone)','आपकी फ़ोटो पर मिली रेखाएँ (इसी फ़ोन पर)'):B('The AI\'s view of your photo','आपकी फ़ोटो पर AI की राय')));
  c3.append(el('p',B('Tap a line to highlight it on your photo. The lines are traced automatically, so they can be a little off: use the drawing as a guide, not as a measurement.','किसी रेखा पर टैप करके उसे फ़ोटो पर उभारें। रेखाएँ अपने आप खींची गई हैं, इसलिए थोड़ी हट सकती हैं: चित्र को मार्गदर्शन समझें, नाप नहीं।'),'muted'));
  const lg=el('div',null,'palmlegend');palmLegend(lg,id=>{PALM.sel=id;paintPalm()},PALM.sel);c3.append(lg);
  if(R.summary)c3.append(el('p',R.summary));
  PL_LINES.forEach((l,i)=>{const r=(R.lines||[]).find(x=>x.id===l.id);if(!r||!r.reading)return;const d=el('details');d.open=PALM.sel===l.id;const sm=document.createElement('summary'),dot=document.createElement('i');dot.className='palmdot';dot.style.background=l.c;sm.append(dot,document.createTextNode(`${i+1}. ${l.n[ix]}`));d.append(sm);
   if(Array.isArray(r.traits)&&r.traits.length)d.append(el('p',B('In your photo: ','आपकी फ़ोटो में: ')+r.traits.join(', ')));d.append(el('p',r.reading));c3.append(d)});
  if(R.caution)c3.append(el('p',R.caution,'note'));v.append(c3)}
 // ask AI
 const c4=el('section',null,'card');c4.append(el('h3',B('Ask the AI about your palm','अपनी हथेली के बारे में AI से पूछें')),el('p',B('Optional. The AI uses the answers you chose above (and its photo reading, if you ran it). Needs your Anthropic key.','वैकल्पिक। AI आपके ऊपर चुने जवाब (और चलाया हो तो फ़ोटो पठन) इस्तेमाल करता है। आपकी Anthropic कुंजी चाहिए।'),'muted'));
 const ah=el('div');ah.id='palmask';c4.append(ah);v.append(c4);paintAsk();
 // guide
 const c5=el('section',null,'card');c5.append(el('h3',B('Where each line sits and what it shows','हर रेखा कहाँ होती है और क्या दिखाती है')));
 const dg=el('div',null,'palmdiag');dg.innerHTML=palmDiagram(PALM.gsel||null);
 dg.onclick=e=>{const t=e.target.closest('[data-id]');if(t){PALM.gsel=PALM.gsel===t.dataset.id?null:t.dataset.id;paintPalm()}};c5.append(dg);
 const lg2=el('div',null,'palmlegend');palmLegend(lg2,id=>{PALM.gsel=id;paintPalm()},PALM.gsel||null);c5.append(lg2);
 c5.append(el('p',B('The drawing shows typical positions on a right palm facing you. Your own lines may start, end and curve differently.','चित्र में दाईं हथेली पर रेखाओं की सामान्य जगह दिखाई गई है। आपकी अपनी रेखाएँ अलग जगह से शुरू, खत्म और मुड़ सकती हैं।'),'muted'));
 v.append(c5)}
