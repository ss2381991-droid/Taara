// ---------- On-device palm photo analysis (no AI, no network). Finds the palm, straightens it, traces the main lines and estimates features. Experimental. ----------
function pcvCanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function pcvGauss(a,w,h,s){const r=Math.max(1,Math.ceil(s*3)),k=new Float32Array(2*r+1);let sum=0;for(let i=-r;i<=r;i++){k[i+r]=Math.exp(-i*i/(2*s*s));sum+=k[i+r]}for(let i=0;i<k.length;i++)k[i]/=sum;
 const t=new Float32Array(w*h),o=new Float32Array(w*h);
 for(let y=0;y<h;y++){const row=y*w;for(let x=0;x<w;x++){let v=0;for(let i=-r;i<=r;i++){let xx=x+i;xx=xx<0?0:xx>=w?w-1:xx;v+=a[row+xx]*k[i+r]}t[row+x]=v}}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let v=0;for(let i=-r;i<=r;i++){let yy=y+i;yy=yy<0?0:yy>=h?h-1:yy;v+=t[yy*w+x]*k[i+r]}o[y*w+x]=v}
 return o}
// ridge strength for dark thin lines (largest Hessian eigenvalue, blobs suppressed)
function pcvRidge(a,w,h,s){const b=pcvGauss(a,w,h,s),o=new Float32Array(w*h);
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,dxx=b[i-1]-2*b[i]+b[i+1],dyy=b[i-w]-2*b[i]+b[i+w],dxy=(b[i+1+w]-b[i-1+w]-b[i+1-w]+b[i-1-w])/4;
  const t=Math.sqrt(((dxx-dyy)/2)**2+dxy*dxy),l1=(dxx+dyy)/2+t,l2=(dxx+dyy)/2-t;
  if(l1>0){const blob=l2>0?Math.min(1,l2/l1):0;o[i]=l1*s*s*(1-blob)}}
 return o}
function pcvMorph(m,w,h,r,dil){const o=new Uint8Array(w*h),t=new Uint8Array(w*h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let hit=dil?0:1;for(let i=-r;i<=r;i++){const xx=x+i;const v=xx<0||xx>=w?0:m[y*w+xx];if(dil){if(v){hit=1;break}}else if(!v){hit=0;break}}t[y*w+x]=hit}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let hit=dil?0:1;for(let i=-r;i<=r;i++){const yy=y+i;const v=yy<0||yy>=h?0:t[yy*w+x];if(dil){if(v){hit=1;break}}else if(!v){hit=0;break}}o[y*w+x]=hit}
 return o}
function pcvLargest(m,w,h){const lab=new Int32Array(w*h),sizes=[0];let n=0;const st=[];
 for(let i=0;i<w*h;i++){if(!m[i]||lab[i])continue;n++;let c=0;st.push(i);lab[i]=n;while(st.length){const p=st.pop();c++;const x=p%w,y=(p-x)/w;
   if(x>0&&m[p-1]&&!lab[p-1]){lab[p-1]=n;st.push(p-1)}if(x<w-1&&m[p+1]&&!lab[p+1]){lab[p+1]=n;st.push(p+1)}if(y>0&&m[p-w]&&!lab[p-w]){lab[p-w]=n;st.push(p-w)}if(y<h-1&&m[p+w]&&!lab[p+w]){lab[p+w]=n;st.push(p+w)}}
  sizes[n]=c}
 let best=0,bs=0;for(let i=1;i<=n;i++)if(sizes[i]>bs){bs=sizes[i];best=i}
 const o=new Uint8Array(w*h);if(best)for(let i=0;i<w*h;i++)if(lab[i]===best)o[i]=1;return o}
