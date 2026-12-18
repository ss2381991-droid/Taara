// ---------- Reports tabs: year prediction, life reading, ascendant/moon, planets, nakshatra, doshas, remedies ----------
// All wording below is original and rule-based from the chart. It states tradition, never fact.
const B=(a,b)=>LANG==='hi'?b:a;
Object.assign(L2,{tabPred:['Year ahead','वर्ष फल'],tabLife2:['Life reading','जीवन पठन'],tabAsc:['Lagna & Moon','लग्न और चंद्र'],tabPlan:['Planets','ग्रह विचार'],tabMPh:['Dasha phala','दशा फल'],tabNak:['Nakshatra & names','नक्षत्र और नाम'],tabRep:['Doshas','दोष रिपोर्ट'],tabRem:['Remedies','उपाय'],
 askAI:['Ask the AI about this','इस बारे में AI से पूछें']});
const PLN=['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn','Rahu','Ketu'];
const SHORT_H=['self and body','money and speech','effort and courage','home and peace','learning and children','work routine and obstacles','partnerships','change and hidden matters','fortune and guidance','career and status','gains and friends','expenses and rest'];
// field and hobby words for each planet (tradition-based, deliberately broad)
const PFIELD={Sun:['government and public service, administration, leadership, medicine','सरकारी और जनसेवा, प्रशासन, नेतृत्व, चिकित्सा'],Moon:['care and hospitality, food, education of the young, travel, water-related work','देखभाल और आतिथ्य, भोजन, बच्चों की शिक्षा, यात्रा, जल से जुड़े काम'],Mars:['engineering, defence and security, sport, construction, hands-on technical work','इंजीनियरिंग, सुरक्षा, खेल, निर्माण, तकनीकी हाथ का काम'],Mercury:['communication, software and testing, accounts, trade, writing, teaching','संवाद, सॉफ़्टवेयर और परीक्षण, लेखा, व्यापार, लेखन, शिक्षण'],Jupiter:['teaching, advising, law, finance, counselling, research','शिक्षण, सलाहकार, क़ानून, वित्त, परामर्श, शोध'],Venus:['arts, design, media, hospitality, fashion, comfort goods','कला, डिज़ाइन, मीडिया, आतिथ्य, फ़ैशन, सुख-सुविधा की वस्तुएँ'],Saturn:['operations, process and quality work, manufacturing, land, labour management, long-term service','संचालन, प्रक्रिया और गुणवत्ता का काम, निर्माण, भूमि, श्रम प्रबंधन, दीर्घकालिक सेवा'],Rahu:['technology, foreign links, media, research and unconventional fields','तकनीक, विदेश से जुड़े काम, मीडिया, शोध और अपरंपरागत क्षेत्र'],Ketu:['research, healing, spiritual work and behind-the-scenes technical work','शोध, उपचार, आध्यात्मिक और पर्दे के पीछे का तकनीकी काम']};
const PHOB={Sun:['outdoor leadership roles, history, photography','नेतृत्व वाली गतिविधियाँ, इतिहास, फ़ोटोग्राफ़ी'],Moon:['music, cooking, gardening, time near water','संगीत, रसोई, बाग़वानी, पानी के पास समय'],Mars:['sport, fitness, building and repairing things','खेल, फ़िटनेस, चीज़ें बनाना और सुधारना'],Mercury:['reading, writing, puzzles, learning new tools','पढ़ना, लिखना, पहेलियाँ, नए औज़ार सीखना'],Jupiter:['learning, teaching, travel, spiritual study','सीखना-सिखाना, यात्रा, आध्यात्मिक अध्ययन'],Venus:['music, art, fashion, socialising','संगीत, कला, फ़ैशन, मेल-मिलाप'],Saturn:['crafts, long projects, nature walks, collecting','हस्तशिल्प, लंबी परियोजनाएँ, प्रकृति में सैर, संग्रह'],Rahu:['technology, films, unusual cultures','तकनीक, फ़िल्में, अलग संस्कृतियाँ'],Ketu:['meditation, solitude, mystery and research','ध्यान, एकांत, रहस्य और शोध']};
const BODY=[['head and brain','सिर और मस्तिष्क'],['throat and neck','गला और गर्दन'],['shoulders, arms and lungs','कंधे, बाँहें और फेफड़े'],['chest and stomach','छाती और पेट'],['heart and spine','हृदय और रीढ़'],['digestion and intestines','पाचन और आँतें'],['kidneys, lower back and skin','गुर्दे, कमर और त्वचा'],['reproductive and excretory systems','प्रजनन और उत्सर्जन तंत्र'],['hips and thighs','कूल्हे और जाँघें'],['knees, bones and joints','घुटने, हड्डियाँ और जोड़'],['calves, ankles and circulation','पिंडलियाँ, टखने और रक्त संचार'],['feet and immunity','पैर और रोग-प्रतिरोधक क्षमता']];
const LOOK=[['athletic, quick in movement, a strong brow','सुगठित, तेज़ चाल, मज़बूत माथा'],['sturdy, a pleasant face, a strong neck','मज़बूत कद-काठी, सुखद चेहरा, मज़बूत गर्दन'],['slim, lively eyes, expressive hands','दुबला-पतला, चंचल आँखें, भावपूर्ण हाथ'],['soft, rounded features and expressive eyes','कोमल, गोल नैन-नक्श और भावपूर्ण आँखें'],['broad shoulders, a commanding presence','चौड़े कंधे, प्रभावशाली व्यक्तित्व'],['neat, youthful, refined features','सुघड़, युवा-सा, परिष्कृत नैन-नक्श'],['balanced features, a pleasant smile, graceful bearing','संतुलित नैन-नक्श, सुखद मुस्कान, सुंदर चाल'],['a magnetic gaze and a strong build','आकर्षक नज़र और मज़बूत बनावट'],['tall, an open face, a long stride','लंबा कद, खुला चेहरा, लंबे डग'],['lean, a prominent bone structure, a serious look','दुबला, उभरी हड्डियाँ, गंभीर भाव'],['tall, distinctive, a friendly face','लंबा, अलग पहचान, मित्रवत चेहरा'],['soft eyes, rounded features, a dreamy look','कोमल आँखें, गोल नैन-नक्श, स्वप्निल भाव']];
const MOONSTYLE=[['acts on feeling quickly and recovers fast','भावना पर तुरंत काम करता है और जल्दी सँभल जाता है'],['seeks calm, comfort and steady routines','शांति, सुख और स्थिर दिनचर्या चाहता है'],['processes feelings by talking and thinking them through','बात करके और सोचकर भावनाएँ सुलझाता है'],['feels deeply and needs a safe, caring home base','गहराई से महसूस करता है और सुरक्षित घर चाहता है'],['needs appreciation and a sense of pride in what it does','सराहना और अपने काम पर गर्व चाहता है'],['calms down by organising, fixing and being useful','व्यवस्था बनाकर, सुधारकर और काम आकर शांत होता है'],['feels best when relationships are balanced and peaceful','रिश्तों में संतुलन और शांति होने पर सबसे अच्छा लगता है'],['feels intensely and keeps its inner world private','तीव्र महसूस करता है और भीतरी दुनिया निजी रखता है'],['needs freedom, hope and room to explore','स्वतंत्रता, आशा और खोजने की जगह चाहता है'],['stays composed and shows feelings slowly','संयत रहता है और भावनाएँ धीरे प्रकट करता है'],['needs space, ideas and a sense of belonging to a cause','जगह, विचार और किसी उद्देश्य से जुड़ाव चाहता है'],['is sensitive, imaginative and absorbs the mood around it','संवेदनशील, कल्पनाशील है और आसपास का माहौल सोख लेता है']];
const NAKX=[ // [deity, symbol, trait] each [en, hi]
[['Ashwini Kumaras','अश्विनी कुमार'],['horse\'s head','घोड़े का सिर'],['quick, energetic, a natural starter who likes fixing problems','तेज़, ऊर्जावान, स्वाभाविक रूप से शुरुआत करने वाला, समस्याएँ सुलझाना पसंद']],
[['Yama','यम'],['the yoni','योनि'],['intense, disciplined, able to carry heavy responsibility','तीव्र, अनुशासित, भारी ज़िम्मेदारी उठाने में सक्षम']],
[['Agni','अग्नि'],['a flame or razor','ज्वाला या उस्तरा'],['sharp, direct, high standards, cuts through to the point','तेज़, सीधा, ऊँचे मानक, मूल बात पर आने वाला']],
[['Prajapati (Brahma)','प्रजापति (ब्रह्मा)'],['a cart or chariot','रथ या गाड़ी'],['creative, charming, drawn to beauty, comfort and growth','रचनात्मक, आकर्षक, सुंदरता, सुख और विकास की ओर झुकाव']],
[['Soma','सोम'],['a deer\'s head','हिरण का सिर'],['curious, restless, a searcher who loves exploring','जिज्ञासु, बेचैन, खोजी, घूमना-खोजना पसंद']],
[['Rudra','रुद्र'],['a teardrop','आँसू की बूँद'],['an intense thinker who grows through challenge, emotionally deep','तीव्र चिंतक, चुनौती से निखरने वाला, भावनात्मक रूप से गहरा']],
[['Aditi','अदिति'],['a quiver of arrows','तरकश'],['optimistic and resilient, able to return to balance and renew','आशावादी और लचीला, संतुलन में लौटकर नया होने वाला']],
[['Brihaspati','बृहस्पति'],['a cow\'s udder or lotus','गाय का थन या कमल'],['nurturing, dependable, supportive and duty-minded','पालन-पोषण करने वाला, भरोसेमंद, सहयोगी, कर्तव्यनिष्ठ']],
[['the Nagas','नाग'],['a coiled serpent','कुंडली मारे सर्प'],['perceptive, strategic, guarded and psychologically sharp','सूक्ष्मदर्शी, रणनीतिक, सतर्क और मनोवैज्ञानिक रूप से तेज़']],
[['the Pitris (ancestors)','पितर'],['a royal throne','राजसिंहासन'],['dignified, tradition-minded, respects ancestry and authority','गरिमामय, परंपरा-प्रेमी, वंश और अधिकार का सम्मान करने वाला']],
[['Bhaga','भग'],['a hammock or the front legs of a bed','झूला या पलंग के अगले पाए'],['sociable and warm, enjoys leisure, creativity and company','मिलनसार और स्नेही, आराम, रचनात्मकता और संगति पसंद']],
[['Aryaman','अर्यमा'],['the back legs of a bed','पलंग के पिछले पाए'],['helpful and reliable, good at partnerships and keeping promises','मददगार और भरोसेमंद, साझेदारी और वादे निभाने में अच्छा']],
[['Savitar','सविता'],['an open hand','खुला हाथ'],['skilful with hands and details, resourceful and witty','हाथ और बारीकियों में निपुण, साधन-संपन्न और हाज़िरजवाब']],
[['Vishvakarma (Tvashtar)','विश्वकर्मा (त्वष्टा)'],['a bright jewel','चमकता रत्न'],['artistic and design-minded, likes crafting something excellent','कलात्मक और डिज़ाइन-प्रिय, कुछ उत्कृष्ट गढ़ना पसंद']],
[['Vayu','वायु'],['a swaying young shoot','हवा में लहराता नन्हा अंकुर'],['independent, flexible and diplomatic, moves with change','स्वतंत्र, लचीला और कूटनीतिक, बदलाव के साथ चलने वाला']],
[['Indra and Agni','इंद्र और अग्नि'],['a triumphal arch','विजय द्वार'],['determined and goal-driven, persistent in reaching targets','दृढ़ निश्चयी और लक्ष्य-केंद्रित, लक्ष्य तक डटे रहने वाला']],
[['Mitra','मित्र'],['a lotus','कमल'],['loyal and devoted, strong in friendship and teamwork','निष्ठावान और समर्पित, मित्रता और टीमवर्क में मज़बूत']],
[['Indra','इंद्र'],['a circular amulet','गोल ताबीज़'],['protective and capable, seeks seniority and responsibility','रक्षक और सक्षम, वरिष्ठता और ज़िम्मेदारी चाहने वाला']],
[['Nirriti','निर्ऋति'],['a bunch of tied roots','बँधी जड़ों का गुच्छा'],['investigative, looks for root causes, unafraid to rebuild','खोजी, मूल कारण ढूँढने वाला, नए सिरे से बनाने से न डरने वाला']],
[['Apas (waters)','आपः (जल)'],['a fan or winnowing basket','पंखा या सूप'],['confident and persuasive, with an unbeaten spirit','आत्मविश्वासी और प्रभावी, हार न मानने वाला']],
[['the Vishvadevas','विश्वेदेव'],['an elephant\'s tusk','हाथी दाँत'],['principled and steady, wins through patience and integrity','सिद्धांतवादी और स्थिर, धैर्य और ईमानदारी से जीतने वाला']],
[['Vishnu','विष्णु'],['an ear or three footprints','कान या तीन पदचिह्न'],['a good listener and learner who values knowledge and advice','अच्छा श्रोता और सीखने वाला, ज्ञान और सलाह को महत्व देता है']],
[['the eight Vasus','अष्ट वसु'],['a drum','ढोल'],['rhythmic and ambitious, enjoys music, groups and material success','लयबद्ध और महत्वाकांक्षी, संगीत, समूह और भौतिक सफलता पसंद']],
[['Varuna','वरुण'],['an empty circle or a hundred flowers','खाली घेरा या सौ पुष्प'],['private and independent, a healer-researcher with unconventional views','निजी और स्वतंत्र, उपचारक-शोधकर्ता, अपरंपरागत सोच']],
[['Aja Ekapada','अज एकपाद'],['the front legs of a funeral cot, or a sword','अर्थी के अगले पाए या तलवार'],['an intense idealist, passionate, mixes reform with spirit','तीव्र आदर्शवादी, जोशीला, सुधार और आध्यात्म का मेल']],
[['Ahir Budhnya','अहिर्बुध्न्य'],['the back legs of a funeral cot, or twins','अर्थी के पिछले पाए या जुड़वाँ'],['calm, deep and disciplined, compassionate and wise','शांत, गहरा और अनुशासित, करुणामय और बुद्धिमान']],
[['Pushan','पूषा'],['a fish or a drum','मछली या ढोल'],['gentle and caring, protective of the vulnerable, journey-minded','कोमल और देखभाल करने वाला, कमज़ोरों का रक्षक, यात्रा-प्रिय']]];
const SYL=[['Chu चू','Che चे','Cho चो','La ला'],['Li ली','Lu लू','Le ले','Lo लो'],['A अ','I ई','U उ','E ए'],['O ओ','Va वा','Vi वी','Vu वू'],['Ve वे','Vo वो','Ka का','Ki की'],['Ku कू','Gha घ','Na ङ','Chha छ'],['Ke के','Ko को','Ha हा','Hi ही'],['Hu हू','He हे','Ho हो','Da डा'],['Di डी','Du डू','De डे','Do डो'],['Ma मा','Mi मी','Mu मू','Me मे'],['Mo मो','Ta टा','Ti टी','Tu टू'],['Te टे','To टो','Pa पा','Pi पी'],['Pu पू','Sha षा','Na णा','Tha ठा'],['Pe पे','Po पो','Ra रा','Ri री'],['Ru रू','Re रे','Ro रो','Ta ता'],['Ti ती','Tu तू','Te ते','To तो'],['Na ना','Ni नी','Nu नू','Ne ने'],['No नो','Ya या','Yi यी','Yu यू'],['Ye ये','Yo यो','Bha भा','Bhi भी'],['Bhu भू','Dha धा','Pha फा','Dha ढा'],['Bhe भे','Bho भो','Ja जा','Ji जी'],['Khi खी','Khu खू','Khe खे','Kho खो'],['Ga गा','Gi गी','Gu गू','Ge गे'],['Go गो','Sa सा','Si सी','Su सू'],['Se से','So सो','Da दा','Di दी'],['Du दू','Tha थ','Jha झ','Na ञ'],['De दे','Do दो','Cha चा','Chi ची']];
const GEM={Sun:['Ruby (Manik)','माणिक','gold','सोना','ring finger','अनामिका','Sunday','रविवार','Om hram hrim hraum sah suryaya namah'],Moon:['Pearl (Moti)','मोती','silver','चाँदी','little finger','कनिष्ठा','Monday','सोमवार','Om shram shrim shraum sah chandraya namah'],Mars:['Red coral (Moonga)','मूँगा','gold or copper','सोना या ताँबा','ring finger','अनामिका','Tuesday','मंगलवार','Om kram krim kraum sah bhaumaya namah'],Mercury:['Emerald (Panna)','पन्ना','gold','सोना','little finger','कनिष्ठा','Wednesday','बुधवार','Om bram brim braum sah budhaya namah'],Jupiter:['Yellow sapphire (Pukhraj)','पुखराज','gold','सोना','index finger','तर्जनी','Thursday','गुरुवार','Om gram grim graum sah gurave namah'],Venus:['Diamond (Heera); white sapphire is a common lower-cost alternative','हीरा (कम खर्च में सफ़ेद पुखराज भी प्रचलित)','silver or platinum','चाँदी या प्लैटिनम','middle or ring finger','मध्यमा या अनामिका','Friday','शुक्रवार','Om dram drim draum sah shukraya namah'],Saturn:['Blue sapphire (Neelam)','नीलम','silver or five-metal alloy','चाँदी या पंचधातु','middle finger','मध्यमा','Saturday','शनिवार','Om pram prim praum sah shanaischaraya namah'],Rahu:['Hessonite (Gomed)','गोमेद','silver','चाँदी','middle finger','मध्यमा','Saturday','शनिवार','Om bhram bhrim bhraum sah rahave namah'],Ketu:['Cat\'s eye (Lehsunia)','लहसुनिया','silver','चाँदी','middle finger','मध्यमा','Tuesday','मंगलवार','Om shram shrim shraum sah ketave namah']};
const RUD={Sun:'12 mukhi',Moon:'2 mukhi',Mars:'3 mukhi',Mercury:'4 mukhi',Jupiter:'5 mukhi',Venus:'6 mukhi',Saturn:'7 mukhi',Rahu:'8 mukhi',Ketu:'9 mukhi'};
const RUDH={Sun:'12 मुखी',Moon:'2 मुखी',Mars:'3 मुखी',Mercury:'4 मुखी',Jupiter:'5 मुखी',Venus:'6 मुखी',Saturn:'7 मुखी',Rahu:'8 मुखी',Ketu:'9 मुखी'};
const JADI={Sun:['Bilva (bael) root','बेल की जड़'],Moon:['Khirni root','खिरनी की जड़'],Mars:['Anantmool root','अनंतमूल'],Mercury:['Vidhara root','विधारा की जड़'],Jupiter:['Turmeric (haldi) root','हल्दी की जड़'],Venus:['Saptaparni root','सप्तपर्णी की जड़'],Saturn:['Bichhua (scorpion plant) root','बिछुआ की जड़'],Rahu:['White sandalwood root','सफ़ेद चंदन'],Ketu:['Ashwagandha root','अश्वगंधा']};
const YANTRA={Sun:['Surya Yantra','सूर्य यंत्र'],Moon:['Chandra Yantra','चंद्र यंत्र'],Mars:['Mangal Yantra','मंगल यंत्र'],Mercury:['Budh Yantra','बुध यंत्र'],Jupiter:['Guru Yantra','गुरु यंत्र'],Venus:['Shukra Yantra','शुक्र यंत्र'],Saturn:['Shani Yantra','शनि यंत्र'],Rahu:['Rahu Yantra','राहु यंत्र'],Ketu:['Ketu Yantra','केतु यंत्र']};
const DGW={exalted:['exalted (very strong)','उच्च का (बहुत बलवान)'],own:['in its own sign (strong)','स्वराशि में (बलवान)'],debil:['debilitated (needs support)','नीच का (सहारा चाहता है)'],combust:['combust, close to the Sun (its voice is muted)','अस्त, सूर्य के पास (प्रभाव दबा हुआ)'],retro:['retrograde (results turn inward or come later)','वक्री (फल भीतर की ओर या देर से)'],varg:['vargottama (steadier than usual)','वर्गोत्तम (सामान्य से अधिक स्थिर)']};
// ---- chart helpers ----
const CX=()=>{const x=ext();return {x,lag:x.lagS,signs:x.signs,known:x.known}};
const houseOfP=(p)=>{const {lag,signs}=CX();return (signs[p]-lag+12)%12+1};
const hSign=h=>{const {lag}=CX();return (lag+h-1)%12};
const hLord=h=>Jy.SIGN_LORD[hSign(h)];
const lordsOf=p=>{const o=[];for(let h=1;h<=12;h++)if(hLord(h)===p)o.push(h);return o};
const dgText=p=>{const x=ext(),f=x.dig[p]||[];const o=f.filter(k=>DGW[k]).map(k=>DGW[k][LANG==='hi'?1:0]);return o.length?', '+o.join(', '):''};
const topic=h=>T.house[h-1];
const grp=h=>[1,5,9,4,7,10].includes(h)?'good':[3,6,10,11].includes(h)?'grow':[6,8,12].includes(h)?'care':'mix';
const toneH=h=>{const g=[1,4,5,7,9,10].includes(h)?0:[3,11].includes(h)?1:[6,8,12].includes(h)?2:3;return [['Tradition reads this as a supportive placement.','परंपरा इसे सहायक स्थिति मानती है।'],['Results here tend to grow with time and effort.','यहाँ फल समय और मेहनत के साथ बढ़ते हैं।'],['This place asks for patience and care; effort brings out the good.','यह स्थान धैर्य और सावधानी माँगता है; मेहनत से अच्छा फल निकलता है।'],['Results here are mixed and depend on the rest of the chart.','यहाँ फल मिले-जुले हैं और बाकी कुंडली पर निर्भर करते हैं।']][g][LANG==='hi'?1:0]};
const aspectsFrom=(p)=>{const base=[7],ex={Mars:[4,8],Jupiter:[5,9],Saturn:[3,10]}[p]||[];return [...base,...ex]};
const aspectedBy=(p)=>{const h=houseOfP(p),o=[];for(const q of ['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn']){if(q===p)continue;const hq=houseOfP(q);for(const a of aspectsFrom(q))if((hq+a-2)%12+1===h){o.push(q);break}}return o};
const aspectHouses=p=>aspectsFrom(p).map(a=>(houseOfP(p)+a-2)%12+1);
const lordLine=(h)=>{const l=hLord(h),ph=houseOfP(l);
 return B(`The lord of house ${h} (${topic(h)}) is ${P(l)}, placed in house ${ph} (${topic(ph)})${dgText(l)}. ${toneH(ph)}`,`भाव ${h} (${topic(h)}) के स्वामी ${P(l)} भाव ${ph} (${topic(ph)}) में हैं${dgText(l)}। ${toneH(ph)}`)};
