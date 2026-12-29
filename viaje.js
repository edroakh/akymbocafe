/* Akymbo, experiencia de despegue. Se monta encima del menú y al terminar lo deja tal cual.
   Sin ciudad en la liga, destino al azar. Con ciudad (?ciudad=tokio o #tokio) vuela a esa.
   Si la ciudad todavía no tiene animación, se abre el menú normal */
(()=>{
const RUTA='./viaje/',$=(s,r=document)=>r.querySelector(s),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const D={
 nyc:{n:'Nueva York',z:[0,.12,.3,.5,.66,.85],luz:1,agua:1},
 italia:{n:'Roma',z:[0,.12,.28,.5,.68,.9]},
 japon:{n:'Seúl',z:[0,.1,.28,.42,.55,.92]},
 chamonix:{n:'Chamonix',z:[0,.1,.3,.52,.8]},
 belgica:{n:'Bélgica',z:[0,.14,.32,.55,.85]},
 tokio:{n:'Tokio',z:[0,.1,.28,.5,.66,.88]},
 paris:{n:'París',z:[0,.12,.34,.5,.7,.86],agua:1},
 londres:{n:'Londres',z:[0,.12,.3,.5,.72,.88],agua:1},
 madrid:{n:'Madrid',z:[0,.12,.32,.52,.72,.9]},
 cdmx:{n:'CDMX',z:[0,.1,.3,.46,.6,.88]},
 lisboa:{n:'Lisboa',z:[0,.12,.34,.55,.75,.92]}};
/* Pases impresos: vuelo, puerta y hora. Al imprimir uno nuevo, se agrega aquí. */
const PASE={tokio:['AK 81','M7','16:20'],paris:['AK 33','C4','08:30']};
/* Otras formas de escribir la ciudad en la liga. Ojo: la clave japon es Seúl */
const ALIAS={roma:'italia',seul:'japon',nuevayork:'nyc',newyork:'nyc',brujas:'belgica',bruselas:'belgica',ciudaddemexico:'cdmx',mexico:'cdmx',tokyo:'tokio',london:'londres',lisbon:'lisboa'};
const limpia=s=>(s||'').toLowerCase().normalize('NFD').replace(/[^a-z]/g,'');
let pide=(()=>{try{const h=decodeURIComponent(location.hash.slice(1)),q=new URLSearchParams(location.search).get('ciudad');return limpia(q||h)}catch{return ''}})();
const existe=k=>Object.hasOwn(D,k)?k:Object.hasOwn(ALIAS,k)?ALIAS[k]:null;
const VOZ={"hola":[3.42,[["Bienvenidos,",0.23],["viajeros.",0.95],["Les",1.91],["habla",2.15],["su",2.47],["capitán.",2.63]]],"trip":[2.89,[["Tripulación,",0.28],["listos",1.19],["para",1.67],["el",1.87],["despegue.",2.03]]],"tokio":[2.27,[["Próxima",0.15],["parada:",0.49],["Tokio.",1.46]]],"paris":[2.34,[["Próxima",0.15],["parada:",0.49],["París.",1.41]]],"londres":[2.47,[["Próxima",0.15],["parada:",0.49],["Londres.",1.47]]],"madrid":[2.26,[["Próxima",0.15],["parada:",0.49],["Madrid.",1.39]]],"cdmx":[2.74,[["Próxima",0.15],["parada:",0.49],["Ciudad",1.31],["de",1.61],["México.",1.91]]],"lisboa":[2.32,[["Próxima",0.15],["parada:",0.49],["Lisboa.",1.31]]],"italia":[2.18,[["Próxima",0.15],["parada:",0.49],["Roma.",1.39]]],"nyc":[2.44,[["Próxima",0.15],["parada:",0.49],["Nueva",1.31],["York.",1.61]]],"japon":[2.23,[["Próxima",0.15],["parada:",0.49],["Seúl.",1.36]]],"chamonix":[2.2,[["Próxima",0.15],["parada:",0.49],["Chamonix.",1.31]]],"belgica":[2.33,[["Próxima",0.15],["parada:",0.49],["Bélgica.",1.31]]],"tokio-llega":[2.47,[["Al",0.17],["fondo,",0.41],["el",1.13],["monte",1.29],["Fuji.",1.69]]],"paris-llega":[2.41,[["Al",0.2],["frente,",0.29],["la",1.09],["torre",1.25],["Eiffel.",1.57]]],"londres-llega":[2.29,[["A",0.17],["su",0.27],["derecha,",0.47],["el",1.15],["Big",1.31],["Ben.",1.55]]],"madrid-llega":[2.28,[["Al",0.25],["frente,",0.37],["la",1.09],["Gran",1.25],["Vía.",1.57]]],"cdmx-llega":[3.8,[["Al",0.27],["frente,",0.36],["el",1.08],["Ángel.",1.24],["Bienvenidos",2.28],["a",2.96],["casa.",3.08]]],"lisboa-llega":[2.89,[["Cuesta",0.38],["arriba,",0.54],["el",1.18],["tranvía",1.34],["veintiocho.",1.82]]],"italia-llega":[2.17,[["Al",0.26],["frente,",0.36],["el",1.0],["Coliseo.",1.24]]],"nyc-llega":[2.54,[["Al",0.16],["frente,",0.36],["el",1.12],["Empire",1.32],["State.",1.76]]],"japon-llega":[2.94,[["Abajo,",0.2],["los",1.0],["cerezos",1.2],["ya",1.72],["florecieron.",1.88]]],"chamonix-llega":[2.25,[["Al",0.27],["fondo,",0.39],["el",1.08],["Mont",1.19],["Blanc.",1.43]]],"belgica-llega":[2.32,[["A",0.23],["su",0.25],["derecha,",0.41],["el",1.18],["Atomium.",1.29]]]};
const KS=Object.keys(D),azar=a=>a[Math.random()*a.length|0],R=(a,b)=>a+Math.random()*(b-a);
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),P=(t,a,b)=>clamp((t-a)/(b-a)),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,sale=x=>1-Math.pow(1-x,3),lerp=(a,b,k)=>a+(b-a)*k;

const css=document.createElement('style');css.textContent=`
html.vj-fijo,html.vj-fijo body{overflow:hidden!important;height:100%}
#vj{position:fixed;inset:0;z-index:9999;background:#0736B4;color:#fff;font-family:Poppins,system-ui,sans-serif;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
#vj .col{position:absolute;top:0;bottom:0;left:50%;width:min(100vw,440px);transform:translateX(-50%);overflow:hidden;background:#083FD0}
#vj .mg{font-family:Margo,Poppins,sans-serif;font-weight:500;line-height:1.08;margin:0;text-wrap:balance}
#vj button{font:600 16px/1.2 Poppins,system-ui,sans-serif;border:0;cursor:pointer;color:inherit;background:none}
#vj button:focus-visible{outline:3px solid #00BFFF;outline-offset:3px}
#vj .esc,#vj .esc>div,#vj .cap{position:absolute}
#vj .esc{inset:0;visibility:hidden}
#vj .cap{left:-20%;width:140%;aspect-ratio:1/2;will-change:transform}
#vj .cap img,#vj .cap svg{position:absolute;inset:0;width:100%;height:100%;display:block;overflow:visible}
#vj .frente{position:absolute;inset:0;pointer-events:none;overflow:hidden}
#vj canvas{position:absolute}
#vj .per{position:absolute;background:#E4F4FF;overflow:hidden}
#vj .per::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(#0000 0 34px,#C9E4F8 34px 37px)}
#vj .per::after{content:"";position:absolute;left:32%;right:32%;bottom:18px;height:10px;border-radius:5px;background:#2F9FE8}
#vj .muro{position:absolute;inset:0;will-change:transform}#vj .muro svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
#vj .txt{position:absolute;left:24px;right:24px;text-align:center;transition:opacity .3s,transform .4s cubic-bezier(.2,1.2,.4,1)}
#vj .fuera{opacity:0!important;transform:translateY(12px);pointer-events:none}
#vj .hola h1{font-size:calc(var(--w)*.058);white-space:nowrap}#vj .hola p{margin:8px 0 0;font-weight:600;font-size:16px}
#vj .avi{font-size:min(6.6vw,29px)}#vj .hola.liga p{font-size:17px;line-height:1.45}
#vj .dice b{font-weight:inherit;display:inline-block;opacity:0;animation:vj-dice .34s cubic-bezier(.2,1.5,.4,1) var(--e) both}
#vj .fin{position:absolute;left:22px;right:22px;bottom:calc(var(--h)*.045);text-align:center;font-size:min(5.4vw,24px);min-height:1.1em}
#vj .oir{position:absolute;left:50%;bottom:calc(26px + env(safe-area-inset-bottom));translate:-50% 0;min-height:48px;padding:0 24px;border-radius:999px;background:#fff!important;color:#083FD0!important;white-space:nowrap;transition:opacity .3s;animation:vj-late 1.3s ease-in-out infinite}
#vj .arr{position:absolute;top:calc(14px + env(safe-area-inset-top));left:14px;right:14px;display:flex;justify-content:space-between;transition:opacity .3s}
#vj .arr button{min-height:44px;min-width:44px;border-radius:999px;background:#0C2A77;padding:0 18px;font-size:14px;display:grid;place-items:center}
#vj .arr .son{padding:0}
#vj .nom{position:absolute;left:0;right:0;text-align:center;font-size:calc(var(--w)*var(--f,.15));white-space:nowrap;color:#fff}
#vj .deg{position:absolute;left:0;right:0;bottom:0;height:31%;pointer-events:none;opacity:0;transition:opacity .7s;background:linear-gradient(to top,rgba(5,24,100,.96) 0,rgba(5,24,100,.92) 34%,rgba(5,24,100,.66) 56%,rgba(5,24,100,.2) 80%,rgba(5,24,100,0) 100%)}#vj .deg.on{opacity:1}
#vj .nom span{display:inline-block;opacity:0;transform:translateY(60%) rotate(8deg)}
#vj .nom.on span{opacity:1;transform:none;transition:opacity .25s var(--d),transform .6s cubic-bezier(.2,1.6,.4,1) var(--d);animation:vj-ola 1.7s ease-in-out calc(.8s + var(--d)*2) infinite}
#vj-av{position:fixed;inset:0;z-index:10000;pointer-events:none;overflow:hidden}
#vj-av i{position:absolute;top:-20vh;height:140vh;left:0;will-change:transform}
#vj-av svg{position:absolute;left:0;top:0;will-change:transform}
@keyframes vj-mv{from{transform:translate(var(--a))}to{transform:translate(var(--b))}}
@keyframes vj-bal{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
@keyframes vj-sub{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px)}}
@keyframes vj-par{0%,100%{opacity:1}50%{opacity:0}}
@keyframes vj-ala{0%,100%{transform:scaleY(1)}50%{transform:scaleY(-.5)}}
@keyframes vj-gira{to{transform:rotate(360deg)}}
@keyframes vj-foco{0%,100%{transform:rotate(var(--a))}50%{transform:rotate(var(--b))}}
@keyframes vj-humo{0%{transform:translate(0,0) scale(.3);opacity:0}20%{opacity:1}100%{transform:translate(60px,-230px) scale(1.7);opacity:0}}
@keyframes vj-cae{from{transform:translate(0,-6vh) rotate(0)}to{transform:translate(var(--x),108vh) rotate(var(--r))}}
@keyframes vj-onda{from{transform:scale(1);stroke-width:10;opacity:.75}to{transform:scale(4.2);stroke-width:1;opacity:0}}
@keyframes vj-luz{0%,55%{opacity:0}56%,100%{opacity:1}}
@keyframes vj-brilla{0%,100%{transform:scaleX(.25);opacity:.3}50%{transform:scaleX(1.2);opacity:1}}
@keyframes vj-ola{0%,100%{transform:none}50%{transform:translateY(-11%)}}
@keyframes vj-dice{from{opacity:0;transform:translateY(12px) scale(.86)}to{opacity:1;transform:none}}
@keyframes vj-koi{0%,100%{transform:skewY(-7deg) scaleX(.97)}50%{transform:skewY(7deg) scaleX(1.03)}}
@keyframes vj-agua{from{stroke-dashoffset:0}to{stroke-dashoffset:-60}}
@keyframes vj-titila{0%,100%{transform:scale(0)}50%{transform:scale(1)}}
@keyframes vj-late{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
@keyframes vj-chispa{0%{transform:scale(0);opacity:1}60%{opacity:1}100%{transform:scale(1);opacity:0}}
#vj .r{transform-box:fill-box;transform-origin:50% 50%}
`;document.head.append(css);

/* ---------- lo que se mueve en cada ciudad (unidades del dibujo, 1400 x 2800) ---------- */
const mv=(a,b,d,html,del=0,extra='')=>`<g style="--a:${a};--b:${b};animation:vj-mv ${d}s linear ${del}s infinite both"><g ${extra}>${html}</g></g>`;
const gr=(x,y,html,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${html}</g>`;
const nube=(x,y,k,c)=>`<path fill="${c}" d="M${x} ${y}a${40*k} ${40*k} 0 0 1 ${8*k} ${-79*k}a${70*k} ${70*k} 0 0 1 ${128*k} ${-34*k}a${56*k} ${56*k} 0 0 1 ${96*k} ${28*k}a${43*k} ${43*k} 0 0 1 ${6*k} ${85*k}z"/>`;
let LLEGA=9.4;const en=(p,d)=>+(LLEGA-p*d).toFixed(2); // p = avance del recorrido cuando se abre la ciudad
const pajaro=(x,y,s,c,d)=>gr(x,y,`<g class="r" style="animation:vj-ala ${d}s ease-in-out infinite"><path d="M-34 -14Q-16 -20 0 0Q16 -20 34 -14Q14 -6 0 12Q-14 -6 -34 -14Z" fill="${c}"/></g>`,s);
const cohete=(x,y,s,d,del,c)=>gr(x,y,`<g style="animation:vj-chispa ${d}s cubic-bezier(.1,.8,.3,1) ${del}s infinite both">${Array.from({length:14},(_,i)=>{const a=i/14*6.283,q=i%2?.68:1;return `<line x1="${Math.cos(a)*70*q}" y1="${Math.sin(a)*70*q}" x2="${Math.cos(a)*150*q}" y2="${Math.sin(a)*150*q}" stroke="${i%2?'#fff':c}" stroke-width="9" stroke-linecap="round"/><circle cx="${Math.cos(a)*178*q}" cy="${Math.sin(a)*178*q}" r="7" fill="${i%2?c:'#fff'}"/>`}).join('')}</g>`,s);
const globo=(c1,c2,c3)=>`<path d="M0 -150C92 -150 128 -84 118 -20C108 42 48 88 24 118H-24C-48 88 -108 42 -118 -20C-128 -84 -92 -150 0 -150Z" fill="${c1}"/><path d="M0 -150C46 -150 62 -84 58 -20C54 42 24 88 12 118H-12C-24 88 -54 42 -58 -20C-62 -84 -46 -150 0 -150Z" fill="${c2}"/><path d="M0 -150C14 -150 20 -84 18 -20C16 42 8 88 4 118H-4C-8 88 -16 42 -18 -20C-20 -84 -14 -150 0 -150Z" fill="${c1}"/><path d="M-20 118L-16 150M20 118L16 150" stroke="${c3}" stroke-width="4"/><rect x="-22" y="150" width="44" height="34" rx="6" fill="${c3}"/>`;
const barco=`<path d="M-190 0H200L168 62H-160Z" fill="#fff"/><path d="M20 0H200L168 62H20Z" fill="#CBE9FF"/><rect x="-140" y="-50" width="270" height="50" rx="8" fill="#8FC6FF"/><rect x="-90" y="-92" width="170" height="44" rx="8" fill="#fff"/><path d="M-190 16H192L187 26H-186Z" fill="#00BFFF"/>${[0,1,2,3,4,5].map(i=>`<rect x="${-122+i*42}" y="-36" width="24" height="22" rx="4" fill="#0A2A8C"/>`).join('')}<rect x="20" y="-128" width="30" height="38" fill="#00BFFF"/>`;
const vespa=`<circle cx="-62" cy="0" r="30" fill="#06309A"/><circle cx="72" cy="0" r="30" fill="#06309A"/><circle cx="-62" cy="0" r="12" fill="#CBE9FF"/><circle cx="72" cy="0" r="12" fill="#CBE9FF"/><path d="M-106 -10C-108 -66 -54 -78 -12 -66L-4 -24H34L52 -110H72L88 -30Q60 -50 46 -8H-24Q-34 -52 -64 -40Q-96 -36 -96 -4Z" fill="#fff"/><path d="M-106 -10C-108 -66 -54 -78 -12 -66L-10 -52C-54 -64 -96 -50 -106 -10Z" fill="#CBE9FF"/><rect x="-84" y="-88" width="82" height="16" rx="8" fill="#0A3398"/><path d="M52 -112L36 -126" stroke="#0A3398" stroke-width="9" stroke-linecap="round"/><circle cx="76" cy="-104" r="9" fill="#00BFFF"/><path d="M-58 -88C-66 -140 -52 -176 -18 -176C6 -176 10 -150 4 -128L-4 -84Z" fill="#00BFFF"/><path d="M-10 -150L38 -122" stroke="#00BFFF" stroke-width="17" stroke-linecap="round"/><path d="M-16 -88L20 -64L14 -22" stroke="#0A3398" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-6" cy="-206" r="30" fill="#fff"/><path d="M-36 -206A30 30 0 0 1 24 -210L22 -200H-36Z" fill="#0A3398"/><path d="M-42 -166Q-96 -176 -128 -150Q-94 -158 -44 -146Z" fill="#fff"/>`;
const bici=(c)=>`<g fill="none" stroke="#fff" stroke-width="6"><circle cx="-38" cy="0" r="26"/><circle cx="42" cy="0" r="26"/><path d="M-38 0L-10 -44H28L42 0M-10 -44L8 0L28 -44M8 0H-38M28 -44L24 -62H38"/></g><path d="M-22 -52C-30 -96 -14 -118 8 -112L22 -74" fill="none" stroke="${c}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M-14 -54L8 -30L4 -2" fill="none" stroke="#07247C" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="-138" r="15" fill="#CFF1FF"/>`;
const cabina=(c,d)=>`<path d="M0 -74V-30" stroke="${d}" stroke-width="7"/><rect x="-14" y="-82" width="28" height="12" rx="5" fill="${d}"/><rect x="-46" y="-32" width="92" height="82" rx="18" fill="${c}"/><rect x="-36" y="-20" width="32" height="34" rx="6" fill="#EAF7FF"/><rect x="4" y="-20" width="32" height="34" rx="6" fill="#EAF7FF"/><rect x="-46" y="26" width="92" height="8" fill="${d}"/>`;
const farol=`<path d="M-26 -34H26L34 34Q0 48 -34 34Z" fill="#fff"/><path d="M-10 -34H10L13 42Q0 46 -13 42Z" fill="#BCE1FF"/><ellipse cx="0" cy="38" rx="20" ry="7" fill="#00BFFF"/>`;
const tren=`<path d="M0 -26C60 -120 210 -190 420 -196H2360C2570 -190 2720 -120 2780 -26Q2776 -8 2750 -6H30Q4 -8 0 -26Z" fill="#fff"/><path d="M0 -26C10 -42 24 -58 42 -72H2738C2756 -58 2770 -42 2780 -26Q2776 -8 2750 -6H30Q4 -8 0 -26Z" fill="#BFE0FF"/><path d="M42 -72Q52 -80 62 -86H2718Q2728 -80 2738 -72Z" fill="#00BFFF"/><path d="M196 -138Q250 -168 330 -178V-140Z" fill="#07247C"/><path d="M2584 -138Q2530 -168 2450 -178V-140Z" fill="#07247C"/>${Array.from({length:34},(_,i)=>i%11==10?'':`<rect x="${430+i*56}" y="-160" width="36" height="36" rx="8" fill="#0A2F9E"/>`).join('')}<path d="M1020 -194V-8M1640 -194V-8" stroke="#8FC6FF" stroke-width="8"/>`;
const koi=(c,d)=>`<g class="r" style="animation:vj-koi 1.1s ease-in-out infinite"><path d="M-150 0C-110 -66 40 -72 130 -20L230 -76Q206 0 230 76L130 20C40 72 -110 66 -150 0Z" fill="${c}"/><path d="M-60 -52Q-30 0 -60 52M0 -56Q30 0 0 56M56 -44Q84 0 56 44" stroke="${d}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M130 -20L230 -76Q206 0 230 76L130 20Q146 0 130 -20Z" fill="${d}"/><circle cx="-104" cy="-14" r="17" fill="#fff"/><circle cx="-107" cy="-14" r="8" fill="#07247C"/><path d="M-20 -58Q20 -108 66 -96Q50 -70 56 -50Z" fill="${d}"/></g>`;
const doble=`<rect x="-250" y="-330" width="500" height="306" rx="34" fill="#E5261F"/><rect x="-250" y="-192" width="500" height="16" fill="#fff"/><rect x="-250" y="-60" width="500" height="36" rx="8" fill="#B0120F"/>${[0,1,2,3,4].map(i=>`<rect x="${-226+i*78}" y="-298" width="64" height="76" rx="9" fill="#D8F0FF"/>`).join('')}${[0,1,2,3].map(i=>`<rect x="${-226+i*78}" y="-156" width="64" height="76" rx="9" fill="#D8F0FF"/>`).join('')}<rect x="98" y="-156" width="58" height="130" rx="8" fill="#0A2F9E"/><path d="M172 -298H222Q236 -298 236 -284V-222H172ZM172 -156H236V-80H172Z" fill="#D8F0FF"/><circle cx="-150" cy="-22" r="42" fill="#07247C"/><circle cx="-150" cy="-22" r="18" fill="#CBE9FF"/><circle cx="160" cy="-22" r="42" fill="#07247C"/><circle cx="160" cy="-22" r="18" fill="#CBE9FF"/><circle cx="244" cy="-52" r="9" fill="#fff"/>`;
const noria=(r,c,d)=>`<g style="animation:vj-gira 26s linear infinite"><circle r="${r}" fill="none" stroke="${c}" stroke-width="13"/><circle r="${r-26}" fill="none" stroke="${c}" stroke-width="4"/>${Array.from({length:12},(_,i)=>`<path d="M0 0V${-r}" stroke="${c}" stroke-width="3" transform="rotate(${i*30})"/>`).join('')}${Array.from({length:24},(_,i)=>`<rect x="-13" y="${-r-34}" width="26" height="30" rx="12" fill="${i%2?'#fff':d}" transform="rotate(${i*15})"/>`).join('')}</g>`;
const vocho=(c,d)=>`<path d="M-196 -40C-206 -104 -150 -124 -112 -126C-88 -196 -34 -214 14 -212C76 -210 108 -178 128 -128C182 -122 206 -92 200 -38Z" fill="${c}"/><path d="M-196 -40C-198 -60 -192 -78 -182 -90H192Q204 -66 200 -38Z" fill="${d}"/><path d="M-86 -130C-68 -176 -40 -190 -4 -191V-130ZM14 -191C62 -188 84 -168 100 -130H14Z" fill="#EAF7FF"/><rect x="-30" y="-108" width="30" height="8" rx="4" fill="#07247C"/><circle cx="186" cy="-86" r="16" fill="#fff"/><path d="M-214 -34H-176M176 -34H220" stroke="#CBE9FF" stroke-width="13" stroke-linecap="round"/>${[-116,120].map(x=>`<path d="M${x-62} -34A62 62 0 0 1 ${x+62} -34Z" fill="${c}"/><circle cx="${x}" cy="-30" r="42" fill="#07247C"/><circle cx="${x}" cy="-30" r="20" fill="#fff"/>`).join('')}`;
const tranvia=`<path d="M10 -250L70 -372" stroke="#07247C" stroke-width="9"/><rect x="-226" y="-250" width="452" height="34" rx="14" fill="#0A3398"/><rect x="-214" y="-222" width="428" height="186" rx="16" fill="#fff"/><rect x="-214" y="-112" width="428" height="76" rx="10" fill="#00BFFF"/><rect x="-214" y="-118" width="428" height="10" fill="#0A3398"/>${[0,1,2,3].map(i=>`<rect x="${-128+i*66}" y="-200" width="54" height="72" rx="8" fill="#0F46C0"/><path d="M${-118+i*66} -140L${-92+i*66} -190" stroke="#8FDCFF" stroke-width="7" stroke-linecap="round"/>`).join('')}<rect x="-200" y="-200" width="50" height="158" rx="8" fill="#CBE9FF"/><rect x="150" y="-200" width="50" height="158" rx="8" fill="#CBE9FF"/><circle cx="0" cy="-74" r="29" fill="#fff"/><text x="0" y="-61" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="800" font-size="37" fill="#083FD0">28</text><rect x="-226" y="-40" width="452" height="20" rx="8" fill="#0A3398"/><circle cx="-100" cy="-14" r="26" fill="#07247C"/><circle cx="100" cy="-14" r="26" fill="#07247C"/><circle cx="220" cy="-86" r="13" fill="#fff"/>`;
const velero=`<path d="M-70 0H76L54 28H-50Z" fill="#fff"/><path d="M0 -8V-150" stroke="#0A3398" stroke-width="6"/><path d="M8 -146Q74 -90 68 -16H8Z" fill="#fff"/><path d="M-8 -130Q-52 -70 -54 -16H-8Z" fill="#00BFFF"/>`;
const chispa=(x,y,s,d,t)=>gr(x,y,`<path d="M0 -20L4 -4L20 0L4 4L0 20L-4 4L-20 0L-4 -4Z" fill="#fff" style="animation:vj-titila ${d}s ${t}s ease-in-out infinite"/>`,s);
const ACT={
 tokio:{0:()=>[[180,760,.8,0],[520,900,.95,.9],[330,1120,.7,1.7],[1230,760,.75,2.3]].map(([x,y,s,t],i)=>cohete(x,y,s,2.8,t,i%2?'#5FD3FF':'#8FDCFF')).join(''),
  1:()=>mv('-420px,0','1500px,0',42,nube(0,1720,1.3,'#8FC4FD'),en(.3,42))+mv('1500px,0','-420px,0',50,nube(0,1840,1,'#5C9DF8'),en(.35,50)),
  3:()=>mv('1750px,0','-420px,-260px',13,gr(0,1470,koi('#fff','#00BFFF'),1.05)+gr(330,1640,koi('#5FD3FF','#fff'),.72)+gr(520,1370,koi('#00BFFF','#EAF7FF'),.55),en(.3,13))+`<circle cx="830" cy="884" r="12" fill="#fff" style="animation:vj-par 1.1s infinite"/>`,
  5:()=>mv('1650px,0','-3300px,0',5.6,gr(0,2458,tren),en(-.06,5.6))},
 paris:{0:()=>[[320,820,.8,.2],[600,640,.7,1.3],[1150,720,.75,2.1]].map(([x,y,s,t],i)=>cohete(x,y,s,2.8,t,i%2?'#5FD3FF':'#8FDCFF')).join(''),
  1:()=>[[930,.62,.42,20,'#fff','#00BFFF'],[1190,.42,.3,26,'#8ABCFD','#fff'],[250,.5,.55,24,'#00BFFF','#fff']].map(([x,s,q,d,a,b])=>mv(`${x}px,2100px`,`${x+90}px,200px`,d,`<g class="r" style="animation:vj-bal 5s ease-in-out infinite">${gr(0,0,globo(a,b,'#07247C'),s)}</g>`,en(q,d))).join(''),
  3:()=>gr(697,860,[['-62deg','38deg',9],['118deg','218deg',9]].map(([a,b,d])=>`<g style="--a:${a};--b:${b};animation:vj-foco ${d}s ease-in-out infinite"><path d="M0 -8L1500 -150V150L0 8Z" fill="#BDE6FF" opacity=".28"/></g>`).join(''))+Array.from({length:46},()=>{const v=Math.random(),y=880+v*1360,w=8+Math.pow(v,2.4)*210,x=697+(v>.72?(Math.random()<.5?-1:1)*R(w*.55,w):R(-w,w));return chispa(x.toFixed(),y.toFixed(),R(.6,1.35).toFixed(2),R(.5,1.3).toFixed(2),(-R(0,2)).toFixed(2))}).join(''),
  5:()=>mv('-300px,0','1700px,0',13,gr(0,2478,barco,1.2),en(.1,13))+mv('1700px,0','-300px,0',22,gr(0,2440,`<g transform="scale(-1 1)">${barco}</g>`,.5),en(.4,22))},
 londres:{1:()=>mv('-420px,0','1500px,0',36,nube(0,900,1.4,'#fff'),en(.45,36))+mv('-420px,0','1500px,0',48,nube(0,1230,1,'#EAF7FF'),en(.2,48)),
  2:()=>gr(270,1590,noria(330,'#D2E9FE','#00BFFF')),
  3:()=>`<circle cx="890" cy="1359" r="50" fill="#fff"/><g fill="#0A2F9E"><g transform="translate(890 1359)"><g style="animation:vj-gira 4s linear infinite"><rect x="-4" y="-46" width="8" height="54" rx="4"/></g><g style="animation:vj-gira 48s linear infinite"><rect x="-5" y="-30" width="10" height="36" rx="5"/></g><circle r="7"/></g></g>`+mv('-420px,0','1800px,0',8.5,`<g style="animation:vj-sub .7s ease-in-out infinite">${gr(0,2268,doble,.86)}</g>`,en(.1,8.5)),
  5:()=>mv('1700px,0','-300px,0',15,gr(0,2530,`<g transform="scale(-1 1)">${barco}</g>`,1.05),en(.15,15))},
 madrid:{0:()=>gr(420,1100,`<g style="animation:vj-gira 40s linear infinite">${Array.from({length:12},(_,i)=>`<path d="M-26 -210L0 -1900H150L26 -210Z" fill="#fff" opacity=".13" transform="rotate(${i*30})"/>`).join('')}</g>`),
  1:()=>mv('-420px,0','1500px,0',38,nube(0,860,1.3,'#fff'),en(.6,38))+mv('-420px,0','1500px,0',48,nube(0,1330,1,'#EAF7FF'),en(.1,48)),
  2:()=>mv('-400px,160px','1700px,-260px',11,[[0,0,1.2],[-90,50,1],[-170,110,.9],[-60,-70,.95],[-150,-120,.8]].map(([x,y,s],i)=>pajaro(x,1080+y,s,'#0C4BB4',.42+i*.03)).join(''),en(.12,11)),
  4:()=>`<g fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-dasharray="26 34">${[[-300,-150,210],[-230,-110,160],[300,150,210],[230,110,160]].map(([a,b,h],i)=>`<path d="M${692+a} 2436Q${692+(a+b)/2} ${2436-h*2} ${692+b*.55} 2420" style="animation:vj-agua ${.5+i*.06}s linear infinite"/>`).join('')}</g>`,
  5:()=>mv('-450px,0','1850px,0',7,gr(0,2640,vocho('#fff','#CBE9FF'),1.05),en(.06,7))+mv('1750px,0','-300px,0',9,gr(0,2590,`<g transform="scale(-1 1)">${vespa}</g>`,1),en(.3,9))},
 cdmx:{1:()=>gr(353,1404,[0,1,2,3].map(k=>`<g style="animation:vj-humo 5s linear ${-k*1.25}s infinite"><circle r="44" fill="#fff"/><circle cx="46" cy="-18" r="32" fill="#EAF7FF"/><circle cx="-34" cy="-24" r="26" fill="#EAF7FF"/></g>`).join(''))+mv('-420px,0','1500px,0',44,nube(0,1120,1.1,'#fff'),en(.55,44)),
  3:()=>[[290,1,.3,17,'#fff','#00BFFF'],[1120,.6,.5,21,'#00BFFF','#fff'],[250,.55,.62,23,'#8ABCFD','#fff']].map(([x,s,q,d,a,b])=>mv(`${x}px,2150px`,`${x+80}px,100px`,d,`<g class="r" style="animation:vj-bal 5s ease-in-out infinite">${gr(0,0,globo(a,b,'#07247C'),s*.75)}</g>`,en(q,d))).join(''),
  5:()=>mv('-450px,0','1850px,0',7.5,gr(0,2500,vocho('#00BFFF','#fff'),1.15),en(.04,7.5))+mv('1900px,0','-450px,0',10,gr(0,2436,`<g transform="scale(-1 1)">${vocho('#fff','#CBE9FF')}</g>`,.8),en(.3,10))},
 lisboa:{1:()=>mv('-300px,0','1600px,0',26,gr(0,1950,velero),en(.25,26))+mv('1600px,0','-300px,0',34,gr(0,2010,velero,.8),en(.5,34))+mv('-420px,0','1500px,0',40,nube(0,960,1.2,'#fff'),en(.5,40)),
  2:()=>mv('1700px,-100px','-400px,60px',12,[[0,0,1.3],[110,70,1.05],[220,10,.9],[150,-80,.8]].map(([x,y,s],i)=>pajaro(x,1330+y,s,'#fff',.8+i*.07)).join(''),en(.2,12)),
  4:()=>mv('-450px,2744px','1850px,2215px',9,`<g transform="rotate(-13)">${tranvia}</g>`,en(.14,9))+mv('1850px,2215px','-450px,2744px',14,'',0)},
 nyc:{0:()=>[[250,560,.9,0],[1040,640,1.15,.7],[620,420,.8,1.3],[1180,960,.7,1.9],[420,840,.75,2.4],[880,360,1.1,3]].map(([x,y,s,t],i)=>cohete(x,y,s,2.6,1.6+t,i%2?'#5FD3FF':'#8FDCFF')).join(''),
  2:()=>[[350,650],[1104,850]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="10" fill="#fff" style="animation:vj-par 1.1s ${i*.4}s infinite"/>`).join(''),
  1:()=>[[330,'-34deg','-6deg',7],[1080,'32deg','4deg',8.5]].map(([x,a,b,d])=>gr(x,2250,`<g style="--a:${a};--b:${b};animation:vj-foco ${d}s ease-in-out infinite"><path d="M-10 0L-110 -1700H110L10 0Z" fill="#5FD3FF" opacity=".2"/></g>`)).join(''),
  4:()=>Array.from({length:12},(_,i)=>mv(i%2?'1500px,0':'-120px,0',i%2?'-120px,0':'1500px,0',R(4,6.5),`<rect x="0" y="${i%2?2204:2222}" width="46" height="13" rx="6" fill="${i%2?'#fff':'#5FD3FF'}"/><rect x="${i%2?46:-60}" y="${i%2?2208:2226}" width="60" height="5" fill="${i%2?'#fff':'#5FD3FF'}" opacity=".35"/>`,-i*.9)).join(''),
  5:()=>mv('-300px,0','1700px,0',13,gr(0,2352,barco,1.15),en(.1,13))+`<g opacity=".5">${mv('1700px,0','-300px,0',24,gr(0,2300,barco,.5),en(.4,24))}</g>`},
 italia:{0:()=>gr(880,1130,`<g style="animation:vj-gira 40s linear infinite">${Array.from({length:12},(_,i)=>`<path d="M-26 -210L0 -1900H150L26 -210Z" fill="#fff" opacity=".13" transform="rotate(${i*30})"/>`).join('')}</g>`),
  1:()=>mv('-420px,0','1500px,0',34,nube(0,900,1.5,'#fff'),-14)+mv('-420px,0','1500px,0',46,nube(0,1240,1.1,'#EAF7FF'),-34)+mv('-420px,0','1500px,0',28,nube(0,620,1.05,'#EAF7FF'),-4),
  2:()=>mv('-400px,160px','1700px,-260px',11,[[0,0,1.2],[-90,50,1],[-170,110,.9],[-60,-70,.95],[-150,-120,.8],[-250,-40,.75],[80,-50,.8]].map(([x,y,s],i)=>pajaro(x,1010+y,s,'#0C4BB4',.42+i*.03)).join(''),en(.12,11)),
  5:()=>mv('-300px,0','1750px,0',7.5,`<g style="animation:vj-sub .35s ease-in-out infinite;animation-duration:.5s"><g transform="translate(0 2372) scale(1.12)">${vespa}</g></g>`,en(.02,7.5))},
 japon:{0:()=>Array.from({length:13},(_,i)=>mv(`${40+i*108+R(-20,20)}px,${R(1950,2300)}px`,`${40+i*108+R(-110,110)}px,${R(-250,100)}px`,R(9,14),`<g class="r" style="animation:vj-bal ${R(2,3.4)}s infinite">${gr(0,0,farol,R(.55,1.2))}</g>`,-R(0,12))).join(''),
  2:()=>`<path d="M1440 1990L1010 1290" stroke="#0E4FC4" stroke-width="6"/>`+mv('1450px,2006px','1030px,1322px',9,gr(0,60,cabina('#0E4FC4','#0B3AA8'),.72),-3)+mv('1010px,1290px','1440px,1990px',9,gr(0,76,cabina('#fff','#0B3AA8'),.72),-5),
  3:()=>mv('1600px,60px','-300px,-420px',12,[[0,0,1.3],[120,70,1.05],[230,10,.9]].map(([x,y,s],i)=>pajaro(x,1500+y,s,'#fff',.8+i*.07)).join(''),en(.15,12))},
 chamonix:{1:()=>mv('-420px,0','1500px,0',40,nube(0,1180,1.3,'#fff'),-9)+mv('-420px,0','1500px,0',30,nube(0,760,.9,'#EAF7FF'),-20),
  2:()=>`<path d="M-60 1240L1460 1760" stroke="#0E3FA6" stroke-width="7"/>`+[0,-4,-8].map((t,i)=>mv('-60px,1240px','1460px,1760px',12,gr(0,80,cabina(i==1?'#fff':'#00BFFF','#0E3FA6'),1.05),t)).join('')+mv('1500px,500px','-300px,1000px',19,`<g class="r" style="animation:vj-bal 3.4s ease-in-out infinite"><path d="M-130 0Q0 -110 130 0Q66 -34 0 -30Q-66 -34 -130 0Z" fill="#fff"/><path d="M-44 -40Q0 -72 44 -40Q20 -34 0 -30Q-20 -34 -44 -40Z" fill="#00BFFF"/><path d="M-126 0L0 130L126 0M-40 -30L0 130L40 -30" stroke="#0E3FA6" stroke-width="3" fill="none"/><path d="M-12 128Q0 118 12 128L18 168L-14 172Z" fill="#0A3398"/><circle cx="0" cy="116" r="12" fill="#0A3398"/></g>`,en(.2,19)),
  3:()=>[[285,2030],[582,2066],[810,2160],[1190,1988],[1318,2070]].map(([x,y],i)=>gr(x,y,[0,1,2].map(k=>`<g style="animation:vj-humo 4.2s linear ${-k*1.4-i*.5}s infinite"><circle r="26" fill="#fff"/><circle cx="26" cy="-10" r="18" fill="#EAF7FF"/></g>`).join(''))).join(''),
  4:()=>mv('-200px,2360px','1650px,2560px',4.6,`<path d="M-420 -40Q-200 -52 -30 30" stroke="#A9D6FB" stroke-width="8" fill="none"/><g transform="rotate(12)"><path d="M-80 34H74Q92 34 96 20" stroke="#0A3398" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-20 28L18 2L-6 -34" stroke="#0A3398" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-8 -34L22 -84" stroke="#00BFFF" stroke-width="34" stroke-linecap="round"/><path d="M20 -78L56 -50L48 -36" stroke="#00BFFF" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 -40L-50 -10" stroke="#0A3398" stroke-width="5"/><circle cx="34" cy="-114" r="22" fill="#0A3398"/><path d="M34 -124H58V-110H36Z" fill="#fff"/><path d="M14 -92Q-40 -110 -74 -84Q-36 -88 10 -76Z" fill="#fff"/></g>`,en(-.12,4.6))},
 belgica:{2:()=>[[800,1.15,.34,16,'#fff','#00BFFF'],[180,.8,.16,20,'#8ABCFD','#fff'],[1290,.95,.08,17,'#00BFFF','#fff'],[620,.55,.5,26,'#fff','#5292F6']].map(([x,s,q,d,a,b])=>mv(`${x}px,2150px`,`${x+110}px,-100px`,d,`<g class="r" style="animation:vj-bal 5s ease-in-out infinite">${gr(0,0,globo(a,b,'#07247C'),s)}</g>`,en(q,d))).join(''),
  1:()=>[[1070,820],[860,945],[1280,945],[1070,1058],[860,1182],[1280,1182],[1070,1295]].map(([x,y],i)=>`<path d="M${x-20} ${y-52}l6 24 24 6-24 6-6 24-6-24-24-6 24-6z" fill="#fff" style="animation:vj-par 1.6s ${-i*.23}s infinite"/>`).join(''),
  3:()=>mv('-160px,0','1600px,0',8.5,gr(0,2368,bici('#00BFFF')),en(.05,8.5))+mv('1600px,0','-160px,0',10,gr(0,2374,`<g transform="scale(-1 1)">${bici('#fff')}</g>`),en(.1,10))+mv('-160px,0','1600px,0',9.5,gr(0,2370,bici('#8ABCFD')),en(-.18,9.5)),
  4:()=>mv('1750px,0','-350px,0',15,gr(0,2478,`<g transform="scale(-1 1)">${barco}</g>`,.95),en(.12,15))}};
const VEN={"nyc":{"2":["#1743B8",[[355,1943,13,20],[877,2009,14,20],[332,1375,12,20],[379,1613,13,20],[969,1515,14,20],[332,1650,13,20],[426,1943,13,20],[379,1243,12,20],[308,1650,13,20],[877,1784,14,20],[309,1474,12,20],[403,2053,13,20],[309,1342,12,20],[426,2127,13,20],[403,1650,13,20],[309,1375,12,20],[356,1276,12,20],[403,1474,12,20],[332,1243,12,20],[219,1944,14,20],[403,1723,13,20],[403,1507,12,20],[969,2054,14,20],[332,1870,13,20],[403,2017,13,20],[355,2053,13,20],[426,1723,13,20],[356,1507,12,20],[261,1650,13,20],[355,1613,13,20],[356,1243,12,20],[356,1309,12,20],[908,1874,14,20],[379,1309,12,20],[938,1560,14,20],[426,1797,13,20],[332,1474,12,20],[355,2127,13,20],[284,2053,13,20],[908,1560,14,20],[285,1309,12,20],[379,1375,12,20],[969,1919,14,20],[285,1507,12,20],[379,1507,12,20],[403,1907,13,20]]],"3":["#0E329C",[[1108,1664,15,21],[403,2036,15,21],[932,1994,15,21],[729,1810,13,22],[784,1810,13,22],[757,2108,13,22],[403,1902,15,21],[620,1627,13,20],[1162,1800,15,21],[1162,1846,15,21],[868,1854,15,21],[491,1857,15,21],[674,1735,13,22],[432,1902,15,21],[568,2067,15,21],[674,1773,13,22],[590,2071,13,22],[1080,2073,15,21],[1052,1846,15,21],[646,2108,13,22],[278,1947,15,21],[701,2071,13,22],[590,1959,13,22],[535,1773,13,22],[491,2036,15,21],[1108,1572,15,21],[727,1658,13,20],[1135,1936,15,21],[1052,1936,15,21],[998,2087,15,21],[1135,2073,15,21],[403,1812,15,21],[568,2111,15,21],[278,1760,15,21],[590,1922,13,22],[432,1632,15,21],[784,1884,13,22],[1108,2028,15,21],[620,1563,13,20],[374,1857,15,21],[812,1847,13,22],[278,1807,15,21],[403,1946,15,21],[618,1996,13,22],[700,1532,13,20],[900,2087,15,21]]]},"japon":{"2":["#2B78E0",[[582,1772,13,18],[503,1878,13,18],[627,1893,13,18],[446,1917,13,18],[503,1993,13,18],[627,1973,13,18],[446,1840,13,18],[446,1649,13,18],[605,1732,13,18],[474,1878,13,18],[605,1933,13,18],[531,1725,13,18],[605,1853,13,18],[446,1802,13,18],[503,1840,13,18],[474,1764,13,18],[503,1610,13,18],[474,2032,13,18],[503,1687,13,18],[474,1610,13,18],[474,1649,13,18],[474,1840,13,18],[446,1725,13,18],[531,1993,13,18],[560,1973,13,18],[582,1732,13,18],[627,2054,13,18],[474,1955,13,18],[605,1772,13,18],[531,1955,13,18],[446,1955,13,18],[446,1687,13,18],[582,1973,13,18],[446,1610,13,18],[560,2054,13,18],[531,1764,13,18],[446,2032,13,18],[582,2054,13,18],[446,1993,13,18],[474,1725,13,18],[582,1893,13,18],[503,1764,13,18],[560,2014,13,18],[627,1732,13,18],[474,1687,13,18],[582,1853,13,18]]]}};
const VEN2={"tokio":{"2":[],"3":[[556,2053,16,23,"#0b319a"],[401,2113,17,24,"#0f3db2"],[253,1971,17,23,"#0f3db2"],[187,2146,17,23,"#0f3db2"],[522,2095,16,23,"#0f3db2"],[187,2058,17,23,"#0f3db2"],[1054,2014,16,24,"#0f3db2"],[372,2250,17,23,"#0f3db2"],[220,2146,17,23,"#0f3db2"],[187,1839,17,23,"#0f3db2"],[372,2204,17,24,"#0f3db2"],[187,1927,17,23,"#0f3db2"],[253,2102,17,23,"#0f3db2"],[125,2037,16,23,"#0b319a"],[220,2058,17,23,"#0f3db2"],[1054,2146,16,23,"#0f3db2"],[1205,2129,16,24,"#0f3db2"],[372,1977,17,23,"#0f3db2"],[253,2146,17,23,"#0f3db2"],[1054,2234,16,23,"#0f3db2"],[522,2220,16,23,"#0f3db2"],[1205,1677,16,23,"#0f3db2"],[187,2190,17,23,"#0f3db2"],[343,2068,17,23,"#0f3db2"],[1205,1767,16,24,"#0f3db2"],[1141,2014,16,24,"#0f3db2"],[125,1860,16,24,"#0b319a"],[1083,2058,16,23,"#0f3db2"],[372,2068,17,23,"#0f3db2"],[1205,1903,16,23,"#0f3db2"],[286,2190,17,23,"#0b319a"],[1266,2129,17,24,"#0f3db2"],[343,2204,17,24,"#0f3db2"],[343,2022,17,24,"#0f3db2"],[1141,2058,16,23,"#0f3db2"],[1266,2220,17,23,"#0f3db2"],[488,2095,16,23,"#0f3db2"],[1236,1722,16,23,"#0f3db2"],[1112,1795,16,23,"#0f3db2"],[286,1795,17,23,"#0b319a"],[1170,2146,16,23,"#0b319a"],[522,2262,16,23,"#0f3db2"],[220,2014,17,24,"#0f3db2"],[401,2159,17,23,"#0f3db2"],[125,2169,16,23,"#0b319a"],[1054,1839,16,23,"#0f3db2"]]},"paris":{"2":[[364,1755,23,54,"#0a2c93"],[222,1755,23,54,"#123fb6"],[269,1755,23,54,"#123fb6"],[146,1665,28,54,"#0a2c93"],[1182,1725,25,54,"#0a2c93"],[1032,1725,25,54,"#123fb6"],[1132,1725,25,54,"#123fb6"]]},"londres":{"3":[[154,2045,30,74,"#1450cc"],[1251,2056,20,36,"#1a5ad8"],[546,1945,30,74,"#1450cc"],[210,2045,30,74,"#1450cc"],[602,2145,30,74,"#1450cc"],[490,2145,30,74,"#1450cc"],[881,1182,18,74,"#0f41b0"],[714,2146,30,73,"#0f41b0"],[907,1181,19,75,"#0f41b0"],[1251,2168,20,36,"#1a5ad8"],[714,2046,30,73,"#0f41b0"],[266,2145,30,74,"#1450cc"],[546,2145,30,74,"#1450cc"],[490,2045,30,74,"#1450cc"],[322,2045,30,74,"#1450cc"],[490,1945,30,74,"#1450cc"]]},"cdmx":{"2":[[160,2194,16,23,"#2a78e0"],[132,1922,17,24,"#2a78e0"],[176,1621,15,23,"#2a78e0"],[271,1883,17,24,"#1f69d2"],[176,1515,15,24,"#2a78e0"],[132,1805,17,24,"#2a78e0"],[244,2116,16,23,"#1f69d2"],[160,2077,17,24,"#2a78e0"],[150,1515,15,24,"#2a78e0"],[271,1961,17,23,"#1f69d2"],[238,1342,14,24,"#1f69d2"],[215,1922,17,24,"#2a78e0"],[229,1445,15,23,"#2a78e0"],[229,1480,15,23,"#2a78e0"],[215,1883,17,24,"#2a78e0"],[244,1922,16,23,"#1f69d2"],[188,2232,17,24,"#2a78e0"],[132,2038,17,24,"#2a78e0"],[160,1922,17,24,"#2a78e0"],[188,1961,16,23,"#2a78e0"],[191,1273,15,24,"#2a78e0"],[229,1656,15,23,"#2a78e0"],[191,1342,15,24,"#2a78e0"],[188,1883,16,24,"#2a78e0"],[132,1728,17,24,"#2a78e0"],[243,2000,17,23,"#1f69d2"],[216,1728,16,24,"#2a78e0"],[244,1845,16,23,"#1f69d2"],[255,1656,15,23,"#1f69d2"],[160,2116,17,24,"#2a78e0"]]},"lisboa":{"3":[]}};
const SOL={tokio:[1010,1130],paris:[960,1180],londres:[690,1230],madrid:[420,1100],cdmx:[1010,1090],lisboa:[380,1160],nyc:[560,1090],italia:[880,1130],japon:[640,1250],chamonix:[1000,960],belgica:[470,1130]},MECE={italia:[4],japon:[5],chamonix:[4]};
const extra=(k,i)=>(i==0?`<g fill="none" stroke="#fff">${[0,1,2].map(j=>`<circle cx="${SOL[k][0]}" cy="${SOL[k][1]}" r="170" class="r" style="animation:vj-onda 4.8s ${-j*1.6}s linear infinite"/>`).join('')}</g>`:'')+(VEN[k]?.[i]?VEN[k][i][1].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${VEN[k][i][0]}" style="animation:vj-luz ${R(1.6,4.5).toFixed(1)}s steps(1) ${-R(0,5).toFixed(1)}s infinite"/>`).join(''):'')+(VEN2[k]?.[i]||[]).map(([x,y,w,h,c])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" style="animation:vj-luz ${R(1.6,4.5).toFixed(1)}s steps(1) ${-R(0,5).toFixed(1)}s infinite"/>`).join('')+(D[k].agua&&i==5||k=='belgica'&&i==4?Array.from({length:26},(_,j)=>{const x=R(0,1300),y=k=='belgica'?R(2450,2640):k=='nyc'?R(2285,2550):R(2490,2680);return `<rect x="${x.toFixed()}" y="${y.toFixed()}" width="${R(40,130).toFixed()}" height="7" rx="3" fill="${j%3?'#8FDCFF':'#fff'}" class="r" style="animation:vj-brilla ${R(1.4,3).toFixed(1)}s ease-in-out ${-R(0,3).toFixed(1)}s infinite"/>`}).join(''):'');
const PETALO=['<path d="M9 0C15 3 17 9 9 18 1 9 3 3 9 0z" fill="#fff"/>',26];
const CAE={tokio:PETALO,japon:['<path d="M9 0C15 3 17 9 9 18 1 9 3 3 9 0z" fill="#fff"/>',26],chamonix:['<circle cx="9" cy="9" r="6" fill="#fff"/>',34]};

/* ---------- pantalla ---------- */
let vj,col,W,H,V,cv,cx2,dest=null,corre=0,t0=0,actx=null,gan=null,buf={},mudo=false,voz='m',tierra=0,capas=[],listo=null;
const ALTAVOZ=o=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M3 9.5v5h3.8L11 18.5v-13L6.8 9.5H3z"/>${o?'<path d="M15 8.5a5 5 0 0 1 0 7M17.6 6a8.6 8.6 0 0 1 0 12" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>':'<path d="M15 9.5l5 5m0-5l-5 5" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'}</svg>`;
let deLiga=false,vuelos=0;
function elige(){const k=pide?existe(pide):null;deLiga=!!k;pide='';dest=k||azar(KS.filter(x=>x!==dest));listo=carga(dest)}
const TRAE={};
function carga(k){return TRAE[k]??=Promise.all([...D[k].z.keys(),D[k].z.length].map(i=>{const m=new Image;m.src=`${RUTA}${k}-${i}.webp`;return m.decode().catch(()=>{}).then(()=>m)}))}
const crudo={};const oye=n=>crudo[n]??=fetch(RUTA+n+'.mp3').then(r=>r.arrayBuffer()).catch(()=>null);
function abre(){
  if(vj)return;
  if(pide&&!existe(pide)){pide='';return}                       // ciudad sin animación: menú normal
  if(quieto){if(pide)avisa(existe(pide));pide='';return}        // sin movimiento: directo al menú, con su bebida
  elige();libreto();['ding','motor',...guion.map(g=>'c-'+g[1])].forEach(oye);
  document.documentElement.classList.add('vj-fijo');
  vj=document.createElement('div');vj.id='vj';vj.setAttribute('role','dialog');vj.setAttribute('aria-label','Despegue Akymbo');
  vj.innerHTML=`<div class="col"><div class="esc"></div><canvas aria-hidden="true"></canvas><div class="per"></div><div class="muro"></div><div class="frente"></div><div class="deg"></div><h2 class="nom mg"></h2><p class="fin mg" aria-live="polite"></p>
  <div class="txt hola${deLiga?' liga':''}"><h1 class="mg"${deLiga?` style="font-size:calc(var(--w)*${Math.min(.07,1.12/(11+D[dest].n.length)).toFixed(3)})"`:''}>${deLiga?'Tu vuelo a '+D[dest].n:'Listos para despegar'}</h1><p>${deLiga?PASE[dest]?`Vuelo ${PASE[dest][0]}, puerta ${PASE[dest][1]}<br>Salida ${PASE[dest][2]}`:'Listos para despegar':'El destino es sorpresa'}</p></div><p class="txt avi mg fuera" aria-live="polite"></p>
  <button class="oir fuera">Toca para escuchar al capitán</button>
  <div class="arr"><button class="son" aria-label="Silenciar">${ALTAVOZ(1)}</button><button class="sal">Ir al menú</button></div></div>`;
  document.documentElement.append(vj);col=$('.col',vj);cv=$('canvas',vj);cx2=cv.getContext('2d');mide();addEventListener('resize',mide);
  $('.sal',vj).onclick=()=>cierra(true);
  $('.son',vj).onclick=e=>{mudo=!mudo;if(gan)gan.gain.value=mudo?0:1;e.currentTarget.innerHTML=ALTAVOZ(!mudo);e.currentTarget.setAttribute('aria-label',mudo?'Activar sonido':'Silenciar')};
  corre=requestAnimationFrame(cuadro);
  try{actx=new(window.AudioContext||window.webkitAudioContext)();gan=actx.createGain();gan.gain.value=mudo?0:1;gan.connect(actx.destination)}catch{}
  vj.addEventListener('pointerup',prende);const yo=vj;
  Promise.all([new Promise(r=>setTimeout(r,deLiga?2000:1100)),Promise.race([listo,new Promise(r=>setTimeout(r,3500))])]).then(()=>{if(vj===yo)despega()});
}
function mide(){
  if(!vj)return;W=col.clientWidth;H=col.clientHeight;const w=Math.min(W*.66,H*(H<720?.31:.335)),h=w*1.42,x=(W-w)/2,Q=H*(H<720?.37:.405),y=Q-h/2;V={w,h,x,y,cx:W/2,cy:Q};vj.style.setProperty('--w',W+'px');vj.style.setProperty('--h',H+'px');
  const d=Math.min(2,devicePixelRatio||1);cv.width=(w+8)*d;cv.height=(h+8)*d;Object.assign(cv.style,{left:x-4+'px',top:y-4+'px',width:w+8+'px',height:h+8+'px'});cx2.setTransform(d,0,0,d,4*d,4*d);
  Object.assign($('.per',vj).style,{left:x-4+'px',top:y-4+'px',width:w+8+'px',height:h+8+'px'});
  const rr=(m,q=1)=>{const a=x-m,b=y-m,ww=w+2*m,hh=h+2*m,r=ww*.45;return `M${a+r} ${b}h${ww-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${hh-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${2*r-ww}a${r} ${r} 0 0 1 ${-r} ${-r}v${2*r-hh}a${r} ${r} 0 0 1 ${r} ${-r}z`};
  const an=(m,c)=>`<path fill-rule="evenodd" fill="${c}" d="${rr(m)}${rr(0)}"/>`,vec=s=>`<g transform="translate(${s*w*1.62} 0)"><path d="${rr(w*.17)}" fill="#0736B4"/><path d="${rr(w*.13)}" fill="#fff"/><path d="${rr(0)}" fill="#CBE9FF"/></g>`;
  $('.muro',vj).innerHTML=`<svg viewBox="0 0 ${W} ${H}"><path fill-rule="evenodd" fill="#083FD0" d="M${-W} ${-H*.5}h${W*3}v${H*2}h${-W*3}z${rr(-1)}"/><path fill="#0E4CE0" fill-rule="evenodd" d="M${-W} ${y-w*.34}h${W*3}v${h+w*.68}h${-W*3}z${rr(-1)}"/><path fill="#2F6FF0" d="M${-W} ${y-w*.34}h${W*3}v5h${-W*3}zM${-W} ${y+h+w*.34}h${W*3}v5h${-W*3}z"/>${vec(-1)}${vec(1)}${an(w*.17,'#0736B4')}${an(w*.13,'#fff')}${an(w*.055,'#CBE9FF')}<path d="M${x+w*.02} ${y+h*.34}V${y+h*.45}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".0"/></svg>`;
  $('.muro',vj).style.transformOrigin=`${V.cx}px ${V.cy}px`;
  const b=y+h+w*.34;$('.hola',vj).style.top=b+14+'px';$('.avi',vj).style.top=b+24+'px';$('.nom',vj).style.bottom=H*.105+'px';
}

/* ---------- sonido ---------- */
async function suena(n,en,vol=1){try{const a=await oye(n);if(!a||!actx)return;buf[n]??=await actx.decodeAudioData(a.slice(0));if(!vj)return;const s=actx.createBufferSource(),g=actx.createGain();s.buffer=buf[n];g.gain.value=vol;s.connect(g).connect(gan);const falta=en-(performance.now()-t0)/1000;s.start(actx.currentTime+Math.max(0,falta),Math.max(0,-falta))}catch{}}
/* El vuelo sale solo. Si el teléfono no deja sonar sin un toque, el primer toque en cualquier parte prende al piloto. */
let sonando=false;
function prende(){
  if(!vj||!actx||sonando||tierra)return;
  const va=()=>{if(!vj||!t0||sonando||tierra||actx.state!=='running')return;sonando=true;$('.oir',vj).classList.add('fuera');const r=(performance.now()-t0)/1000;
    suena('motor',0,.3);if(r<.6)suena('ding',.05,.5);
    for(const[s,n]of guion)if(r<s+VOZ[n][0]-.6)suena('c-'+n,s,1)};
  actx.state==='running'?va():actx.resume().then(va).catch(()=>{});
}
/* ---------- libreto: cada frase arranca cuando acaba la anterior y el vuelo se acomoda a la voz ---------- */
let guion=[],mapa=[];
function libreto(){
  guion=[];let r=.55;const di=n=>{guion.push([r,n]);r+=VOZ[n][0]+.06};
  if(!vuelos++){di('hola')}
  const a=r;di('trip');const b=r,c=b;di(dest);LLEGA=r+1.05;r=LLEGA+.15;di(dest+'-llega');
  mapa=[[0,0],[a,a<1?.6:2.2],[b-.35,4.55],[c+.5,5.7],[LLEGA-1.1,8.3],[LLEGA,9.4]];
}
const vuelo=r=>{for(let i=1;i<mapa.length;i++)if(r<mapa[i][0]){const[a,x]=mapa[i-1],[b,y]=mapa[i];return x+(y-x)*(r-a)/(b-a)}return 9.4+r-LLEGA};
const palabras=n=>VOZ[n][1].map(([p,s])=>`<b style="--e:${s}s">${p}</b>`).join(' ');
/* ---------- vuelo ---------- */
let linea=-1;
function despega(){
  if(!vj||tierra||t0)return;
  t0=performance.now();linea=-1;$('.hola',vj).classList.add('fuera');
  prende();setTimeout(()=>{if(vj&&!sonando&&!mudo)$('.oir',vj).classList.remove('fuera')},700);
  try{navigator.vibrate?.(30)}catch{}
  listo.then(monta);
}
function monta(im){
  if(!vj)return;const z=D[dest].z,A=ACT[dest],e=$('.esc',vj);
  e.innerHTML='';capas=im.map((m,i)=>{const c=document.createElement('div');c.className='cap';c.append(m);const mas=i<im.length-1?extra(dest,i)+(A[i]?A[i]():''):'';if(mas)c.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 1400 2800" aria-hidden="true">${mas}</svg>`);e.append(c);const q=i<z.length?z[i]:-1;c.style.transformOrigin=q<0?'50% 60%':`50% ${q>.45?100:lerp(53,100,q/.45)}%`;return{c,z:q}});
  const k=CAE[dest];$('.frente',vj).innerHTML=k?Array.from({length:k[1]},(_,i)=>`<svg viewBox="0 0 18 18" style="position:absolute;top:0;left:${R(-8,100)}%;width:${R(8,i%5?20:34)}px;--x:${R(-40,130)}px;--r:${R(-500,500)}deg;animation:vj-cae ${R(3.2,7)}s linear ${-R(0,7)}s infinite">${k[0]}</svg>`).join(''):'';
  $('.frente',vj).style.opacity=0;const n=$('.nom',vj);n.style.setProperty('--f',Math.min(.155,.98/D[dest].n.length).toFixed(3));n.innerHTML=[...D[dest].n].map((l,i)=>`<span style="--d:${i*.045}s">${l===' '?'&nbsp;':l}</span>`).join('');n.setAttribute('aria-label',D[dest].n);
}
const ZOOM=8.3,ATERRIZA=9.4,FIN=14.7;
function escena(F){
  if(!capas.length)return;const e=$('.esc',vj);e.style.visibility=F>6.9?'visible':'hidden';if(F<6.9)return;
  const alto=W*2.8,base=-Math.max(0,W*2.2-H)*.75,a=io(P(F,ZOOM,ATERRIZA+.5)),q=.55*sale(P(F,ZOOM-.4,ATERRIZA+1.2))+.45*P(F,ZOOM,FIN+1),vai=Math.sin((F-8)/1.55);
  const foco=H-base-(2800-1640)/1000*W;                    // altura del centro de la ciudad en pantalla
  e.style.transform=`translateY(${((V.cy-foco)*(1-a)).toFixed(1)}px) rotate(${(Math.sin((F-8)/1.9)*.9*a).toFixed(3)}deg) scale(${1+.035*a})`;
  for(const{c,z}of capas){c.style.bottom=base+'px';
    if(z<0){const p=P(F,ZOOM-.2,ATERRIZA+1.5),s=1.32*Math.exp(1.25*p*p);c.style.transform=`scale(${s.toFixed(4)})`;c.style.visibility=p>=1||s>3.6?'hidden':'';continue}
    const s=lerp(z?.74+z*.08:1,z?1+z*.17:1.06,q),i=capas.findIndex(x=>x.c===c),u=P(F,7.45+i*.2,8.55+i*.2),sb=z?1+2.4*Math.pow(u-1,3)+1.4*Math.pow(u-1,2):1,m=MECE[dest]?.includes(i)?Math.sin(F*1.9)*1.1:0;
    c.style.transform=`translate3d(${(vai*W*(.012+z*.11)*a).toFixed(2)}px,${((1-q)*z*W*.03+(1-sb)*W*(.5+z*.7)).toFixed(1)}px,0) scale(${s.toFixed(4)}) skewX(${m.toFixed(2)}deg)`}
}
/* vista por la ventanilla, todo plano */
const S=[];for(let i=0;i<46;i++)S.push([Math.random(),Math.random(),Math.random()]);
function bolas(g,y,r,des,c,n=9){g.fillStyle=c;const p=r*1.25,o=((des%p)+p)%p;g.beginPath();for(let i=-2;i<n+3;i++){const k=Math.floor(des/p)+i,q=.8+.42*Math.abs(Math.sin(k*12.9898)*43758.5453%1);g.moveTo(i*p-o+r*q,y);g.arc(i*p-o,y,r*q,0,7)}g.fill();g.fillRect(-V.w,y,V.w*3,V.h*2)}
function vista(F){
  const g=cx2,{w,h}=V;g.clearRect(-6,-6,w+12,h+12);if(F>8.15)return;
  const vel=Math.pow(P(F,2.2,5),2),sube=io(P(F,4.55,6.2)),arriba=P(F,5.75,6.1),des=F<2.2?F*8:0;vista.d=(vista.d||0)+(8+vel*2600)*Math.min(.05,F-(vista.f??F));vista.f=F;const d=vista.d;
  g.save();if(F>2.8&&F<5)g.translate(0,Math.sin(F*70)*1.1*vel);
  g.save();g.translate(w/2,h/2);g.rotate(.13*Math.sin(Math.PI*P(F,4.5,6.6)));g.translate(-w/2,-h/2);
  const hor=h*(.6+.85*sube),sy=lerp(h*.42,h*.38,arriba);
  g.fillStyle='#1E7FF2';g.fillRect(-w,-h,w*3,h*4);
  for(const[r,c]of[[1.15,'#3B93F6'],[.84,'#62ABF9'],[.58,'#92C8FC'],[.36,'#C4E4FE'],[.19,'#fff']]){g.fillStyle=c;g.beginPath();g.arc(w*.64,sy,w*r,0,7);g.fill()}
  if(arriba<1){ // aeropuerto
    const par=(k,p)=>{const o=(d*k)%p;return -((o+p)%p)};
    g.fillStyle='#3F8EF0';g.beginPath();g.moveTo(-w,hor+2);for(let i=-2;i<16;i++){const x=i*w*.3+par(.02,w*.6);g.quadraticCurveTo(x+w*.15,hor-h*(.07+.05*(i&1)),x+w*.3,hor)}g.lineTo(w*4,hor+2);g.fill();
    for(let i=-1;i<4;i++){const x=i*w*.95+par(.14,w*.95);g.fillStyle='#0E4CD6';g.fillRect(x,hor-h*.085,w*.6,h*.1);g.fillStyle='#0A3BB0';g.fillRect(x,hor-h*.1,w*.62,h*.018);g.fillStyle='#CFF1FF';for(let j=0;j<9;j++)g.fillRect(x+w*(.03+j*.063),hor-h*.06,w*.042,h*.032);
      g.fillStyle='#0E4CD6';g.fillRect(x+w*.71,hor-h*.2,w*.035,h*.21);g.fillStyle='#0A3BB0';g.fillRect(x+w*.665,hor-h*.245,w*.125,h*.05);g.fillStyle='#CFF1FF';g.fillRect(x+w*.677,hor-h*.236,w*.1,h*.022)}
    g.fillStyle='#1454DC';g.fillRect(-w,hor,w*3,h*3);g.fillStyle='#0B3DB6';g.fillRect(-w,hor+h*.1,w*3,h*3);g.fillStyle='#08309A';g.fillRect(-w,hor+h*.155,w*3,h*.3);g.fillStyle='#fff';g.fillRect(-w,hor+h*.155,w*3,3);
    const tr=Math.min(1,vel*1.4);for(const[y,p,a,k,c]of[[.115,.26,.02,.5,'#8FDCFF'],[.2,.62,.3,1,'#fff'],[.32,.4,.03,1.5,'#00BFFF']]){const pp=w*p,o=par(k,pp);g.fillStyle=c;for(let x=o-pp;x<w*2;x+=pp)g.fillRect(x-w,hor+h*y,w*a+tr*pp*.55*(a<.1?1:.4),a<.1?4:7),g.fillRect(x,hor+h*y,w*a+tr*pp*.55*(a<.1?1:.4),a<.1?4:7)}
  }
  if(arriba>0){const b=P(F,7,7.75),y=h*(.74-1.35*b*b)+h*.5*(1-sale(arriba));bolas(g,y,w*.2,F*70,'#A9D6FC');bolas(g,y+h*.1,w*.25,F*130+90,'#D8EFFF');bolas(g,y+h*.23,w*.3,F*230+30,'#fff')}
  g.restore();
  // nubes que cruzan
  for(let i=0;i<S.length;i++){const[a,b,c]=S[i],t=5+a*1.15,k=P(F,t,t+.62);if(k<=0||k>=1)continue;const x=lerp(w*1.7,-w*.9,k),y=h*(b*1.1),r=w*(.16+c*.2);g.fillStyle=c>.6?'#fff':c>.3?'#EAF7FF':'#CBE9FF';g.beginPath();g.arc(x,y,r,0,7);g.arc(x+r*1.1,y+r*.2,r*.8,0,7);g.arc(x-r*1.1,y+r*.25,r*.7,0,7);g.fill();g.beginPath();g.roundRect?g.roundRect(x-r*1.8,y+r*.2,r*3.7,r*.78,r*.39):g.rect(x-r*1.6,y+r*.3,r*3.3,r*.62);g.fill()}
  // el banco blanco se abre y deja ver la ciudad
  if(F>7.45){const k=io(P(F,7.45,8.15));g.save();g.globalCompositeOperation='destination-out';const y=h*1.25-h*1.75*k;bolas(g,y,w*.3,F*160,'#000');g.fillRect(-w,y,w*3,h*4);g.restore()}
  // ala
  const m=Math.sin(F*2.1)*2+Math.sin(F*70)*vel*(F<5?1:0),baja=io(P(F,7.7,8.2)),o=[baja*-w*.8,m+baja*h*.6];g.translate(o[0],o[1]);
  g.fillStyle='#0A3BB0';g.beginPath();g.ellipse(w*.27,h*.85,w*.17,h*.042,-.2,0,7);g.fill();g.fillStyle='#CBE9FF';g.beginPath();g.ellipse(w*.115,h*.872,w*.03,h*.04,-.2,0,7);g.fill();
  const pl=(c,p)=>{g.fillStyle=c;g.beginPath();p.forEach(([a,b],i)=>g[i?'lineTo':'moveTo'](a*w,b*h));g.fill()};
  pl('#A9D6FC',[[-.1,.98],[.84,.63],[.9,.655],[.3,1.08],[-.1,1.12]]);pl('#fff',[[-.1,.84],[.82,.612],[.87,.625],[.1,.96],[-.1,1]]);pl('#CBE9FF',[[.36,.775],[.6,.7],[.62,.712],[.39,.79]]);
  g.fillStyle='#00BFFF';g.beginPath();g.moveTo(w*.82,h*.612);g.quadraticCurveTo(w*.92,h*.585,w*.935,h*.47);g.lineTo(w*.985,h*.468);g.quadraticCurveTo(w*.985,h*.61,w*.9,h*.655);g.fill();
  if(F%1.2<.14){g.fillStyle='#fff';g.beginPath();g.arc(w*.96,h*.468,5,0,7);g.fill()}
  g.restore();
}
function cuadro(now){
  if(!vj)return;corre=requestAnimationFrame(cuadro);const r=t0?Math.max(0,(now-t0)/1000):0,F=t0?vuelo(r):0,per=$('.per',vj);
  per.style.transform=`translateY(${-102*io(P(r,.2,1.2))-(t0?0:Math.max(0,Math.sin(now/900))*3)}%)`;
  if(!t0)return vista(0.001);
  const g=guion.findLastIndex(q=>r>=q[0]);if(g!==linea&&g>=0){linea=g;const ult=g===guion.length-1,a=$(ult?'.fin':'.avi',vj);a.innerHTML=palabras(guion[g][1]);a.classList.add('dice');if(!ult)a.classList.remove('fuera')}
  if(F>ZOOM-.1&&!capas.length){t0+=16;return vista(7.4)}        // espera la ciudad si la red va lenta
  if(F<ATERRIZA)vista(F);escena(F);
  const tb=(P(F,2.6,4.6)*(1-P(F,5.2,6.4)))*1.6;$('.muro',vj).style.translate=F<ZOOM?`${(Math.sin(F*61)*tb).toFixed(2)}px ${(Math.cos(F*73)*tb).toFixed(2)}px`:'';
  const z=P(F,ZOOM,ATERRIZA),m=$('.muro',vj);if(z>0){$('.avi',vj).classList.add('fuera');cv.style.visibility='hidden';per.style.visibility='hidden';m.style.transform=`scale(${(1+7*z*z*z).toFixed(3)})`;m.style.visibility=z>=1?'hidden':''}
  $('.frente',vj).style.opacity=P(F,ATERRIZA-.5,ATERRIZA+.5);if(F>ATERRIZA-.1)$('.deg',vj).classList.add('on');if(F>ATERRIZA+.6)$('.nom',vj).classList.add('on');
  if(F>FIN)cierra(false);
}
/* ---------- aterrizaje en el menú: un avión se lleva la escena ---------- */
const avisa=k=>{window.AKX_DESTINO=k;dispatchEvent(new CustomEvent('akymbo:destino',{detail:k}))};
function cierra(rapido){
  if(!vj||tierra)return;tierra=1;avisa(dest);document.documentElement.classList.remove('vj-fijo');scrollTo(0,0);
  if(gan){const t=actx.currentTime;gan.gain.setValueAtTime(gan.gain.value,t);gan.gain.linearRampToValueAtTime(0,t+(rapido?.25:1.1))}
  const v=vj,acaba=()=>{cancelAnimationFrame(corre);v.remove();a?.remove();vj=null;t0=0;tierra=0;capas=[];linea=-1;vista.d=0;vista.f=undefined;removeEventListener('resize',mide);try{actx?.close()}catch{}actx=gan=null;buf={};sonando=false};let a=null;
  if(quieto){acaba();return}
  a=document.createElement('div');a.id='vj-av';const X=innerWidth,Y=innerHeight,L=Math.min(X,440)*1.25;
  a.innerHTML=`<i style="width:${L*.34}px;background:#fff"></i><i style="width:${L*.12}px;background:#00BFFF"></i><svg width="${L}" height="${L*.62}" viewBox="0 0 400 248"><path d="M150 96L60 6H98L236 92Z" fill="#CBE9FF"/><path d="M28 60H58L96 104L70 118Z" fill="#00BFFF"/><path d="M52 100Q210 70 330 92Q392 104 394 124Q392 144 330 150Q180 164 84 140Q50 128 52 100Z" fill="#fff"/><path d="M60 126Q210 152 393 126Q390 144 330 150Q180 164 84 140Q64 134 60 126Z" fill="#CBE9FF"/><path d="M350 104Q376 108 384 118H352Z" fill="#083FD0"/>${Array.from({length:9},(_,i)=>`<circle cx="${136+i*22}" cy="112" r="6" fill="#083FD0"/>`).join('')}<path d="M206 128L92 240H140L278 132Z" fill="#fff"/><path d="M206 128L92 240H112L238 130Z" fill="#CBE9FF"/><ellipse cx="190" cy="176" rx="28" ry="13" fill="#00BFFF"/></svg>`;
  document.documentElement.append(a);const[b1,b2,av]=a.children,ini=performance.now(),D2=rapido?650:1150,inc=Y*.22;
  const paso=n=>{const p=clamp((n-ini)/D2),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2,x=lerp(-L*1.1,X+L*1.2,e);
    v.style.clipPath=`polygon(${x+inc}px 0,${X+inc*9}px 0,${X+inc*9}px ${Y}px,${x-inc}px ${Y}px)`;const sk=-Math.atan(2*inc/Y)*180/Math.PI;
    b1.style.transform=`translateX(${x-L*.34+2}px) skewX(${sk}deg)`;b2.style.transform=`translateX(${x-L*.46+3}px) skewX(${sk}deg)`;av.style.transform=`translate(${x-L*.42}px,${lerp(Y*.62,Y*.2,e)}px) rotate(-13deg)`;
    p<1?requestAnimationFrame(paso):acaba()};requestAnimationFrame(paso);
}
window.AkymboViaje={volar:abre};abre();
})();