function pcvFill(m,w,h){const seen=new Uint8Array(w*h),st=[];
 const push=i=>{if(!m[i]&&!seen[i]){seen[i]=1;st.push(i)}};
 for(let x=0;x<w;x++){push(x);push((h-1)*w+x)}for(let y=0;y<h;y++){push(y*w);push(y*w+w-1)}
 while(st.length){const p=st.pop(),x=p%w,y=(p-x)/w;if(x>0)push(p-1);if(x<w-1)push(p+1);if(y>0)push(p-w);if(y<h-1)push(p+w)}
 const o=new Uint8Array(w*h);for(let i=0;i<w*h;i++)o[i]=m[i]||!seen[i]?1:0;return o}
function pcvPrep(cv){const w=cv.width,h=cv.height,d=cv.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data;let m=new Uint8Array(w*h);
 for(let i=0;i<w*h;i++){const r=d[4*i],g=d[4*i+1],b=d[4*i+2],cb=128-.168736*r-.331264*g+.5*b,cr=128+.5*r-.418688*g-.081312*b;
  if(cb>=77&&cb<=127&&cr>=133&&cr<=173&&r>g&&r>b*.9&&r>60)m[i]=1}
 m=pcvMorph(pcvMorph(m,w,h,1,0),w,h,1,1);m=pcvMorph(pcvMorph(m,w,h,1,1),w,h,1,0);m=pcvFill(pcvLargest(m,w,h),w,h);
 let a=0,x0=w,x1=0,y0=h,y1=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(m[y*w+x]){a++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 return {w,h,d,m,area:a,x0,x1,y0,y1}}
function pcvRuns(m,w,y,min){const r=[];let s=-1;for(let x=0;x<=w;x++){const v=x<w&&m[y*w+x];if(v&&s<0)s=x;else if(!v&&s>=0){if(x-s>=(min||3))r.push([s,x-1]);s=-1}}return r}
function pcvAxis(st){const {w,h,m}=st;let n=0,cx=0,cy=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(m[y*w+x]){n++;cx+=x;cy+=y}cx/=n;cy/=n;let a=0,b=0,c=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(m[y*w+x]){const dx=x-cx,dy=y-cy;a+=dx*dx;b+=dy*dy;c+=dx*dy}
 const t=Math.sqrt(((a-b)/2)**2+c*c),l1=(a+b)/2+t,l2=(a+b)/2-t;if(l1/Math.max(1,l2)<1.25)return 0;
 let phi=Math.PI/2-.5*Math.atan2(2*c,a-b);while(phi>Math.PI/2)phi-=Math.PI;while(phi<=-Math.PI/2)phi+=Math.PI;return phi}
function pcvRotate(cv,phi){const w=cv.width,h=cv.height,sz=Math.ceil(Math.hypot(w,h)),o=pcvCanvas(sz,sz),g=o.getContext('2d');g.fillStyle='#202020';g.fillRect(0,0,sz,sz);g.translate(sz/2,sz/2);g.rotate(phi);g.drawImage(cv,-w/2,-h/2);return o}
function pcvCrop(cv,st){const mx=Math.round(.06*Math.max(st.x1-st.x0,st.y1-st.y0)),x0=Math.max(0,st.x0-mx),y0=Math.max(0,st.y0-mx),x1=Math.min(cv.width,st.x1+mx+1),y1=Math.min(cv.height,st.y1+mx+1),o=pcvCanvas(x1-x0,y1-y0);o.getContext('2d').drawImage(cv,x0,y0,x1-x0,y1-y0,0,0,x1-x0,y1-y0);return o}
// binary heap for Dijkstra
function pcvHeap(){const k=[],v=[];return {n:()=>k.length,push(a,b){let i=k.length;k.push(a);v.push(b);while(i>0){const p=(i-1)>>1;if(k[p]<=k[i])break;[k[p],k[i]]=[k[i],k[p]];[v[p],v[i]]=[v[i],v[p]];i=p}},
 pop(){const rk=k[0],rv=v[0],lk=k.pop(),lv=v.pop();if(k.length){k[0]=lk;v[0]=lv;let i=0;for(;;){let l=2*i+1,r=l+1,s=i;if(l<k.length&&k[l]<k[s])s=l;if(r<k.length&&k[r]<k[s])s=r;if(s===i)break;[k[s],k[i]]=[k[i],k[s]];[v[s],v[i]]=[v[i],v[s]];i=s}}return [rk,rv]}}}
// main entry: src canvas or image; hand = 'left'|'right' (used only if the thumb side cannot be seen)
function palmAnalyse(src,hand){
 const fail=(code)=>({ok:false,code});
 const k=Math.min(1,520/Math.max(src.width||src.naturalWidth,src.height||src.naturalHeight));
 let cv=pcvCanvas(Math.round((src.width||src.naturalWidth)*k),Math.round((src.height||src.naturalHeight)*k));cv.getContext('2d').drawImage(src,0,0,cv.width,cv.height);
 let st=pcvPrep(cv);if(st.area<.04*st.w*st.h||st.area>.9*st.w*st.h)return fail('nopalm');
 const phi=pcvAxis(st);if(Math.abs(phi)>.05){cv=pcvRotate(cv,phi);st=pcvPrep(cv);if(st.area<.04*st.w*st.h)return fail('nopalm')}
 cv=pcvCrop(cv,st);st=pcvPrep(cv);
 const avgRuns=(a,b)=>{let s=0,n=0;for(let y=a;y<b;y++){s+=pcvRuns(st.m,st.w,y).length;n++}return s/Math.max(1,n)};
 if(avgRuns(Math.round(.7*st.h),st.h)>avgRuns(0,Math.round(.3*st.h))*1.2){cv=pcvRotate(cv,Math.PI);st=pcvPrep(cv);cv=pcvCrop(cv,st);st=pcvPrep(cv)}
 const W=st.w,H=st.h,m=st.m;
 // finger webs
 let yg=-1;for(let y=Math.round(.03*H);y<Math.round(.65*H);y++)if(pcvRuns(m,W,y).length>=3)yg=y;
 let fallback=false;if(yg<0){yg=Math.round(.4*H);fallback=true}
 const y1=Math.min(H-1,yg+Math.round(.02*H)+3),rr=pcvRuns(m,W,y1).sort((a,b)=>(b[1]-b[0])-(a[1]-a[0]));if(!rr.length)return fail('geometry');
 let xl=rr[0][0],xr=rr[0][1];const Wp=xr-xl;if(Wp<.2*W)return fail('geometry');
 const y0=yg,Hp=1.2*Wp;
 // thumb side by overhang
 let oL=0,oR=0,rows=0;for(let y=Math.round(y0+.3*Hp);y<Math.min(H,Math.round(y0+.75*Hp));y++){const r=pcvRuns(m,W,y,2);if(!r.length)continue;rows++;oL+=Math.max(0,xl-r[0][0]);oR+=Math.max(0,r[r.length-1][1]-xr)}
 let thumb=oL>oR*1.2&&oL>.04*Wp*rows?'L':oR>oL*1.2&&oR>.04*Wp*rows?'R':null,thumbGuess=false;if(!thumb){thumb=hand==='left'?'L':'R';thumbGuess=true}
 const r=pcvLines(st,W,H,m,xl,xr,y0,Hp,thumb,Wp);return {ok:true,dbg:{W,H,yg,y1,xl,xr,Wp,Hp,oL,oR,rows},canvas:cv,W,H,F:r.F,found:r.found,paths:r.paths,thumb,thumbGuess,fallback,out:r.out,conf:r.conf==='good'&&!fallback&&!thumbGuess?'good':r.found>=2?'fair':'low'}}
function pcvLines(st,W,H,m,xl,xr,y0,Hp,thumb,Wp){
 const toU=x=>thumb==='L'?(x-xl)/Wp:(xr-x)/Wp,toX=u=>thumb==='L'?xl+u*Wp:xr-u*Wp,toV=y=>(y-y0)/Hp,toY=v=>y0+v*Hp;
 // ridge map
 const gch=new Float32Array(W*H);for(let i=0;i<W*H;i++)gch[i]=st.d[4*i+1];
 const bl=pcvGauss(gch,W,H,Math.max(6,Wp/25)),fl=new Float32Array(W*H);for(let i=0;i<W*H;i++)fl[i]=gch[i]/(bl[i]+8);
 const r1=pcvRidge(fl,W,H,1.3),r2=pcvRidge(fl,W,H,2.1),inner=pcvMorph(pcvBright(m,st.d,W,H),W,H,Math.max(5,Math.round(.03*W)),0),R=new Float32Array(W*H),vals=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,u=toU(x),v=toV(y);if(!inner[i]||u<-.1||u>1.1||v<0||v>1.05)continue;R[i]=Math.max(r1[i],r2[i]*1.2);vals.push(R[i])}
 if(vals.length<500)return fail('geometry');vals.sort((a,b)=>a-b);const med=(vals[Math.floor(vals.length*.5)]||0)+1e-4;const Z=new Float32Array(W*H);for(let i=0;i<W*H;i++){const z=R[i]/med;Z[i]=z;R[i]=Math.max(0,Math.min(1,(z-3)/12))}
 // trace by minimum-cost path
 const bx0=Math.max(0,Math.floor(Math.min(toX(-.1),toX(1.1)))),bx1=Math.min(W-1,Math.ceil(Math.max(toX(-.1),toX(1.1)))),by0=Math.max(0,Math.floor(y0)),by1=Math.min(H-1,Math.ceil(toY(1.05))),gw=bx1-bx0+1,gh=by1-by0+1;
 const cost=new Float32Array(gw*gh);for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const i=(y+by0)*W+x+bx0;cost[y*gw+x]=inner[i]?1/(.05+R[i]):400}
 const inW=(x,y,w)=>{const u=toU(x+bx0),v=toV(y+by0);return u>=w[0]&&u<=w[1]&&v>=w[2]&&v<=w[3]};
 function trace(sw,ew,cost){const dist=new Float64Array(gw*gh).fill(1e9),prev=new Int32Array(gw*gh).fill(-1),hp=pcvHeap();
  for(let y=0;y<gh;y++)for(let x=0;x<gw;x++)if(inW(x,y,sw)&&cost[y*gw+x]<399){dist[y*gw+x]=cost[y*gw+x];hp.push(dist[y*gw+x],y*gw+x)}
  while(hp.n()){const [d,p]=hp.pop();if(d>dist[p])continue;const x=p%gw,y=(p-x)/gw;
   if(inW(x,y,ew)){const path=[];for(let q=p;q>=0;q=prev[q]){path.push([q%gw+bx0,Math.floor(q/gw)+by0])}return path.reverse()}
   for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=gw||yy>=gh)continue;const q=yy*gw+xx,nd=d+cost[q]*(dx&&dy?1.414:1);if(nd<dist[q]){dist[q]=nd;prev[q]=p;hp.push(nd,q)}}}
  return null}

 function extend(path){if(path.length<10)return path;let p=path[path.length-1],q=path[path.length-9],dx=p[0]-q[0],dy=p[1]-q[1],n=Math.hypot(dx,dy)||1;dx/=n;dy/=n;const o=path.slice();let gap=0;
  for(let it=0;it<140;it++){let best=-1,bx=0,by=0;for(let a=-36;a<=36;a+=12){const r=a*Math.PI/180,cx=dx*Math.cos(r)-dy*Math.sin(r),cy=dx*Math.sin(r)+dy*Math.cos(r),x=p[0]+2*cx,y=p[1]+2*cy,xi=Math.round(x),yi=Math.round(y);if(xi<1||yi<1||xi>=W-1||yi>=H-1)continue;const sc=R[yi*W+xi]-Math.abs(a)/400;if(sc>best){best=sc;bx=cx;by=cy}}
   if(best<0)break;const x=p[0]+2*bx,y=p[1]+2*by;if(best<.08){if(++gap>6)break}else gap=0;
   dx=.7*dx+.3*bx;dy=.7*dy+.3*by;n=Math.hypot(dx,dy)||1;dx/=n;dy/=n;p=[x,y];o.push(p)}
  return o}
 const used=new Uint8Array(W*H);
 function sm(path,n){const o=[];for(let i=0;i<path.length;i++){let sx=0,sy=0,c=0;for(let j=-n;j<=n;j++){const p=path[i+j];if(p){sx+=p[0];sy+=p[1];c++}}o.push([sx/c,sy/c])}return o}
 function rAt(p){const x=Math.round(p[0]),y=Math.round(p[1]);if(used[y*W+x])return 0;let b=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy;if(xx>=0&&yy>=0&&xx<W&&yy<H)b=Math.max(b,R[yy*W+xx])}return b}
 function trim(path,thr){let a=0,b=path.length-1;const rs=path.map(rAt),avg=(i)=>{let s=0,c=0;for(let j=-4;j<=4;j++){if(rs[i+j]!==undefined){s+=rs[i+j];c++}}return s/c};
  while(a<b&&avg(a)<thr)a++;while(b>a&&avg(b)<thr)b--;return path.slice(a,b+1)}
 function boost(path){for(const p of path){for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const x=Math.round(p[0])-bx0+dx,y=Math.round(p[1])-by0+dy;if(x>=0&&y>=0&&x<gw&&y<gh)cost[y*gw+x]*=3}}}

 const COR={life:[[[.3,.28],[.5,.45],[.6,.62],[.6,.78],[.45,.9],[.3,.96]],.2],head:[[[.3,.27],[.6,.33],[1,.43]],.16],heart:[[[1,.17],[.75,.08],[.5,.02]],.09],fate:[[[.5,1],[.5,.6],[.5,.3]],.1],sun:[[[.72,.8],[.72,.5],[.72,.3]],.08],mercury:[[[.4,1],[.7,.75],[.95,.5]],.09]};
 const segD=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};
 function corCost(id){const [pl,hw]=COR[id],c=new Float32Array(gw*gh);for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const q=y*gw+x,uv=[toU(x+bx0),toV(y+by0)];let d=9;for(let i=0;i<pl.length-1;i++)d=Math.min(d,segD(uv,pl[i],pl[i+1]));c[q]=cost[q]*(1+6*Math.max(0,d-hw)/hw)}return c}
 function markUsed(path){for(const p of path)for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const x=Math.round(p[0])+dx,y=Math.round(p[1])+dy;if(x>=0&&y>=0&&x<W&&y<H)used[y*W+x]=1}}
 const SPEC={life:[[.15,.55,.15,.4],[.15,.6,.88,1.02]],heart:[[.9,1.08,.03,.2],[.3,.55,-.02,.12]],head:[[.05,.35,.15,.42],[.95,1.08,.28,.68]],fate:[[.3,.7,.85,1.02],[.3,.7,.3,.55]],mercury:[[.25,.6,.85,1.02],[.8,1.05,.4,.75]],sun:[[.55,.85,.6,.85],[.55,.85,.3,.5]]};
 const out={},uvOf=p=>[toU(p[0]),toV(p[1])];
 for(const id of ['life','head','heart','fate','mercury','sun']){
const raw=trace(SPEC[id][0],SPEC[id][1],corCost(id));if(!raw||raw.length<8){out[id]={present:false,cov:0,mean:0};continue}out[id+'_raw']={uv0:uvOf(raw[0]),uv1:uvOf(raw[raw.length-1]),n:raw.length};
  const s0=sm(raw,3),s=extend(extend(s0).reverse()).reverse(),t=trim(s,id==='life'||id==='head'||id==='heart'?.08:.15);
  if(t.length<8){out[id]={present:false,cov:0,mean:0,path:s};continue}
  const zs=t.map(p=>Z[Math.round(p[1])*W+Math.round(p[0])]||0),zmean=zs.reduce((a,b)=>a+b,0)/zs.length,rs=t.map(rAt),mean=rs.reduce((a,b)=>a+b,0)/rs.length,cov=rs.filter(x=>x>.25).length/rs.length,uv=t.map(uvOf);
  const vext=Math.max(...uv.map(p=>p[1]))-Math.min(...uv.map(p=>p[1])),uext=Math.max(...uv.map(p=>p[0]))-Math.min(...uv.map(p=>p[0]));
  out[id]={path:t,uv,mean,zmean,cov,vext,uext};markUsed(t)}
 // marriage: peaks in a strip at the outer edge
 const prof=[];for(let j=0;j<=30;j++){const v=.02+j*.012;let b=0;for(let uu=.86;uu<=1.02;uu+=.02){const x=Math.round(toX(uu)),y=Math.round(toY(v));if(x>=0&&y>=0&&x<W&&y<H)b=Math.max(b,R[y*W+x])}prof.push([v,b])}
 const heartStartV=out.heart&&out.heart.uv?out.heart.uv[0][1]:.2;let peaks=[];
 for(let j=1;j<prof.length-1;j++)if(prof[j][1]>.4&&prof[j][1]>=prof[j-1][1]&&prof[j][1]>=prof[j+1][1]&&Math.abs(prof[j][0]-heartStartV)>.05&&(!peaks.length||prof[j][0]-peaks[peaks.length-1][0]>.035))peaks.push(prof[j]);
 out.marriage={peaks,count:peaks.length,mean:peaks.length?peaks.reduce((a,b)=>a+b[1],0)/peaks.length:0};
 // features
 const F={},dep=(m,l)=>l.zmean>=40?'deep':l.zmean<14?'faint':'medium',ok=(l,id)=>l&&l.path&&l.uv&&l.cov>=.6&&l.mean>=.2&&l.zmean>=8&&(id==='life'?l.vext>=.4&&Math.max(...l.uv.map(p=>p[1]))>=.8:l.uext>=.4&&Math.max(...l.uv.map(p=>p[0]))>=(id==='heart'?.75:.7));
 const L=out.life,Hd=out.head,Ht=out.heart;
 if(ok(L,'life')){const e=L.uv[L.uv.length-1][1];F['life.len']=e>=.85?'long':e>=.65?'medium':'short';F['life.dep']=dep(0,L);
  const a=L.uv[0],b=L.uv[L.uv.length-1];let bulge=0;for(const p of L.uv){const t=(p[1]-a[1])/((b[1]-a[1])||1),cu=a[0]+t*(b[0]-a[0]);bulge=Math.max(bulge,p[0]-cu)}F['life.curve']=bulge>.2?'wide':'close'}
 if(ok(Hd,'head')){const a=Hd.uv[0],b=Hd.uv[Hd.uv.length-1],dv=b[1]-a[1];F['head.slope']=dv<.07?'straight':dv<.2?'gentle':'steep';F['head.dep']=dep(0,Hd);F['head.len']=b[0]>=.9?'long':b[0]>=.7?'medium':'short';
  if(ok(L,'life')){let md=9;for(const p of Hd.uv.slice(0,Math.max(3,Math.round(Hd.uv.length*.15))))for(const q of L.uv)md=Math.min(md,Math.hypot(p[0]-q[0],p[1]-q[1]));F['head.start']=md<.06?'joined':md<.16?'near':'far'}}
 if(ok(Ht,'heart')){const e=Ht.uv[Ht.uv.length-1],a=Ht.uv[0];F['heart.end']=e[0]<.3?'index':e[0]<.58?'middle':'ring';F['heart.dep']=dep(0,Ht);
  let sag=0;for(const p of Ht.uv){const t=(p[0]-a[0])/((e[0]-a[0])||1),cv2=a[1]+t*(e[1]-a[1]);sag=Math.max(sag,cv2-p[1])}F['heart.curve']=sag>.07?'curved':'straight'}
 for(const id of ['fate','sun','mercury']){const l=out[id],minV=id==='fate'?.4:.2;
  if(l&&l.path&&l.vext>=minV&&l.cov>=.7&&l.mean>=.5)F[id+'.pres']='clear';else if(l&&l.path&&l.vext>=minV&&l.cov>=.55&&l.mean>=.35)F[id+'.pres']='faint';else F[id+'.pres']='absent'}
 if(F['fate.pres']!=='absent'){const l=out.fate,s=l.uv[0];let near=9;if(L&&L.uv)for(const q of L.uv)near=Math.min(near,Math.hypot(s[0]-q[0],s[1]-q[1]));F['fate.start']=near<.1?'life':s[0]>.78?'moon':'wrist'}
 F['marriage.count']=out.marriage.count===0?'none':out.marriage.count===1?'one':out.marriage.count===2?'two':'many';
 if(out.marriage.count)F['marriage.dep']=out.marriage.mean>=.6?'deep':'faint';
 const found=['life','head','heart'].filter(id=>ok(out[id],id)).length;
 const paths={};for(const id of ['life','head','heart','fate','sun','mercury']){const l=out[id];if(l&&l.path&&(F[id+'.pres']!=='absent'||['life','head','heart'].includes(id))&&(id==='fate'||id==='sun'||id==='mercury'?F[id+'.pres']!=='absent':ok(l,id)))paths[id]=[l.path.filter((_,i)=>i%Math.max(1,Math.round(l.path.length/14))===0||i===l.path.length-1).map(p=>[p[0]/W,p[1]/H])]}
 
 const score=['life','head','heart'].reduce((s,id)=>s+(ok(out[id],id)?out[id].zmean:0),0);return {F,found,score,paths,out,H,W,conf:found>=3?'good':found>=1?'fair':'low'}}

