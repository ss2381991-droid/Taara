// Taara Jyotish part 2: Shadbala, Bhava Bala, Ashtakoota matching, Panchadhikari, timing and event-fit helpers
(function(root){
const Jy=(typeof require!=='undefined'&&typeof module!=='undefined')?require('./jyotish.js'):root.Jy;
const E=Jy.E, norm=E.norm, RAD=Math.PI/180, DAY=864e5;
const SEVEN=Jy.SEVEN, signOf=Jy.signOf, SL=Jy.SIGN_LORD;
const sin=a=>Math.sin(a*RAD), cos=a=>Math.cos(a*RAD), asind=x=>Math.asin(x)/RAD, atan2d=(y,x)=>Math.atan2(y,x)/RAD;
const angd=(a,b)=>{const d=Math.abs(norm(a-b));return d>180?360-d:d};
const WDL=['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn']; // lord of Sunday..Saturday
const CHALDEAN=['Saturn','Jupiter','Mars','Sun','Venus','Mercury','Moon'];
const DEBIL_PT={Sun:190,Moon:213,Mars:118,Mercury:345,Jupiter:275,Venus:177,Saturn:20};
const MOOLA={Sun:[4,0,20],Moon:[1,4,30],Mars:[0,0,12],Mercury:[5,16,20],Jupiter:[8,0,10],Venus:[6,0,15],Saturn:[10,0,20]};
const OWNS={Sun:[4],Moon:[3],Mars:[0,7],Mercury:[2,5],Jupiter:[8,11],Venus:[1,6],Saturn:[9,10]};
const NAISARG={Sun:60,Moon:51.43,Venus:42.86,Jupiter:34.29,Mercury:25.71,Mars:17.14,Saturn:8.57};
const REQ={Sun:390,Moon:360,Mars:300,Mercury:420,Jupiter:390,Venus:330,Saturn:300};
const BEN=['Jupiter','Venus','Mercury','Moon'];
// ---------- Drishti (Parashari virupas, 0..60) ----------
function drishtiVal(from,to,aspector){ // from: aspector longitude; to: aspected longitude
 const d=norm(to-from);let v;
 if(d<30)v=0;else if(d<60)v=(d-30)/2;else if(d<90)v=d-45;else if(d<120)v=30+(120-d)/2;else if(d<150)v=150-d;else if(d<180)v=2*(d-150);else if(d<300)v=(300-d)/2;else v=0;
 if(aspector==='Mars'&&((d>=90&&d<120)||(d>=210&&d<240)))v=60;
 if(aspector==='Jupiter'&&((d>=120&&d<150)||(d>=240&&d<270)))v=60;
 if(aspector==='Saturn'&&((d>=60&&d<90)||(d>=270&&d<300)))v=60;
 return v}
function isBenefic(p,pos){if(p==='Moon'){const e=norm(pos.Moon-pos.Sun);return e>72&&e<288}return BEN.includes(p)}
function netDrishti(target,pos,skip){let s=0;for(const q of SEVEN){if(q===skip)continue;const v=drishtiVal(pos[q],target,q);s+=isBenefic(q,pos)?v:-v}return s/4}
// ---------- Time helpers ----------
function localDay(ms,tzOff){const l=ms+tzOff(ms);return Math.floor(l/DAY)*DAY}
function dayBounds(ms,lat,lon,tzOff){ // sunrise-to-sunrise Vedic day containing ms
 const sr=d=>{const r=Jy.sunriseSet(d,lat,lon);return r};
 const d0=localDay(ms,tzOff);let a=sr(d0);
 if(ms<a.rise){const p=sr(d0-DAY);return {rise:p.rise,set:p.set,next:a.rise,prev:true,day:false,wd:(new Date(d0-DAY).getUTCDay())}}
 const n=sr(d0+DAY);
 return {rise:a.rise,set:a.set,next:n.rise,day:ms<a.set,wd:new Date(d0).getUTCDay()}}
function sunHourAngle(ms,lon){const tr=E.tropical(ms),e=Jy.eps(ms),l=tr.Sun,ra=atan2d(cos(e)*sin(l),cos(l));return norm(E.gast(ms)+lon-ra)} // 0 at local apparent noon
// last new moon before ms
function lastNewMoon(ms){let t=ms;for(let i=0;i<60;i++){const s=E.tropical(t);const el=norm(s.Moon-s.Sun);const d=el>180?el-360:el;if(Math.abs(d)<1e-4)break;t-=d/12.19*DAY}return t}
function declOf(trLon,ms){return asind(sin(Jy.eps(ms))*sin(trLon))}
// ---------- Shadbala ----------
function shadbala(o){
 const {pos,asc,mc,birth,lat,lon,tzOff,retro}=o,signs={};for(const p of SEVEN)signs[p]=signOf(pos[p]);
 const five=Jy.friendship(signs).five,W={GF:22.5,F:15,N:7.5,E:3.75,GE:1.875};
 const B=dayBounds(birth,lat,lon,tzOff);
 const sky=E.sidereal(birth),ay=E.ayanamsa(birth),trs=E.tropical(birth);
 const vel={};for(const p of SEVEN){vel[p]=((E.sidereal(birth+DAY/2)[p]-E.sidereal(birth-DAY/2)[p]+540)%360+360)%360-180}
 // time-based
 const HA=sunHourAngle(birth,lon),dn=Math.min(HA,360-HA)/180; // 0 noon, 1 midnight
 const el=angd(pos.Moon,pos.Sun),pak=el/3;
 const dayLen=B.set-B.rise,nightLen=B.next-B.set,partD=dayLen/3,partN=nightLen/3;
 let tri;if(B.day){const k=Math.min(2,Math.floor((birth-B.rise)/partD));tri=['Mercury','Sun','Saturn'][k]}else{const t0=B.prev?B.rise:B.set;const nl=B.prev?(B.rise-B.set):nightLen;const k=Math.min(2,Math.floor((birth-(B.prev?B.set:B.set))/ (nightLen/3)));tri=['Moon','Venus','Mars'][Math.max(0,k)]}
 const vara=WDL[B.wd];
 // hora lord
 let horaIdx,horaN;
 if(B.day){horaN=Math.min(11,Math.floor((birth-B.rise)/(dayLen/12)))}else{const st=B.set;horaN=12+Math.min(11,Math.floor((birth-st)/(nightLen/12)))}
 const hl=CHALDEAN[(CHALDEAN.indexOf(vara)+horaN)%7];
 // masa & abda (approximated by weekday of first sunrise after the preceding new moon / Chaitra new moon)
 const wdAfter=t=>{const d=localDay(t,tzOff);let r=Jy.sunriseSet(d,lat,lon).rise;let dd=d;if(r<t){dd=d+DAY}return new Date(dd).getUTCDay()};
 const nm=lastNewMoon(birth);const masa=WDL[wdAfter(nm)];
 let sank=birth;for(let i=0;i<400;i++){const s=E.sidereal(sank).Sun;if(s<30&&s>=0&&(birth-sank)>=0&&i>=0){ // find most recent Mesha sankranti
   break}sank-=DAY}
 // refine sankranti
 for(let i=0;i<30;i++){const s=E.sidereal(sank).Sun,d=((s+180)%360)-180;if(Math.abs(d)<1e-5)break;sank-=d/0.9856*DAY}
 let nmY=lastNewMoon(sank);const abda=WDL[wdAfter(nmY)];
 const out={};
 for(const p of SEVEN){
  const s=signs[p],lonp=pos[p],d=lonp%30,r={};
  // Sthana
  let u=angd(lonp,DEBIL_PT[p])/3;
  let sap=0;
  for(const n of [1,2,3,7,9,12,30]){const vs=Jy.varga(n,lonp),lord=SL[vs];let pts;
   if(n===1&&MOOLA[p][0]===s&&d>=MOOLA[p][1]&&d<MOOLA[p][2])pts=45;
   else if(OWNS[p].includes(vs))pts=30;else pts=W[five[p][lord]]||7.5;
   sap+=pts}
  const fem=p==='Moon'||p==='Venus';
  const oj=((s%2===1)===fem?15:0)+((Jy.varga(9,lonp)%2===1)===fem?15:0);
  const kh=(s-asc+12)%12;const kendra=[0,3,6,9].includes(kh)?60:[1,4,7,10].includes(kh)?30:15;
  const dk=Math.floor(d/10);const dre=((p==='Sun'||p==='Mars'||p==='Jupiter')&&dk===0)||((p==='Mercury'||p==='Saturn')&&dk===1)||(fem&&dk===2)?15:0;
  r.sthana={uchcha:u,sapta:sap,ojayugma:oj,kendra,drekkana:dre,total:u+sap+oj+kendra+dre};
  // Dig
  const weak={Jupiter:asc+180,Mercury:asc+180,Sun:mc+180,Mars:mc+180,Saturn:asc,Moon:mc,Venus:mc}[p];
  r.dig=angd(lonp,weak)/3;
  // Kala
  const day=['Sun','Jupiter','Venus'].includes(p),night=['Moon','Mars','Saturn'].includes(p);
  const nato=p==='Mercury'?60:day?60*(1-dn):60*dn;
  let pk=isBenefic(p,pos)?pak:60-pak;const pak1=pk;if(p==='Moon')pk*=2;
  const trib=(p==='Jupiter'||tri===p)?60:0;
  const dec=declOf(trs[p],birth);
  let ay0=p==='Mercury'?(23.45+Math.abs(dec))/0.78167:(['Sun','Mars','Jupiter','Venus'].includes(p)?(23.45+dec):(23.45-dec))/0.78167;if(p==='Sun')ay0*=2;
  const kala={nato,paksha:pk,tribhaga:trib,abda:abda===p?15:0,masa:masa===p?30:0,vara:vara===p?45:0,hora:hl===p?60:0,ayana:ay0,yuddha:0};
  kala.total=Object.values(kala).reduce((a,b)=>a+b,0);r.kala=kala;
  // Cheshta
  let ch;if(p==='Sun')ch=ay0;else if(p==='Moon')ch=pak1;else if(p==='Mercury'||p==='Venus'){const h=E.helio(p,E.Tcen(birth)),hl=norm(atan2d(h[1],h[0])+ (E.ayanamsa?0:0));ch=angd(hl,trs.Sun)/3}
   else ch=angd(trs[p],trs.Sun)/3;
  r.cheshta=ch;r.naisargika=NAISARG[p];
  r.drik=netDrishti(lonp,pos,p);
  r.total=r.sthana.total+r.dig+kala.total+ch+r.naisargika+r.drik;
  r.rupas=r.total/60;r.required=REQ[p]/60;r.ratio=r.total/REQ[p];
  const k=u,c=Math.max(0,Math.min(60,ch));r.ishta=Math.sqrt(Math.max(0,k*c));r.kashta=Math.sqrt(Math.max(0,(60-k)*(60-c)));
  out[p]=r}
 const rank=[...SEVEN].sort((a,b)=>out[b].total-out[a].total);rank.forEach((p,i)=>out[p].rank=i+1);
 const rr=[...SEVEN].sort((a,b)=>out[b].ratio-out[a].ratio);rr.forEach((p,i)=>out[p].rankRatio=i+1);
 out._meta={vara,hora:hl,masa,abda,tribhaga:tri,day:B.day};
 return out}
// ---------- Bhava Bala ----------
function bhavaBala(o,sb){
 const {pos,asc,mc,cusps}=o; // cusps: 12 sidereal bhava-madhya longitudes (Porphyry), cusps[0]=asc
 const out=[];
 for(let h=0;h<12;h++){
  const mid=cusps[h],sg=signOf(mid),lord=SL[sg],d=mid%30;
  const human=[2,5,6,10].includes(sg)||(sg===8&&d<15),water=[3,11].includes(sg)||(sg===9&&d>=15),insect=sg===7;
  const strong=human?asc:water?mc+180:insect?asc+180:mc;
  const dig=angd(mid,strong+180)/3;
  const dr=netDrishti(mid,pos,null);
  const adh=sb[lord].total;
  out.push({house:h+1,lord,adhipati:adh,dig,drishti:dr,total:adh+dig+dr})}
 const rk=[...out].sort((a,b)=>b.total-a.total);rk.forEach((x,i)=>x.rank=i+1);
 return out}
// ---------- Ashtakoota (36 points) ----------
const MOON_LORD=SL;
const VARNA_RANK={Brahmin:3,Kshatriya:2,Vaishya:1,Shudra:0};
const YONI_ENEMY=[['Horse','Buffalo'],['Elephant','Lion'],['Sheep','Monkey'],['Serpent','Mongoose'],['Dog','Deer'],['Cat','Rat'],['Cow','Tiger']];
const YONI_FRIEND={Horse:['Deer'],Elephant:['Sheep'],Cow:['Buffalo'],Dog:[],Serpent:[],Cat:[],Rat:[],Mongoose:[],Monkey:[],Lion:[],Tiger:[],Deer:['Horse'],Sheep:['Elephant'],Buffalo:['Cow']};
function yoniScore(a,b){if(a===b)return 4;if(YONI_ENEMY.some(([x,y])=>(x===a&&y===b)||(x===b&&y===a)))return 0;if((YONI_FRIEND[a]||[]).includes(b))return 3;
 const cls=n=>['Horse','Deer','Sheep','Elephant','Cow','Buffalo'].includes(n)?'h':'c';return cls(a)===cls(b)?2:1}
const VASYA_TAB={Chatushpad:{Chatushpad:2,Manav:1,Jalchar:1,Vanchar:0,Keet:1},Manav:{Chatushpad:1,Manav:2,Jalchar:.5,Vanchar:0,Keet:1},Jalchar:{Chatushpad:1,Manav:.5,Jalchar:2,Vanchar:1,Keet:1},Vanchar:{Chatushpad:0,Manav:0,Jalchar:0,Vanchar:2,Keet:0},Keet:{Chatushpad:1,Manav:1,Jalchar:1,Vanchar:0,Keet:2}};
function grahaScore(l1,l2){ // Graha maitri 0..5 using natural friendship
 const r=(a,b)=>a===b?'S':Jy.natRel(a,b);const x=r(l1,l2),y=r(l2,l1);const f=v=>v==='S'||v==='F'?2:v==='N'?1:0;
 const a=f(x),b=f(y);const sum=a+b;return sum===4?5:sum===3?4:sum===2?(a===1&&b===1?3:1):sum===1?.5:0}
function ganaScore(g1,g2){// g1 = groom (first), g2 = bride
 if(g1===g2)return 6;const k=g1+'-'+g2;return {'Deva-Manushya':6,'Manushya-Deva':5,'Deva-Rakshasa':1,'Rakshasa-Deva':1,'Manushya-Rakshasa':0,'Rakshasa-Manushya':0}[k]}
function bhakootScore(s1,s2){const d=((s2-s1+12)%12)+1,e=((s1-s2+12)%12)+1;const bad=[[2,12],[5,9],[6,8]];return bad.some(([a,b])=>(d===a&&e===b)||(d===b&&e===a))?0:7}
function tara(n1,n2){const f=(a,b)=>{const t=((b-a+27)%27)%9+1;return ![3,5,7].includes(t)};return (f(n1,n2)?1.5:0)+(f(n2,n1)?1.5:0)}
function ashtakoota(a,b,N){ // a,b: {moon:lon}; N: names from avkahada {yoni,gana,nadi,varna,vasya}
 const A=Jy.avkahada(a.moon,null,0),Bv=Jy.avkahada(b.moon,null,0),sa=signOf(a.moon),sb=signOf(b.moon),na=Jy.nakOf(a.moon),nb=Jy.nakOf(b.moon);
 const k={};
 k.varna=VARNA_RANK[A.varna]>=VARNA_RANK[Bv.varna]?1:0;
 k.vasya=VASYA_TAB[A.vasya]?.[Bv.vasya]??1;
 k.tara=tara(na,nb);
 k.yoni=yoniScore(A.yoni,Bv.yoni);
 k.maitri=grahaScore(SL[sa],SL[sb]);
 k.gana=ganaScore(A.gana,Bv.gana);
 k.bhakoot=bhakootScore(sa,sb);
 const same=A.nadi===Bv.nadi;k.nadi=same?0:8;
 const total=Object.values(k).reduce((x,y)=>x+y,0);
 const dosh={nadi:same,bhakoot:k.bhakoot===0,gana:k.gana<=1};
 return {k,total,max:{varna:1,vasya:2,tara:3,yoni:4,maitri:5,gana:6,bhakoot:7,nadi:8},dosh,A,B:Bv}}
// ---------- Panchadhikari (Tajika year officers) ----------
const TRIPLICITY={fire:{day:'Sun',night:'Jupiter'},earth:{day:'Venus',night:'Moon'},air:{day:'Saturn',night:'Mercury'},water:{day:'Venus',night:'Mars'}};
const ELEM=s=>['fire','earth','air','water'][s%4];
function panchadhikari(o){ // o: {munthaSign,natalLagnaSign,varshaLagnaSign,returnMs,lat,lon,tzOff}
 const B=dayBounds(o.returnMs,o.lat,o.lon,o.tzOff);
 const el=ELEM(o.munthaSign),tri=TRIPLICITY[el][B.day?'day':'night'];
 return {muntha:SL[o.munthaSign],janma:SL[o.natalLagnaSign],varsha:SL[o.varshaLagnaSign],trirashi:tri,dinaratri:B.day?'Sun':'Moon',dinaratriGuess:true,trirashiGuess:true,day:B.day}}

// ---------- Chart context, dasha lookup ----------
function chartAt(ms,lat,lon){ // sidereal chart at a moment (whole-sign houses from the ascendant)
 const ay=E.ayanamsa(ms),tr=E.tropical(ms),pos={};
 for(const p of Jy.PL)pos[p]=norm(tr[p]-ay);pos.Ketu=norm(pos.Rahu+180);
 const ascL=norm(E.ascendantTropical(ms,lat,lon)-ay),lag=signOf(ascL),signs={};for(const p of Jy.PL)signs[p]=signOf(pos[p]);
 return {ms,pos,signs,ascL,lag,av:Jy.ashtakvarga(signs,lag),vim:Jy.vimshottari(pos.Moon,ms,3)}}
const hOf=(ch,sign)=>(sign-ch.lag+12)%12+1;
const lordOfH=(ch,h)=>SL[(ch.lag+h-1)%12];
function dashaAt(vim,ms){const f=l=>l.find(x=>ms>=x.start&&ms<x.end)||l[l.length-1];const md=f(vim.list),ad=f(md.subs),pd=ad.subs?f(ad.subs):null;return [md.lord,ad.lord,pd?pd.lord:null]}
const ASP={Jupiter:[5,7,9],Saturn:[3,7,10],Mars:[4,7,8],Rahu:[5,7,9],Sun:[7],Mercury:[7],Venus:[7],Moon:[7]};
const touches=(hp,hh,planet)=>hp===hh||(ASP[planet]||[7]).some(a=>(hp+a-2)%12+1===hh);
// ---------- Life events: houses and natural significators ----------
const EVENTS={
 marriage:{H:[7,2,11],K:['Venus','Jupiter']},
 job:{H:[10,6,11,2],K:['Saturn','Sun','Mercury']},
 child:{H:[5,2,11],K:['Jupiter']},
 move:{H:[4,12,9],K:['Rahu','Moon']},
 property:{H:[4,11,2],K:['Mars','Venus']},
 education:{H:[4,5,9],K:['Jupiter','Mercury']},
 health:{H:[6,8,12],K:['Mars','Saturn']},
 loss:{H:[8,12,6],K:['Saturn','Ketu']}};
function dashaFit(ch,lords,H,K){let t=0;const w=[1,1.5,.8],why=[];
 lords.forEach((l,i)=>{if(!l)return;const owns=H.some(h=>lordOfH(ch,h)===l),occ=H.includes(hOf(ch,ch.signs[l])),kar=K.includes(l);
  const v=(owns?1:0)+(occ?.7:0)+(kar?.5:0);t+=v*w[i];if(v>0)why.push([['md','ad','pd'][i],l,owns,occ,kar])});
 return {v:t,why}}
function transitFit(ch,sky,H){let tj=0,ts=0,both=0;const whyJ=[],whyS=[];
 const hj=hOf(ch,signOf(sky.Jupiter)),hs=hOf(ch,signOf(sky.Saturn));
 H.forEach((h,i)=>{const wgt=i===0?2:1;const a=touches(hj,h,'Jupiter'),b=touches(hs,h,'Saturn');if(a){tj+=wgt;whyJ.push(h)}if(b){ts+=wgt;whyS.push(h)}if(a&&b&&i===0)both=3});
 return {v:tj+ts+both,tj,ts,both,hj,hs,whyJ,whyS}}
function eventFit(ch,type,ms,sky){const ev=EVENTS[type],d=dashaFit(ch,dashaAt(ch.vim,ms),ev.H,ev.K),t=transitFit(ch,sky||E.sidereal(ms),ev.H);return {raw:d.v+t.v,dasha:d,transit:t}}
// Percentile of the event date among ordinary dates of the same life
function eventTest(chartOpts,events,offsets,span){ // events: [{ms,type}]
 const {birth,lat,lon}=chartOpts;offsets=offsets||[0];
 const start=birth+18*365.25*DAY,end=Math.min(Date.now(),birth+90*365.25*DAY);
 const step=Math.max(20*DAY,(end-start)/260),samples=[];for(let t=start;t<=end;t+=step)samples.push({ms:t,sky:E.sidereal(t)});
 const evSky=events.map(e=>E.sidereal(e.ms));
 const out=[];
 for(const off of offsets){const ch=chartAt(birth+off*60e3,lat,lon);const per=[];
  events.forEach((e,i)=>{const r=eventFit(ch,e.type,e.ms,evSky[i]);let below=0,tie=0;
   for(const s of samples){const q=eventFit(ch,e.type,s.ms,s.sky).raw;if(q<r.raw)below++;else if(q===r.raw)tie++}
   per.push({type:e.type,ms:e.ms,raw:r.raw,pct:Math.round(100*(below+tie/2)/samples.length),detail:r})});
  out.push({offset:off,lag:ch.lag,mean:per.reduce((a,b)=>a+b.pct,0)/Math.max(1,per.length),per})}
 return {rows:out,n:samples.length}}
// ---------- Timing engine: monthly indicative scores ----------
const AREAS={
 career:{F:[10,6,11,2],S:[8,12],K:['Sun','Saturn','Mercury']},
 money:{F:[2,11,9,5],S:[8,12,6],K:['Jupiter','Venus']},
 love:{F:[7,5,2,11],S:[6,8,12],K:['Venus','Jupiter','Moon']},
 health:{F:[1,5,9,11],S:[6,8,12],K:['Sun','Moon','Jupiter']}};
const GOOD={Sun:[3,6,10,11],Moon:[1,3,6,7,10,11],Mars:[3,6,11],Mercury:[2,4,6,8,10,11],Jupiter:[2,5,7,9,11],Venus:[1,2,3,4,5,8,9,11,12],Saturn:[3,6,11],Rahu:[3,6,10,11]};
const MAL=['Sun','Mars','Saturn','Rahu','Ketu'];
function lordScore(ch,l,A,sbRatio){ if(!l)return 0;
 const owned=[];for(let h=1;h<=12;h++)if(lordOfH(ch,h)===l)owned.push(h);const occ=hOf(ch,ch.signs[l]);
 const f=(owned.filter(h=>A.F.includes(h)).length?1:0)+(A.F.includes(occ)?.7:0)+(A.K.includes(l)?.4:0);
 const sx=(owned.filter(h=>A.S.includes(h)).length?1:0)+(A.S.includes(occ)?.7:0);
 const nat=MAL.includes(l)?-.2:.2;
 const str=sbRatio&&sbRatio[l]?Math.max(-.4,Math.min(.4,(sbRatio[l]-1)*.8)):0;
 return f-.9*sx+nat+str}
function timingMonth(ch,area,ms,sbRatio,moonSign){
 const A=AREAS[area],sky=E.sidereal(ms),lords=dashaAt(ch.vim,ms),w=[1,1.4,.7];let d=0;const why=[];
 lords.forEach((l,i)=>{const v=lordScore(ch,l,A,sbRatio)*w[i];d+=v;if(Math.abs(v)>=.5)why.push({k:['md','ad','pd'][i],p:l,v})});
 let tr=0;
 for(const p of ['Jupiter','Saturn','Mars','Sun','Rahu']){const sg=signOf(sky[p]),hl=hOf(ch,sg),hm=(sg-moonSign+12)%12+1,wt={Jupiter:1,Saturn:1,Mars:.4,Sun:.25,Rahu:.4}[p];
  let v=0;if(A.F.includes(hl))v+=.8;if(A.S.includes(hl))v-=.8;
  if(GOOD[p].includes(hm))v+=.5;else v-=.4;
  const bin=ch.av.bhinna[p]?ch.av.bhinna[p][sg]:null;if(bin!=null)v+=(bin-4)*.12;
  if(p==='Jupiter'&&touches(hl,A.F[0],'Jupiter'))v+=.6;
  if(p==='Saturn'&&touches(hl,A.F[0],'Saturn'))v+=area==='love'||area==='health'?-.6:.2;
  tr+=v*wt;if(Math.abs(v*wt)>=.45)why.push({k:'tr',p,v:v*wt,h:hl})}
 const ss=Jy.saturnPhases?null:null;
 return {score:d+tr,dasha:d,transit:tr,why}}
function timingSeries(o){ // o: {ch(natal chart ctx), from, months, sbRatio}; scores are percentiles within the person's own adult months
 const moonSign=o.ch.signs.Moon,areas=Object.keys(AREAS),birth=o.ch.ms;
 const base={};for(const a of areas)base[a]=[];
 const b0=new Date(birth+18*365.25*DAY),n0=60*12;
 for(let m=0;m<n0;m++){const ms=Date.UTC(b0.getUTCFullYear(),b0.getUTCMonth()+m,15,6);for(const a of areas)base[a].push(timingMonth(o.ch,a,ms,o.sbRatio,moonSign).score)}
 for(const a of areas)base[a].sort((x,y)=>x-y);
 const pctOf=(a,v)=>{const arr=base[a];let lo=0,hi=arr.length;while(lo<hi){const m=(lo+hi)>>1;if(arr[m]<v)lo=m+1;else hi=m}return Math.round(100*lo/arr.length)};
 const rows=[];
 for(let m=0;m<o.months;m++){const d=new Date(o.from);const ms=Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+m,15,6);const row={ms};
  for(const a of areas){const r=timingMonth(o.ch,a,ms,o.sbRatio,moonSign);r.pct=pctOf(a,r.score);row[a]=r}rows.push(row)}
 return rows}

// ---------- Dasha Porutham (10 matches, South Indian system) ----------
const RAJJU=[[0,8,9,17,18,26],[1,7,10,16,19,25],[2,6,11,15,20,24],[3,5,12,14,21,23],[4,13,22]];
const VEDHA=[[0,17],[1,16],[2,15],[3,14],[5,21],[6,20],[7,19],[8,18],[9,26],[10,25],[11,24],[12,23],[4,13],[4,22],[13,22]];
function porutham(bride,groom){ // each {moon:lon}; bride first
 const nb=Jy.nakOf(bride.moon),ng=Jy.nakOf(groom.moon),sb=signOf(bride.moon),sg=signOf(groom.moon);
 const A=Jy.avkahada(bride.moon,null,0),G=Jy.avkahada(groom.moon,null,0);
 const c=((ng-nb+27)%27)+1,rc=((sg-sb+12)%12)+1;
 const gOk=A.gana===G.gana||(A.gana!=='Rakshasa'&&G.gana!=='Rakshasa'&&(A.gana==='Deva'||G.gana==='Deva'));
 const rb=RAJJU.findIndex(g=>g.includes(nb)),rg=RAJJU.findIndex(g=>g.includes(ng));
 const ved=VEDHA.some(([a,b])=>(a===nb&&b===ng)||(a===ng&&b===nb));
 const lordsOk=grahaScore(SL[sb],SL[sg])>=3;
 const list=[
  {k:'dina',ok:[2,4,6,8,0].includes(c%9)},
  {k:'gana',ok:gOk},
  {k:'mahendra',ok:[4,7,10,13,16,19,22,25].includes(c)},
  {k:'streedeergha',ok:c>=13},
  {k:'yoni',ok:yoniScore(A.yoni,G.yoni)>=2},
  {k:'rasi',ok:rc>=7||rc===1},
  {k:'rasiadhipati',ok:lordsOk},
  {k:'vasya',ok:(VASYA_TAB[A.vasya]?.[G.vasya]??1)>=1},
  {k:'rajju',ok:rb!==rg},
  {k:'vedha',ok:!ved}];
 const n=list.filter(x=>x.ok).length;
 return {list,n,essential:rb!==rg&&!ved,rajjuNames:[rb,rg],A,G}}

const api={porutham,chartAt,dashaAt,eventFit,eventTest,timingSeries,timingMonth,EVENTS,AREAS,hOf,lordOfH,shadbala,bhavaBala,drishtiVal,netDrishti,ashtakoota,panchadhikari,dayBounds,sunHourAngle,lastNewMoon,angd,WDL,CHALDEAN,REQ,NAISARG,isBenefic};
if(typeof module!=='undefined')module.exports=Object.assign(api,{Jy});else root.Jy2=api;
})(typeof window!=='undefined'?window:globalThis);
