// ---------- Part 3: strength (Shadbala, Bhava Bala), matching, timing, event check, Panchadhikari ----------
Object.assign(L2,{
 tabStrength:['Strength','बल'],tabMatch:['Matching','मिलान'],tabTiming:['Timing','समय'],tabEvents:['Event check','घटना जाँच']});
const meter=(pct,txt)=>{const w=el('div',null,'meter');const i=document.createElement('i');i.style.width=Math.max(2,Math.min(100,pct))+'%';w.append(i);if(txt)w.title=txt;return w};
const tzOffMs=ms=>zoneOffset(ms,C.tz);
let SBC=null;
function SBX(){
 if(SBC&&SBC.for===C)return SBC;const x=ext();
 const o={pos:C.pos,asc:x.asc,mc:x.mc,birth:C.birth,lat:C.lat,lon:C.lon,tzOff:tzOffMs,retro:x.retro};
 const sb=Jy2.shadbala(o),bb=Jy2.bhavaBala(Object.assign({cusps:x.port},o),sb),ratio={};for(const p of Jy.SEVEN)ratio[p]=sb[p].ratio;
 SBC={for:C,sb,bb,ratio};return SBC}
const wordOf=(r)=>r>=1.25?B('very strong','बहुत बलवान'):r>=1?B('strong enough','पर्याप्त बल'):r>=.8?B('a little short','थोड़ा कम'):B('weak','कमज़ोर');
// ---- Strength tab ----
function renderStrength(){
 const host=section('strength',tl('tabStrength')),x=ext();
 if(!x.known){noTime(host);return}
 const {sb,bb}=SBX();
 host.append(el('p',B('Shadbala measures six kinds of strength of each planet: position (sthana), direction (dig), time (kala), motion (cheshta), natural (naisargika) and aspects (drik). The total is compared with the minimum the texts ask for. A planet at or above 1.00 is read as able to deliver its results.','षड्बल ग्रह के छह प्रकार के बल मापता है: स्थान, दिक्, काल, चेष्टा, नैसर्गिक और दृष्टि। कुल बल की तुलना शास्त्रों में बताए न्यूनतम बल से की जाती है। 1.00 या उससे ऊपर का ग्रह अपना फल देने में सक्षम माना जाता है।')));
 host.append(el('h3',B('Planet strength (Shadbala)','ग्रह बल (षड्बल)'),'gap'));
 const order=[...Jy.SEVEN].sort((a,b)=>sb[b].total-sb[a].total),mx=Math.max(...Jy.SEVEN.map(p=>sb[p].ratio));
 for(const p of order){
  const r=sb[p],d=el('details');const sm=el('summary',`${r.rank}. ${P(p)}: ${r.rupas.toFixed(2)} ${B('rupas','रूपा')} (${B('needs','चाहिए')} ${r.required.toFixed(2)}), ${wordOf(r.ratio)}`);d.append(sm);
  d.append(meter(r.ratio/mx*100));
  const rows=[[B('Position (sthana)','स्थान बल'),r.sthana.total],[B('Direction (dig)','दिग्बल'),r.dig],[B('Time (kala)','कालबल'),r.kala.total],[B('Motion (cheshta)','चेष्टा बल'),r.cheshta],[B('Natural (naisargika)','नैसर्गिक बल'),r.naisargika],[B('Aspect (drik)','दृष्टि बल'),r.drik]].map(([a,v])=>[a,v.toFixed(0)]);
  rows.push([B('Total (virupas)','कुल (विरूपा)'),r.total.toFixed(0)],[B('Ishta / Kashta (good / hard results)','इष्ट / कष्ट फल'),r.ishta.toFixed(0)+' / '+r.kashta.toFixed(0)]);
  d.append(table([B('Part','भाग'),B('Points','अंक')],rows));host.append(d)}
 host.append(el('h3',B('House strength (Bhava Bala)','भाव बल'),'gap'));
 const bo=[...bb].sort((a,b)=>b.total-a.total),bm=Math.max(...bb.map(b=>b.total));
 host.append(table([B('Rank','क्रम'),B('House','भाव'),B('Topic','विषय'),B('Lord','स्वामी'),B('Points','अंक')],bo.map(b=>[b.rank,b.house,topic(b.house),P(b.lord),b.total.toFixed(0)])));
 const top=bo.slice(0,3).map(b=>b.house),low=bo.slice(-3).map(b=>b.house);
 host.append(el('p',B(`Strongest houses: ${top.join(', ')}. Weakest: ${low.join(', ')}. A strong house tends to support its themes more easily; a weak one asks for more effort.`,`सबसे बलवान भाव: ${top.join(', ')}। सबसे कमज़ोर: ${low.join(', ')}। बलवान भाव अपने विषयों में सहजता देता है; कमज़ोर भाव अधिक प्रयास माँगता है।`)));
 host.append(el('p',B('How reliable is this? Shadbala has many method variants. This is a simplified version (the planetary war part is skipped and the year and month lords are approximated). Checked against another app for one chart, the order matched for Sun, Jupiter and Mercury and differed for the others, so use it for a rough picture, not exact figures.','यह कितना भरोसेमंद है? षड्बल की कई विधियाँ हैं। यह सरल रूप है (ग्रह युद्ध छोड़ा गया है और वर्ष-मास स्वामी अनुमानित हैं)। एक कुंडली पर दूसरे ऐप से जाँचने पर सूर्य, गुरु और बुध का क्रम मिला, अन्य का नहीं, इसलिए मोटी तस्वीर के लिए देखें, सटीक अंकों के लिए नहीं।'),'note'));
 host.append(noteTrad());askAI(host,'Using the planet strengths and house strengths in my chart, which areas of life are strongest and which need more effort?');
}
// ---- Matching tab ----
let PART=store.get('taara:partner')||null;
let youBride=!!store.get('taara:bride');
const KOOTA=[['varna',['Varna (work and ego)','वर्ण (कार्य और अहं)']],['vasya',['Vasya (mutual pull)','वश्य (आपसी खिंचाव)']],['tara',['Tara (health and luck)','तारा (स्वास्थ्य और भाग्य)']],['yoni',['Yoni (nature and intimacy)','योनि (स्वभाव और निकटता)']],['maitri',['Graha maitri (friendship)','ग्रह मैत्री (मित्रता)']],['gana',['Gana (temperament)','गण (स्वभाव)']],['bhakoot',['Bhakoot (family and prosperity)','भकूट (परिवार और समृद्धि)']],['nadi',['Nadi (health and children)','नाड़ी (स्वास्थ्य और संतान)']]];
const PORU=[['dina',['Dina (health and daily life)','दिन (स्वास्थ्य और दैनिक जीवन)']],['gana',['Gana (temperament)','गण (स्वभाव)']],['mahendra',['Mahendra (children and wealth)','महेंद्र (संतान और धन)']],['streedeergha',['Stree Deergha (wife\'s well-being)','स्त्री दीर्घ (पत्नी का कल्याण)']],['yoni',['Yoni (intimacy)','योनि (निकटता)']],['rasi',['Rasi (family growth)','राशि (परिवार वृद्धि)']],['rasiadhipati',['Rasi Adhipati (sign-lord friendship)','राशि अधिपति (राशि स्वामी मैत्री)']],['vasya',['Vasya (mutual attraction)','वश्य (आपसी आकर्षण)']],['rajju',['Rajju (long marriage, essential)','रज्जु (दीर्घ विवाह, आवश्यक)']],['vedha',['Vedha (obstacles, essential)','वेध (बाधा, आवश्यक)']]];
function renderMatch(){
 const host=section('match',tl('tabMatch'));
 host.append(el('p',B('Kundli matching with both systems: Ashtakoota (36 points, common in North India) and Dasha Porutham (10 matches, common in South India). Enter your partner\'s birth date, time and time zone. Latitude and longitude are optional: with them the partner\'s Lagna is also used for the Mangal check.','दोनों पद्धतियों से कुंडली मिलान: अष्टकूट (36 अंक, उत्तर भारत में प्रचलित) और दशा पोरुथम (10 मिलान, दक्षिण भारत में प्रचलित)। साथी की जन्म तिथि, समय और समय क्षेत्र भरें। अक्षांश और देशांतर वैकल्पिक हैं: देने पर मंगल जाँच में साथी का लग्न भी लिया जाता है।')));
 const dflt=PART||{date:'',time:'12:00',off:zoneOffset(C.birth,C.tz)/36e5,name:'',lat:'',lon:''};
 const mk=(type,val,w,label,ph)=>{const i=document.createElement('input');i.type=type;if(val!=null)i.value=val;if(w)i.style.width=w;i.setAttribute('aria-label',label);if(ph)i.placeholder=ph;return i};
 const nmI=mk('text',dflt.name||'','9em',B('Partner name','साथी का नाम'),B('Name (optional)','नाम (वैकल्पिक)'));
 const dI=mk('date',dflt.date||'','auto',B('Partner birth date','साथी की जन्म तिथि'));dI.min='1901-01-01';dI.max='2099-12-31';
 const tI=mk('time',dflt.time||'12:00','auto',B('Partner birth time','साथी का जन्म समय'));
 const oI=mk('number',String(dflt.off),'5.5em',B('UTC offset in hours (India is 5.5)','UTC अंतर घंटों में (भारत 5.5)'));oI.step='0.5';oI.min='-12';oI.max='14';
 const laI=mk('number',dflt.lat??'','6.5em',B('Partner birth latitude (optional)','साथी का जन्म अक्षांश (वैकल्पिक)'),B('Lat','अक्षांश'));laI.step='0.01';
 const loI=mk('number',dflt.lon??'','6.5em',B('Partner birth longitude (optional)','साथी का जन्म देशांतर (वैकल्पिक)'),B('Lon','देशांतर'));loI.step='0.01';
 const f=el('div',null,'row');f.append(nmI,dI,tI,oI,laI,loI);host.append(f);
 host.append(el('p',B('UTC offset: India is 5.5. Latitude and longitude of Agra are 27.15 and 78.0.','UTC अंतर: भारत 5.5। आगरा का अक्षांश 27.15 और देशांतर 78.0 है।'),'muted'));
 const row=el('div',null,'row');
 row.append(button(B('I am the groom','मैं वर हूँ'),()=>{youBride=false;store.set('taara:bride',false);go();renderMatch()},!youBride),button(B('I am the bride','मैं वधू हूँ'),()=>{youBride=true;store.set('taara:bride',true);go();renderMatch()},youBride));host.append(row);
 host.append(button(B('Match','मिलान करें'),()=>go()));
 const out=el('div');host.append(out);
 function go(){
  out.textContent='';
  if(!dI.value){out.append(el('p',B('Enter the partner\'s birth date first.','पहले साथी की जन्म तिथि भरें।'),'note'));return}
  const [yy,mm,dd]=dI.value.split('-').map(Number),[hh,mi]=(tI.value||'12:00').split(':').map(Number),off=+oI.value||0;
  const ms=Date.UTC(yy,mm-1,dd,hh,mi)-off*36e5;PART={name:nmI.value,date:dI.value,time:tI.value,off,lat:laI.value,lon:loI.value};store.set('taara:partner',PART);
  const pch=Jy2.chartAt(ms,laI.value!==''?+laI.value:C.lat,loI.value!==''?+loI.value:C.lon),pm=pch.pos.Moon,um=C.pos.Moon;
  const hasPlace=laI.value!==''&&loI.value!=='';
  const groomM=youBride?pm:um,brideM=youBride?um:pm;
  const r=Jy2.ashtakoota({moon:groomM},{moon:brideM});
  const verdict=r.total>=33?B('excellent','उत्तम'):r.total>=25?B('good','अच्छा'):r.total>=18?B('acceptable','मध्यम'):B('low','कम');
  out.append(el('h3',B(`Ashtakoota: ${r.total} of 36 (${verdict})`,`अष्टकूट: ${r.total} / 36 (${verdict})`),'gap'));out.append(meter(r.total/36*100));
  out.append(el('p',B(`Partner's Moon is in ${S(signOf(pm))}, nakshatra ${T.nak[Jy.nakOf(pm)]}. Yours is in ${S(signOf(um))}, nakshatra ${T.nak[Jy.nakOf(um)]}.`,`साथी का चंद्र ${S(signOf(pm))} में, नक्षत्र ${T.nak[Jy.nakOf(pm)]}। आपका चंद्र ${S(signOf(um))} में, नक्षत्र ${T.nak[Jy.nakOf(um)]}।`)));
  out.append(table([B('Koota','कूट'),B('Points','अंक'),B('Out of','अधिकतम')],KOOTA.map(([k,n])=>[n[LANG==='hi'?1:0],r.k[k],r.max[k]])));
  const nts=[];
  if(r.dosh.nadi)nts.push(B('Nadi dosh: both have the same Nadi. Tradition notes it and also lists exceptions (for example different Moon signs or nakshatras), so it is worth a closer look rather than a verdict.','नाड़ी दोष: दोनों की नाड़ी एक है। परंपरा इसे दोष मानती है पर अपवाद भी बताती है (जैसे भिन्न चंद्र राशि या नक्षत्र), इसलिए निर्णय नहीं, ध्यान से देखने की बात है।'));
  if(r.dosh.bhakoot)nts.push(B('Bhakoot dosh: the two Moon signs are in a 2/12, 5/9 or 6/8 relation. Some traditions cancel it when the sign lords are friends.','भकूट दोष: दोनों चंद्र राशियाँ 2/12, 5/9 या 6/8 संबंध में हैं। कुछ परंपराएँ राशि स्वामी मित्र हों तो इसे निरस्त मानती हैं।'));
  if(r.dosh.gana)nts.push(B('Gana: the temperaments differ strongly (low score).','गण: स्वभाव में काफ़ी अंतर है (कम अंक)।'));
  nts.forEach(t=>out.append(el('p',t)));
  // Porutham
  const po=Jy2.porutham({moon:brideM},{moon:groomM});
  out.append(el('h3',B(`Dasha Porutham: ${po.n} of 10 matches`,`दशा पोरुथम: 10 में से ${po.n} मिलान`),'gap'));out.append(meter(po.n*10));
  out.append(table([B('Porutham','पोरुथम'),B('Result','परिणाम')],po.list.map(x=>[PORU.find(q=>q[0]===x.k)[1][LANG==='hi'?1:0],x.ok?B('matches','मिलता है'):B('does not match','नहीं मिलता')])));
  out.append(el('p',po.essential?B('Rajju and Vedha, the two essential matches, both pass.','रज्जु और वेध, दोनों आवश्यक मिलान, पास हैं।'):B('Rajju or Vedha does not pass. South Indian tradition treats these two as the most important, so it is usually looked at with an astrologer before going ahead.','रज्जु या वेध पास नहीं है। दक्षिण भारतीय परंपरा में ये दोनों सबसे महत्त्वपूर्ण माने जाते हैं, इसलिए आगे बढ़ने से पहले आमतौर पर ज्योतिषी से देखा जाता है।'),po.essential?null:'note'));
  out.append(el('p',po.n>=7?B('Seven or more matches is usually read as a good match.','सात या अधिक मिलान सामान्यतः अच्छा मिलान माना जाता है।'):po.n>=5?B('Five or six matches is usually read as acceptable.','पाँच या छह मिलान सामान्यतः मध्यम माना जाता है।'):B('Fewer than five matches is usually read as weak.','पाँच से कम मिलान सामान्यतः कमज़ोर माना जाता है।')));
  // Mangal
  const bad=[1,2,4,7,8,12],mh=(s,m)=>(s-m+12)%12+1,pk=Jy.doshas(pch.pos,hasPlace?pch.lag:null).mangal,uk=Jy.doshas(C.pos,C.ascL==null?null:C.asc).mangal;
  const mline=(k,m)=>[[B('From Lagna','लग्न से'),m.fromLagna],[B('From Moon','चंद्र से'),m.fromMoon],[B('From Venus','शुक्र से'),m.fromVenus]].map(([n,h])=>[n,h==null?'-':h+' '+(bad.includes(h)?B('(present)','(है)'):B('(not present)','(नहीं)'))]);
  out.append(el('h3',B('Mangal check for both','दोनों का मंगल जाँच'),'gap'));
  const mt=[mline('u',uk),mline('p',pk)];
  out.append(table([B('Reference point','आधार'),B('You','आप'),B('Partner','साथी')],mt[0].map((r0,i)=>[r0[0],r0[1],mt[1][i][1]])));
  const pres=m=>[m.fromLagna,m.fromMoon,m.fromVenus].filter(h=>h!=null&&bad.includes(h)).length>0;
  out.append(el('p',pres(uk)===pres(pk)?B('Both have the same Mangal status, which tradition reads as balanced.','दोनों की मंगल स्थिति एक जैसी है, जिसे परंपरा संतुलित मानती है।'):B('Only one of you shows Mangal dosh. Tradition notes this and also lists many cancellations, so it is a point to discuss with an astrologer rather than a verdict.','केवल एक में मंगल दोष दिखता है। परंपरा इसे नोट करती है और कई निरसन भी बताती है, इसलिए यह निर्णय नहीं, ज्योतिषी से चर्चा का बिंदु है।'),pres(uk)===pres(pk)?null:'note'));
  if(!hasPlace)out.append(el('p',B('Partner\'s Lagna was not used because their birth place was not entered.','साथी का जन्म स्थान न भरने से उनका लग्न नहीं लिया गया।'),'muted'));
  out.append(el('p',B('Matching looks mainly at the two Moons. Real compatibility depends on much more (full charts, values, communication), so use these scores as tradition-based pointers. Some tables differ between books, so another app may give slightly different results.','मिलान मुख्यतः दोनों के चंद्र को देखता है। वास्तविक अनुकूलता कहीं अधिक बातों पर निर्भर है (पूरी कुंडली, मूल्य, संवाद), इसलिए अंकों को पारंपरिक संकेत मानें। कुछ तालिकाएँ पुस्तकों में भिन्न हैं, इसलिए दूसरे ऐप में थोड़ा अलग परिणाम आ सकता है।'),'note'));
 }
 if(PART&&PART.date)go();
 askAI(host,'Explain Ashtakoota and Dasha Porutham matching and what the scores mean in practice.');
}
// ---- Timing tab ----
let tSel=null,tMonths=24;
const AREA_N={career:['Career','करियर'],money:['Money','धन'],love:['Relationships','संबंध'],health:['Health','स्वास्थ्य']};
const lvl=p=>p>=75?B('high','उच्च'):p>=55?B('good','अच्छा'):p>=35?B('mixed','मिश्रित'):p>=20?B('slow','धीमा'):B('careful','सावधानी');
function renderTiming(){
 const host=section('timing',tl('tabTiming')),x=ext();
 if(!x.known){noTime(host);return}
 host.append(el('p',B('Each month is scored for four areas from your running Vimshottari periods, the Ashtakvarga points and the transits of Jupiter, Saturn, Mars, Sun and Rahu. The score is a percentile against all of your own months from age 18 to 78, so 80 means the month looks better than 80 percent of your months by these rules.','हर महीने को चार क्षेत्रों के लिए आपकी चल रही विंशोत्तरी दशा, अष्टकवर्ग अंक और गुरु, शनि, मंगल, सूर्य व राहु के गोचर से अंक दिए गए हैं। अंक आपके 18 से 78 वर्ष के सभी महीनों के मुकाबले प्रतिशत है; 80 का अर्थ है इन नियमों से यह महीना आपके 80 प्रतिशत महीनों से बेहतर दिखता है।')));
 const {ratio}=SBX();
 const from=Date.now(),rows=Jy2.timingSeries({ch:Jy2.chartAt(C.birth,C.lat,C.lon),from,months:tMonths,sbRatio:ratio});
 const areas=Object.keys(AREA_N),mf=ms=>new Date(ms).toLocaleDateString(T.loc,{month:'short',year:'numeric',timeZone:'UTC'});
 const ds=Jy2.dashaAt(Jy2.chartAt(C.birth,C.lat,C.lon).vim,Date.now());
 host.append(el('p',B(`Running periods now: ${ds.filter(Boolean).map(P).join(' / ')}.`,`अभी चल रही दशाएँ: ${ds.filter(Boolean).map(P).join(' / ')}।`),'muted'));
 host.append(el('h3',B('Best and most careful months','सबसे अच्छे और सावधानी वाले महीने'),'gap'));
 for(const a of areas){const s=[...rows].sort((p,q)=>q[a].pct-p[a].pct),best=s.slice(0,3).sort((p,q)=>p.ms-q.ms),low=s.slice(-3).sort((p,q)=>p.ms-q.ms);
  host.append(el('p',B(`${AREA_N[a][0]}: best ${best.map(r=>mf(r.ms)).join(', ')}; more careful ${low.map(r=>mf(r.ms)).join(', ')}.`,`${AREA_N[a][1]}: श्रेष्ठ ${best.map(r=>mf(r.ms)).join(', ')}; अधिक सावधानी ${low.map(r=>mf(r.ms)).join(', ')}।`)))}
 host.append(el('h3',B('Month by month (tap a score for the reasons)','महीने दर महीने (कारण के लिए अंक पर टैप करें)'),'gap'));host.append(el('p',B('Colour bar: green 75 and above, light green 55 to 74, yellow 35 to 54, orange 20 to 34, red below 20.','रंग पट्टी: हरा 75 से ऊपर, हल्का हरा 55-74, पीला 35-54, नारंगी 20-34, लाल 20 से कम।'),'muted'));
 const w=el('div',null,'scroll'),t=el('table'),h=el('tr');[B('Month','माह'),...areas.map(a=>AREA_N[a][LANG==='hi'?1:0])].forEach(c=>h.append(el('th',c)));t.append(h);
 rows.forEach((r,i)=>{const tr=el('tr');tr.append(el('td',mf(r.ms)));
  for(const a of areas){const td=el('td'),b=button(`${r[a].pct}`,()=>{tSel={i,a};renderTiming()},tSel&&tSel.i===i&&tSel.a===a);b.title=lvl(r[a].pct);b.setAttribute('aria-label',`${AREA_N[a][LANG==='hi'?1:0]} ${r[a].pct}, ${lvl(r[a].pct)}`);b.style.minWidth='3em';b.style.borderBottom='4px solid '+(r[a].pct>=75?'#2e7d32':r[a].pct>=55?'#7cb342':r[a].pct>=35?'#f9a825':r[a].pct>=20?'#ef6c00':'#c62828');td.append(b);tr.append(td)}
  t.append(tr)});w.append(t);host.append(w);
 if(tSel&&rows[tSel.i]){const r=rows[tSel.i][tSel.a],lab={md:B('Main period','महादशा'),ad:B('Sub-period','अंतर्दशा'),pd:B('Sub-sub-period','प्रत्यंतर')};
  host.append(el('h3',`${mf(rows[tSel.i].ms)}: ${AREA_N[tSel.a][LANG==='hi'?1:0]} ${r.pct} (${lvl(r.pct)})`,'gap'));
  const lines=r.why.sort((p,q)=>Math.abs(q.v)-Math.abs(p.v)).map(y=>y.k==='tr'?B(`${P(y.p)} is passing through your house ${y.h} (${topic(y.h)}): ${y.v>0?'this helps':'this presses'} on this area.`,`${P(y.p)} आपके भाव ${y.h} (${topic(y.h)}) से गुज़र रहा है: यह इस क्षेत्र के लिए ${y.v>0?'सहायक':'दबाव वाला'} है।`):B(`${lab[y.k]} lord ${P(y.p)} ${y.v>0?'supports':'strains'} this area through the houses it owns and occupies.`,`${lab[y.k]} स्वामी ${P(y.p)} अपने स्वामित्व और स्थिति के भावों से इस क्षेत्र को ${y.v>0?'सहारा':'दबाव'} देता है।`));
  if(!lines.length)lines.push(B('No single factor stands out; the score is close to your ordinary months.','कोई एक कारक उभरकर नहीं है; अंक आपके सामान्य महीनों के आसपास है।'));
  lines.forEach(l=>host.append(el('p',l)))}
 host.append(el('p',B('This is a rule-based indicator built from traditional methods. Nobody has shown that astrology predicts events. The running period (dasha) carries most of the weight, so months inside the same sub-period look alike. Use it to plan with care (for example, to schedule big decisions when you feel ready anyway), and not as a forecast.','यह पारंपरिक विधियों से बना नियम-आधारित संकेतक है। यह सिद्ध नहीं है कि ज्योतिष घटनाओं की भविष्यवाणी करता है, दशा का भार सबसे अधिक है, इसलिए एक ही अंतर्दशा के महीने मिलते-जुलते दिखते हैं। इसे सावधानी से योजना बनाने में सहायक मानें, भविष्यवाणी नहीं।'),'note'));
 askAI(host,'Based on my running dasha and the next 24 months, which months look best for career and money and which need caution? Explain the reasons.');
}
// ---- Event check tab ----
const EV_N={marriage:['Marriage or committed relationship','विवाह या स्थायी संबंध'],job:['Job start, change or promotion','नौकरी शुरू, बदलाव या पदोन्नति'],child:['Birth of a child','संतान का जन्म'],move:['Moving house, city or country','स्थान या देश बदलना'],property:['Property or vehicle purchase','संपत्ति या वाहन खरीद'],education:['Education milestone','शिक्षा की उपलब्धि'],health:['Health setback or surgery','स्वास्थ्य समस्या या ऑपरेशन'],loss:['Major loss','बड़ी हानि']};
let EVS=store.get('taara:events')||[];if(!Array.isArray(EVS))EVS=[];
const saveEv=()=>store.set('taara:events',EVS);
let evOut=null;
function renderEvents(){
 const host=section('events',tl('tabEvents')),x=ext();
 if(!x.known){noTime(host);return}
 host.append(el('p',B('Enter dated events from your past. The tool checks how well your running periods and the Jupiter and Saturn transits matched each event, and compares that with ordinary dates of your life. It then tries birth times from 30 minutes earlier to 30 minutes later, to see which one fits your life best. This tests fit with your own history. It does not prove that astrology works, and with only a few events the result is mostly noise.','अपने अतीत की तारीख़ वाली घटनाएँ भरें। यह देखा जाता है कि चल रही दशाएँ और गुरु-शनि गोचर हर घटना से कितने मेल खाए, और इसकी तुलना आपके जीवन की सामान्य तारीखों से होती है। फिर जन्म समय 30 मिनट पहले से 30 मिनट बाद तक आज़माया जाता है कि कौन सा आपके जीवन से बेहतर मेल खाता है। यह आपके अपने इतिहास से मेल की जाँच है, ज्योतिष के सही होने का प्रमाण नहीं, और कम घटनाओं पर परिणाम ज़्यादातर संयोग है।')));
 const row=el('div',null,'row');
 const dI=document.createElement('input');dI.type='date';dI.min='1901-01-01';dI.max=isoDay(Date.now());dI.style.width='auto';dI.setAttribute('aria-label',B('Event date','घटना की तारीख'));
 const sel=document.createElement('select');sel.style.width='auto';sel.setAttribute('aria-label',B('Event type','घटना का प्रकार'));for(const k in EV_N)sel.add(new Option(EV_N[k][LANG==='hi'?1:0],k));
 row.append(dI,sel,button(B('Add','जोड़ें'),()=>{if(!dI.value)return;const ms=Date.parse(dI.value+'T12:00:00Z');if(ms<=C.birth+18*365.25*864e5){alert(B('Events are checked from age 18, so pick a later date.','घटनाएँ 18 वर्ष की आयु से जाँची जाती हैं, कृपया बाद की तारीख चुनें।'));return}EVS.push({ms,type:sel.value});saveEv();evOut=null;renderEvents()}));
 host.append(row);
 EVS.forEach((e,i)=>{const r=el('div',null,'row');r.append(el('span',`${new Date(e.ms).toISOString().slice(0,10)}: ${EV_N[e.type][LANG==='hi'?1:0]}`),button(B('Remove','हटाएँ'),()=>{EVS.splice(i,1);saveEv();evOut=null;renderEvents()}));host.append(r)});
 if(EVS.length)host.append(button(B('Check fit and birth time','मेल और जन्म समय जाँचें'),()=>{evOut=Jy2.eventTest({birth:C.birth,lat:C.lat,lon:C.lon},EVS,[-30,-25,-20,-15,-10,-5,0,5,10,15,20,25,30]);renderEvents()}));
 if(evOut){
  const base=evOut.rows.find(r=>r.offset===0);
  host.append(el('h3',B('How each event fits your chart','हर घटना आपकी कुंडली से कितनी मेल खाती है'),'gap'));
  host.append(table([B('Date','तारीख'),B('Event','घटना'),B('Better than this share of ordinary dates','सामान्य तारीखों में से इतने प्रतिशत से बेहतर')],base.per.map(p=>[new Date(p.ms).toISOString().slice(0,10),EV_N[p.type][LANG==='hi'?1:0],p.pct+'%'])));
  host.append(el('p',B('50% is what chance gives. Many events scoring well above 50% would be a sign of fit. Scores near 50% mean the chart shows nothing special for those dates.','50% संयोग से मिलने वाला स्तर है। कई घटनाओं का 50% से काफ़ी ऊपर होना मेल का संकेत होगा। 50% के आसपास का अर्थ है उन तारीखों में कुंडली में कुछ विशेष नहीं दिखता।'),'muted'));
  host.append(el('h3',B('Birth time test','जन्म समय परीक्षण'),'gap'));
  const best=Math.max(...evOut.rows.map(r=>r.mean));
  host.append(table([B('Shift (minutes)','अंतर (मिनट)'),B('Lagna sign','लग्न राशि'),B('Average fit','औसत मेल')],evOut.rows.map(r=>[(r.offset>0?'+':'')+r.offset+(r.mean===best&&r.lag===base.lag?' *':''),S(r.lag),r.mean.toFixed(0)+'%'])));
  const sameBest=Math.max(...evOut.rows.filter(r=>r.lag===base.lag).map(r=>r.mean)),other=evOut.rows.filter(r=>r.lag!==base.lag);
  const otherBest=other.length?Math.max(...other.map(r=>r.mean)):-1;
  const clear=EVS.length>=5&&(otherBest-sameBest>=10||evOut.rows.some(r=>r.lag===base.lag&&r.mean-base.mean>=10));
  host.append(el('p',clear?B('Some other birth time fits your events clearly better than the one you entered (marked *, or rows with another Lagna sign). It is worth checking your birth record. This is still only a hint, not proof.','कोई और जन्म समय आपकी घटनाओं से स्पष्ट रूप से बेहतर मेल खाता है (* या अलग लग्न राशि वाली पंक्तियाँ)। जन्म रिकॉर्ड जाँचना उचित है। फिर भी यह केवल संकेत है, प्रमाण नहीं।'):B('No birth time stands out. Within the shifts that keep the same Lagna sign the differences are small, which is what you would expect from chance. Rows with a different Lagna sign score lower or higher only because the whole house layout changes. More events (at least five, of different kinds) give a clearer picture, and even then it is only a hint.','कोई जन्म समय अलग से नहीं उभरता। उसी लग्न राशि वाले अंतरों में फ़र्क छोटा है, जो संयोग से अपेक्षित है। अलग लग्न राशि वाली पंक्तियों का अंक इसलिए बदलता है कि पूरा भाव ढाँचा बदल जाता है। अधिक घटनाएँ (कम से कम पाँच, अलग-अलग प्रकार की) बेहतर तस्वीर देती हैं, फिर भी यह केवल संकेत है।'),'note'));
 }
 askAI(host,'My birth time may be a few minutes off. How can I check it against events in my life, and how reliable is that?');
}
// ---- Panchadhikari (used by the Year ahead tab) ----
function panchBlock(host,mun,ls,r,sky){
 const pa=Jy2.panchadhikari({munthaSign:mun,natalLagnaSign:C.asc,varshaLagnaSign:ls,returnMs:r,lat:C.lat,lon:C.lon,tzOff:tzOffMs});
 const o=[[B('Muntha lord','मुन्था पति'),pa.muntha],[B('Birth Lagna lord','जन्म लग्नेश'),pa.janma],[B('Year Lagna lord','वर्ष लग्नेश'),pa.varsha],[B('Trirashi lord','त्रिराशि पति'),pa.trirashi],[B('Day-night lord','दिनरात्रि पति'),pa.dinaratri]];
 host.append(el('h3',B('The five officers (Panchadhikari)','पाँच अधिकारी (पंचाधिकारी)'),'gap'));
 host.append(table([B('Officer','अधिकारी'),B('Planet','ग्रह'),B('House in year chart','वर्ष कुंडली में भाव')],o.map(([n,p])=>[n,P(p),(signOf(sky[p])-ls+12)%12+1])));
 const cnt={};o.forEach(([n,p])=>cnt[p]=(cnt[p]||0)+1);const rep=Object.keys(cnt).filter(p=>cnt[p]>1);
 host.append(el('p',rep.length?B(`${rep.map(P).join(' and ')} appear${rep.length>1?'':'s'} more than once, which Tajika tradition reads as the planet that colours the year most.`,`${rep.map(P).join(' और ')} एक से अधिक बार आता है; ताजिक परंपरा इसे वर्ष को सबसे अधिक रंगने वाला ग्रह मानती है।`):B('No planet repeats, so the five officers share the year about equally.','कोई ग्रह दोहराया नहीं गया, इसलिए पाँचों अधिकारी वर्ष को लगभग बराबर प्रभावित करते हैं।')));
 host.append(el('p',B('Muntha, Lagna and Year Lagna lords are fixed rules. The Trirashi and Day-night lords follow a common day/night rule that books word differently, so these two are the less certain ones. For 2026 all five matched another well-known app.','मुन्था, लग्न और वर्ष लग्न के स्वामी निश्चित नियम से हैं। त्रिराशि और दिनरात्रि पति एक प्रचलित दिन/रात नियम से हैं जिसे पुस्तकें अलग तरह से कहती हैं, इसलिए ये दो कम निश्चित हैं। 2026 के लिए पाँचों दूसरे प्रसिद्ध ऐप से मिले।'),'muted'));
}
MORE_R.push(renderStrength,renderTiming,renderEvents); // renderMatch is superseded by the Kundli Milan view (milan.js)

function factsStrength(){
 const x=ext();if(!x.known)return '';
 try{const {sb,bb}=SBX(),out=[];
  out.push('Shadbala (simplified, rupas, ratio to required): '+Jy.SEVEN.map(p=>p+' '+sb[p].rupas.toFixed(1)+' ('+sb[p].ratio.toFixed(2)+')').join('; ')+'.');
  out.push('Bhava Bala rank (1 strongest) by house: '+bb.map(b=>b.house+':'+b.rank).join(', ')+'.');
  return out.join('\n')}catch(e){return ''}}