// Manual-box mode: the user straightens the photo and marks the palm; no skin segmentation needed.
// box = {x0,y0,x1,y1} as fractions of the canvas; thumb = 'L'|'R' (side of the box where the thumb is, as seen in the canvas)
function palmAnalyseBox(src,box,thumb){
 const sw=src.width,sh=src.height,bw=(box.x1-box.x0)*sw,bh=(box.y1-box.y0)*sh;if(bw<40||bh<40)return {ok:false,code:'small'};
 const k=Math.min(1.5,440/bw),pad=.12,px=bw*pad,py=bh*pad,sx0=Math.max(0,box.x0*sw-px),sy0=Math.max(0,box.y0*sh-py),sx1=Math.min(sw,box.x1*sw+px),sy1=Math.min(sh,box.y1*sh+py);
 const W=Math.round((sx1-sx0)*k),H=Math.round((sy1-sy0)*k),cv=pcvCanvas(W,H);cv.getContext('2d').drawImage(src,sx0,sy0,sx1-sx0,sy1-sy0,0,0,W,H);
 const d=cv.getContext('2d',{willReadFrequently:true}).getImageData(0,0,W,H).data,m=new Uint8Array(W*H).fill(1);
 const xl=(box.x0*sw-sx0)*k,xr=(box.x1*sw-sx0)*k,y0=(box.y0*sh-sy0)*k,Hp=(box.y1*sh-box.y0*sh)*k,Wp=xr-xl;
 const r=pcvLines({d},W,H,m,xl,xr,y0,Hp,thumb,Wp);
 // map normalised crop coordinates back to the source canvas
 const mp=([x,y])=>[(sx0+x*W/k)/sw,(sy0+y*H/k)/sh],paths={};for(const id in r.paths)paths[id]=r.paths[id].map(pl=>pl.map(mp));
 return {ok:true,F:r.F,found:r.found,score:r.score,paths,conf:r.conf,out:r.out,boxOk:true,thumb}}

function pcvBright(m,d,W,H){const lum=new Float32Array(W*H),v=[];for(let i=0;i<W*H;i++){lum[i]=.299*d[4*i]+.587*d[4*i+1]+.114*d[4*i+2];if(m[i])v.push(lum[i])}v.sort((a,b)=>a-b);const med=v[Math.floor(v.length/2)]||128,o=new Uint8Array(W*H);for(let i=0;i<W*H;i++)o[i]=m[i]&&lum[i]>=.55*med?1:0;return o}
