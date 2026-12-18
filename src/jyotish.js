// Taara Jyotish layer: signs, nakshatras, KP, houses, vargas, dashas, ashtakvarga, panchang, doshas
(function(root){
const E=(typeof require!=='undefined'&&typeof module!=='undefined')?require('./engine.js'):root.Eng;
const norm=E.norm, RAD=Math.PI/180, sin=a=>Math.sin(a*RAD), cos=a=>Math.cos(a*RAD), tan=a=>Math.tan(a*RAD);
const atan2d=(y,x)=>Math.atan2(y,x)/RAD, asind=x=>Math.asin(x)/RAD, acosd=x=>Math.acos(x)/RAD;
const PL=['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn','Rahu','Ketu'];
const SEVEN=['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn'];
const DL=['Ketu','Venus','Sun','Moon','Mars','Rahu','Jupiter','Saturn','Mercury'];
const YEARS={Ketu:7,Venus:20,Sun:6,Moon:10,Mars:7,Rahu:18,Jupiter:16,Saturn:19,Mercury:17};
const SIGN_LORD=['Mars','Venus','Mercury','Moon','Sun','Mercury','Venus','Mars','Jupiter','Saturn','Saturn','Jupiter'];
const NAKSPAN=360/27, DAY=864e5, YEARMS=365.25*DAY;
const short={Sun:'Su',Moon:'Mo',Mars:'Ma',Mercury:'Me',Jupiter:'Ju',Venus:'Ve',Saturn:'Sa',Rahu:'Ra',Ketu:'Ke'};
const signOf=l=>Math.floor(norm(l)/30), nakOf=l=>Math.floor(norm(l)/NAKSPAN), padaOf=l=>Math.floor(norm(l)%NAKSPAN/(NAKSPAN/4))+1;
// ---------- KP lords ----------
function kp(lon){
 lon=norm(lon);const ni=nakOf(lon),nl=DL[ni%9];let rem=lon-ni*NAKSPAN,span=NAKSPAN;
 const pick=from=>{let acc=0;for(let k=0;k<9;k++){const l=DL[(from+k)%9],w=span*YEARS[l]/120;if(rem<acc+w||k===8){rem-=acc;span=w;return [l,(from+k)%9]}acc+=w}};
 const [sub,si]=pick(ni%9),[ss]=pick(si);
 return {sign:SIGN_LORD[signOf(lon)],star:nl,sub,subsub:ss};
}
// ---------- Divisional charts (Parashari) ----------
const odd=s=>s%2===0; // sign index 0=Aries is an odd sign
const kind=s=>s%3; // 0 movable, 1 fixed, 2 dual
function varga(n,lon){
 lon=norm(lon);const s=signOf(lon),d=lon%30;let r;
 switch(n){
  case 1:r=s;break;
  case 2:r=odd(s)?(d<15?4:3):(d<15?3:4);break;
  case 3:r=(s+4*Math.floor(d/10))%12;break;
  case 4:r=(s+3*Math.floor(d/7.5))%12;break;
  case 7:r=((odd(s)?s:s+6)+Math.floor(d/(30/7)))%12;break;
  case 9:r=Math.floor(lon/(30/9))%12;break;
  case 10:r=((odd(s)?s:s+8)+Math.floor(d/3))%12;break;
  case 12:r=(s+Math.floor(d/2.5))%12;break;
  case 16:r=([0,4,8][kind(s)]+Math.floor(d/(30/16)))%12;break;
  case 20:r=([0,8,4][kind(s)]+Math.floor(d/1.5))%12;break;
  case 24:r=((odd(s)?4:3)+Math.floor(d/1.25))%12;break;
  case 27:r=([0,3,6,9][s%4]+Math.floor(d/(30/27)))%12;break;
  case 30:{const o=odd(s);const b=o?[[5,0],[10,10],[18,8],[25,2],[30,6]]:[[5,1],[12,5],[20,11],[25,9],[30,7]];r=b.find(x=>d<x[0])[1];break}
  case 40:r=((odd(s)?0:6)+Math.floor(d/.75))%12;break;
  case 45:r=([0,4,8][kind(s)]+Math.floor(d/(30/45)))%12;break;
  case 60:r=(s+Math.floor(d*2))%12;break;
  default:r=s;
 }
 return r;
}
const VARGAS=[1,2,3,4,7,9,10,12,16,20,24,27,30,40,45,60];
// ---------- Ashtakvarga (Parashari) ----------
const AV={ // planet: [Sun,Moon,Mars,Mercury,Jupiter,Venus,Saturn,Lagna] -> benefic houses counted from that source
 Sun:[[1,2,4,7,8,9,10,11],[3,6,10,11],[1,2,4,7,8,9,10,11],[3,5,6,9,10,11,12],[5,6,9,11],[6,7,12],[1,2,4,7,8,9,10,11],[3,4,6,10,11,12]],
 Moon:[[3,6,7,8,10,11],[1,3,6,7,10,11],[2,3,5,6,9,10,11],[1,3,4,5,7,8,10,11],[1,4,7,8,10,11,12],[3,4,5,7,9,10,11],[3,5,6,11],[3,6,10,11]],
 Mars:[[3,5,6,10,11],[3,6,11],[1,2,4,7,8,10,11],[3,5,6,11],[6,10,11,12],[6,8,11,12],[1,4,7,8,9,10,11],[1,3,6,10,11]],
 Mercury:[[5,6,9,11,12],[2,4,6,8,10,11],[1,2,4,7,8,9,10,11],[1,3,5,6,9,10,11,12],[6,8,11,12],[1,2,3,4,5,8,9,11],[1,2,4,7,8,9,10,11],[1,2,4,6,8,10,11]],
 Jupiter:[[1,2,3,4,7,8,9,10,11],[2,5,7,9,11],[1,2,4,7,8,10,11],[1,2,4,5,6,9,10,11],[1,2,3,4,7,8,10,11],[2,5,6,9,10,11],[3,5,6,12],[1,2,4,5,6,7,9,10,11]],
 Venus:[[8,11,12],[1,2,3,4,5,8,9,11,12],[3,5,6,9,11,12],[3,5,6,9,11],[5,8,9,10,11],[1,2,3,4,5,8,9,10,11],[3,4,5,8,9,10,11],[1,2,3,4,5,8,9,11]],
 Saturn:[[1,2,4,7,8,10,11],[3,6,11],[3,5,6,10,11,12],[6,8,9,10,11,12],[5,6,11,12],[6,11,12],[3,5,6,11],[1,3,4,6,10,11]]};
function ashtakvarga(signs,asc){ // signs: {Sun:signIdx..}, asc: sign idx -> {bhinna:{planet:[12]}, prastara:{planet:[8 sources][12]}, sarva:[12]}
 const src=[...SEVEN.map(p=>signs[p]),asc],bhinna={},prastara={},sarva=Array(12).fill(0);
 for(const p of SEVEN){const grid=src.map(()=>Array(12).fill(0)),tot=Array(12).fill(0);
  AV[p].forEach((hs,i)=>{for(const h of hs){const sg=(src[i]+h-1)%12;grid[i][sg]=1;tot[sg]++}});
  bhinna[p]=tot;prastara[p]=grid;tot.forEach((v,i)=>sarva[i]+=v)}
 return {bhinna,prastara,sarva};
}
// ---------- Houses ----------
const eps=ms=>E.nutation(E.Tcen(ms)).eps;
function ramc(ms,lon){return norm(E.gast(ms)+lon)}
function placidus(ms,lat,lon){ // tropical cusps array[12]
 const th=ramc(ms,lon),e=eps(ms),mc=E.mcTropical(ms,lon),asc=E.ascendantTropical(ms,lat,lon),c=Array(12).fill(0);
 c[0]=asc;c[9]=mc;
 const lamOfRA=ra=>{let l=atan2d(sin(ra),cos(ra)*cos(e));return norm(l)};
 const solve=(f,k)=>{ // k: 'D' diurnal fraction from MC, 'N' nocturnal fraction from IC
  let ra=norm(th+f.base+f.sign*30);
  for(let i=0;i<60;i++){const l=lamOfRA(ra),dec=asind(sin(e)*sin(l)),x=-tan(lat)*tan(dec),dsa=acosd(Math.max(-1,Math.min(1,x))),nsa=180-dsa;
   const nra=norm(f.base===0?th+f.frac*dsa:th+180-f.frac*nsa);if(Math.abs(((nra-ra+540)%360)-180)<1e-9){ra=nra;break}ra=nra}
  return lamOfRA(ra)};
 c[10]=solve({base:0,sign:1,frac:1/3});c[11]=solve({base:0,sign:2,frac:2/3});
 c[1]=solve({base:180,sign:0,frac:2/3});c[2]=solve({base:180,sign:0,frac:1/3});
 // fix quadrant: lamOfRA gives lon in same half as RA; ensure cusps ordered after the ascendant
 for(let i=3;i<9;i++)if(i!==9)c[i]=norm(c[(i+6)%12]+180);
 return c;
}
// Sripati/Porphyry style (as in Chalit): cusps trisect the quadrants
function porphyry(asc,mc){const q=[];const a=norm(mc-asc+360);const d1=norm(asc-(mc+180)); // asc->IC span
 const ic=norm(mc+180),span1=norm(ic-asc),s1=span1/3,span2=norm(norm(mc)-ic>=0?mc-ic:mc-ic+360),s2=norm(asc+180-ic)/3;
 const c=Array(12);c[0]=asc;c[1]=norm(asc+s1);c[2]=norm(asc+2*s1);c[3]=ic;
 const sp=norm(norm(asc+180)-ic)/3;c[4]=norm(ic+sp);c[5]=norm(ic+2*sp);c[6]=norm(asc+180);
 const sm=norm(mc-norm(asc+180))/3;c[7]=norm(c[6]+sm);c[8]=norm(c[6]+2*sm);c[9]=mc;
 const sa=norm(asc-mc)/3;c[10]=norm(mc+sa);c[11]=norm(mc+2*sa);return c}
// ---------- Vimshottari ----------
function vimshottari(moon,birth,levels){
 const idx=nakOf(moon),frac=(norm(moon)-idx*NAKSPAN)/NAKSPAN,li=idx%9;
 const start=birth-frac*YEARS[DL[li]]*YEARMS,mk=(from,lenMs,start0,depth)=>{const out=[];let s=start0;
  for(let k=0;k<9;k++){const l=DL[(from+k)%9],len=lenMs*YEARS[l]/120,n={lord:l,start:s,end:s+len};if(depth>1)n.subs=mk((from+k)%9,len,s,depth-1);out.push(n);s+=len}return out};
 let s=start;const list=[];
 for(let n=0;n<9;n++){const l=DL[(li+n)%9],len=YEARS[l]*YEARMS;const node={lord:l,start:s,end:s+len};node.subs=mk((li+n)%9,len,s,levels>1?levels-1:1);list.push(node);s+=len}
 return {list,balanceYears:(1-frac)*YEARS[DL[li]]};
}
// ---------- Yogini ----------
const YG=[['Mangala','Moon',1],['Pingala','Sun',2],['Dhanya','Jupiter',3],['Bhramari','Mars',4],['Bhadrika','Mercury',5],['Ulka','Saturn',6],['Siddha','Venus',7],['Sankata','Rahu',8]];
function yogini(moon,birth){
 const idx=nakOf(moon),frac=(norm(moon)-idx*NAKSPAN)/NAKSPAN,yi=(idx+1+3)%8; // nakshatra number (1-based)+3 mod 8
 const first=(yi+7)%8; // 0..7 index into YG: remainder 1->Mangala ... 0->Sankata
 const li=((idx+1+3-1)%8); const order=[];
 let s=birth-frac*YG[li][2]*YEARMS;const list=[];
 for(let k=0;k<16;k++){const y=YG[(li+k)%8],len=y[2]*YEARMS,subs=[];let ss=s;for(let j=0;j<8;j++){const z=YG[((li+k)+j)%8],l2=len*z[2]/36;subs.push({name:z[0],lord:z[1],start:ss,end:ss+l2});ss+=l2}
  list.push({name:y[0],lord:y[1],years:y[2],start:s,end:s+len,subs});s+=len}
 return list;
}
// ---------- Char (Jaimini) dasha ----------
function charDasha(signs,asc,birth){
 const count=(from,to,dir)=>dir>0?((to-from+12)%12)+1:((from-to+12)%12)+1;
 const fwdSet=[0,1,2,6,7,8]; // Aries,Taurus,Gemini,Libra,Scorpio,Sagittarius count/order direction (matches reference app)
 const dirOf=s=>[0,1,2,6,7,8].includes(s)?1:-1; // years counted forward for these
 const lordOf=s=>{
  if(s===7||s===10){ // dual lordship: Scorpio (Mars/Ketu), Aquarius (Saturn/Rahu)
   const [a,b]=s===7?['Mars','Ketu']:['Saturn','Rahu'];const n=p=>PL.filter(q=>q!==p&&signs[q]===signs[p]).length;
   if(signs[a]===s&&signs[b]!==s)return b;if(signs[b]===s&&signs[a]!==s)return a;
   return n(b)>=n(a)?b:a}
  return SIGN_LORD[s]};
 const years=s=>{const l=lordOf(s),p=signs[l];if(p===s)return 12;let n=count(s,p,dirOf(s))-1;return n===0?12:n};
 const seqDir=dirOf(asc)===1?1:-1;let t=birth;const list=[];
 for(let k=0;k<12;k++){const s=(asc+seqDir*k+120)%12,y=years(s),len=y*YEARMS,subs=[];
  const sd=(s%2===0)?1:-1;let st=t;for(let j=1;j<=12;j++){const ss=(s+sd*j+120)%12;subs.push({sign:ss,start:st,end:st+len/12});st+=len/12}
  list.push({sign:s,years:y,start:t,end:t+len,subs});t+=len}
 return list;
}
// ---------- Panchang ----------
const TITHI=['Pratipada','Dwitiya','Tritiya','Chaturthi','Panchami','Shashthi','Saptami','Ashtami','Navami','Dashami','Ekadashi','Dwadashi','Trayodashi','Chaturdashi','Purnima/Amavasya'];
const YOGA=['Vishkambha','Priti','Ayushman','Saubhagya','Shobhana','Atiganda','Sukarma','Dhriti','Shula','Ganda','Vriddhi','Dhruva','Vyaghata','Harshana','Vajra','Siddhi','Vyatipata','Variyana','Parigha','Shiva','Siddha','Sadhya','Shubha','Shukla','Brahma','Indra','Vaidhriti'];
const KARANA=['Bava','Balava','Kaulava','Taitila','Gara','Vanija','Vishti'];
function panchang(sun,moon){
 const d=norm(moon-sun),t=Math.floor(d/12),kn=Math.floor(d/6)+1; let kar;
 if(kn===1)kar='Kimstughna';else if(kn>=58)kar=['Shakuni','Chatushpada','Naga'][kn-58];else kar=KARANA[(kn-2)%7];
 return {paksha:t<15?'Shukla':'Krishna',tithi:t+1,tithiName:t===14?'Purnima':t===29?'Amavasya':TITHI[t%15],yoga:YOGA[Math.floor(norm(sun+moon)/NAKSPAN)],yogaIdx:Math.floor(norm(sun+moon)/NAKSPAN),karana:kar,karanaIdx:kn};
}
function sunriseSet(dateMs,lat,lon,altDeg){ // dateMs: any ms within the local civil date at UTC noon of that date; returns {rise,set} ms UTC (searching +-)
 altDeg=altDeg==null?-0.8333:altDeg;
 const alt=(ms)=>{const tr=E.tropical(ms),e=eps(ms),l=tr.Sun,dec=asind(sin(e)*sin(l)),ra=atan2d(cos(e)*sin(l),cos(l)),H=norm(E.gast(ms)+lon-ra);return asind(sin(lat)*sin(dec)+cos(lat)*cos(dec)*cos(H))-altDeg};
 const root=(a,b)=>{let fa=alt(a);for(let i=0;i<40;i++){const m=(a+b)/2,fm=alt(m);if((fm>0)===(fa>0)){a=m;fa=fm}else b=m}return (a+b)/2};
 const noon=dateMs-lon/15*3600e3; // approx local solar noon (UTC ms), dateMs = UTC midnight of date
 const base=noon+12*3600e3;
 return {rise:root(base-12*3600e3,base-0.01*3600e3*0-0),set:root(base,base+12*3600e3)};
}

// ---------- KP table: cusps, planet lords, significators ----------
const KP_OFFSET=0.0900; // KP ayanamsa is about 5'24" less than Lahiri (fitted to the reference app)
function kpChart(ms,lat,lon){
 const ay=E.ayanamsa(ms)-KP_OFFSET,tr=E.tropical(ms),cusps=placidus(ms,lat,lon).map(c=>norm(c-ay)),pos={};
 for(const p of SEVEN)pos[p]=norm(tr[p]-ay);pos.Rahu=norm(tr.Rahu-ay);pos.Ketu=norm(pos.Rahu+180);
 const houseOf=l=>{for(let i=0;i<12;i++){const a=cusps[i],b=cusps[(i+1)%12],w=norm(b-a);if(norm(l-a)<w)return i+1}return 1};
 const owner={};cusps.forEach((c,i)=>{const l=SIGN_LORD[signOf(c)];(owner[l]=owner[l]||[]).push(i+1)});
 const sig={},hh={};
 for(const p of PL){const k=kp(pos[p]),own=owner[p]||[],sl=k.star,L1=houseOf(pos[sl]),L2=houseOf(pos[p]),L3=owner[sl]||[],L4=own;
  hh[p]=[L1,L2];sig[p]={L1:[L1],L2:[L2],L3,L4,all:[...new Set([L1,L2,...L3,...L4])].sort((a,b)=>a-b)}}
 const houseSig={};for(let h=1;h<=12;h++)houseSig[h]=PL.filter(p=>sig[p].all.includes(h));
 return {ayanamsa:ay,cusps,cuspLords:cusps.map(kp),pos,posLords:Object.fromEntries(PL.map(p=>[p,kp(pos[p])])),sig,houseSig,houseOf};
}
// ---------- Misc tables ----------
const YONI=['Horse','Elephant','Sheep','Serpent','Serpent','Dog','Cat','Sheep','Cat','Rat','Rat','Cow','Buffalo','Tiger','Buffalo','Tiger','Deer','Deer','Dog','Monkey','Mongoose','Monkey','Lion','Horse','Lion','Cow','Elephant'];
const GANA=['Deva','Manushya','Rakshasa','Manushya','Deva','Manushya','Deva','Deva','Rakshasa','Rakshasa','Manushya','Manushya','Deva','Rakshasa','Deva','Rakshasa','Deva','Rakshasa','Rakshasa','Manushya','Manushya','Deva','Rakshasa','Rakshasa','Manushya','Manushya','Deva'];
const NADI=['Adi','Madhya','Antya','Antya','Madhya','Adi','Adi','Madhya','Antya','Antya','Madhya','Adi','Adi','Madhya','Antya','Antya','Madhya','Adi','Adi','Madhya','Antya','Antya','Madhya','Adi','Adi','Madhya','Antya'];
const VARNA=['Kshatriya','Vaishya','Shudra','Brahmin','Kshatriya','Vaishya','Shudra','Brahmin','Kshatriya','Vaishya','Shudra','Brahmin'];
const VASYA=['Chatushpad','Chatushpad','Manav','Jalchar','Vanchar','Manav','Manav','Keet','Manav','Jalchar','Manav','Jalchar'];
const EXALT={Sun:0,Moon:1,Mars:9,Mercury:5,Jupiter:3,Venus:11,Saturn:6}, DEBIL={Sun:6,Moon:7,Mars:3,Mercury:11,Jupiter:9,Venus:5,Saturn:0};

// ---------- Friendship ----------
const NAT={Sun:{f:['Moon','Mars','Jupiter'],e:['Venus','Saturn']},Moon:{f:['Sun','Mercury'],e:[]},Mars:{f:['Sun','Moon','Jupiter'],e:['Mercury']},Mercury:{f:['Sun','Venus'],e:['Moon']},Jupiter:{f:['Sun','Moon','Mars'],e:['Mercury','Venus']},Venus:{f:['Mercury','Saturn'],e:['Sun','Moon']},Saturn:{f:['Mercury','Venus'],e:['Sun','Moon','Mars']}};
const natRel=(a,b)=>NAT[a].f.includes(b)?'F':NAT[a].e.includes(b)?'E':'N';
function friendship(signs){const nat={},tmp={},five={};
 for(const a of SEVEN){nat[a]={};tmp[a]={};five[a]={};
  for(const b of SEVEN){if(a===b)continue;const h=(signs[b]-signs[a]+12)%12+1;
   const n=natRel(a,b),t=[2,3,4,10,11,12].includes(h)?'F':'E';nat[a][b]=n;tmp[a][b]=t;
   five[a][b]=n==='F'?(t==='F'?'GF':'N'):n==='N'?(t==='F'?'F':'E'):(t==='F'?'N':'GE');}}
 return {nat,tmp,five}}
// ---------- Avkahada & traits ----------
function avkahada(moon,asc,sunSign){const n=nakOf(moon),s=signOf(moon);
 return {yoni:YONI[n],gana:GANA[n],nadi:NADI[n],varna:VARNA[s],vasya:VASYA[s],moonSignLord:SIGN_LORD[s],lagnaLord:asc==null?null:SIGN_LORD[asc],nakLord:DL[n%9],nak:n,pada:padaOf(moon)}}
// ---------- Doshas & yogas ----------
const KS_NAMES=['Anant','Kulik','Vasuki','Shankhpal','Padma','Mahapadma','Takshak','Karkotak','Shankhachur','Ghatak','Vishdhar','Sheshnag'];
function doshas(pos,ascS){const sg=p=>signOf(pos[p]),res={};
 const h=(p,from)=>(sg(p)-from+12)%12+1;
 res.mangal={fromLagna:ascS==null?null:h('Mars',ascS),fromMoon:h('Mars',sg('Moon')),fromVenus:h('Mars',sg('Venus'))};
 const bad=[1,2,4,7,8,12];
 res.mangal.present={lagna:ascS==null?null:bad.includes(res.mangal.fromLagna),moon:bad.includes(res.mangal.fromMoon),venus:bad.includes(res.mangal.fromVenus)};
 const r=norm(pos.Rahu);const side=SEVEN.map(p=>norm(pos[p]-r)<180);
 res.kaalsarp={present:side.every(x=>x)||side.every(x=>!x),type:ascS==null?null:KS_NAMES[(sg('Rahu')-ascS+12)%12]};
 return res}
function yogas(pos,ascS){const out=[],sg=p=>signOf(pos[p]),own={Mars:[0,7],Mercury:[2,5],Jupiter:[8,11],Venus:[1,6],Saturn:[9,10]};
 const kendra=s=>[0,3,6,9].includes((s-ascS+12)%12);
 if(ascS!=null){
  const names={Mars:'Ruchaka',Mercury:'Bhadra',Jupiter:'Hamsa',Venus:'Malavya',Saturn:'Shasha'};
  for(const p in own)if((own[p].includes(sg(p))||EXALT[p]===sg(p))&&kendra(sg(p)))out.push({id:'pm',name:names[p],planet:p});
  const lord=h=>SIGN_LORD[(ascS+h-1)%12];
  const rajaPairs=[];for(const k of [4,7,10])for(const t of [5,9]){const a=lord(k),b=lord(t);if(a!==b&&(sg(a)===sg(b)))rajaPairs.push([a,b])}
  for(const t of [5,9]){const a=lord(1),b=lord(t);if(a!==b&&sg(a)===sg(b))rajaPairs.push([a,b])}
  const seen=new Set();for(const [a,b] of rajaPairs){const k=[a,b].sort().join();if(!seen.has(k)){seen.add(k);out.push({id:'raj',planets:[a,b]})}}
  for(const h of [6,8,12]){const l=lord(h);if([6,8,12].includes((sg(l)-ascS+12)%12+1))out.push({id:'vip',house:h,planet:l})}
 }
 const mh=p=>(sg(p)-sg('Moon')+12)%12+1;
 if([4,7,10,1].includes(mh('Jupiter')))out.push({id:'gk'});
 if(sg('Sun')===sg('Mercury'))out.push({id:'bu'});
 if(sg('Moon')===sg('Mars'))out.push({id:'cm'});
 const second=['Mars','Mercury','Jupiter','Venus','Saturn'].filter(p=>mh(p)===2),twelfth=['Mars','Mercury','Jupiter','Venus','Saturn'].filter(p=>mh(p)===12),conj=['Mars','Mercury','Jupiter','Venus','Saturn'].filter(p=>mh(p)===1);
 if(second.length&&twelfth.length)out.push({id:'dur'});else if(second.length)out.push({id:'sun'});else if(twelfth.length)out.push({id:'ana'});
 else if(!conj.length)out.push({id:'kem'});
 return out}
// ---------- Karakamsha ----------
function karaka(pos){const l=['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn'].map(p=>[p,pos[p]%30]).sort((a,b)=>b[1]-a[1]);return {atmakaraka:l[0][0],amatya:l[1][0],karakamsha:varga(9,pos[l[0][0]]),order:l.map(x=>x[0])}}
// ---------- Saturn phases (Sade Sati / Dhaiya) ----------
function saturnPhases(moonSign,from,to){const out=[];let cur=null;
 const phase=s=>{const d=(s-moonSign+12)%12;return d===11?'rising':d===0?'peak':d===1?'setting':d===3?'dhaiya4':d===7?'dhaiya8':null};
 let prev=null;
 for(let t=from;t<=to;t+=DAY){const sat=E.sidereal(t).Saturn,s=signOf(sat),ph=phase(s),key=ph?ph+':'+s:null;
  if(key!==(cur&&cur.key)){if(cur){cur.end=t;out.push(cur);cur=null}if(ph)cur={key,phase:ph,sign:s,start:t}}}
 if(cur){cur.end=to;out.push(cur)}return out}
// ---------- Varshphal ----------
function solarReturn(natalSun,birth,year,tzOffsetHours){ // finds UT ms of sidereal Sun == natalSun nearest birthday in `year`
 const bd=new Date(birth);let t=Date.UTC(year,bd.getUTCMonth(),bd.getUTCDate(),bd.getUTCHours(),bd.getUTCMinutes());
 for(let i=0;i<40;i++){const s=E.sidereal(t).Sun,d=((natalSun-s+540)%360)-180;if(Math.abs(d)<2e-6)break;t+=d/0.9856*DAY}return t}
// ---------- Gochar ----------
function gochar(ms,natalMoonSign,natalAsc,av){const sky=E.sidereal(ms),out={};
 for(const p of PL){const s=signOf(sky[p]);out[p]={lon:sky[p],sign:s,fromMoon:(s-natalMoonSign+12)%12+1,fromLagna:natalAsc==null?null:(s-natalAsc+12)%12+1,bindus:av&&av.bhinna[p]?av.bhinna[p][s]:null}}
 return out}
const api={friendship,avkahada,doshas,yogas,karaka,saturnPhases,solarReturn,gochar,KS_NAMES,NAT,natRel,kpChart,E,PL,SEVEN,DL,YEARS,SIGN_LORD,signOf,nakOf,padaOf,kp,short,varga,VARGAS,AV,ashtakvarga,placidus,porphyry,vimshottari,yogini,YG,charDasha,panchang,sunriseSet,YONI,GANA,NADI,VARNA,VASYA,EXALT,DEBIL,NAKSPAN,YEARMS,DAY,ramc,eps};
if(typeof module!=='undefined')module.exports=api;else root.Jy=api;
})(typeof window!=='undefined'?window:globalThis);
