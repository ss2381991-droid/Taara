// ---------- Extended chart features (all computed in the browser) ----------
const L2={
 tabDashas:['Dashas','दशाएँ'],tabCharts:['Charts','कुंडलियाँ'],tabKP:['KP system','केपी पद्धति'],tabAV:['Ashtakvarga','अष्टकवर्ग'],tabMore:['Panchang and more','पंचांग और अन्य'],tabGochar:['Transit now','गोचर'],tabVarsh:['Varshphal','वर्षफल'],
 chartPick:['Chart','कुंडली'],styleN:['North Indian','उत्तर भारतीय'],styleS:['South Indian','दक्षिण भारतीय'],chalit:['Chalit (bhava)','चलित (भाव)'],
 needTime:['This section needs the birth time. Without it the chart is a Moon chart only.','इस भाग के लिए जन्म समय चाहिए। समय न हो तो केवल चंद्र कुंडली बनती है।'],
 pl:['Planet','ग्रह'],sg:['Sign','राशि'],dg:['Degree','अंश'],nk:['Nakshatra','नक्षत्र'],pd:['Pada','चरण'],hs:['House','भाव'],st:['Status','स्थिति'],
 lag:['Lagna','लग्न'],retro:['Retrograde','वक्री'],combust:['Combust','अस्त'],exalted:['Exalted','उच्च'],debil:['Debilitated','नीच'],own:['Own sign','स्वराशि'],varg:['Vargottama','वर्गोत्तम'],
 bhBegin:['Bhava begins','भाव आरंभ'],bhMid:['Bhava madhya','भाव मध्य'],bhPl:['Planets','ग्रह'],
 kpNote:['KP uses Placidus house cusps and the KP ayanamsa (about 5 minutes of arc less than Lahiri). Lords: sign, star, sub, sub-sub.','केपी पद्धति में प्लासिडस भाव संधि और केपी अयनांश (लाहिड़ी से लगभग 5 कला कम) लिया जाता है। स्वामी: राशि, नक्षत्र, उप, उप-उप।'],
 cusp:['Cusp','भाव'],SL:['Sign lord','राशि स्वामी'],NL:['Star lord','नक्षत्र स्वामी'],SB:['Sub lord','उप स्वामी'],SS:['Sub-sub','उप-उप'],
 kpSig:['Houses signified by each planet','प्रत्येक ग्रह द्वारा सूचित भाव'],kpHS:['Significators of each house','प्रत्येक भाव के कारक'],kpSigNote:['A planet signifies the house its star lord sits in, the house it sits in, and the houses its star lord and itself own.','ग्रह उस भाव का कारक है जहाँ उसका नक्षत्र स्वामी बैठा है, जहाँ वह स्वयं बैठा है, तथा जिन भावों का स्वामी वह या उसका नक्षत्र स्वामी है।'],
 vim:['Vimshottari','विंशोत्तरी'],yog:['Yogini','योगिनी'],chr:['Char (Jaimini)','चर (जैमिनी)'],
 dNote:['Tap a period to open its sub-periods. Dates are calculated with 365.25-day years, so other software can differ by a day or two.','अंतर्दशा देखने के लिए दशा पर टैप करें। तारीखें 365.25 दिन के वर्ष से निकाली गई हैं, इसलिए अन्य सॉफ़्टवेयर से एक-दो दिन का अंतर हो सकता है।'],
 chrNote:['Char dasha follows one common method (Parashara/K.N. Rao style). Software differs on dual-lord signs and sub-period order.','चर दशा एक प्रचलित विधि (पराशर/के.एन. राव शैली) से है। द्विस्वामी राशियों और अंतर्दशा क्रम में सॉफ़्टवेयर अलग हो सकते हैं।'],
 balance:y=>[`Balance of first period at birth: ${y}`,`जन्म के समय पहली दशा का शेष: ${y}`],
 sarva:['Sarva (total)','सर्व (कुल)'],avRN:['Sign','राशि'],avNote:['Bhinnashtakvarga points per sign (0-8) for each planet, from the Parashari tables. The grand total is 337.','प्रत्येक ग्रह के लिए राशि-वार भिन्नाष्टकवर्ग अंक (0-8), पाराशरी तालिकाओं से। कुल योग 337 होता है।'],
 avPrast:['Prastharashtakvarga for','प्रस्तारा अष्टकवर्ग:'],avSrc:['From','स्रोत'],
 panch:['Panchang at birth','जन्म के समय पंचांग'],paksha:['Paksha','पक्ष'],tithi:['Tithi','तिथि'],yoga:['Yoga','योग'],karana:['Karana','करण'],vara:['Weekday','वार'],sunrise:['Sunrise','सूर्योदय'],sunset:['Sunset','सूर्यास्त'],
 avk:['Avkahada chakra','अवकहड़ा चक्र'],yoni:['Yoni','योनि'],gana:['Gana','गण'],nadi:['Nadi','नाड़ी'],varna:['Varna','वर्ण'],vasya:['Vasya','वश्य'],lagLord:['Lagna lord','लग्नेश'],rashiLord:['Rashi lord','राशि स्वामी'],nakLord:['Nakshatra lord','नक्षत्र स्वामी'],
 dignity:['Planet strength markers','ग्रह स्थिति'],none:['None','कोई नहीं'],
 friend:['Friendship of planets','ग्रह मैत्री'],natF:['Natural','नैसर्गिक'],tmpF:['Temporary','तात्कालिक'],fiveF:['Five-fold','पंचधा'],friendLegend:['F friend, N neutral, E enemy, GF great friend, GE great enemy','F मित्र, N सम, E शत्रु, GF अधिमित्र, GE अधिशत्रु'],
 dosh:['Doshas and yogas (traditional)','दोष और योग (पारंपरिक)'],mangal:['Mangal dosh','मंगल दोष'],kaal:['Kaalsarp','कालसर्प'],
 mFrom:(h,a,b,c)=>[`Mars is in house ${h} from Lagna (${a?'in the traditional list 1,2,4,7,8,12':'not in the traditional list'}). From Moon: house ${b}, from Venus: house ${c}.`,`मंगल लग्न से भाव ${h} में है (${a?'पारंपरिक सूची 1,2,4,7,8,12 में':'पारंपरिक सूची में नहीं'})। चंद्र से भाव ${b}, शुक्र से भाव ${c}।`],
 mNoT:['Birth time unknown: Mangal dosh is counted from the Moon only.','जन्म समय अज्ञात: मंगल दोष केवल चंद्र से गिना गया है।'],
 kYes:t=>[`All seven planets lie on one side of the Rahu-Ketu axis (${t} type, by Rahu's house).`,`सातों ग्रह राहु-केतु अक्ष की एक ही ओर हैं (${t} प्रकार, राहु के भाव से)।`],kNo:['Planets lie on both sides of the Rahu-Ketu axis: no Kaalsarp pattern.','ग्रह राहु-केतु अक्ष के दोनों ओर हैं: कालसर्प स्थिति नहीं।'],
 doshNote:['These are classical markers. Traditions differ on cancellations and on how much weight each carries, so treat them as pointers for reflection, not verdicts.','ये शास्त्रीय संकेत हैं। परिहार और महत्व के बारे में मत भिन्न हैं, इसलिए इन्हें निर्णय नहीं, चिंतन का संकेत मानें।'],
 sade:['Saturn periods from the Moon sign (Sade Sati and Dhaiya)','चंद्र राशि से शनि के काल (साढ़े साती और ढैया)'],ph:{rising:['Sade Sati, rising','साढ़े साती, आरंभ'],peak:['Sade Sati, peak','साढ़े साती, मध्य'],setting:['Sade Sati, setting','साढ़े साती, अंतिम'],dhaiya4:['Dhaiya (4th)','ढैया (चौथा)'],dhaiya8:['Dhaiya (8th)','ढैया (आठवाँ)']},
 yogs:['Selected classical yogas','चुने हुए शास्त्रीय योग'],
 yg:{pm:(n,p)=>[`${n} yoga (Pancha Mahapurusha): ${p} in its own or exalted sign in a kendra.`,`${n} योग (पंच महापुरुष): ${p} स्वराशि या उच्च में केंद्र में।`],raj:(a,b)=>[`Raja yoga pattern: ${a} and ${b}, lords of a kendra and a trikona, share a sign.`,`राजयोग स्वरूप: केंद्र और त्रिकोण के स्वामी ${a} और ${b} एक राशि में।`],vip:(h,p)=>[`Viparita pattern: lord of house ${h} (${p}) sits in house 6, 8 or 12.`,`विपरीत स्वरूप: भाव ${h} का स्वामी (${p}) भाव 6, 8 या 12 में।`],gk:['Gajakesari: Jupiter in a kendra from the Moon.','गजकेसरी: गुरु चंद्र से केंद्र में।'],bu:['Budhaditya: Sun and Mercury in the same sign.','बुधादित्य: सूर्य और बुध एक राशि में।'],cm:['Chandra-Mangala: Moon and Mars in the same sign.','चंद्र-मंगल: चंद्र और मंगल एक राशि में।'],dur:['Durudhara: planets on both sides of the Moon.','दुरुधरा: चंद्र के दोनों ओर ग्रह।'],sun:['Sunapha: a planet in the 2nd from the Moon.','सुनफा: चंद्र से दूसरे भाव में ग्रह।'],ana:['Anapha: a planet in the 12th from the Moon.','अनफा: चंद्र से बारहवें भाव में ग्रह।'],kem:['Kemadruma pattern: no planet beside the Moon (tradition often cancels it in several ways).','केमद्रुम स्वरूप: चंद्र के पास कोई ग्रह नहीं (परंपरा में इसके कई परिहार माने गए हैं)।']},
 kar:['Karakamsha','कारकांश'],ak:['Atmakaraka (highest degree in its sign)','आत्मकारक (राशि में सर्वाधिक अंश)'],am:['Amatyakaraka','अमात्यकारक'],kk:['Karakamsha sign (navamsha of the Atmakaraka)','कारकांश राशि (आत्मकारक का नवमांश)'],
 gDate:['Transit date','गोचर की तारीख'],gNow:['Now','अभी'],gH1:['From Moon','चंद्र से'],gH2:['From Lagna','लग्न से'],gBin:['Bindus in sign','राशि में बिंदु'],gFav:['Traditional view','पारंपरिक दृष्टि'],gFavY:['supportive','अनुकूल'],gFavN:['careful','सावधानी'],
 gNote:['Bindus are the planet\'s own Bhinnashtakvarga points in the sign it transits (4 or more is read as supportive). Gochar favourable houses are counted from the Moon.','बिंदु ग्रह के अपने भिन्नाष्टकवर्ग अंक हैं उस राशि में जहाँ वह गोचर कर रहा है (4 या अधिक अनुकूल माने जाते हैं)। अनुकूल भाव चंद्र से गिने जाते हैं।'],
 vYear:['Year','वर्ष'],vRet:['Solar return (Sun back at its birth degree)','सूर्य वापसी (सूर्य जन्म अंश पर)'],vLag:['Varsha lagna','वर्ष लग्न'],vMun:['Muntha','मुंथा'],vMunH:(s,h,l)=>[`Muntha is in ${s}, house ${h} of the year chart (lord ${l}).`,`मुंथा ${s} में, वर्ष कुंडली के भाव ${h} में (स्वामी ${l})।`],vNote:['Solar return is found when the Sun is at exactly its birth sidereal degree. Muntha = birth lagna sign plus completed years. Other software may add Muddha dasha and Panchadhikari, which are not included here.','सूर्य के ठीक जन्म निरयन अंश पर लौटने का क्षण लिया गया है। मुंथा = जन्म लग्न राशि + पूर्ण वर्ष। अन्य सॉफ़्टवेयर में मुद्दा दशा और पंचाधिकारी भी होते हैं, जो यहाँ शामिल नहीं हैं।'],vYLord:['Year lagna lord','वर्ष लग्नेश'],
 acc:['How accurate is this?','यह कितना सटीक है?'],accTxt:['Planet positions come from standard astronomical formulas. Checked against another well-known app for one chart, the Sun, Mercury, Venus, Moon and Mars agree within about 1 arc-minute, Jupiter and Saturn within about 3 arc-minutes. KP lords, KP cusps, Ashtakvarga, Panchang, Vimshottari, Yogini and Char dashas matched for that chart. One chart is not a full audit. Birth-time errors move the Lagna by 1 degree every 4 minutes.','ग्रहों की स्थिति मानक खगोलीय सूत्रों से आती है। एक कुंडली पर एक अन्य प्रसिद्ध ऐप से जाँचने पर सूर्य, बुध, शुक्र, चंद्र और मंगल लगभग 1 कला के भीतर, तथा गुरु और शनि लगभग 3 कला के भीतर मिले। केपी स्वामी, केपी भाव संधि, अष्टकवर्ग, पंचांग, विंशोत्तरी, योगिनी और चर दशा उस कुंडली के लिए मिलीं। एक कुंडली पूरी जाँच नहीं है। जन्म समय की भूल से लग्न हर 4 मिनट में 1 अंश खिसकता है।'],
};
const tl=(k,...a)=>{const v=L2[k];const x=typeof v==='function'?v(...a):v;return x[LANG==='hi'?1:0]};
const NM={
 tithi:[['Pratipada','Dwitiya','Tritiya','Chaturthi','Panchami','Shashthi','Saptami','Ashtami','Navami','Dashami','Ekadashi','Dwadashi','Trayodashi','Chaturdashi','Purnima/Amavasya'],['प्रतिपदा','द्वितीया','तृतीया','चतुर्थी','पंचमी','षष्ठी','सप्तमी','अष्टमी','नवमी','दशमी','एकादशी','द्वादशी','त्रयोदशी','चतुर्दशी','पूर्णिमा/अमावस्या']],
 paksha:[{Shukla:'Shukla (waxing)',Krishna:'Krishna (waning)'},{Shukla:'शुक्ल',Krishna:'कृष्ण'}],
 yoga:[['Vishkambha','Priti','Ayushman','Saubhagya','Shobhana','Atiganda','Sukarma','Dhriti','Shula','Ganda','Vriddhi','Dhruva','Vyaghata','Harshana','Vajra','Siddhi','Vyatipata','Variyana','Parigha','Shiva','Siddha','Sadhya','Shubha','Shukla','Brahma','Indra','Vaidhriti'],['विष्कम्भ','प्रीति','आयुष्मान','सौभाग्य','शोभन','अतिगण्ड','सुकर्मा','धृति','शूल','गण्ड','वृद्धि','ध्रुव','व्याघात','हर्षण','वज्र','सिद्धि','व्यतीपात','वरीयान','परिघ','शिव','सिद्ध','साध्य','शुभ','शुक्ल','ब्रह्म','इन्द्र','वैधृति']],
 karana:[{Bava:'Bava',Balava:'Balava',Kaulava:'Kaulava',Taitila:'Taitila',Gara:'Gara',Vanija:'Vanija',Vishti:'Vishti (Bhadra)',Shakuni:'Shakuni',Chatushpada:'Chatushpada',Naga:'Naga',Kimstughna:'Kimstughna'},{Bava:'बव',Balava:'बालव',Kaulava:'कौलव',Taitila:'तैतिल',Gara:'गर',Vanija:'वणिज',Vishti:'विष्टि (भद्रा)',Shakuni:'शकुनि',Chatushpada:'चतुष्पाद',Naga:'नाग',Kimstughna:'किंस्तुघ्न'}],
 vara:[['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],['रविवार','सोमवार','मंगलवार','बुधवार','बृहस्पतिवार','शुक्रवार','शनिवार']],
 yoni:[{Horse:'Horse',Elephant:'Elephant',Sheep:'Sheep',Serpent:'Serpent',Dog:'Dog',Cat:'Cat',Rat:'Rat',Cow:'Cow',Buffalo:'Buffalo',Tiger:'Tiger',Deer:'Deer',Monkey:'Monkey',Mongoose:'Mongoose',Lion:'Lion'},{Horse:'अश्व',Elephant:'गज',Sheep:'मेष',Serpent:'सर्प',Dog:'श्वान',Cat:'मार्जार',Rat:'मूषक',Cow:'गौ',Buffalo:'महिष',Tiger:'व्याघ्र',Deer:'मृग',Monkey:'वानर',Mongoose:'नकुल',Lion:'सिंह'}],
 gana:[{Deva:'Deva',Manushya:'Manushya',Rakshasa:'Rakshasa'},{Deva:'देव',Manushya:'मनुष्य',Rakshasa:'राक्षस'}],
 nadi:[{Adi:'Adi',Madhya:'Madhya',Antya:'Antya'},{Adi:'आदि',Madhya:'मध्य',Antya:'अन्त्य'}],
 varna:[{Brahmin:'Brahmin',Kshatriya:'Kshatriya',Vaishya:'Vaishya',Shudra:'Shudra'},{Brahmin:'ब्राह्मण',Kshatriya:'क्षत्रिय',Vaishya:'वैश्य',Shudra:'शूद्र'}],
 vasya:[{Chatushpad:'Chatushpad (quadruped)',Manav:'Manav (human)',Jalchar:'Jalchar (water)',Vanchar:'Vanchar (wild)',Keet:'Keet (insect)'},{Chatushpad:'चतुष्पद',Manav:'मानव',Jalchar:'जलचर',Vanchar:'वनचर',Keet:'कीट'}],
 yogini:[['Mangala','Pingala','Dhanya','Bhramari','Bhadrika','Ulka','Siddha','Sankata'],['मंगला','पिंगला','धान्या','भ्रामरी','भद्रिका','उल्का','सिद्धा','संकटा']],
 ksn:[['Anant','Kulik','Vasuki','Shankhpal','Padma','Mahapadma','Takshak','Karkotak','Shankhachur','Ghatak','Vishdhar','Sheshnag'],['अनंत','कुलिक','वासुकि','शंखपाल','पद्म','महापद्म','तक्षक','कर्कोटक','शंखचूड़','घातक','विषधर','शेषनाग']],
 pm:{Ruchaka:['Ruchaka','रुचक'],Bhadra:['Bhadra','भद्र'],Hamsa:['Hamsa','हंस'],Malavya:['Malavya','मालव्य'],Shasha:['Shasha','शश']},
 varga:[{1:'Rasi (D1)',2:'Hora (D2)',3:'Drekkana (D3)',4:'Chaturthamsha (D4)',7:'Saptamsha (D7)',9:'Navamsha (D9)',10:'Dashamsha (D10)',12:'Dwadashamsha (D12)',16:'Shodashamsha (D16)',20:'Vimshamsha (D20)',24:'Chaturvimshamsha (D24)',27:'Saptavimshamsha (D27)',30:'Trimshamsha (D30)',40:'Khavedamsha (D40)',45:'Akshavedamsha (D45)',60:'Shashtiamsha (D60)'},{1:'राशि (D1)',2:'होरा (D2)',3:'द्रेष्काण (D3)',4:'चतुर्थांश (D4)',7:'सप्तमांश (D7)',9:'नवमांश (D9)',10:'दशमांश (D10)',12:'द्वादशांश (D12)',16:'षोडशांश (D16)',20:'विंशांश (D20)',24:'चतुर्विंशांश (D24)',27:'सप्तविंशांश (D27)',30:'त्रिंशांश (D30)',40:'खवेदांश (D40)',45:'अक्षवेदांश (D45)',60:'षष्ट्यंश (D60)'}]
};
const nm=(k,i)=>NM[k][LANG==='hi'?1:0][i];
const dms=l=>{l=((l%30)+30)%30;const d=Math.floor(l),m=Math.floor((l-d)*60),s=Math.floor(((l-d)*60-m)*60);return String(d).padStart(2,'0')+'°'+String(m).padStart(2,'0')+"'"+String(s).padStart(2,'0')+'"'};
const OWN={Sun:[4],Moon:[3],Mars:[0,7],Mercury:[2,5],Jupiter:[8,11],Venus:[1,6],Saturn:[9,10]};
const COMB={Moon:12,Mars:17,Mercury:14,Jupiter:11,Venus:10,Saturn:15};
let X=null, chartStyle=store.get('taara:style')||'north', vSel=1, dashSys='vim', avPlanet='Sun';
function ext(){
 if(X&&X.for===C)return X;
 const c=C,known=c.ascL!=null,pos=c.pos,signs={};for(const p of GL)signs[p]=signOf(pos[p]);
 const retro={Rahu:true,Ketu:true};
 for(const p of ['Mars','Mercury','Jupiter','Venus','Saturn']){const d=((sidereal(c.birth+432e5)[p]-sidereal(c.birth-432e5)[p]+540)%360+360)%360-180;retro[p]=d<0}
 const lagS=known?c.asc:signs.Moon, ascDeg=known?c.ascL:null;
 const av=Jy.ashtakvarga(signs,lagS);
 const asc=known?c.ascL:null;
 const mc=known?norm(Eng.mcTropical(c.birth,c.lon)-ayanamsa(c.birth)):null;
 const port=known?Jy.porphyry(asc,mc):null;
 const kpc=known?Jy.kpChart(c.birth,c.lat,c.lon):null;
 const dig={};
 for(const p of GL){const s=signs[p],d=[];
  if(Jy.EXALT[p]===s)d.push('exalted');if(Jy.DEBIL[p]===s)d.push('debil');if((OWN[p]||[]).includes(s))d.push('own');
  if(retro[p])d.push('retro');
  if(COMB[p]){const sep=Math.abs(((pos[p]-pos.Sun+540)%360+360)%360-180);if(sep<(p==='Mercury'&&retro[p]?12:p==='Venus'&&retro[p]?8:COMB[p]))d.push('combust')}
  if(Jy.varga(9,pos[p])===s)d.push('varg');dig[p]=d}
 X={for:c,known,signs,retro,lagS,asc,mc,port,kpc,av,dig,vim:Jy.vimshottari(pos.Moon,c.birth,3),yog:Jy.yogini(pos.Moon,c.birth),chr:Jy.charDasha(signs,lagS,c.birth),
  panch:Jy.panchang(pos.Sun,pos.Moon),avk:Jy.avkahada(pos.Moon,known?c.asc:null,signs.Sun),dosh:Jy.doshas(pos,known?c.asc:null),kar:Jy.karaka(pos),yogas:Jy.yogas(pos,known?c.asc:null),fr:Jy.friendship(signs)};
 return X;
}
// ---- chart drawing ----
const SOUTH={0:[1,0],1:[2,0],2:[3,0],3:[3,1],4:[3,2],5:[3,3],6:[2,3],7:[1,3],8:[0,3],9:[0,2],10:[0,1],11:[0,0]};
function drawChart(host,ascSign,items,opts){ // items: {sign:[labels]} ; opts.houseSigns optional array of sign per house
 const signAt=i=>opts&&opts.houseSigns?opts.houseSigns[i]:(ascSign+i)%12;
 let s='';
 if(chartStyle==='north'){
  const where=[[200,92],[100,34],[36,96],[100,196],[36,296],[100,358],[200,292],[300,358],[364,296],[300,196],[364,96],[300,34]];
  s='<svg viewBox="-2 -2 404 404" role="img"><rect x="0" y="0" width="400" height="400"/><path d="M0 0L400 400M400 0L0 400M200 0L400 200L200 400L0 200Z"/>';
  where.forEach(([x,y],i)=>{const sign=signAt(i),here=opts&&opts.byHouse?(opts.byHouse[i]||[]):(items[sign]||[]);
   const per=[2,4,5,7,9,11].includes(i)?2:3,lines=[];for(let k=0;k<here.length;k+=per)lines.push(here.slice(k,k+per).join(' '));
   const top=y-lines.length*8;s+=`<text class="n" x="${x}" y="${top}">${sign+1}</text>`+lines.map((t,k)=>`<text x="${x}" y="${top+17*(k+1)}">${t}</text>`).join('')});
 } else {
  s='<svg viewBox="-2 -2 404 404" role="img"><rect x="0" y="0" width="400" height="400"/><path d="M100 0V400M200 0V400M300 0V400M0 100H400M0 200H400M0 300H400"/><rect x="100" y="100" width="200" height="200" style="fill:var(--card)"/>';
  for(let sign=0;sign<12;sign++){const [cx,cy]=SOUTH[sign],x=cx*100+50,y=cy*100;const here=opts&&opts.bySign?(opts.bySign[sign]||[]):(items[sign]||[]);
   const lines=[];for(let k=0;k<here.length;k+=2)lines.push(here.slice(k,k+2).join(' '));
   s+=`<text class="n" x="${x-36}" y="${y+16}">${sign+1}</text>`+lines.map((t,k)=>`<text x="${x}" y="${y+38+17*k}">${t}</text>`).join('');
   if(sign===ascSign)s+=`<path d="M${cx*100} ${cy*100}L${cx*100+22} ${cy*100}L${cx*100} ${cy*100+22}Z" style="fill:var(--accent)"/>`}
 }
 host.innerHTML=s+'</svg>';host.firstChild.setAttribute('aria-label',T.kAria);
}
const lab=(p,x)=>T.short[p]+(x.retro[p]&&p!=='Rahu'&&p!=='Ketu'?'ᴿ':'');
function bySignFor(n,x){const out={};for(const p of GL){const s=Jy.varga(n,C.pos[p]);(out[s]=out[s]||[]).push(lab(p,x))}
 if(x.known){const a=Jy.varga(n,x.asc);(out[a]=out[a]||[]).unshift(LANG==='hi'?'ल':'La')}return out}
function sec(id){return $(id)}
function h3(t){return el('h3',t,'gap')}
function pTable(head,rows){return table(head,rows)}
const kv=(heads,vals)=>pTable([tl('pl')&&'',''],heads.map((h,i)=>[h,vals[i]]));
function noTime(host){host.append(el('p',tl('needTime'),'note'))}
// ---- Charts tab ----
function renderCharts(){
 const host=$('charts');host.textContent='';const x=ext();host.append(el('h2',tl('tabCharts')));
 const ctl=el('div',null,'row'),sel=document.createElement('select');sel.setAttribute('aria-label',tl('chartPick'));sel.style.width='auto';
 for(const n of [...Jy.VARGAS,'chalit'])sel.add(new Option(n==='chalit'?tl('chalit'):NM.varga[LANG==='hi'?1:0][n],String(n)));
 sel.value=String(vSel);
 const b1=button(tl('styleN'),()=>{chartStyle='north';store.set('taara:style',chartStyle);renderCharts()},chartStyle==='north'),b2=button(tl('styleS'),()=>{chartStyle='south';store.set('taara:style',chartStyle);renderCharts()},chartStyle==='south');
 ctl.append(sel,b1,b2);host.append(ctl);
 const box=el('div');host.append(box);const tb=el('div');host.append(tb);
 const draw=()=>{
  vSel=sel.value==='chalit'?'chalit':+sel.value;box.textContent='';tb.textContent='';
  if(vSel==='chalit'){
   if(!x.known){noTime(box);return}
   const mid=x.port,beg=mid.map((m,i)=>norm(mid[(i+11)%12]+norm(m-mid[(i+11)%12])/2)),byHouse=Array.from({length:12},()=>[]);
   const houseOf=l=>{for(let i=0;i<12;i++)if(norm(l-beg[i])<norm(beg[(i+1)%12]-beg[i]))return i;return 0};
   for(const p of GL)byHouse[houseOf(C.pos[p])].push(lab(p,x));
   const g=el('div');box.append(g);drawChart(g,x.asc,{},{houseSigns:mid.map(signOf),byHouse,bySign:(()=>{const o={};mid.forEach((m,i)=>o[signOf(m)]=(o[signOf(m)]||[]).concat(byHouse[i]));return o})()});
   tb.append(pTable([tl('hs'),tl('sg'),tl('bhBegin'),tl('bhMid'),tl('bhPl')],mid.map((m,i)=>[i+1,S(signOf(m)),dms(beg[i])+' '+S(signOf(beg[i])).slice(0,3),dms(m),byHouse[i].join(' ')])));
   return}
  const g=el('div');box.append(g);drawChart(g,Jy.varga(vSel,x.known?x.asc:C.pos.Moon),bySignFor(vSel,x));
  const lagSign=Jy.varga(vSel,x.known?x.asc:C.pos.Moon);
  tb.append(pTable([tl('pl'),tl('sg'),tl('hs')],[...(x.known?[[tl('lag'),S(lagSign),1]]:[]),...GL.map(p=>{const s=Jy.varga(vSel,C.pos[p]);return [P(p)+(x.retro[p]?' ᴿ':''),S(s),(s-lagSign+12)%12+1]})]));
  if(!x.known)box.append(el('p',T.kMoon,'muted'));
 };
 sel.onchange=draw;draw();
 const t=h3(tl('tabCharts')+' · '+tl('pl'));host.append(t);
 host.append(pTable([tl('pl'),tl('sg'),tl('dg'),tl('nk'),tl('pd'),tl('st')],[...(x.known?[[tl('lag'),S(signOf(x.asc)),dms(x.asc),T.nak[nakOf(x.asc)],Jy.padaOf(x.asc),'']]:[]),...GL.map(p=>[P(p),S(x.signs[p]),dms(C.pos[p]),T.nak[nakOf(C.pos[p])],Jy.padaOf(C.pos[p]),x.dig[p].map(k=>tl(k==='debil'?'debil':k==='retro'?'retro':k==='combust'?'combust':k==='exalted'?'exalted':k==='own'?'own':'varg')).join(', ')])]));
}
// ---- KP tab ----
function renderKP(){
 const host=$('kp');host.textContent='';const x=ext();host.append(el('h2',tl('tabKP')));
 if(!x.known){noTime(host);return}
 host.append(el('p',tl('kpNote'),'muted'));const k=x.kpc,sh=n=>T.short[n];
 host.append(pTable([tl('cusp'),tl('dg'),tl('sg'),tl('SL'),tl('NL'),tl('SB'),tl('SS')],k.cusps.map((c,i)=>[i+1,dms(c),S(signOf(c)),sh(k.cuspLords[i].sign),sh(k.cuspLords[i].star),sh(k.cuspLords[i].sub),sh(k.cuspLords[i].subsub)])));
 host.append(h3(tl('pl')));
 host.append(pTable([tl('pl'),tl('dg'),tl('sg'),tl('SL'),tl('NL'),tl('SB'),tl('SS')],[[tl('lag'),dms(norm(x.asc)),S(signOf(x.asc)),...(()=>{const q=Jy.kp(x.asc);return [sh(q.sign),sh(q.star),sh(q.sub),sh(q.subsub)]})()],...GL.map(p=>{const q=Jy.kp(C.pos[p]);return [P(p),dms(C.pos[p]),S(signOf(C.pos[p])),sh(q.sign),sh(q.star),sh(q.sub),sh(q.subsub)]})]));
 host.append(el('p',LANG==='hi'?'ऊपर की ग्रह तालिका लाहिड़ी अयनांश से है।':'The planet table above uses the Lahiri ayanamsa; the cusp table uses the KP ayanamsa.','muted'));
 host.append(h3(tl('kpSig')),el('p',tl('kpSigNote'),'muted'),pTable([tl('pl'),tl('hs')],GL.map(p=>[P(p),k.sig[p].all.join(', ')])));
 host.append(h3(tl('kpHS')),pTable([tl('hs'),tl('pl')],[...Array(12)].map((_,i)=>[i+1,k.houseSig[i+1].map(p=>T.short[p]).join(' ')])));
}
// ---- Dashas tab ----
function periodList(list,lvl,nameOf,depthLeft){
 const now=Date.now(),wrap=el('div',null,lvl?'sub':'');
 for(const m of list){const cur=now>=m.start&&now<m.end;
  const d=el('details',null,cur?'cur':'');d.open=cur&&lvl<1;
  const sm=el('summary',nameOf(m));sm.append(el('small',`${fmt(m.start)} – ${fmt(m.end)}`));d.append(sm);
  if(m.subs&&depthLeft>0){let done=false;d.addEventListener('toggle',()=>{if(d.open&&!done){done=true;d.append(periodList(m.subs,lvl+1,nameOf,depthLeft-1))}});if(d.open){done=true;d.append(periodList(m.subs,lvl+1,nameOf,depthLeft-1))}}
  wrap.append(d)}
 return wrap}
function renderDashas(){
 const host=$('dashas');host.textContent='';const x=ext();host.append(el('h2',tl('tabDashas')));
 const seg=el('div',null,'row');
 for(const [k,label] of [['vim',tl('vim')],['yog',tl('yog')],['chr',tl('chr')]])seg.append(button(label,()=>{dashSys=k;renderDashas()},dashSys===k));
 host.append(seg,el('p',tl('dNote'),'muted'));
 const now=Date.now();
 if(dashSys==='vim'){
  const yrs=x.vim.balanceYears,y=Math.floor(yrs),mo=Math.floor((yrs-y)*12),dd=Math.round(((yrs-y)*12-mo)*30);
  host.append(el('p',LANG==='hi'?`जन्म के समय पहली दशा का शेष: ${P(x.vim.list[0].lord)} ${y} वर्ष ${mo} माह ${dd} दिन`:`Balance of first period at birth: ${P(x.vim.list[0].lord)} ${y}y ${mo}m ${dd}d`,'muted'));
  const nameOf=m=>P(m.lord)+(now>=m.start&&now<m.end?' ('+T.now+')':'');
  host.append(periodList(x.vim.list,0,nameOf,2));
 } else if(dashSys==='yog'){
  const nameOf=m=>nm('yogini',Jy.YG.findIndex(q=>q[0]===m.name))+' ('+P(m.lord)+')'+(now>=m.start&&now<m.end?' ('+T.now+')':'');
  host.append(periodList(x.yog.slice(0,13),0,nameOf,1));
 } else {
  host.append(el('p',tl('chrNote'),'muted'));
  const nameOf=m=>S(m.sign)+(m.years?` · ${m.years}${LANG==='hi'?' वर्ष':' y'}`:'')+(now>=m.start&&now<m.end?' ('+T.now+')':'');
  const list=x.chr.map(m=>({...m,subs:m.subs.map(s=>({...s,years:0}))}));
  host.append(periodList(list,0,nameOf,1));
 }
}
// ---- Ashtakvarga tab ----
function renderAV(){
 const host=$('av');host.textContent='';const x=ext();host.append(el('h2',tl('tabAV')),el('p',tl('avNote'),'muted'));
 const rows=[...Array(12)].map((_,s)=>[s+1+' '+S(s),...Jy.SEVEN.map(p=>x.av.bhinna[p][s]),x.av.sarva[s]]);
 rows.push([tl('sarva'),...Jy.SEVEN.map(p=>x.av.bhinna[p].reduce((a,b)=>a+b,0)),x.av.sarva.reduce((a,b)=>a+b,0)]);
 host.append(pTable([tl('avRN'),...Jy.SEVEN.map(p=>T.short[p]),'Σ'],rows));
 host.append(h3(tl('avPrast')));
 const seg=el('div',null,'row');for(const p of Jy.SEVEN)seg.append(button(P(p),()=>{avPlanet=p;renderAV()},avPlanet===p));host.append(seg);
 const g=x.av.prastara[avPlanet];const names=[...Jy.SEVEN.map(p=>T.short[p]),tl('lag')];
 host.append(pTable([tl('avSrc'),...[...Array(12)].map((_,i)=>S(i).slice(0,3))],g.map((r,i)=>[names[i],...r.map(v=>v?'•':'')])));
 host.append(pTable([''].concat([...Array(12)].map((_,i)=>S(i).slice(0,3))),[[ 'Σ',...x.av.bhinna[avPlanet]]]));
 if(!x.known)host.append(el('p',T.kMoon,'muted'));
}
// ---- Panchang & more ----
const whenLocal=(ms,o)=>new Date(ms).toLocaleString(T.loc,{timeZone:C.tz,...o});
function renderMore(){
 const host=$('more');host.textContent='';const x=ext();host.append(el('h2',tl('tabMore')));
 const pn=x.panch;
 const wd=new Date(C.birth+zoneOffset(C.birth,C.tz)).getUTCDay();
 let sr=null;try{const lm=new Date(C.birth+zoneOffset(C.birth,C.tz));const d0=Date.UTC(lm.getUTCFullYear(),lm.getUTCMonth(),lm.getUTCDate());sr=Jy.sunriseSet(d0,C.lat,C.lon)}catch(e){}
 const tm=ms=>whenLocal(ms,{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
 host.append(h3(tl('panch')),kv([tl('paksha'),tl('tithi'),tl('nk'),tl('yoga'),tl('karana'),tl('vara'),tl('sunrise'),tl('sunset')],[NM.paksha[LANG==='hi'?1:0][pn.paksha],nm('tithi',(pn.tithi-1)%15)+` (${pn.tithi})`,T.nak[nakOf(C.pos.Moon)]+` (${Jy.padaOf(C.pos.Moon)})`,nm('yoga',pn.yogaIdx),NM.karana[LANG==='hi'?1:0][pn.karana],nm('vara',wd),sr?tm(sr.rise):'-',sr?tm(sr.set):'-']));
 const a=x.avk;
 host.append(h3(tl('avk')),kv([tl('yoni'),tl('gana'),tl('nadi'),tl('varna'),tl('vasya'),tl('lagLord'),tl('rashiLord'),tl('nakLord')],[NM.yoni[LANG==='hi'?1:0][a.yoni],NM.gana[LANG==='hi'?1:0][a.gana],NM.nadi[LANG==='hi'?1:0][a.nadi],NM.varna[LANG==='hi'?1:0][a.varna],NM.vasya[LANG==='hi'?1:0][a.vasya],a.lagnaLord?P(a.lagnaLord):'-',P(a.moonSignLord),P(a.nakLord)]));
 host.append(h3(tl('dignity')),pTable([tl('pl'),tl('st')],GL.map(p=>[P(p),x.dig[p].map(k=>tl(k==='debil'?'debil':k==='retro'?'retro':k==='combust'?'combust':k==='exalted'?'exalted':k==='own'?'own':'varg')).join(', ')||'-'])));
 host.append(h3(tl('friend')));
 const frT=(title,m)=>{host.append(el('p',title,'muted'),pTable(['',...Jy.SEVEN.map(p=>T.short[p])],Jy.SEVEN.map(p=>[T.short[p],...Jy.SEVEN.map(q=>p===q?'=':m[p][q])])))};
 frT(tl('natF'),x.fr.nat);frT(tl('tmpF'),x.fr.tmp);frT(tl('fiveF'),x.fr.five);host.append(el('p',tl('friendLegend'),'muted'));
 // Doshas
 host.append(h3(tl('dosh')));
 const d=x.dosh,m=d.mangal;
 host.append(el('p',x.known?tl('mFrom',m.fromLagna,m.present.lagna,m.fromMoon,m.fromVenus):tl('mNoT')));
 host.append(el('p',d.kaalsarp.present?tl('kYes',d.kaalsarp.type?NM.ksn[LANG==='hi'?1:0][Jy.KS_NAMES.indexOf(d.kaalsarp.type)]:'-'):tl('kNo')));
 host.append(el('p',tl('doshNote'),'muted'));
 host.append(h3(tl('yogs')));
 if(!x.yogas.length)host.append(el('p',tl('none')));
 else{const ul=el('ul');for(const y of x.yogas){let v;
  const li=LANG==='hi'?1:0;
  if(y.id==='pm')v=L2.yg.pm(NM.pm[y.name][li],P(y.planet))[li];else if(y.id==='raj')v=L2.yg.raj(P(y.planets[0]),P(y.planets[1]))[li];else if(y.id==='vip')v=L2.yg.vip(y.house,P(y.planet))[li];else v=L2.yg[y.id][li];
  ul.append(el('li',v))}host.append(ul)}
 // Sade Sati
 host.append(h3(tl('sade')));
 const ph=Jy.saturnPhases(signOf(C.pos.Moon),C.birth,C.birth+90*YEARMS),now=Date.now();
 const ul=el('ul');for(const q of ph)ul.append(el('li',`${fmt(q.start)} – ${fmt(q.end)}: ${L2.ph[q.phase][LANG==='hi'?1:0]} (${S(q.sign)})`+(now>=q.start&&now<q.end?` · ${T.now}`:''),now>=q.end?'muted':''));host.append(ul);
 // Karakamsha
 host.append(h3(tl('kar')),pTable([tl('ak'),tl('am'),tl('kk')],[[P(x.kar.atmakaraka),P(x.kar.amatya),S(x.kar.karakamsha)]]));
 host.append(h3(tl('acc')),el('p',tl('accTxt'),'muted'));
}
// ---- Gochar ----
let gDate=null;
function renderGochar(){
 const host=$('gochar');host.textContent='';const x=ext();host.append(el('h2',tl('tabGochar')));
 const row=el('div',null,'row');const inp=document.createElement('input');inp.type='date';inp.style.width='auto';inp.value=gDate||isoDay(Date.now());inp.min='1901-01-01';inp.max='2099-12-31';inp.setAttribute('aria-label',tl('gDate'));
 inp.onchange=()=>{gDate=inp.value;renderGochar()};row.append(inp,button(tl('gNow'),()=>{gDate=null;renderGochar()}));host.append(row);
 const ms=gDate?Date.parse(gDate+'T12:00:00Z')-0:Date.now();
 const g=Jy.gochar(ms,signOf(C.pos.Moon),x.known?C.asc:null,x.av);
 host.append(pTable([tl('pl'),tl('sg'),tl('dg'),tl('nk'),tl('gH1'),tl('gH2'),tl('gBin'),tl('gFav')],GL.map(p=>{const q=g[p];const fav=GOOD[p].includes(q.fromMoon);return [P(p),S(q.sign),dms(q.lon),T.nak[nakOf(q.lon)],q.fromMoon,q.fromLagna??'-',q.bindus==null?'-':q.bindus,fav?tl('gFavY'):tl('gFavN')]})));
 host.append(el('p',tl('gNote'),'muted'));
 const sat=g.Saturn.fromMoon;if([12,1,2].includes(sat))host.append(el('p',T.sadeSati,'note'));else if(sat===4||sat===8)host.append(el('p',T.dhaiya,'note'));
 renderTransitText(host);
}
// ---- Varshphal ----
let vYear=null;
function renderVarsh(){
 const host=$('varsh');host.textContent='';const x=ext();host.append(el('h2',tl('tabVarsh')));
 const by=new Date(C.birth).getUTCFullYear(),cur=new Date().getFullYear();if(vYear==null||vYear<by+1)vYear=Math.max(by+1,cur);
 const row=el('div',null,'row'),sel=document.createElement('select');sel.style.width='auto';sel.setAttribute('aria-label',tl('vYear'));
 for(let y=by+1;y<=by+100&&y<=2099;y++)sel.add(new Option(String(y),String(y)));sel.value=String(vYear);sel.onchange=()=>{vYear=+sel.value;renderVarsh()};row.append(sel);host.append(row);
 if(!x.known){noTime(host);return}
 const r=Jy.solarReturn(C.pos.Sun,C.birth,vYear),lag=norm(Eng.ascendantTropical(r,C.lat,C.lon)-ayanamsa(r)),sky=sidereal(r),ls=signOf(lag);
 host.append(pTable([tl('vRet'),tl('vLag'),tl('vYLord')],[[whenLocal(r,{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}),S(ls)+' '+dms(lag),P(Jy.SIGN_LORD[ls])]]));
 const completed=Math.max(0,Math.round((r-C.birth)/YEARMS));
 const mun=(C.asc+completed)%12,mh=(mun-ls+12)%12+1;
 host.append(el('p',L2.vMunH(S(mun),mh,P(Jy.SIGN_LORD[mun]))[LANG==='hi'?1:0]));
 const items={};for(const p of GL){const s=signOf(sky[p]);(items[s]=items[s]||[]).push(T.short[p])}(items[ls]=items[ls]||[]).unshift(LANG==='hi'?'ल':'La');(items[mun]=items[mun]||[]).push(tl('vMun').slice(0,2));
 const g=el('div');host.append(g);drawChart(g,ls,items);
 host.append(pTable([tl('pl'),tl('sg'),tl('dg'),tl('hs')],GL.map(p=>[P(p),S(signOf(sky[p])),dms(sky[p]),(signOf(sky[p])-ls+12)%12+1])));
 host.append(el('p',tl('vNote'),'muted'));
}
function features(){
 X=null;
 for(const f of [renderCharts,renderKP,renderDashas,renderAV,renderMore,renderGochar,renderVarsh,...MORE_R])try{f()}catch(e){console.error(f.name,e)}
}
// ---- AI facts ----
function factsExtra(){
 const x=ext(),E2=STR.en,out=[],iso=ms=>new Date(ms).toISOString().slice(0,10),now=Date.now(),c=C;
 out.push('Panchang at birth: '+x.panch.paksha+' '+x.panch.tithiName+', yoga '+x.panch.yoga+', karana '+x.panch.karana+'.');
 out.push('KP lords (sign/star/sub/sub-sub) of natal planets: '+GL.map(p=>{const q=Jy.kp(c.pos[p]);return p+' '+[q.sign,q.star,q.sub,q.subsub].join('/')}).join('; '));
 if(x.known){out.push('KP houses signified: '+GL.map(p=>p+' '+x.kpc.sig[p].all.join(',')).join('; '))}
 out.push('Navamsha (D9) signs: '+GL.map(p=>p+' '+E2.signs[Jy.varga(9,c.pos[p])]).join('; ')+(x.known?'; Lagna '+E2.signs[Jy.varga(9,x.asc)]:''));
 out.push('Dashamsha (D10) signs: '+GL.map(p=>p+' '+E2.signs[Jy.varga(10,c.pos[p])]).join('; ')+(x.known?'; Lagna '+E2.signs[Jy.varga(10,x.asc)]:''));
 out.push('Ashtakvarga total points by sign (Aries first): '+x.av.sarva.join(',')+'; per planet in its own sign: '+Jy.SEVEN.map(p=>p+' '+x.av.bhinna[p][x.signs[p]]).join(', '));
 out.push('Planet states: '+GL.map(p=>p+(x.dig[p].length?' ('+x.dig[p].join('/')+')':'')).join('; '));
 out.push('Atmakaraka '+x.kar.atmakaraka+', Karakamsha '+E2.signs[x.kar.karakamsha]+'.');
 const m=x.dosh.mangal;out.push((x.known?'Mars is in house '+m.fromLagna+' from Lagna; ':'')+'house '+m.fromMoon+' from Moon. Kaalsarp pattern: '+(x.dosh.kaalsarp.present?'yes':'no')+'.');
 if(x.yogas.length)out.push('Classical yogas found: '+x.yogas.map(y=>y.id+(y.name?' '+y.name:'')).join(', ')+'.');
 const cur=(l)=>l.find(m=>now>=m.start&&now<m.end);
 const md=cur(x.vim.list);if(md){const ad=cur(md.subs),pd=ad&&cur(ad.subs);out.push(`Vimshottari now: ${md.lord} / ${ad?ad.lord:'?'} / ${pd?pd.lord:'?'} (${md.lord} period ${iso(md.start)} to ${iso(md.end)}${ad?`, ${ad.lord} sub-period ${iso(ad.start)} to ${iso(ad.end)}`:''}).`)}
 const yg=cur(x.yog);if(yg)out.push(`Yogini now: ${yg.name} (${yg.lord}) until ${iso(yg.end)}.`);
 const ch=cur(x.chr);if(ch){const s=cur(ch.subs);out.push(`Char dasha now: ${E2.signs[ch.sign]}${s?' / '+E2.signs[s.sign]:''} until ${iso(ch.end)}.`)}
 return out.join('\n');
}
function facts(){return factsBase()+'\n'+factsExtra()+(typeof factsStrength==='function'?'\n'+factsStrength():'')}
