// ---------- Kundli Milan: marriage matching of two people (own view, two full birth forms) ----------
Object.assign(STR.en,{navMilan:'Kundli Milan'});Object.assign(STR.hi,{navMilan:'कुंडली मिलान'});
let MIL=store.get('taara:milan')||null;
const blankP=()=>({name:'',g:'',date:'',time:'',unknown:false,state:'',place:null,lat:'',lon:'',tz:'',q:''});
function milanInit(){
 const nav=document.querySelector('.main-nav'),kv=document.getElementById('kundliview');if(!nav||!kv)return;
 const b=document.createElement('button');b.type='button';b.dataset.view='milanview';b.setAttribute('aria-pressed','false');b.dataset.i='navMilan';nav.append(b);
 const v=document.createElement('div');v.id='milanview';v.className='view';v.hidden=true;kv.after(v)}
milanInit();
const milanSave=()=>store.set('taara:milan',{a:MIL.a,b:MIL.b});
function milanPerson(k,title){
 const P0=MIL[k],ix=LANG==='hi'?1:0,c=el('section',null,'card');c.append(el('h2',title));
 const f=el('div',null,'form');c.append(f);
 const lab=(txt,input,wide,cls)=>{const l=document.createElement('label');l.className=(wide?'wide ':'')+(cls||'');const s=document.createElement('span');s.textContent=txt;l.append(s,input);return l};
 const inp=(type,key,extra)=>{const i=document.createElement('input');i.type=type;if(type==='checkbox')i.checked=!!P0[key];else i.value=P0[key]||'';
  i.oninput=i.onchange=()=>{P0[key]=type==='checkbox'?i.checked:i.value;milanSave();if(extra)extra()};return i};
 f.append(lab(B('Name','नाम'),inp('text','name'),true));
 const gs=document.createElement('select');[['',B('Choose','चुनें')],['m',B('Male (groom)','पुरुष (वर)')],['f',B('Female (bride)','महिला (वधू)')]].forEach(([v,t])=>gs.add(new Option(t,v)));gs.value=P0.g||'';gs.onchange=()=>{P0.g=gs.value;milanSave()};
 f.append(lab(B('Gender','लिंग'),gs,true));
 const di=inp('date','date');di.min='1900-01-01';di.max=isoDay(Date.now());
 const ti=inp('time','time');
 f.append(lab(B('Date of birth','जन्म तिथि'),di),lab(B('Time of birth','जन्म समय'),ti));
 const un=inp('checkbox','unknown',()=>{ti.disabled=un.checked});ti.disabled=!!P0.unknown;
 f.append(lab(B('I do not know the birth time (Moon-based matching still works)','जन्म समय नहीं पता (चंद्र आधारित मिलान फिर भी होता है)'),un,true,'check'));
 const ss=document.createElement('select');ss.add(new Option(T.chooseState,''));
 const g=document.createElement('optgroup');g.label=T.india;[...STATES].sort((a,b)=>a[ix].localeCompare(b[ix],T.loc)).forEach(s=>g.append(new Option(s[ix],s[0])));ss.append(g);ss.add(new Option(T.world,'world'));ss.add(new Option(T.manual,'custom'));ss.value=P0.state||'';
 f.append(lab(T.state,ss,true));
 const cb=el('div',null,'wide stack'),flt=document.createElement('input');flt.placeholder=T.filter;flt.autocomplete='off';flt.value=P0.q||'';
 const cs=document.createElement('select'),info=el('p',null,'muted');cb.append(flt,lab(T.cityLabel,cs),info);f.append(cb);
 const cu=el('div',null,'wide form');cu.append(lab(T.lat,inp('number','lat')),lab(T.lon,inp('number','lon')),lab(T.tz,inp('text','tz'),true));f.append(cu);
 const fillC=()=>{
  const st=ss.value,custom=st==='custom';cb.hidden=custom||!st;cu.hidden=!custom;if(custom||!st)return;
  const all=placesFor(st),q=(P0.q||'').trim().toLowerCase();
  const shown=all.filter(p=>!q||p.n.toLowerCase().includes(q)||(p.hi||'').includes(q));
  if(P0.place&&!shown.some(p=>samePlace(p,P0.place))&&all.some(p=>samePlace(p,P0.place)))shown.unshift(P0.place);
  const count={};for(const p of all){const n=placeName(p);count[n]=(count[n]||0)+1}
  cs.textContent='';cs.add(new Option(T.chooseCity,''));
  shown.forEach((p,i)=>{const n=placeName(p);cs.add(new Option(p.district?`${n} (${p.district})`:count[n]>1?`${n} (${p.lat.toFixed(2)}, ${p.lon.toFixed(2)})`:n,String(i)))});
  const at=P0.place?shown.findIndex(p=>samePlace(p,P0.place)):-1;cs.value=at<0?'':String(at);
  cs.onchange=()=>{P0.place=cs.value===''?null:shown[+cs.value];milanSave();showInfo()};
  const showInfo=()=>{info.textContent=P0.place?T.selected(placeName(P0.place),P0.place.lat.toFixed(2),P0.place.lon.toFixed(2)):(q&&!shown.length?T.noMatch:'')};showInfo()};
 ss.onchange=()=>{P0.state=ss.value;P0.place=null;P0.q='';flt.value='';milanSave();fillC()};
 flt.oninput=()=>{P0.q=flt.value;milanSave();fillC()};
 fillC();
 return c}