const inHouse=(h)=>PLN.filter(p=>houseOfP(p)===h);
const occupants=(h,lead)=>{const o=inHouse(h);return o.length?B(`${lead} house ${h} holds ${o.map(P).join(', ')}.`,`भाव ${h} में ${o.map(P).join(', ')} हैं।`):B(`No planet sits in house ${h}, so its results come mainly through its lord.`,`भाव ${h} में कोई ग्रह नहीं है, इसलिए फल मुख्यतः उसके स्वामी से आते हैं।`)};
function planetRead(p){
 const {x,lag,signs}=CX(),s=signs[p],h=houseOfP(p),L=lordsOf(p);
 const out=[];
 out.push(B(`${P(p)} is in ${S(s)}, house ${h} (${topic(h)})${dgText(p)}.`,`${P(p)} ${S(s)} राशि में, भाव ${h} (${topic(h)}) में है${dgText(p)}।`));
 out.push(B(`Its themes are ${T.graha[p]}.`,`इसके विषय हैं: ${T.graha[p]}।`));
 if(L.length)out.push(B(`It rules house${L.length>1?'s':''} ${L.join(' and ')} (${L.map(topic).join('; ')}), so those areas are coloured by where it stands.`,`यह भाव ${L.join(' और ')} (${L.map(topic).join('; ')}) का स्वामी है, इसलिए वे क्षेत्र इसकी स्थिति से रंगे रहते हैं।`));
 else out.push(B('Rahu and Ketu own no sign; they act through the sign and house they occupy and the planets they touch.','राहु-केतु की अपनी राशि नहीं होती; वे जिस राशि-भाव में हों और जिन ग्रहों को छुएँ, उनके माध्यम से काम करते हैं।'));
 out.push(toneH(h));
 const ab=aspectedBy(p);
 if(p!=='Rahu'&&p!=='Ketu')out.push(B(`It looks at house${aspectHouses(p).length>1?'s':''} ${aspectHouses(p).join(', ')}`+(ab.length?`, and is looked at by ${ab.map(P).join(', ')}.`:'.'),`यह भाव ${aspectHouses(p).join(', ')} को देखता है`+(ab.length?`, और ${ab.map(P).join(', ')} इसे देखते हैं।`:'।')));
 return out;
}
function section(id,title){const host=$(id);host.textContent='';host.append(el('h2',title));return host}
function askAI(host,qEn){
 const b=button(tl('askAI'),()=>{const t=document.querySelector('[data-tab=ai]');t&&t.click();$('q').value=qEn;try{$('q').focus();$('ai').scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}});
 const w=el('div',null,'row');w.style.marginTop='14px';w.append(b);host.append(w);
}
function para(host,arr){for(const t of arr)host.append(el('p',t))}
const noteTrad=()=>el('p',B('This is a reading from tradition, written from your chart\'s rules. It is not a prediction of fact and not a substitute for professional advice.','यह परंपरा पर आधारित, आपकी कुंडली के नियमों से लिखा पठन है। यह तथ्य की भविष्यवाणी नहीं है और पेशेवर सलाह का विकल्प नहीं है।'),'muted');
function unknownNote(host){if(!ext().known)host.append(el('p',B('Birth time unknown: houses are counted from the Moon sign, so treat house-based points as rough.','जन्म समय अज्ञात: भाव चंद्र राशि से गिने गए हैं, इसलिए भाव-आधारित बातें मोटे तौर पर लें।'),'note'))}
// ---- Year ahead: Muntha + Mudda dasha ----
let pYear=null;
function muddaList(r,r2,startLordIdx){
 const out=[];let t=r;const len=r2-r;
 for(let k=0;k<9;k++){const lord=Jy.DL[(startLordIdx+k)%9],d=len*Jy.YEARS[lord]/120;out.push({lord,start:t,end:t+d});t+=d}
 return out}
