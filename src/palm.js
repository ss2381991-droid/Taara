// ---------- Palm reading: photo from camera or gallery, AI traces each line, overlay + detailed reading ----------
Object.assign(STR.en,{navPalm:'Palm reading'});Object.assign(STR.hi,{navPalm:'हस्तरेखा'});
let visionComplete=null;
const PALM={hand:store.get('taara:hand')||'right',img:null,res:null,sel:null,busy:false,err:''};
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
function palmPrompt(){
 const lang=LNAME[UL]||'English';
 const sys=`You are a careful, kind palmistry (hasta samudrika) reader inside a Vedic astrology app. You are shown a photo of a palm. Reply with ONLY one JSON object, no other text, no code fences. Write every text field in ${lang}. Keep the "id" values and enum values exactly as given in English.
Schema:
{"photo":{"ok":true|false,"issue":"why the photo cannot be read (not a palm, too dark, blurry, fingers cut off), or empty"},
"hand_shape":{"type":"earth|air|fire|water","reading":"1-2 sentences"},
"lines":[{"id":"life|head|heart|fate|sun|mercury|marriage","visible":true|false,"strength":"strong|medium|faint","paths":[[[x,y],...]],"traits":["short phrases such as long, short, deep, faint, curved, straight, broken, chained, forked, island, double"],"reading":"2-4 plain sentences"}],
"mounts":[{"id":"jupiter|saturn|apollo|mercury|venus|luna|mars","prominence":"high|normal|low","reading":"one sentence"}],
"summary":"3-5 sentences","caution":"one sentence"}
Rules for paths: x is the fraction of image width from the left (0 to 1), y the fraction of image height from the top (0 to 1). Trace each line that is clearly visible with 6 to 12 points from its start to its end, following the line itself. "marriage" may have several short paths (one per line on the edge of the palm below the little finger); every other line has one path. If a line cannot be seen, set visible false and paths []. Never invent lines that are not in the photo. Include all seven line ids in "lines" and all seven mount ids in "mounts".
Rules for readings: describe what the line looks like, then what tradition says it suggests, using hedged wording ("traditionally taken to suggest"). Do not predict death or lifespan, diagnose illness, predict pregnancy or specific events, or frighten the person. The length of the life line does not show how long a person lives. Be warm and specific to what is visible.`;
 return sys}
async function palmRun(){
 if(!PALM.img||PALM.busy)return;
 PALM.busy=true;PALM.err='';PALM.res=null;paintPalm();
 try{
  if(!visionComplete)throw new Error('novision');
  if(typeof hasKeyNow==='function'&&!hasKeyNow())throw new Error('nokey');
  const data=PALM.img.url.split(',')[1];
  const txt=await visionComplete(palmPrompt(),[{type:'image',source:{type:'base64',media_type:'image/jpeg',data}},{type:'text',text:`This is the ${PALM.hand==='left'?'left':'right'} hand${PALM.hand==='right'?' (the dominant hand for most people)':''}. Read the palm.`}]);
  const a=txt.indexOf('{'),b=txt.lastIndexOf('}');const res=JSON.parse(txt.slice(a,b+1));
  if(!res||!res.photo)throw new Error('shape');
  if(res.photo.ok===false){PALM.err=B('This photo could not be read: ','इस फ़ोटो को पढ़ा नहीं जा सका: ')+(res.photo.issue||'');PALM.busy=false;paintPalm();return}
  PALM.res=res;PALM.sel=null}
 catch(e){const m=String(e&&e.message);PALM.err=m==='nokey'||m==='novision'?B('Reading a photo needs the AI. Add your Anthropic key in the AI section of My Kundli, then try again.','फ़ोटो पढ़ने के लिए AI चाहिए। My Kundli के AI भाग में अपनी Anthropic कुंजी जोड़ें, फिर दोबारा कोशिश करें।'):m.startsWith('http')?B('The AI service refused the request ('+m+'). Check your key and try again.','AI सेवा ने अनुरोध अस्वीकार किया ('+m+')। कुंजी जाँचकर फिर कोशिश करें।'):B('The reading could not be completed. Try a clearer photo or try again.','पढ़ना पूरा नहीं हो सका। साफ़ फ़ोटो से या दोबारा कोशिश करें।')}
 PALM.busy=false;paintPalm()}
function palmInit(){
 const nav=document.querySelector('.main-nav'),kv=document.getElementById('kundliview');if(!nav||!kv)return;
 const b=document.createElement('button');b.type='button';b.dataset.view='palmview';b.setAttribute('aria-pressed','false');b.dataset.i='navPalm';nav.append(b);
 const v=document.createElement('div');v.id='palmview';v.className='view';v.hidden=true;(document.getElementById('milanview')||kv).after(v)}
