// Taara calculation engine v2
// Sun, planets: JPL (Standish) approximate Keplerian elements 1800-2050, light-time, aberration, nutation.
// Moon: Meeus ch.47 (60 longitude terms). Nodes: mean. Ayanamsa: Lahiri (mean), IAU precession.
(function(root){
const RAD=Math.PI/180, sin=a=>Math.sin(a*RAD), cos=a=>Math.cos(a*RAD), tan=a=>Math.tan(a*RAD);
const atan2d=(y,x)=>Math.atan2(y,x)/RAD, norm=a=>((a%360)+360)%360;
const julian=ms=>ms/864e5+2440587.5;
// Delta T (Espenak & Meeus) seconds
function deltaT(y){
 const p=(t,c)=>c.reduce((s,k,i)=>s+k*Math.pow(t,i),0);
 if(y<1800) return 13.72+(y-1800)*-.33;
 if(y<1860) return p(y-1800,[13.72,-.332447,.0068612,.0041116,-.00037436,.0000121272,-.0000001699,.000000000875]);
 if(y<1900) return p(y-1860,[7.62,.5737,-.251754,.01680668,-.0004473624,1/233174]);
 if(y<1920) return p(y-1900,[-2.79,1.494119,-.0598939,.0061966,-.000197]);
 if(y<1941) return p(y-1920,[21.20,.84493,-.0761,.0020936]);
 if(y<1961){const t=y-1950;return 29.07+.407*t-t*t/233+t*t*t/2547}
 if(y<1986){const t=y-1975;return 45.45+1.067*t-t*t/260-t*t*t/718}
 if(y<2005) return p(y-2000,[63.86,.3345,-.060374,.0017275,.000651814,.00002373599]);
 if(y<2050) return p(y-2000,[62.92,.32217,.005589]);
 return -20+32*Math.pow((y-1820)/100,2);
}
const yearOf=ms=>1970+ms/(365.2425*864e5);
const ttMs=ms=>ms+deltaT(yearOf(ms))*1000;
const Tcen=ms=>(julian(ttMs(ms))-2451545)/36525;
// Nutation (arcsec) and true obliquity (deg)
function nutation(T){
 const Om=125.04452-1934.136261*T, Ls=280.4665+36000.7698*T, Lm=218.3165+481267.8813*T;
 const dpsi=(-17.20*sin(Om)-1.32*sin(2*Ls)-.23*sin(2*Lm)+.21*sin(2*Om))/3600;
 const deps=(9.20*cos(Om)+.57*cos(2*Ls)+.10*cos(2*Lm)-.09*cos(2*Om))/3600;
 const eps0=23.43929111-(46.8150*T+.00059*T*T-.001813*T*T*T)/3600;
 return {dpsi,deps,eps:eps0+deps,eps0};
}
const precA=T=>(5028.796195*T+1.1054348*T*T)/3600; // general precession in longitude (deg) since J2000
// Lahiri (mean) ayanamsa, degrees. A0 = value at J2000.
const AYA0=23.85629;
const ayanamsaT=T=>AYA0+precA(T);
const ayanamsa=ms=>ayanamsaT(Tcen(ms));
// ---- Standish elements: [a,da, e,de, I,dI, L,dL, w,dw (long. perihelion), O,dO] ----
const EL={
 Mercury:[0.38709927,0.00000037,0.20563593,0.00001906,7.00497902,-0.00594749,252.25032350,149472.67411175,77.45779628,0.16047689,48.33076593,-0.12534081],
 Venus:[0.72333566,0.00000390,0.00677672,-0.00004107,3.39467605,-0.00078890,181.97909950,58517.81538729,131.60246718,0.00268329,76.67984255,-0.27769418],
 Earth:[1.00000261,0.00000562,0.01671123,-0.00004392,-0.00001531,-0.01294668,100.46457166,35999.37244981,102.93768193,0.32327364,0,0],
 Mars:[1.52371034,0.00001847,0.09339410,0.00007882,1.84969142,-0.00813131,-4.55343205,19140.30268499,-23.94362959,0.44441088,49.55953891,-0.29257343],
 Jupiter:[5.20288700,-0.00011607,0.04838624,-0.00013253,1.30439695,-0.00183714,34.39644051,3034.74612775,14.72847983,0.21252668,100.47390909,0.20469106],
 Saturn:[9.53667594,-0.00125060,0.05386179,-0.00050991,2.48599187,0.00193609,49.95424423,1222.49362201,92.59887831,-0.41897216,113.66242448,-0.28867794],
 Uranus:[19.18916464,-0.00196176,0.04725744,-0.00004397,0.77263783,-0.00242939,313.23810451,428.48202785,170.95427630,0.40805281,74.01692503,0.04240589],
 Neptune:[30.06992276,0.00026291,0.00859048,0.00005105,1.77004347,0.00035372,-55.12002969,218.45945325,44.96476227,-0.32241464,131.78422574,-0.00508664],
 Pluto:[39.48211675,-0.00031596,0.24882730,0.00005170,17.14001206,0.00004818,238.92903833,145.20780515,224.06891629,-0.04062942,110.30393684,-0.01183482]};

// Table 2a (valid 3000 BC - 3000 AD) for Jupiter and Saturn, with extra mean-anomaly terms [b,c,s,f]
const EL2={
 Jupiter:[5.20248019,-0.00002864,0.04853590,0.00018026,1.29861416,-0.00322699,34.33479152,3034.90371757,14.27495244,0.18199196,100.29282654,0.13024619,-0.00012452,0.06064060,-0.35635438,38.35125000],
 Saturn:[9.54149883,-0.00003065,0.05550825,-0.00032044,2.49424102,0.00451969,50.07571329,1222.11494724,92.86136063,0.54179478,113.63998702,-0.25015002,0.00025899,-0.13434469,0.87320147,38.35125000]};
const USE2={Jupiter:false,Saturn:false};
function kep(M,e){M=((M+180)%360+360)%360-180;let E=M+e/RAD*sin(M);for(let i=0;i<12;i++)E-=(E-e/RAD*sin(E)-M)/(1-e*cos(E));return E}
// heliocentric ecliptic J2000 rectangular (AU)
function helio(name,T){
 const x2=USE2[name]&&EL2[name],q=x2||EL[name],a=q[0]+q[1]*T,e=q[2]+q[3]*T,I=q[4]+q[5]*T,L=q[6]+q[7]*T,wp=q[8]+q[9]*T,O=q[10]+q[11]*T;
 const w=wp-O,M=L-wp+(x2?q[12]*T*T+q[13]*cos(q[15]*T)+q[14]*sin(q[15]*T):0),E=kep(M,e),xv=a*(cos(E)-e),yv=a*Math.sqrt(1-e*e)*sin(E);
 const cw=cos(w),sw=sin(w),cO=cos(O),sO=sin(O),cI=cos(I),sI=sin(I);
 return [(cw*cO-sw*sO*cI)*xv+(-sw*cO-cw*sO*cI)*yv,(cw*sO+sw*cO*cI)*xv+(-sw*sO+cw*cO*cI)*yv,(sw*sI)*xv+(cw*sI)*yv];
}
// ---- Moon (Meeus 47) ----
const MT=[[0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],[0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],[2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],[2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],[0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],[0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],[4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],[4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],[2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],[1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],[2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],[2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],[2,0,-1,2,-2602,0],[2,-1,-2,0,2390,10056],[1,0,1,0,-2348,6322],[2,-2,0,0,2236,-9884],[0,1,2,0,-2120,5751],[0,2,0,0,-2069,0],[2,-2,-1,0,2048,-4950],[2,0,1,-2,-1773,4130],[2,0,0,2,-1595,0],[4,-1,-1,0,1215,-3958],[0,0,2,2,-1110,0],[3,0,-1,0,-892,3258],[2,1,1,0,-810,2616],[4,-1,-2,0,759,-1897],[0,2,-1,0,-713,-2117],[2,2,-1,0,-700,2354],[2,1,-2,0,691,0],[2,-1,0,-2,596,0],[4,0,1,0,549,-1423],[0,0,4,0,537,-1117],[4,-1,0,0,520,-1571],[1,0,-2,0,-487,-1739],[2,1,0,-2,-399,0],[0,0,2,-2,-381,-4421],[1,1,1,0,351,0],[3,0,-2,0,-340,0],[4,0,-3,0,330,0],[2,-1,2,0,327,0],[0,2,1,0,-323,1165],[1,1,-1,0,299,0],[2,0,3,0,294,0],[2,0,-1,-2,0,8752]];
function moonMean(T){ // returns mean-equinox-of-date longitude (deg) and distance km
 const L=norm(218.3164477+481267.88123421*T-.0015786*T*T+T*T*T/538841-T*T*T*T/65194000),
  D=norm(297.8501921+445267.1114034*T-.0018819*T*T+T*T*T/545868-T*T*T*T/113065000),
  M=norm(357.5291092+35999.0502909*T-.0001536*T*T+T*T*T/24490000),
  Mp=norm(134.9633964+477198.8675055*T+.0087414*T*T+T*T*T/69699-T*T*T*T/14712000),
  F=norm(93.2720950+483202.0175233*T-.0036539*T*T-T*T*T/3526000+T*T*T*T/863310000),
  A1=norm(119.75+131.849*T),A2=norm(53.09+479264.290*T),E=1-.002516*T-.0000074*T*T;
 let sl=0,sr=0;
 for(const t of MT){const ar=t[0]*D+t[1]*M+t[2]*Mp+t[3]*F,f=Math.abs(t[1])===1?E:Math.abs(t[1])===2?E*E:1;sl+=t[4]*f*sin(ar);sr+=t[5]*f*cos(ar)}
 sl+=3958*sin(A1)+1962*sin(L-F)+318*sin(A2);
 return {lon:norm(L+sl/1e6),dist:385000.56+sr/1000};
}
const meanNode=T=>norm(125.0445479-1934.1362891*T+.0020754*T*T+T*T*T/467441);
// Earth (geocentric origin) = EMB minus Moon share
function earthVec(T,moonLon,moonDist){
 const b=helio('Earth',T), mu=1/82.3005, r=moonDist/149597870.7;
 // Moon geocentric (ecliptic J2000 approx: use longitude minus precession)
 const lj=moonLon-precA(T);
 return [b[0]-mu/(1+mu)*r*cos(lj)*0-0, b[1], b[2]].map((v,i)=>i===0?b[0]-mu/(1+mu)*r*cos(lj):i===1?b[1]-mu/(1+mu)*r*sin(lj):v);
}

// Jupiter & Saturn: Schlyter orbital elements with the Jupiter-Saturn perturbation terms
// (agrees with reference Saturn ingress dates better than the plain Standish elements)
const SEL={Jupiter:[100.4542,2.76854e-5,1.303,-1.557e-7,273.8777,1.64505e-5,5.20256,.048498,4.469e-9,19.895,.0830853001],Saturn:[113.6634,2.3898e-5,2.4886,-1.081e-7,339.3939,2.97661e-5,9.55475,.055546,-9.499e-9,316.967,.0334442282]};
function sOrbit(N,i,w,a,e,M){const E=kep(M,e),xv=a*(cos(E)-e),yv=a*Math.sqrt(1-e*e)*sin(E),v=atan2d(yv,xv),r=Math.hypot(xv,yv),u=v+w;return [r*(cos(N)*cos(u)-sin(N)*sin(u)*cos(i)),r*(sin(N)*cos(u)+cos(N)*sin(u)*cos(i)),r*sin(u)*sin(i)]}
// heliocentric (ecliptic of date, with perturbations) as [lon, rxy, z]; d = days since 1999 Dec 31.0 TT
function schlyterGiant(name,d){
 const q=SEL[name],v=sOrbit(q[0]+q[1]*d,q[2]+q[3]*d,q[4]+q[5]*d,q[6],q[7]+q[8]*d,norm(q[9]+q[10]*d));
 const Mj=norm(19.895+.0830853001*d),Ms=norm(316.967+.0334442282*d);
 let hl=atan2d(v[1],v[0]);const rxy=Math.hypot(v[0],v[1]);
 if(name==='Jupiter')hl+=-.332*sin(2*Mj-5*Ms-67.6)-.056*sin(2*Mj-2*Ms+21)+.042*sin(3*Mj-5*Ms+21)-.036*sin(Mj-2*Ms)+.022*cos(Mj-Ms)+.023*sin(2*Mj-3*Ms+52)-.016*sin(Mj-5*Ms-69);
 else hl+=.812*sin(2*Mj-5*Ms-67.6)-.229*cos(2*Mj-4*Ms-2)+.119*sin(Mj-2*Ms-3)+.046*sin(2*Mj-6*Ms-69)+.014*sin(Mj-3*Ms+32);
 return [rxy*cos(hl),rxy*sin(hl),v[2]]; // ecliptic of date
}
const CFG={giants:'schlyter'};
const KAPPA=20.49552/3600;
// Apparent geocentric TROPICAL ecliptic longitudes of date (true equinox) for all bodies.
function tropical(ms,opts){
 opts=opts||{};
 const T=Tcen(ms), nu=nutation(T), mo=moonMean(T), p=precA(T);
 const E=earthVec(T,mo.lon,mo.dist);
 const out={};
 // Sun
 const sx=-E[0],sy=-E[1],sz=-E[2],R=Math.hypot(sx,sy,sz);
 let sunJ=norm(atan2d(sy,sx));
 // light time for Sun: use position of Earth at t - R/c; approximated by aberration term
 out.Sun=norm(sunJ+p+nu.dpsi-.00569-(20.4898/3600)/R+.00569); // aberration of the Sun: -20.4898"/R
 for(const n of ['Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto']){
  let tau=0,g;
  for(let i=0;i<3;i++){
   const Tl=T-tau/36525;
   if((n==='Jupiter'||n==='Saturn')&&CFG.giants==='schlyter'){
    // ecliptic of date -> shift Earth vector into the same frame by rotating J2000 longitude by precession
    const h=schlyterGiant(n,Tl*36525+36525*0+(2451545-2451543.5)),pr=p; // d: days since 1999-12-31.0 (JD 2451543.5)
    const ev=[E[0]*cos(pr)-E[1]*sin(pr),E[0]*sin(pr)+E[1]*cos(pr),E[2]];
    g=[h[0]-ev[0],h[1]-ev[1],h[2]-ev[2]];
   } else {const h=helio(n,Tl);g=[h[0]-E[0],h[1]-E[1],h[2]-E[2]]}
   tau=Math.hypot(...g)*0.0057755183}
  let lam=atan2d(g[1],g[0]);const beta=atan2d(g[2],Math.hypot(g[0],g[1]));
  const sch=(n==='Jupiter'||n==='Saturn')&&CFG.giants==='schlyter';
  const ab=-KAPPA*cos(sunJ+(sch?p:0)-lam)/cos(beta);
  out[n]=norm(lam+(sch?0:p)+nu.dpsi+ab);
 }
 out.Moon=norm(mo.lon+nu.dpsi);
 out.Rahu=norm(meanNode(T)+nu.dpsi*0); out.Ketu=norm(out.Rahu+180);
 out._eps=nu.eps;out._dpsi=nu.dpsi;
 return out;
}
const sidereal=ms=>{const t=tropical(ms),a=ayanamsa(ms),o={};for(const k in t)if(k[0]!=='_')o[k]=norm(t[k]-a);return o};
// Ascendant & houses
function gast(ms){
 const jd=julian(ms),T=(jd-2451545)/36525,nu=nutation(Tcen(ms));
 const g=280.46061837+360.98564736629*(jd-2451545)+.000387933*T*T-T*T*T/38710000;
 return norm(g+nu.dpsi*cos(nu.eps));
}
function ascendantTropical(ms,lat,lon){
 const th=norm(gast(ms)+lon),eps=nutation(Tcen(ms)).eps;
 return norm(atan2d(cos(th),-(sin(th)*cos(eps)+tan(lat)*sin(eps))));
}
function mcTropical(ms,lon){const th=norm(gast(ms)+lon),eps=nutation(Tcen(ms)).eps;return norm(atan2d(sin(th),cos(th)*cos(eps)))}
const api={CFG,USE2,RAD,norm,julian,deltaT,Tcen,tropical,sidereal,ayanamsa,ayanamsaT,ascendantTropical,mcTropical,gast,nutation,meanNode,moonMean,helio,earthVec,precA};
if(typeof module!=='undefined')module.exports=api;else root.Eng=api;
})(typeof window!=='undefined'?window:globalThis);
