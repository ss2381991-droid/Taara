import re,sys
old=open('/tmp/claude-0/-home-claude/27b3a6b1-45ec-5b32-ac5c-c4717c3df747/scratchpad/old/proto.html').read().split('\n')
frag='\n'.join(old[1:])  # drop the platform wrapper line 1
eng=open('src/engine.js').read(); jy=open('src/jyotish.js').read(); jy2=open('src/jyotish2.js').read(); feat=open('src/features.js').read()+'\n'+open('src/features2.js').read()+'\n'+open('src/features3.js').read()+'\n'+open('src/milan.js').read()+'\n'+open('src/palmrules.js').read()+'\n'+open('src/palmcv.js').read()+'\n'+open('src/palm.js').read()+'\n'+open('src/lang.js').read()
def must(a,b,cnt=1):
    global frag
    assert frag.count(a)==cnt,(a[:60],frag.count(a))
    frag=frag.replace(a,b)
# 1 engine -> shim
i=frag.index("const EL={ // [N0,N1"); j=frag.index("// Wall-clock time in an IANA zone")
frag=frag[:i]+"const Eng=window.Eng, Jy=window.Jy, Jy2=window.Jy2;\nconst julian=Eng.julian, tropical=Eng.tropical, sidereal=Eng.sidereal, ayanamsa=Eng.ayanamsa, ascendantTropical=Eng.ascendantTropical;\n"+frag[j:]
# 2 build returns lat/lon/tz
must("return {inp,birth,pos,trop,ascL,","return {inp,lat,lon,tz,birth,pos,trop,ascL,")
# 3 paintChart hook
must("kundli();summary();life();dayCheck();rashifal();","kundli();summary();life();dayCheck();rashifal();features();")
# 4 facts rename
must("function facts(){","function factsBase(){")
# 5 features insertion
must("// ---------- Language, form and navigation ----------",feat+"\n// ---------- Language, form and navigation ----------")
# 6 tabs + sections
tabs=[('pred','tabPred'),('timing','tabTiming'),('life2','tabLife2'),('asc','tabAsc'),('plan','tabPlan'),('mph','tabMPh'),('nak','tabNak'),('rep','tabRep'),('rem','tabRem'),('strength','tabStrength'),('events','tabEvents'),('dashas','tabDashas'),('charts','tabCharts'),('kp','tabKP'),('av','tabAV'),('more','tabMore'),('gochar','tabGochar'),('varsh','tabVarsh')]
btn=''.join(f'<button type="button" role="tab" data-tab="{i}" aria-selected="false" data-t2="{k}"></button>' for i,k in tabs)
m=re.search(r'(<button type="button" role="tab" data-tab="life"[^>]*></button>)',frag); assert m
frag=frag.replace(m.group(1),m.group(1)+btn,1)
secs=''.join(f'<section class="card" id="{i}" hidden></section>\n' for i,k in tabs)
must('</section>\n</div>\n</main>','</section>\n'+secs+'</div>\n</main>')
# 7 feature labels on paint
must("function features(){\n X=null;","function features(){\n X=null;document.querySelectorAll('[data-t2]').forEach(e=>e.textContent=tl(e.dataset.t2));")
must('.gap{margin-top:18px}','.gap{margin-top:18px}\n.palmq{margin:12px 0}.palmq .row{margin-top:6px}.palmmini{float:right;width:96px;margin:0 0 6px 10px}.palmmini svg{width:100%}.palmqa{margin-top:12px;border-top:1px solid var(--line);padding-top:6px}#palmask textarea{width:100%;margin:8px 0}.palmcv{margin:10px 0}.palmcv canvas{max-width:100%;border-radius:10px;border:1px solid var(--line)}.palmdiag svg{width:100%;max-width:300px;display:block;margin:6px auto}.palmlegend{display:grid;gap:6px;margin:8px 0}.palmrow{display:flex;gap:10px;align-items:flex-start;text-align:left;width:100%}.palmrow i,.palmdot{flex:none;width:14px;height:14px;border-radius:50%;margin-top:3px;display:inline-block;margin-right:8px}.palmrow[aria-pressed=true]{outline:2px solid var(--accent)}.meter{height:10px;background:var(--soft);border:1px solid var(--line);border-radius:5px;overflow:hidden;margin:6px 0;max-width:420px}.meter i{display:block;height:100%;background:var(--accent)}\nnav[role=tablist]{flex-wrap:nowrap;overflow-x:auto;padding-bottom:6px;-webkit-overflow-scrolling:touch}nav[role=tablist] button{white-space:nowrap;flex:none}')

# 9 languages
must("let LANG=store.get('taara:lang')||((navigator.language||'').startsWith('hi')?'hi':'en');","let UL=store.get('taara:ul')||store.get('taara:lang')||(['hi','mr','gu','bn','ta','te','kn','ml','pa','or'].find(c=>(navigator.language||'').startsWith(c))||'en');\nif(!['en','hi'].includes(UL))UL=store.get('taara:lang')==='hi'?'hi':'en';\nlet LANG=baseOf(UL);")
must("T=STR[LANG];document.documentElement.lang=LANG;","T=STR[LANG];document.documentElement.lang=UL;")
must("$('lang').textContent=T.other;$('lang').lang=LANG==='hi'?'en':'hi';","fillLang();")
must("$('lang').onclick=()=>{LANG=LANG==='hi'?'en':'hi';store.set('taara:lang',LANG);","$('lang').onchange=()=>{UL=$('lang').value;LANG=baseOf(UL);store.set('taara:ul',UL);store.set('taara:lang',LANG);trReset();")
must('<button id="lang" type="button" lang="hi">हिन्दी</button>','<select id="lang" aria-label="Language / भाषा"></select>')
must("${LANG==='hi'?'Write the whole answer in simple, natural Hindi in Devanagari script, including planet and sign names.':'Write in English.'}","${UL==='en'?'Write in English.':UL==='hi'?'Write the whole answer in simple, natural Hindi in Devanagari script, including planet and sign names.':'Write the whole answer in simple, natural '+LNAME[UL]+' in its own script, including planet and sign names.'}")
must("if(!sample)return off('unavailable');","if(!sample)return off('unavailable');rawComplete=async(system,user)=>{const r=await sample([{role:'user',content:system+'\\n\\n'+user}],{cache:false});return r.text};visionComplete=async(system,content)=>{const r=await sample([{role:'user',content:[{type:'text',text:system},...content]}],{cache:false});return r.text};trKick();")

# 8 title
frag=frag.replace('<title>Taara AI Astrologer</title>','<title>Taara AI Astrologer</title>',1)
# scripts
libs='<script>\n'+eng+'\n</script>\n<script>\n'+jy+'\n</script>\n<script>\n'+jy2+'\n</script>\n'
i=frag.index('<script>\n(()=>{')
art=frag[:i]+libs+frag[i:]
open('dist/taara-artifact.html','w').write(art)
full='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"></head><body>\n'+art+'\n</body></html>'
open('dist/taara-test.html','w').write(full)
print(len(art))