function paintMilan(){
 const v=document.getElementById('milanview');if(!v)return;
 if(!MIL){const l=store.get('taara:last');MIL={a:l?Object.assign(blankP(),{name:l.name||'',date:l.date||'',time:l.time||'',unknown:!!l.unknown,state:l.state||'',place:l.place||null,lat:l.lat||'',lon:l.lon||'',tz:l.tz||''}):blankP(),b:blankP()}}
 else{MIL.a=Object.assign(blankP(),MIL.a);MIL.b=Object.assign(blankP(),MIL.b)}
 v.textContent='';
 const intro=el('section',null,'card');intro.append(el('h2',B('Kundli Milan: marriage matching','कुंडली मिलान: विवाह मिलान')),
  el('p',B('Enter the birth details of both people. The app matches the two charts with the North Indian Ashtakoota (36 points) and the South Indian Dasha Porutham (10 matches), compares Mangal dosh and shows each person\'s running period. Person 1 is filled from your own kundli if you made one.','दोनों व्यक्तियों का जन्म विवरण भरें। ऐप दोनों कुंडलियों का उत्तर भारतीय अष्टकूट (36 अंक) और दक्षिण भारतीय दशा पोरुथम (10 मिलान) से मिलान करता है, मंगल दोष की तुलना करता है और हर व्यक्ति की चल रही दशा दिखाता है। यदि आपने अपनी कुंडली बनाई है तो पहला व्यक्ति उसी से भर जाता है।')));
 v.append(intro);
 const two=el('div',null,'two');two.append(milanPerson('a',B('Person 1','पहला व्यक्ति')),milanPerson('b',B('Person 2','दूसरा व्यक्ति')));v.append(two);
 const act=el('section',null,'card'),r=el('div',null,'wide row');
 const go=button(B('Check marriage match','विवाह मिलान देखें'),runMilan);go.classList.add('primary');
 const er=el('span');er.id='milanerr';er.setAttribute('role','alert');r.append(go,er);act.append(r);v.append(act);
 const res=el('section',null,'card');res.id='milanres';res.hidden=true;v.append(res)}