function renderPred(){
 const host=section('pred',tl('tabPred')),x=ext();
 if(!x.known){noTime(host);return}
 const by=new Date(C.birth).getUTCFullYear(),cur=new Date().getFullYear();if(pYear==null||pYear<by+1)pYear=Math.max(by+1,cur-((Date.now()<Jy.solarReturn(C.pos.Sun,C.birth,cur))?1:0));
 const sel=document.createElement('select');sel.style.width='auto';sel.setAttribute('aria-label',tl('vYear'));
 for(let y=by+1;y<=by+100&&y<=2098;y++)sel.add(new Option(String(y),String(y)));sel.value=String(pYear);sel.onchange=()=>{pYear=+sel.value;renderPred()};
 const row=el('div',null,'row');row.append(sel);host.append(row);
 const r=Jy.solarReturn(C.pos.Sun,C.birth,pYear),r2=Jy.solarReturn(C.pos.Sun,C.birth,pYear+1),lag=norm(Eng.ascendantTropical(r,C.lat,C.lon)-ayanamsa(r)),sky=sidereal(r),ls=signOf(lag);
 const completed=Math.max(0,Math.round((r-C.birth)/YEARMS)),mun=(C.asc+completed)%12,mh=(mun-ls+12)%12+1,ml=Jy.SIGN_LORD[mun],mlh=(signOf(sky[ml])-ls+12)%12+1;
 const fmtD=ms=>new Date(ms).toLocaleDateString(T.loc,{timeZone:C.tz,day:'numeric',month:'short',year:'numeric'});
 host.append(el('h3',B(`Year from ${fmtD(r)} to ${fmtD(r2)} (age ${completed} to ${completed+1})`,`वर्ष ${fmtD(r)} से ${fmtD(r2)} (आयु ${completed} से ${completed+1})`),'gap'));
 host.append(el('h3',B('Year overview','वर्ष का सार'),'gap'));
 host.append(el('p',B(`The Muntha, a sensitive point that moves one sign each year from the birth Lagna, is in ${S(mun)}, which is house ${mh} of the year chart (${topic0(mh)}). The year's attention gathers around ${topic0(mh)}. ${toneH(mh)}`,`मुन्था (जन्म लग्न से हर वर्ष एक राशि आगे बढ़ने वाला संवेदनशील बिंदु) ${S(mun)} में है, जो वर्ष कुंडली का भाव ${mh} (${topic0(mh)}) है। इस वर्ष ध्यान ${topic0(mh)} पर रहता है। ${toneH(mh)}`)));
 host.append(el('p',B(`Its lord ${P(ml)} stands in house ${mlh} of the year chart (${topic0(mlh)}), which shows how the year's theme gets worked out.`,`इसके स्वामी ${P(ml)} वर्ष कुंडली के भाव ${mlh} (${topic0(mlh)}) में हैं, जिससे पता चलता है कि वर्ष का विषय कैसे निभेगा।`)));
 host.append(el('p',B(`Year chart Lagna: ${S(ls)}; year lord candidate by Lagna: ${P(Jy.SIGN_LORD[ls])}.`,`वर्ष लग्न: ${S(ls)}; लग्न के आधार पर वर्ष स्वामी: ${P(Jy.SIGN_LORD[ls])}।`),'muted'));
 panchBlock(host,mun,ls,r,sky);
 const idx=Jy.DL.indexOf(Jy.DL[Jy.nakOf(C.pos.Moon)%9]);
 const md=muddaList(r,r2,(idx+completed)%9),now=Date.now();
 host.append(el('h3',B('Period by period (Mudda dasha)','अवधि अनुसार (मुद्दा दशा)'),'gap'));
 for(const m of md){
  const d=el('details',null,now>=m.start&&now<m.end?'cur':'');d.open=now>=m.start&&now<m.end;
  const hh=(signOf(sky[m.lord])-ls+12)%12+1,nh=houseOfP(m.lord);
  const sm=el('summary',B(`${fmtD(m.start)} to ${fmtD(m.end)}: ${P(m.lord)}`,`${fmtD(m.start)} से ${fmtD(m.end)}: ${P(m.lord)}`));d.append(sm);
  d.append(el('p',B(`${P(m.lord)} brings themes of ${T.graha[m.lord]}. In the year chart it stands in house ${hh} (${topic0(hh)}), so these weeks lean towards ${topic0(hh)}. ${toneH(hh)}`,`${P(m.lord)} ${T.graha[m.lord]} के विषय लाते हैं। वर्ष कुंडली में यह भाव ${hh} (${topic0(hh)}) में है, इसलिए ये सप्ताह ${topic0(hh)} की ओर झुके रहते हैं। ${toneH(hh)}`)));
  d.append(el('p',B(`In your birth chart the same planet is in house ${nh} (${topic0(nh)}), which colours how it plays out for you.`,`आपकी जन्म कुंडली में यही ग्रह भाव ${nh} (${topic0(nh)}) में है, जो आपके लिए इसका रंग तय करता है।`),'muted'));
  host.append(d)}
 host.append(el('p',B('Period lengths follow the Mudda dasha method: the Vimshottari proportions squeezed into one year, starting from the lord of your birth nakshatra and moving one step forward each year. Software differs on this method, so treat dates as approximate.','अवधियाँ मुद्दा दशा विधि से हैं: विंशोत्तरी अनुपात एक वर्ष में समेटे गए, जन्म नक्षत्र के स्वामी से शुरू होकर हर वर्ष एक कदम आगे। सॉफ़्टवेयर में इस विधि पर मतभेद है, इसलिए तिथियाँ मोटे तौर पर लें।'),'muted'));
 host.append(noteTrad());askAI(host,`Give a month by month outlook for my year chart starting ${fmtD(r)}, using the Muntha and the periods.`);
}
const topic0=h=>topic(h);
// ---- Life reading ----
function renderLife2(){
 const host=section('life2',tl('tabLife2')),x=ext(),{lag,signs}=CX();
 unknownNote(host);
 const md=x.vim.list.find(m=>Date.now()>=m.start&&Date.now()<m.end);
 const l1=hLord(1),sec=(t,paras)=>{const d=el('details');d.append(el('summary',t));paras.forEach(p=>d.append(el('p',p)));host.append(d)};
 const ms=signs.Moon;
 sec(B('Character','स्वभाव'),[x.known?T.tLagna(S(lag),T.traits[lag]):T.tMoon(S(ms),T.traits[ms]),lordLine(1),B(`The Sun, your sense of identity, is in house ${houseOfP('Sun')} (${topic(houseOfP('Sun'))})${dgText('Sun')}, so recognition tends to be sought there.`,`सूर्य, आपकी पहचान, भाव ${houseOfP('Sun')} (${topic(houseOfP('Sun'))}) में है${dgText('Sun')}, इसलिए मान-पहचान वहीं खोजी जाती है।`),T.tMoon(S(ms),T.traits[ms])]);
 sec(B('Happiness and fulfilment','सुख और संतोष'),[lordLine(4),occupants(4,B('Peace at home:','घर की शांति:')),B(`The Moon, the mind, is in house ${houseOfP('Moon')} (${topic(houseOfP('Moon'))})${dgText('Moon')}: emotional comfort is tied to that area. By nature the Moon sign ${S(ms)} ${MOONSTYLE[ms][0]}.`,`चंद्र, मन, भाव ${houseOfP('Moon')} (${topic(houseOfP('Moon'))}) में है${dgText('Moon')}: भावनात्मक सुख उसी क्षेत्र से जुड़ा है। स्वभाव से ${S(ms)} चंद्र राशि वाला ${MOONSTYLE[ms][1]}।`),B(`Jupiter, the planet of contentment, is in house ${houseOfP('Jupiter')} (${topic(houseOfP('Jupiter'))})${dgText('Jupiter')}.`,`संतोष का ग्रह गुरु भाव ${houseOfP('Jupiter')} (${topic(houseOfP('Jupiter'))}) में है${dgText('Jupiter')}।`)]);
 sec(B('Lifestyle','जीवनशैली'),[lordLine(2),B(`Venus, which shows taste and comfort, is in ${S(signs.Venus)}, house ${houseOfP('Venus')} (${topic(houseOfP('Venus'))})${dgText('Venus')}.`,`रुचि और सुख का ग्रह शुक्र ${S(signs.Venus)} में, भाव ${houseOfP('Venus')} (${topic(houseOfP('Venus'))}) में है${dgText('Venus')}।`),occupants(2,B('Resources and speech:','धन और वाणी:')),lordLine(4)]);
 sec(B('Career','करियर'),[lordLine(10),occupants(10,B('Career:','करियर:')),B(`Saturn, the planet of long effort, is in house ${houseOfP('Saturn')} (${topic(houseOfP('Saturn'))})${dgText('Saturn')}.`,`लंबे प्रयास का ग्रह शनि भाव ${houseOfP('Saturn')} (${topic(houseOfP('Saturn'))}) में है${dgText('Saturn')}।`),...(md?[B(`Now the ${P(md.lord)} major period runs until ${new Date(md.end).toLocaleDateString(T.loc,{month:'short',year:'numeric'})}, which puts the focus on ${T.graha[md.lord]}.`,`अभी ${P(md.lord)} महादशा ${new Date(md.end).toLocaleDateString(T.loc,{month:'short',year:'numeric'})} तक है, जो ${T.graha[md.lord]} पर ध्यान रखती है।`)]:[])]);
 const l10=hLord(10),o10=inHouse(10);const fp=[...new Set([l10,...o10])].filter(p=>PFIELD[p]);
 sec(B('Occupation','व्यवसाय'),[B('Tradition links the 10th house, its lord and its occupants with these fields:','परंपरा दसवें भाव, उसके स्वामी और उसमें बैठे ग्रहों को इन क्षेत्रों से जोड़ती है:'),...fp.map(p=>`${P(p)}: ${PFIELD[p][LANG==='hi'?1:0]}.`),B(`Mercury, the planet of skills, is in house ${houseOfP('Mercury')} (${topic(houseOfP('Mercury'))})${dgText('Mercury')}.`,`कौशल का ग्रह बुध भाव ${houseOfP('Mercury')} (${topic(houseOfP('Mercury'))}) में है${dgText('Mercury')}।`)]);
 const b1=BODY[lag],b6=BODY[hSign(6)];
 sec(B('Health and routine','स्वास्थ्य और दिनचर्या'),[B(`Tradition links your Lagna sign ${S(lag)} with the ${b1[0]}, and the 6th house sign ${S(hSign(6))} with the ${b6[0]}. These are areas where regular care and routine checks are traditionally advised. This is general wellness guidance from symbolism, not a medical statement.`,`परंपरा आपकी लग्न राशि ${S(lag)} को ${b1[1]} से, और छठे भाव की राशि ${S(hSign(6))} को ${b6[1]} से जोड़ती है। इन क्षेत्रों में नियमित देखभाल और जाँच की सलाह दी जाती है। यह प्रतीकों पर आधारित सामान्य सुझाव है, चिकित्सकीय कथन नहीं।`),lordLine(6),B('For any health worry, speak to a doctor; do not rely on a chart.','किसी भी स्वास्थ्य चिंता में डॉक्टर से मिलें; कुंडली पर निर्भर न रहें।')]);
 const hp=[...new Set([hLord(5),'Moon','Venus'])];
 sec(B('Hobbies','शौक'),[lordLine(5),B('Interests tradition links with these planets:','इन ग्रहों से परंपरा जिन रुचियों को जोड़ती है:'),...hp.map(p=>`${P(p)}: ${PHOB[p][LANG==='hi'?1:0]}.`)]);
 sec(B('Love and relationships','प्रेम और संबंध'),[lordLine(7),occupants(7,B('Partnership:','साझेदारी:')),B(`Venus, the planet of affection, is in ${S(signs.Venus)}, house ${houseOfP('Venus')} (${topic(houseOfP('Venus'))})${dgText('Venus')}.`,`स्नेह का ग्रह शुक्र ${S(signs.Venus)} में, भाव ${houseOfP('Venus')} (${topic(houseOfP('Venus'))}) में है${dgText('Venus')}।`),lordLine(5)]);
 const l2=hLord(2),l11=hLord(11),link=signs[l2]===signs[l11]||houseOfP(l2)===11||houseOfP(l11)===2;
 sec(B('Finance','धन'),[lordLine(2),lordLine(11),link?B('The lords of the 2nd and 11th houses are linked, which tradition reads as a supportive sign for earning and saving.','दूसरे और ग्यारहवें भाव के स्वामी जुड़े हैं, जिसे परंपरा कमाई और बचत के लिए सहायक मानती है।'):B('The lords of the 2nd and 11th houses are not directly linked, so earning and saving are read separately.','दूसरे और ग्यारहवें भाव के स्वामी सीधे जुड़े नहीं हैं, इसलिए कमाई और बचत को अलग-अलग पढ़ा जाता है।'),B(`Jupiter, the planet of wealth, is in house ${houseOfP('Jupiter')} (${topic(houseOfP('Jupiter'))})${dgText('Jupiter')}. For money decisions, use a qualified adviser, not a chart.`,`धन का ग्रह गुरु भाव ${houseOfP('Jupiter')} (${topic(houseOfP('Jupiter'))}) में है${dgText('Jupiter')}। धन के निर्णयों के लिए योग्य सलाहकार से मिलें, कुंडली से नहीं।`)]);
 sec(B('Education','शिक्षा'),[lordLine(4),lordLine(5),B(`Mercury (learning) is in house ${houseOfP('Mercury')}${dgText('Mercury')} and Jupiter (wisdom) in house ${houseOfP('Jupiter')}${dgText('Jupiter')}.`,`बुध (सीखना) भाव ${houseOfP('Mercury')}${dgText('Mercury')} में और गुरु (ज्ञान) भाव ${houseOfP('Jupiter')}${dgText('Jupiter')} में है।`)]);
 host.append(noteTrad());askAI(host,'Give me a balanced life reading: character, career, relationships, money, health habits, with the chart reason for each.');
}
// ---- Lagna and Moon sign ----
function renderAsc(){
 const host=section('asc',tl('tabAsc')),{lag,signs,known}=CX(),ms=signs.Moon;
 unknownNote(host);
 if(known){host.append(el('h3',B(`Lagna (rising sign): ${S(lag)}`,`लग्न: ${S(lag)}`),'gap'));
  para(host,[T.tLagna(S(lag),T.traits[lag]),B(`Ruler: ${P(Jy.SIGN_LORD[lag])}, in house ${houseOfP(Jy.SIGN_LORD[lag])} (${topic(houseOfP(Jy.SIGN_LORD[lag]))})${dgText(Jy.SIGN_LORD[lag])}.`,`स्वामी: ${P(Jy.SIGN_LORD[lag])}, भाव ${houseOfP(Jy.SIGN_LORD[lag])} (${topic(houseOfP(Jy.SIGN_LORD[lag]))}) में${dgText(Jy.SIGN_LORD[lag])}।`),B(`Appearance, as tradition describes it: ${LOOK[lag][0]}.`,`रूप-रंग, जैसा परंपरा बताती है: ${LOOK[lag][1]}।`),B(`Body areas to look after: ${BODY[lag][0]}. This is general wellness symbolism, not a medical statement.`,`ध्यान देने योग्य अंग: ${BODY[lag][1]}। यह सामान्य प्रतीकात्मक सुझाव है, चिकित्सकीय कथन नहीं।`)])}
 host.append(el('h3',B(`Moon sign (Rashi): ${S(ms)}`,`चंद्र राशि: ${S(ms)}`),'gap'));
 para(host,[T.tMoon(S(ms),T.traits[ms]),B(`Emotionally, this Moon ${MOONSTYLE[ms][0]}.`,`भावनात्मक रूप से यह चंद्र ${MOONSTYLE[ms][1]}।`),B(`The Moon is in house ${houseOfP('Moon')} (${topic(houseOfP('Moon'))})${dgText('Moon')} and in ${T.nak[nakOf(C.pos.Moon)]} nakshatra.`,`चंद्र भाव ${houseOfP('Moon')} (${topic(houseOfP('Moon'))}) में${dgText('Moon')} और ${T.nak[nakOf(C.pos.Moon)]} नक्षत्र में है।`),B(`Body areas linked with ${S(ms)}: ${BODY[ms][0]}; look after your stress and sleep too.`,`${S(ms)} से जुड़े अंग: ${BODY[ms][1]}; तनाव और नींद का भी ध्यान रखें।`)]);
 host.append(noteTrad());askAI(host,'Describe my Lagna and Moon sign personality in detail, with chart reasons.');
}
// ---- Planets ----
function renderPlan(){
 const host=section('plan',tl('tabPlan'));unknownNote(host);
 for(const p of PLN){const d=el('details');d.append(el('summary',B(`${P(p)} consideration`,`${P(p)} विचार`)));para(d,planetRead(p));host.append(d)}
 host.append(noteTrad());askAI(host,'Explain my strongest and weakest planets and what they mean, with chart reasons.');
}
// ---- Dasha phala ----
function renderMPh(){
 const host=section('mph',tl('tabMPh')),x=ext();unknownNote(host);
 const end=C.birth+90*YEARMS,now=Date.now(),mo=d=>new Date(d).toLocaleDateString(T.loc,{month:'short',year:'numeric'});
 for(const m of x.vim.list){if(m.start>=end)break;
  const d=el('details',null,now>=m.start&&now<m.end?'cur':'');d.open=now>=m.start&&now<m.end;
  const sm=el('summary',B(`${P(m.lord)} period`,`${P(m.lord)} दशा`));sm.append(el('small',`${mo(m.start)} – ${mo(m.end)}`));d.append(sm);para(d,planetRead(m.lord));host.append(d)}
 host.append(noteTrad());askAI(host,'Walk me through my Vimshottari major periods, what each means for me, and what to expect in the current one.');
}
// ---- Nakshatra and baby names ----
function renderNak(){
 const host=section('nak',tl('tabNak')),n=nakOf(C.pos.Moon),pd=Jy.padaOf(C.pos.Moon),a=Jy.avkahada(C.pos.Moon,C.ascL==null?null:C.asc,signOf(C.pos.Sun)),d=NAKX[n],ix=LANG==='hi'?1:0;
 host.append(el('h3',B(`Your birth nakshatra: ${T.nak[n]}, pada ${pd}`,`आपका जन्म नक्षत्र: ${T.nak[n]}, चरण ${pd}`),'gap'));
 host.append(pTable([tl('nk'),B('Lord','स्वामी'),B('Deity','देवता'),B('Symbol','प्रतीक'),tl('gana'),tl('yoni'),tl('nadi')],[[T.nak[n]+' '+pd,P(Jy.DL[n%9]),d[0][ix],d[1][ix],NM.gana[ix][a.gana],NM.yoni[ix][a.yoni],NM.nadi[ix][a.nadi]]]));
 host.append(el('p',B(`Tradition describes this nakshatra as: ${d[2][0]}.`,`परंपरा इस नक्षत्र को ऐसा बताती है: ${d[2][1]}।`)));
 host.append(el('p',B(`Pada ${pd} falls in ${S(Jy.varga(9,C.pos.Moon))} in the Navamsha, which colours the finer shades of the Moon's nature.`,`चरण ${pd} नवांश में ${S(Jy.varga(9,C.pos.Moon))} में आता है, जो चंद्र के स्वभाव के बारीक रंग तय करता है।`)));
 host.append(el('h3',B('Nakshatra of every planet','हर ग्रह का नक्षत्र'),'gap'));
 host.append(pTable([tl('pl'),tl('nk'),tl('pd'),B('Lord','स्वामी')],[...(C.ascL!=null?[[tl('lag'),T.nak[nakOf(C.ascL)],Jy.padaOf(C.ascL),P(Jy.DL[nakOf(C.ascL)%9])]]:[]),...GL.map(p=>[P(p),T.nak[nakOf(C.pos[p])],Jy.padaOf(C.pos[p]),P(Jy.DL[nakOf(C.pos[p])%9])])]));
 host.append(el('h3',B('Baby names by nakshatra','नक्षत्र अनुसार नाम'),'gap'));
 const syl=SYL[n].map(s=>LANG==='hi'?s.split(' ')[1]:s.split(' ')[0]);
 host.append(el('p',B(`By the traditional naming sounds, a child born with the Moon in ${T.nak[n]} pada ${pd} is given a name starting with "${SYL[n][pd-1].split(' ')[0]}" (${SYL[n][pd-1].split(' ')[1]}). The four sounds of this nakshatra are ${SYL[n].map(s=>s.split(' ')[0]).join(', ')}.`,`नामकरण की पारंपरिक ध्वनियों के अनुसार ${T.nak[n]} नक्षत्र के चरण ${pd} में चंद्र वाले बच्चे का नाम "${SYL[n][pd-1].split(' ')[1]}" से शुरू होता है। इस नक्षत्र की चार ध्वनियाँ हैं: ${SYL[n].map(s=>s.split(' ')[1]).join(', ')}।`)));
 host.append(el('p',B('To use this for someone else, enter their birth details in the form above, then open this tab. Ask the AI for name ideas that start with the sound.','किसी और के लिए इस्तेमाल करने हेतु ऊपर फ़ॉर्म में उनका जन्म विवरण भरें, फिर यह टैब खोलें। उस ध्वनि से शुरू होने वाले नामों के लिए AI से पूछें।'),'muted'));
 host.append(noteTrad());askAI(host,`Suggest 15 baby names (boys and girls, Indian) starting with the sound "${SYL[n][pd-1].split(' ')[0]}", with meanings.`);
}
// ---- Doshas, Kaal Sarp, Sade Sati life report, Lal Kitab debts ----
function renderRep(){
 const host=section('rep',tl('tabRep')),x=ext(),{lag,signs,known}=CX(),dm=x.dosh.mangal;unknownNote(host);
 // Mangal
 host.append(el('h3',B('Mangal dosh','मंगल दोष'),'gap'));
 const mh=known?dm.fromLagna:dm.fromMoon,bad=[1,2,4,7,8,12];
 const exc={2:[2,5],4:[0,7],7:[3,9],8:[11],12:[1,6]},ms=signs.Mars;
 const cancel=[];
 if(Jy.EXALT.Mars===ms||(OWN.Mars||[]).includes(ms))cancel.push(B('Mars is in its own or exalted sign','मंगल स्वराशि या उच्च में है'));
 if((exc[mh]||[]).includes(ms))cancel.push(B('Mars is in a sign that classical texts treat as an exception for this house','मंगल इस भाव के लिए शास्त्रों में अपवाद मानी गई राशि में है'));
 if(signs.Jupiter===ms||aspectedBy('Mars').includes('Jupiter'))cancel.push(B('Jupiter joins or looks at Mars','गुरु मंगल के साथ है या उसे देखता है'));
 const lines=[B(`Mars is in house ${known?dm.fromLagna:'-'} from Lagna and house ${dm.fromMoon} from the Moon.`,`मंगल लग्न से भाव ${known?dm.fromLagna:'-'} में और चंद्र से भाव ${dm.fromMoon} में है।`)];
 const pL=known&&dm.present.lagna,pM=dm.present.moon;
 lines.push(pL||pM?B(`Mangal dosh is present from ${[pL?'the Lagna':'',pM?'the Moon':''].filter(Boolean).join(' and ')} (houses 1, 2, 4, 7, 8 and 12 count).`,`मंगल दोष ${[pL?'लग्न':'',pM?'चंद्र':''].filter(Boolean).join(' और ')} से बनता है (भाव 1, 2, 4, 7, 8, 12 गिने जाते हैं)।`):B('Mangal dosh is not present from the Lagna or the Moon.','लग्न या चंद्र से मंगल दोष नहीं बनता।'));
 if((pL||pM)&&cancel.length)lines.push(B('Classical cancellations apply: '+cancel.join('; ')+'. This softens the dosh.','शास्त्रीय परिहार लागू होते हैं: '+cancel.join('; ')+'। इससे दोष हल्का माना जाता है।'));
 if(pL||pM){lines.push(B('Tradition says the dosh is balanced when the partner has a similar placement, and many astrologers weigh it less than other factors. Simple, low-cost practices often named: Tuesday prayers to Hanuman, reciting the Hanuman Chalisa, and donating red lentils. None of these is required, and no expensive ritual is needed.','परंपरा कहती है कि साथी की कुंडली में समान स्थिति हो तो दोष संतुलित माना जाता है, और कई ज्योतिषी इसे अन्य कारकों से कम महत्व देते हैं। प्रायः बताए जाने वाले सरल उपाय: मंगलवार को हनुमान जी की पूजा, हनुमान चालीसा पाठ और लाल मसूर का दान। इनमें से कुछ भी अनिवार्य नहीं है और किसी महँगे अनुष्ठान की ज़रूरत नहीं।'))}
 para(host,lines);
 // Kaal Sarp
 host.append(el('h3',B('Kaal Sarp dosh','कालसर्प दोष'),'gap'));
 const ks=x.dosh.kaalsarp;
 const chartHost=el('div');host.append(chartHost);
 const items={};for(const p of GL){(items[signs[p]]=items[signs[p]]||[]).push(T.short[p])}drawChart(chartHost,lag,items);
 host.append(el('p',ks.present?B(`All seven planets lie on one side of the Rahu-Ketu axis${ks.type?`; the type by Rahu's house is ${ks.type}`:''}.`,`सातों ग्रह राहु-केतु अक्ष की एक ही ओर हैं${ks.type?`; राहु के भाव के अनुसार प्रकार: ${ks.type}`:''}।`):B('The planets lie on both sides of the Rahu-Ketu axis, so the Kaal Sarp pattern is not present.','ग्रह राहु-केतु अक्ष के दोनों ओर हैं, इसलिए कालसर्प योग नहीं बनता।')));
 host.append(el('p',B('Many scholars note that this dosh is a later tradition and that it matters less when other planets are well placed.','कई विद्वान मानते हैं कि यह दोष बाद की परंपरा है और अन्य ग्रह अच्छी स्थिति में हों तो इसका महत्व कम रहता है।'),'muted'));
 // Sade Sati life report
 host.append(el('h3',B('Sade Sati and Dhaiya through life','जीवन में साढ़े साती और ढैया'),'gap'));
 const endR=C.birth+90*YEARMS,DAYMS=864e5,ph=(()=>{let r=Jy.saturnPhases(signs.Moon,C.birth,endR).filter(q=>q.end-q.start>=150*DAYMS||q.start<=C.birth+DAYMS||q.end>=endR-DAYMS),o=[];for(const q of r){const l=o[o.length-1];if(l&&l.phase===q.phase&&l.sign===q.sign&&q.start-l.end<425*DAYMS)l.end=q.end;else o.push({...q})}return o})(),age=ms2=>Math.max(0,Math.round((ms2-C.birth)/YEARMS*10)/10),mon=d=>new Date(d).toLocaleDateString(T.loc,{month:'short',year:'numeric'});
 const nm2={rising:['Sade Sati: first phase','साढ़े साती: पहला चरण'],peak:['Sade Sati: peak phase','साढ़े साती: मध्य चरण'],setting:['Sade Sati: last phase','साढ़े साती: अंतिम चरण'],dhaiya4:['Dhaiya (Saturn in the 4th from Moon)','ढैया (चंद्र से चौथे शनि)'],dhaiya8:['Dhaiya (Saturn in the 8th from Moon)','ढैया (चंद्र से आठवें शनि)']};
 host.append(pTable([B('Phase','चरण'),B('From','से'),B('To','तक'),B('Age','आयु')],ph.map(q=>[nm2[q.phase][LANG==='hi'?1:0],mon(q.start),mon(q.end),`${age(q.start)}–${age(q.end)}`])));
 host.append(el('p',B('Sade Sati is read as a testing but maturing stretch: the first phase tends to bring pressure on routine and mind, the peak on identity and responsibilities, and the last on release and rebuilding. It is not a reason for fear; steady habits and honest effort are the usual advice.','साढ़े साती को परीक्षा लेने वाला पर परिपक्व करने वाला समय माना जाता है: पहला चरण दिनचर्या और मन पर दबाव, मध्य चरण पहचान और ज़िम्मेदारियों पर, और अंतिम चरण छोड़ने और फिर से बनाने पर केंद्रित माना जाता है। इससे डरने की ज़रूरत नहीं; नियमित आदतें और ईमानदार मेहनत ही सामान्य सलाह है।'),'muted'));
 // Lal Kitab debts (houses are the fixed sign numbers: Aries is house 1)
 host.append(el('h3',B('Lal Kitab chart and debts (rin)','लाल किताब कुंडली और ऋण'),'gap'));
 const lk=p=>signs[p]+1,lkHost=el('div');host.append(lkHost);const li={};for(const p of GL){(li[signs[p]]=li[signs[p]]||[]).push(T.short[p])}drawChart(lkHost,0,li);
 host.append(el('p',B('Lal Kitab counts houses by fixed signs: Aries is always house 1, Taurus house 2, and so on. The chart above is drawn that way.','लाल किताब में भाव स्थिर राशियों से गिने जाते हैं: मेष हमेशा भाव 1, वृषभ भाव 2, इत्यादि। ऊपर की कुंडली इसी तरह बनी है।'),'muted'));
 const debts=[
  [B('Forefather\'s debt (Pitri rin)','पितृ ऋण'),['Venus','Mercury','Rahu'].filter(p=>[2,5,9,12].includes(lk(p))),B('Rule: Venus, Mercury or Rahu in house 2, 5, 9 or 12.','नियम: शुक्र, बुध या राहु का भाव 2, 5, 9 या 12 में होना।'),B('Usually suggested: honour family elders, keep family customs, and offer water to a peepal tree. Simple acts of family service are the point; no costly rites are needed.','सामान्यतः सुझाव: बड़ों का सम्मान, पारिवारिक रीतियाँ निभाना, और पीपल को जल देना। मुद्दा परिवार की सेवा का है; महँगे अनुष्ठान ज़रूरी नहीं।')],
  [B('Self debt (Swayam rin)','स्वयं ऋण'),['Venus','Saturn','Rahu','Ketu'].filter(p=>lk(p)===5),B('Rule: Venus, Saturn, Rahu or Ketu in house 5.','नियम: शुक्र, शनि, राहु या केतु का भाव 5 में होना।'),B('Usually suggested: a shared family prayer or charity, with every member contributing equally.','सामान्यतः सुझाव: परिवार का साझा पूजन या दान, जिसमें हर सदस्य बराबर योगदान दे।')],
  [B('Mother\'s debt (Matri rin)','मातृ ऋण'),['Ketu'].filter(p=>lk(p)===4),B('Rule: Ketu in house 4.','नियम: केतु का भाव 4 में होना।'),B('Usually suggested: serve and respect your mother and elder women of the family.','सामान्यतः सुझाव: माता और परिवार की बड़ी महिलाओं की सेवा और सम्मान।')]];
 for(const [name,hit,rule,rem] of debts){const d=el('details');d.append(el('summary',name+': '+(hit.length?B('present','मौजूद'):B('not present','नहीं'))));d.append(el('p',rule));if(hit.length){d.append(el('p',B('Triggered by: '+hit.map(P).join(', ')+'.','कारण: '+hit.map(P).join(', ')+'।')));d.append(el('p',rem))}host.append(d)}
 host.append(el('p',B('Not built here: the Lal Kitab planet-in-house texts, Teva type and the full remedy tables; they need a large specialist text library.','यहाँ नहीं बना: लाल किताब के ग्रह-भाव फल, तेवा प्रकार और पूर्ण उपाय सारणी; इनके लिए बड़ा विशेषज्ञ पाठ-संग्रह चाहिए।'),'muted'));
 host.append(noteTrad());askAI(host,'Explain my Mangal dosh, Kaal Sarp and Sade Sati status honestly, including how much weight astrologers give them.');
}
// ---- Remedies: gemstones, rudraksha, jadi, yantra ----
function renderRem(){
 const host=section('rem',tl('tabRem'));unknownNote(host);const ix=LANG==='hi'?1:0;
 host.append(el('p',B('These are traditional suggestions, not medical or financial advice. There is no scientific evidence that gemstones, beads, roots or yantras change life outcomes. Gemstones can be costly and are often over-sold: never buy under pressure, and consider free practices (the planet\'s mantra, a weekday fast or charity) first.','ये पारंपरिक सुझाव हैं, चिकित्सकीय या वित्तीय सलाह नहीं। इस बात का कोई वैज्ञानिक प्रमाण नहीं कि रत्न, मनके, जड़ें या यंत्र जीवन के नतीजे बदलते हैं। रत्न महँगे हो सकते हैं और अक्सर ज़्यादा बेचे जाते हैं: दबाव में कभी न ख़रीदें, और पहले निःशुल्क उपाय (ग्रह का मंत्र, वार का व्रत या दान) देखें।'),'note'));
 const rows=[[B('Life stone (Lagna lord)','जीवन रत्न (लग्नेश)'),hLord(1)],[B('Lucky stone (5th lord)','शुभ रत्न (पंचमेश)'),hLord(5)],[B('Fortune stone (9th lord)','भाग्य रत्न (भाग्येश)'),hLord(9)]];
 for(const [lab,p] of rows){const g=GEM[p];const d=el('details');d.open=true;d.append(el('summary',`${lab}: ${P(p)}`));
  d.append(pTable([B('Item','विषय'),B('Traditional guidance','पारंपरिक सुझाव')],[[B('Gemstone','रत्न'),g[ix*1]],[B('Metal','धातु'),g[2+ix]],[B('Finger','उँगली'),g[4+ix]],[B('Day to begin','आरंभ का दिन'),g[6+ix]],[B('Mantra','मंत्र'),g[8]]]));
  const L=lordsOf(p).filter(h=>[6,8,12].includes(h));
  if(L.length)d.append(el('p',B(`${P(p)} also rules house ${L.join(' and ')}, which many astrologers treat as a reason to be careful with its stone. Ask a trusted, independent astrologer first.`,`${P(p)} भाव ${L.join(' और ')} का भी स्वामी है, जिसे कई ज्योतिषी इसका रत्न पहनने में सावधानी का कारण मानते हैं। पहले किसी भरोसेमंद, स्वतंत्र ज्योतिषी से पूछें।`),'muted'));
  host.append(d)}
 const bp=hLord(9);
 host.append(el('h3',B('Rudraksha, jadi and yantra','रुद्राक्ष, जड़ी और यंत्र'),'gap'));
 host.append(pTable([B('Item','विषय'),B('Suggestion','सुझाव')],[[B('Supporting planet (9th lord)','सहायक ग्रह (भाग्येश)'),P(bp)],[B('Rudraksha','रुद्राक्ष'),LANG==='hi'?RUDH[bp]:RUD[bp]],[B('Jadi (root)','जड़ी'),JADI[bp][ix]],[B('Yantra','यंत्र'),YANTRA[bp][ix]]]));
 host.append(el('p',B('Lists differ between traditions; these are the commonly cited ones for the planet.','परंपराओं में सूचियाँ अलग-अलग हैं; ये ग्रह के लिए प्रचलित हैं।'),'muted'));
 host.append(noteTrad());askAI(host,'What free or low-cost traditional practices are usually advised for my chart, and which expensive remedies should I be wary of?');
}
// ---- Transit today from Lagna, with short readings ----
function renderTransitText(host){
 const x=ext(),{lag,signs,known}=CX(),sky=sidereal(gDate?Date.parse(gDate+'T12:00:00Z'):Date.now()),ms=signs.Moon;
 host.append(h3(B('Transit readings (from Lagna'+(known?'':' - Moon used since time is unknown')+')','गोचर फल (लग्न से'+(known?'':' - समय अज्ञात होने से चंद्र लिया')+')')));
 for(const p of PLN){const s=signOf(sky[p]),h=(s-lag+12)%12+1,hm=(s-ms+12)%12+1,fav=GOOD[p].includes(hm);
  host.append(el('p',B(`${P(p)} is in ${S(s)}, your house ${h} (${topic(h)}). Themes of ${P(p)}: ${T.graha[p]}. From the Moon it is house ${hm}, which tradition reads as ${fav?'supportive':'asking for patience'}.`,`${P(p)} ${S(s)} में, आपके भाव ${h} (${topic(h)}) में है। ${P(p)} के विषय: ${T.graha[p]}। चंद्र से यह भाव ${hm} है, जिसे परंपरा ${fav?'सहायक':'धैर्य माँगने वाला'} मानती है।`)))}
 askAI(host,'Explain how today\'s transits affect me personally, and what to focus on this week.');
}
const MORE_R=[renderPred,renderLife2,renderAsc,renderPlan,renderMPh,renderNak,renderRep,renderRem];