palmInit();
function paintPalm(){
 const v=document.getElementById('palmview');if(!v)return;const ix=LANG==='hi'?1:0;v.textContent='';
 const intro=el('section',null,'card');intro.append(el('h2',B('Palm reading','हस्तरेखा पठन')),
  el('p',B('Take a photo of your palm or pick one from your gallery. The AI finds each main line, draws it on your photo and explains it in detail. Palmistry is a traditional art, not a science: use it for reflection, not as a prediction of facts.','अपनी हथेली की फ़ोटो लें या गैलरी से चुनें। AI हर मुख्य रेखा ढूँढकर आपकी फ़ोटो पर बनाता है और विस्तार से समझाता है। हस्तरेखा एक पारंपरिक कला है, विज्ञान नहीं: इसे आत्म-चिंतन के लिए देखें, तथ्यों की भविष्यवाणी की तरह नहीं।')));
 v.append(intro);
 // 1. photo
 const c1=el('section',null,'card');c1.append(el('h3',B('1. Your palm photo','1. आपकी हथेली की फ़ोटो')));
 const hr=el('div',null,'row');
 hr.append(button(B('Right hand','दायाँ हाथ'),()=>{PALM.hand='right';store.set('taara:hand','right');paintPalm()},PALM.hand==='right'),button(B('Left hand','बायाँ हाथ'),()=>{PALM.hand='left';store.set('taara:hand','left');paintPalm()},PALM.hand==='left'));c1.append(hr);
 c1.append(el('p',B('Tradition reads the dominant hand (the one you write with) for your present and future, and the other hand for what you were born with.','परंपरा में प्रमुख हाथ (जिससे आप लिखते हैं) वर्तमान और भविष्य के लिए और दूसरा हाथ जन्मजात बातों के लिए देखा जाता है।'),'muted'));
 c1.append(el('p',B('Tips: open the palm flat with fingers slightly apart, use soft daylight without flash glare, hold the phone straight above and fill the frame with the whole palm.','सुझाव: हथेली सपाट खोलें, उँगलियाँ थोड़ी अलग रखें, फ़्लैश की चमक के बिना हल्की रोशनी लें, फ़ोन सीधा ऊपर रखें और पूरी हथेली फ़्रेम में लाएँ।'),'muted'));
 const mkIn=(cap)=>{const i=document.createElement('input');i.type='file';i.accept='image/*';if(cap)i.setAttribute('capture','environment');i.hidden=true;
  i.onchange=async()=>{const f=i.files&&i.files[0];if(!f)return;try{PALM.img=await palmPrep(f);PALM.res=null;PALM.err='';PALM.sel=null;paintPalm()}catch(e){PALM.err=B('This file could not be opened as a photo.','यह फ़ाइल फ़ोटो के रूप में नहीं खुल सकी।');paintPalm()}};return i};
 const cam=mkIn(true),gal=mkIn(false);
 const br=el('div',null,'row');br.append(button(B('Take a photo','कैमरे से फ़ोटो लें'),()=>cam.click()),button(B('Choose from gallery','गैलरी से चुनें'),()=>gal.click()),cam,gal);c1.append(br);
 const cvBox=el('div',null,'palmcv');c1.append(cvBox);
 if(PALM.img){const cv=document.createElement('canvas');cv.setAttribute('role','img');cv.setAttribute('aria-label',B('Your palm photo','आपकी हथेली की फ़ोटो'));cvBox.append(cv);requestAnimationFrame(()=>palmDraw(cv,PALM,PALM.sel));
  const ar=el('div',null,'row');const go=button(PALM.busy?B('Reading your palm…','हथेली पढ़ी जा रही है…'):B('Read my palm','मेरी हथेली पढ़ें'),palmRun);go.classList.add('primary');go.disabled=PALM.busy;ar.append(go);c1.append(ar);
  c1.append(el('p',B('The photo is sent to Anthropic with your own key to be read. The app does not save it.','फ़ोटो पढ़ने के लिए आपकी अपनी कुंजी से Anthropic को भेजी जाती है। ऐप इसे सहेजता नहीं है।'),'muted'))}
 if(PALM.err){const p=el('p',PALM.err,'note');p.setAttribute('role','alert');c1.append(p)}
 v.append(c1);
 // 2. result
 if(PALM.res){const R=PALM.res,c2=el('section',null,'card');c2.append(el('h3',B('2. Your lines on the photo','2. फ़ोटो पर आपकी रेखाएँ')));
  c2.append(el('p',B('Tap a line below to highlight it. The lines are traced by the AI, so they can be a little off: use the drawing as a guide, not as a measurement.','नीचे किसी रेखा पर टैप करके उसे उभारें। रेखाएँ AI द्वारा खींची गई हैं, इसलिए थोड़ी हट सकती हैं: चित्र को मार्गदर्शन समझें, नाप नहीं।'),'muted'));
  const lg=el('div',null,'palmlegend');palmLegend(lg,id=>{PALM.sel=id;paintPalm()},PALM.sel);c2.append(lg);
  if(R.summary)c2.append(el('h3',B('Overall','कुल मिलाकर'),'gap'),el('p',R.summary));
  if(R.hand_shape&&R.hand_shape.reading){const ty={earth:['Earth hand','पृथ्वी हाथ'],air:['Air hand','वायु हाथ'],fire:['Fire hand','अग्नि हाथ'],water:['Water hand','जल हाथ']}[R.hand_shape.type];c2.append(el('p',(ty?ty[ix]+': ':'')+R.hand_shape.reading))}
  v.append(c2);
  const c3=el('section',null,'card');c3.append(el('h3',B('3. Each line in detail','3. हर रेखा विस्तार से')));
  PL_LINES.forEach((l,i)=>{const r=(R.lines||[]).find(x=>x.id===l.id)||{};const d=el('details');d.open=PALM.sel===l.id;
   const sm=document.createElement('summary');const dot=document.createElement('i');dot.className='palmdot';dot.style.background=l.c;sm.append(dot,document.createTextNode(`${i+1}. ${l.n[ix]}`));
   const st=r.visible===false?B('not clearly visible','साफ़ नहीं दिखती'):({strong:B('strong','गहरी'),medium:B('medium','मध्यम'),faint:B('faint','हल्की')}[r.strength]||'');if(st){const sg=document.createElement('small');sg.textContent=' · '+st;sm.append(sg)}
   d.append(sm);
   d.append(el('p',B('What this line shows: ','यह रेखा क्या दिखाती है: ')+l.w[ix],'muted'));
   if(Array.isArray(r.traits)&&r.traits.length)d.append(el('p',B('In your palm: ','आपकी हथेली में: ')+r.traits.join(', ')));
   if(r.reading)d.append(el('p',r.reading));
   d.addEventListener('toggle',()=>{});c3.append(d)});
  if(Array.isArray(R.mounts)&&R.mounts.length){c3.append(el('h3',B('Mounts of the palm','हथेली के पर्वत'),'gap'));
   for(const m of R.mounts.filter(m=>PL_MOUNTS[m.id])){const pr={high:B('high','उभरा'),normal:B('normal','सामान्य'),low:B('low','दबा')}[m.prominence]||'';const p=el('p');const bb=document.createElement('b');bb.textContent=PL_MOUNTS[m.id][ix]+(pr?' · '+pr:'');p.append(bb,document.createElement('br'),document.createTextNode(m.reading||''));c3.append(p)}}
  if(R.caution)c3.append(el('p',R.caution,'note'));
  c3.append(el('p',B('Palmistry has no scientific support for predicting events, health or lifespan. Treat this as a thoughtful mirror, and speak to a doctor or a trusted adviser for real decisions.','हस्तरेखा में घटनाओं, स्वास्थ्य या उम्र की भविष्यवाणी का कोई वैज्ञानिक आधार नहीं है। इसे सोचने का दर्पण मानें, और असली फ़ैसलों के लिए डॉक्टर या भरोसेमंद सलाहकार से बात करें।'),'note'));
  v.append(c3)}
 // guide
 const c4=el('section',null,'card');c4.append(el('h3',B('Where each line sits and what it shows','हर रेखा कहाँ होती है और क्या दिखाती है')));
 const dg=el('div',null,'palmdiag');dg.innerHTML=palmDiagram(PALM.gsel||null);
 dg.onclick=e=>{const t=e.target.closest('[data-id]');if(t){PALM.gsel=PALM.gsel===t.dataset.id?null:t.dataset.id;paintPalm()}};c4.append(dg);
 const lg2=el('div',null,'palmlegend');palmLegend(lg2,id=>{PALM.gsel=id;paintPalm()},PALM.gsel||null);c4.append(lg2);
 c4.append(el('p',B('The drawing shows typical positions on a right palm facing you. Your own lines may start, end and curve differently.','चित्र में दाईं हथेली पर रेखाओं की सामान्य जगह दिखाई गई है। आपकी अपनी रेखाएँ अलग जगह से शुरू, खत्म और मुड़ सकती हैं।'),'muted'));
 v.append(c4)}