function runMilan(){
 const out=document.getElementById('milanres'),err=document.getElementById('milanerr');out.textContent='';err.textContent='';out.hidden=true;
 const ch=[];
 for(const k of ['a','b']){const p=MIL[k],nm0=k==='a'?B('Person 1','पहला व्यक्ति'):B('Person 2','दूसरा व्यक्ति');
  try{if(!p.date||(!p.unknown&&!p.time))throw fail('eNeed');
   ch.push(build({name:p.name,date:p.date,time:p.time,unknown:p.unknown,state:p.state,place:p.state==='custom'?null:p.place,lat:p.lat,lon:p.lon,tz:p.tz}))}
  catch(e){err.textContent=nm0+': '+(T[e.key]||e.message);return}}
 out.hidden=false;milanResult(out,ch[0],ch[1],MIL.a.g,MIL.b.g);out.scrollIntoView({behavior:'smooth',block:'start'})}
const tbl=(h,r)=>{const w=el('div',null,'scroll');w.append(table(h,r));return w};
function milanResult(out,A,Bc,gA,gB){
 const ix=LANG==='hi'?1:0,nA=(A.inp.name||'').trim()||B('Person 1','पहला व्यक्ति'),nB=(Bc.inp.name||'').trim()||B('Person 2','दूसरा व्यक्ति');
 const aGroom=!(gA==='f'&&gB!=='f')&&!(gB==='m'&&gA!=='m'),groom=aGroom?A:Bc,bride=aGroom?Bc:A,gName=aGroom?nA:nB,bName=aGroom?nB:nA;
 const roles=(gA==='m'&&gB==='f')||(gA==='f'&&gB==='m');
 const ak=Jy2.ashtakoota({moon:groom.pos.Moon},{moon:bride.pos.Moon}),po=Jy2.porutham({moon:bride.pos.Moon},{moon:groom.pos.Moon});
 const bad=[1,2,4,7,8,12],mg=ch=>Jy.doshas(ch.pos,ch.ascL==null?null:ch.asc).mangal,mA=mg(A),mB=mg(Bc);
 const mpres=m=>[m.fromLagna,m.fromMoon,m.fromVenus].some(h=>h!=null&&bad.includes(h));
 out.append(el('h2',B(`${nA} and ${nB}`,`${nA} और ${nB}`)));
 if(!roles)out.append(el('p',B(`Gender was not set as one male and one female, so ${gName} is taken as the groom and ${bName} as the bride for the tables. Set the gender in both forms for the exact roles.`,`लिंग एक पुरुष और एक महिला के रूप में नहीं भरा गया, इसलिए तालिकाओं के लिए ${gName} को वर और ${bName} को वधू माना गया है। सही भूमिकाओं के लिए दोनों फ़ॉर्म में लिंग चुनें।`),'note'));
 // overall
 const strong=ak.total>=25&&po.n>=7&&po.essential&&!ak.dosh.nadi,ok=ak.total>=18&&po.n>=5&&po.essential;
 const overall=strong?B('Good match by both systems','दोनों पद्धतियों से अच्छा मिलान'):ok?B('Workable match, a few points need attention','चलने योग्य मिलान, कुछ बिंदुओं पर ध्यान चाहिए'):B('Mixed result, worth a closer look with an astrologer','मिश्रित परिणाम, ज्योतिषी से ध्यान से देखना उचित');
 out.append(el('h3',overall));
 out.append(el('p',B(`Ashtakoota ${ak.total} of 36. Dasha Porutham ${po.n} of 10 (${po.essential?'Rajju and Vedha pass':'Rajju or Vedha does not pass'}). Mangal: ${nA} ${mpres(mA)?'present':'not present'}, ${nB} ${mpres(mB)?'present':'not present'}.`,`अष्टकूट ${ak.total} / 36। दशा पोरुथम ${po.n} / 10 (${po.essential?'रज्जु और वेध पास':'रज्जु या वेध पास नहीं'})। मंगल: ${nA} ${mpres(mA)?'है':'नहीं'}, ${nB} ${mpres(mB)?'है':'नहीं'}।`)));
 out.append(meter(ak.total/36*100));
 // the two charts
 const nmv=(k,v)=>NM[k]?(NM[k][ix][v]||v):v,ds=ch=>Jy2.dashaAt(Jy.vimshottari(ch.pos.Moon,ch.birth,3),Date.now()).filter(Boolean).map(P).join(' / ');
 const row=(l,f)=>[l,f(A),f(Bc)];
 out.append(el('h3',B('The two charts side by side','दोनों कुंडलियाँ साथ-साथ'),'gap'));
 out.append(tbl(['',nA,nB],[
  row(B('Moon sign','चंद्र राशि'),c=>S(signOf(c.pos.Moon))),
  row(B('Nakshatra','नक्षत्र'),c=>T.nak[Jy.nakOf(c.pos.Moon)]+' ('+Jy.padaOf(c.pos.Moon)+')'),
  row(B('Lagna','लग्न'),c=>c.ascL==null?B('unknown','अज्ञात'):S(signOf(c.ascL))),
  row(B('Gana','गण'),c=>nmv('gana',Jy.avkahada(c.pos.Moon,null,0).gana)),
  row(B('Nadi','नाड़ी'),c=>nmv('nadi',Jy.avkahada(c.pos.Moon,null,0).nadi)),
  row(B('Yoni','योनि'),c=>nmv('yoni',Jy.avkahada(c.pos.Moon,null,0).yoni)),
  row(B('Varna','वर्ण'),c=>nmv('varna',Jy.avkahada(c.pos.Moon,null,0).varna)),
  row(B('Running period now','अभी की दशा'),ds)]));
 if(A.doubt||Bc.doubt)out.append(el('p',B('With the birth time unknown, the Moon may sit in a different nakshatra at another hour of that day, which would change some scores.','जन्म समय अज्ञात होने पर उस दिन किसी और समय चंद्र दूसरे नक्षत्र में हो सकता है, जिससे कुछ अंक बदल सकते हैं।'),'note'));
 // Ashtakoota
 const verdict=ak.total>=33?B('excellent','उत्तम'):ak.total>=25?B('good','अच्छा'):ak.total>=18?B('acceptable','मध्यम'):B('low','कम');
 out.append(el('h3',B(`Ashtakoota: ${ak.total} of 36 (${verdict})`,`अष्टकूट: ${ak.total} / 36 (${verdict})`),'gap'));
 out.append(tbl([B('Koota','कूट'),B('Points','अंक'),B('Out of','अधिकतम')],KOOTA.map(([k,n])=>[n[ix],ak.k[k],ak.max[k]])));
 const nts=[];
 if(ak.dosh.nadi)nts.push(B('Nadi dosh: both have the same Nadi. Tradition notes it and also lists exceptions (for example different Moon signs or nakshatras), so it is worth a closer look rather than a verdict.','नाड़ी दोष: दोनों की नाड़ी एक है। परंपरा इसे दोष मानती है पर अपवाद भी बताती है (जैसे भिन्न चंद्र राशि या नक्षत्र), इसलिए निर्णय नहीं, ध्यान से देखने की बात है।'));
 if(ak.dosh.bhakoot)nts.push(B('Bhakoot dosh: the two Moon signs are in a 2/12, 5/9 or 6/8 relation. Some traditions cancel it when the sign lords are friends.','भकूट दोष: दोनों चंद्र राशियाँ 2/12, 5/9 या 6/8 संबंध में हैं। कुछ परंपराएँ राशि स्वामी मित्र हों तो इसे निरस्त मानती हैं।'));
 if(ak.dosh.gana)nts.push(B('Gana: the temperaments differ strongly (low score).','गण: स्वभाव में काफ़ी अंतर है (कम अंक)।'));
 nts.forEach(t=>out.append(el('p',t)));
 // Porutham
 out.append(el('h3',B(`Dasha Porutham: ${po.n} of 10 matches`,`दशा पोरुथम: 10 में से ${po.n} मिलान`),'gap'));
 out.append(tbl([B('Porutham','पोरुथम'),B('Result','परिणाम')],po.list.map(x=>[PORU.find(q=>q[0]===x.k)[1][ix],x.ok?B('matches','मिलता है'):B('does not match','नहीं मिलता')])));
 out.append(el('p',po.essential?B('Rajju and Vedha, the two essential matches, both pass.','रज्जु और वेध, दोनों आवश्यक मिलान, पास हैं।'):B('Rajju or Vedha does not pass. South Indian tradition treats these two as the most important, so it is usually looked at with an astrologer before going ahead.','रज्जु या वेध पास नहीं है। दक्षिण भारतीय परंपरा में ये दोनों सबसे महत्त्वपूर्ण माने जाते हैं, इसलिए आगे बढ़ने से पहले आमतौर पर ज्योतिषी से देखा जाता है।'),po.essential?null:'note'));
 // Mangal
 const mline=m=>[m.fromLagna,m.fromMoon,m.fromVenus].map(h=>h==null?'-':h+' '+(bad.includes(h)?B('(present)','(है)'):B('(not present)','(नहीं)')));
 const ma=mline(mA),mb=mline(mB);
 out.append(el('h3',B('Mangal dosh check','मंगल दोष जाँच'),'gap'));
 out.append(tbl([B('Mars house counted from','मंगल का भाव, गिनती'),nA,nB],[[B('Lagna','लग्न'),ma[0],mb[0]],[B('Moon','चंद्र'),ma[1],mb[1]],[B('Venus','शुक्र'),ma[2],mb[2]]]));
 out.append(el('p',mpres(mA)===mpres(mB)?B('Both have the same Mangal status, which tradition reads as balanced.','दोनों की मंगल स्थिति एक जैसी है, जिसे परंपरा संतुलित मानती है।'):B('Only one of the two shows Mangal dosh. Tradition notes this and also lists many cancellations, so it is a point to discuss with an astrologer rather than a verdict.','दोनों में से केवल एक में मंगल दोष दिखता है। परंपरा इसे नोट करती है और कई निरसन भी बताती है, इसलिए यह निर्णय नहीं, ज्योतिषी से चर्चा का बिंदु है।'),mpres(mA)===mpres(mB)?null:'note'));
 out.append(el('p',B('Matching looks mainly at the two Moons. Real compatibility depends on much more (full charts, values, communication, family), so use these scores as tradition-based pointers and not as a verdict on a marriage. Some tables differ between books, so another app may give slightly different results.','मिलान मुख्यतः दोनों के चंद्र को देखता है। वास्तविक अनुकूलता कहीं अधिक बातों पर निर्भर है (पूरी कुंडली, मूल्य, संवाद, परिवार), इसलिए अंकों को पारंपरिक संकेत मानें, विवाह पर निर्णय नहीं। कुछ तालिकाएँ पुस्तकों में भिन्न हैं, इसलिए दूसरे ऐप में थोड़ा अलग परिणाम आ सकता है।'),'note'));
 const q=`Marriage matching result. Groom ${gName}: Moon in ${S(signOf(groom.pos.Moon))}, nakshatra ${T.nak[Jy.nakOf(groom.pos.Moon)]}. Bride ${bName}: Moon in ${S(signOf(bride.pos.Moon))}, nakshatra ${T.nak[Jy.nakOf(bride.pos.Moon)]}. Ashtakoota ${ak.total}/36 (${KOOTA.map(([k])=>k+' '+ak.k[k]).join(', ')}). Dasha Porutham ${po.n}/10, failing: ${po.list.filter(x=>!x.ok).map(x=>x.k).join(', ')||'none'}. Mangal: ${gName} ${mpres(groom===A?mA:mB)?'present':'absent'}, ${bName} ${mpres(bride===A?mA:mB)?'present':'absent'}. In simple language explain the strengths, the points that need care and what the couple could talk about. Do not predict events.`;
 const w=el('div',null,'row');w.style.marginTop='14px';
 w.append(button(B('Ask the AI about this match','इस मिलान के बारे में AI से पूछें'),()=>{show('kundliview');const t=document.querySelector('[data-tab=ai]');t&&t.click();$('q').value=q;try{$('q').focus();$('ai').scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}}));out.append(w)}
