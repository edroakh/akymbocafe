/* Akymbo: una historia de seis segundos y al menú.
   ?ciudad=tokio elige la historia. Si la ciudad todavía no tiene, se abre el menú normal. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const PASE={tokio:['AK 81','M7','16:20'],paris:['AK 33','C4','08:30']};
const CONBEBIDA=['tokio','paris','londres','italia','madrid','cdmx','lisboa','nyc','japon','chamonix','belgica'];
const ALIAS={tokyo:'tokio',roma:'italia',seul:'japon',nuevayork:'nyc',newyork:'nyc',mexico:'cdmx',ciudaddemexico:'cdmx',brujas:'belgica',bruselas:'belgica',london:'londres',lisbon:'lisboa'};
const lim=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),P=(t,a,b)=>lim((t-a)/(b-a)),mez=(a,b,k)=>a+(b-a)*k;
const suave=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,sale=x=>1-Math.pow(1-x,3),entra=x=>x*x*x,brota=x=>x<=0?0:x>=1?1:1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2);
const G=(x,y,s,h,id='')=>`<g${id?` data-i="${id}"`:''} transform="translate(${x} ${y}) scale(${s})">${h}</g>`;

/* ---------- Tokio: el tren que salió veinte segundos antes ---------- */
const cara=`<path d="M52 -88q12 -14 25 0M104 -88q12 -14 25 0" stroke="#0F1D66" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M80 -66q10 -9 20 0" stroke="#0F1D66" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="46" cy="-68" rx="12" ry="8" fill="#FFB3C4"/><ellipse cx="134" cy="-68" rx="12" ry="8" fill="#FFB3C4"/>`;
const TREN=`<path d="M0 -10V-150Q0 -214 64 -214H1040Q1104 -214 1104 -150V-10Q1104 0 1094 0H10Q0 0 0 -10Z" fill="#FFF7EC"/><path d="M0 -52H1104V-30H0Z" fill="#E5352B"/><path d="M20 -120V-152Q20 -194 62 -194H150V-120Z" fill="#16237E"/><path d="M1084 -120V-152Q1084 -194 1042 -194H954V-120Z" fill="#16237E"/><path d="M44 -130L76 -184M66 -128L98 -186" stroke="#9DB4F7" stroke-width="7" stroke-linecap="round"/>
 ${[190,290,390,620,720,820].map(x=>`<rect x="${x}" y="-184" width="74" height="72" rx="12" fill="#16237E"/><path d="M${x+14} -128L${x+42} -170" stroke="#9DB4F7" stroke-width="7" stroke-linecap="round"/>`).join('')}
 <rect x="488" y="-190" width="110" height="190" fill="#FFE3A0"/><path d="M504 -160H582M516 -160v24M543 -160v24M570 -160v24" stroke="#E5352B" stroke-width="5" fill="none"/><path d="M500 0V-58q0 -14 14 -14h58q14 0 14 14V0Z" fill="#E5352B"/>
 <g data-i="p1"><rect x="488" y="-190" width="55" height="190" fill="#DCE6FB"/><rect x="501" y="-170" width="29" height="66" rx="8" fill="#16237E"/></g><g data-i="p2"><rect x="543" y="-190" width="55" height="190" fill="#DCE6FB"/><rect x="556" y="-170" width="29" height="66" rx="8" fill="#16237E"/></g><g data-i="cara">${cara}</g>`;
const GATO=`<g data-i="cola"><path d="M24 -8Q66 -8 60 -52Q56 -70 44 -62" stroke="#FFF7EC" stroke-width="16" fill="none" stroke-linecap="round"/></g><path d="M-32 0Q-42 -66 0 -72Q42 -66 32 0Z" fill="#FFF7EC"/><path d="M-13 0V-28M13 0V-28" stroke="#CBD8FA" stroke-width="4" stroke-linecap="round"/><g data-i="cab"><path d="M-36 -108L-32 -146L-10 -126H10L32 -146L36 -108Q38 -64 0 -62Q-38 -64 -36 -108Z" fill="#FFF7EC"/><path d="M-29 -126L-28 -137L-18 -128ZM29 -126L28 -137L18 -128Z" fill="#FF8A6A"/><g data-i="o1"><circle cx="-14" cy="-102" r="5" fill="#0F1D66"/><circle cx="14" cy="-102" r="5" fill="#0F1D66"/></g><g data-i="o2"><circle cx="-15" cy="-104" r="10" fill="#0F1D66"/><circle cx="15" cy="-104" r="10" fill="#0F1D66"/><circle cx="-12" cy="-107" r="3.5" fill="#fff"/><circle cx="18" cy="-107" r="3.5" fill="#fff"/></g><g data-i="o3"><path d="M-22 -100q8 -10 16 0M6 -100q8 -10 16 0" stroke="#0F1D66" stroke-width="5" fill="none" stroke-linecap="round"/></g><path d="M-5 -90H5L0 -84Z" fill="#E5352B"/><path d="M-9 -79Q-4 -74 0 -79Q4 -74 9 -79" stroke="#0F1D66" stroke-width="3" fill="none" stroke-linecap="round"/></g><path d="M-20 -66Q0 -56 20 -66" stroke="#E5352B" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="0" cy="-57" r="6.500" fill="#FFC531"/>`;
const VASO=`<ellipse cx="0" cy="2" rx="36" ry="6" fill="#0F1D66" opacity=".35"/><path d="M-32 -96H32L25 0H-25Z" fill="#FFF7EC"/><path d="M-31 -84H31L29 -52H-29Z" fill="#7DB04A"/><path d="M-29 -52Q-14 -60 0 -52T29 -52L27 -28H-27Z" fill="#FFD0DC"/><path d="M-27 -28Q-12 -35 0 -28T27 -28L25 0H-25Z" fill="#E8486A"/><path d="M-21 -86L-16 -8" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".65"/><path d="M-34 -98H34V-88H-34Z" fill="#FFF7EC"/>`;
const HIST={tokio:{n:'Tokio',cielo:'#0E1F74',piso:'10,18,80',dura:6.6,
 textos:[[.2,3,'Una vez, en Tokio, un tren salió 20 segundos antes.'],[4,6.1,'Y regresó a pedir perdón.']],
 dibuja:h=>{const v=h*.655,g=h*.7;return`<g data-i="fondo"><image data-i="img" href="./viaje/tokio.webp" x="-40" y="${v-690}" width="470" height="690" preserveAspectRatio="xMidYMax slice"/></g>
  <path d="M-60 ${v-10}H450V${g+10}H-60Z" fill="#0A1250"/><path d="M-60 ${v-6}H450" stroke="#9DB4F7" stroke-width="5"/>
  <g data-i="tren">${TREN}</g>
  <path d="M-60 ${g}H450V${h+60}H-60Z" fill="#5C78DA"/><path d="M-60 ${g}H450v11H-60Z" fill="#FFF7EC"/><path d="M-60 ${g+24}H450v17H-60Z" fill="#FFC531"/>
  <path d="M-60 -60H450V${h*.1}H-60Z" fill="#16237E"/><path d="M-60 ${h*.1}H450v8H-60Z" fill="#FFC531"/><path d="M112 ${h*.1}v26M278 ${h*.1}v26" stroke="#16237E" stroke-width="6"/>
  <rect x="78" y="${h*.1+24}" width="234" height="62" rx="9" fill="#0A1250"/><text data-i="letra" x="195" y="${h*.1+65}" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="700" font-size="27" fill="#FFC531">Sale en 20 s</text>
  <g data-i="maleta">${G(52,g+72,.78,`<path d="M-14 -88V-112H14V-88" stroke="#0A1250" stroke-width="8" fill="none"/><rect x="-42" y="-90" width="84" height="80" rx="13" fill="#E5352B"/><path d="M-18 -90V-10M18 -90V-10" stroke="#FFC531" stroke-width="8"/>`)}</g>
  <g data-i="gato">${GATO}</g><g data-i="susto"><path d="M-6 -46H6L4 -16H-4Z" fill="#FFC531"/><circle cx="0" cy="-5" r="6" fill="#FFC531"/></g>
  <g data-i="vaso">${VASO}</g><g data-i="cor"><path d="M0 6C-26 -14 -14 -34 0 -20C14 -34 26 -14 0 6Z" fill="#FF6A8A"/></g>
  <g data-i="globo"><path d="M-74 -62H74Q90 -62 90 -46V-12Q90 4 74 4H14L-6 26L-10 4H-74Q-90 4 -90 -12V-46Q-90 -62 -74 -62Z" fill="#FFF7EC"/><text x="0" y="-19" text-anchor="middle" font-family="Margo,Poppins,sans-serif" font-size="28" fill="#E5352B">Perdón</text></g>
  ${Array.from({length:8},(_,i)=>`<g data-i="pet${i}"><path d="M0 -9C6 -6 8 0 0 9 -8 0 -6 -6 0 -9z" fill="#FFB9D2"/></g>`).join('')}`},
 mueve:(t,T,h)=>{const v=h*.655,g=h*.7,E=T.el;
  // tren: llega, abre, se va antes de tiempo, silencio, regresa de reversa y se inclina
  let x;if(t<1.35)x=mez(-1500,-348,sale(P(t,0,1.35)));else if(t<2.35)x=-348;else if(t<3.3)x=mez(-348,900,entra(P(t,2.35,3.3)));else x=mez(900,214,sale(P(t,3.75,4.55)));
  const venia=P(t,4.6,4.9)-P(t,5.35,5.7),abre=suave(P(t,1.4,1.75))-suave(P(t,2.05,2.3)),vib=(x>-1500&&x!==-348&&t<3.3)?Math.sin(t*60)*1.2:0;
  T.pon('tren',`translate(${x} ${v+vib}) rotate(${-7*suave(venia)} 160 0)`);T.pon('p1',`translate(${-46*abre} 0)`);T.pon('p2',`translate(${46*abre} 0)`);T.ve('cara',t>3.4);
  // gato: espera, se levanta, brinco de susto, voltea, feliz
  const pasito=suave(P(t,1.7,2.05)),susto=P(t,2.35,2.6),br=Math.sin(Math.PI*P(t,1.7,2.05))*16+Math.sin(Math.PI*P(t,2.38,2.7))*30+Math.sin(Math.PI*P(t,5.25,5.5))*12,gx=136+20*pasito-8*suave(P(t,2.5,2.9));
  const vien=P(t,2.45,2.8)-P(t,3.2,3.5);T.pon('gato',`translate(${gx} ${g+78-br}) scale(1.22) skewX(${-9*vien})`);
  T.pon('cab',`rotate(${mez(0,9,P(t,2.5,2.9))-mez(0,9,P(t,4.6,5))} 0 -70)`);T.pon('cola',`rotate(${Math.sin(t*(t>5?9:4))*8} 24 -8)`);
  T.ve('o1',t<2.36||t>3.85&&t<4.9);T.ve('o2',t>=2.36&&t<=3.85);T.ve('o3',t>=4.9);
  T.pon('susto',`translate(${gx+52} ${g-96}) scale(${brota(P(t,2.42,2.65))*(1-P(t,3.5,3.7))})`);
  E.letra.textContent=t<2.9?'Sale en 20 s':t<4.7?'Ups':'Mil disculpas';
  T.pon('globo',`translate(258 ${v-250}) scale(${brota(P(t,4.75,5.05))})`);
  const c=sale(P(t,4.95,5.35));T.pon('vaso',`translate(${mez(300,232,c)} ${g+80}) scale(${1.02*Math.min(1,c*3)})`);T.pon('cor',`translate(${gx+4} ${g-92-16*P(t,5.4,6.1)}) scale(${1.1*brota(P(t,5.35,5.6))})`);
  for(let i=0;i<8;i++){const q=((t*.11+i*.137)%1),w=(P(t,2.4,3.1))*150;T.pon('pet'+i,`translate(${(i*67+t*22+w)%430-20} ${q*h*.72}) rotate(${t*70+i*50})`)}
  T.pon('fondo',`translate(${mez(8,-8,t/6.6)} 0)`);
  // la cámara se acerca al vaso y de ahí al menú
  const z=suave(P(t,5.75,6.6));T.cam(mez(1+.03*P(t,0,5.7),2.5,z),mez(195,232,z),mez(h*.62,g+30,z))}}};

const css=document.createElement('style');css.textContent=`
html.vj-fijo,html.vj-fijo body{overflow:hidden!important;height:100%}
#vj{position:fixed;inset:0;z-index:9999;background:#0736B4;color:#fff;font-family:Poppins,system-ui,sans-serif;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
#vj .col{position:absolute;top:0;bottom:0;left:50%;width:min(100vw,440px);transform:translateX(-50%);overflow:hidden}
#vj svg{position:absolute;inset:0;width:100%;height:100%;display:block}
#vj .deg{position:absolute;left:0;right:0;bottom:0;height:25%;background:linear-gradient(to top,rgba(var(--g),.94) 0,rgba(var(--g),.8) 50%,rgba(var(--g),0) 100%)}
#vj p{position:absolute;margin:0;left:26px;right:26px;text-align:center;font-family:Margo,Poppins,sans-serif;font-weight:500;line-height:1.16;font-size:min(6.6vw,29px);text-wrap:balance}
#vj .tx{left:36px;right:36px;bottom:calc(5% + env(safe-area-inset-bottom));min-height:2.8em;display:grid;place-items:center;opacity:0;font:600 min(5.1vw,21px)/1.4 Poppins,system-ui,sans-serif}
#vj .muro{position:absolute;inset:0;will-change:transform}
#vj .pase{top:auto;bottom:11%}#vj .pase small{display:block;font:600 16px/1.5 Poppins,system-ui,sans-serif;margin-top:8px}
#vj .vin{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 78% 62% at 50% 41%,rgba(4,16,84,0) 55%,rgba(4,16,84,.42) 100%)}
#vj button{position:absolute;top:calc(14px + env(safe-area-inset-top));right:14px;min-height:44px;padding:0 18px;border:0;border-radius:999px;background:#0C2A77;color:#fff;font:600 14px/1 Poppins,system-ui,sans-serif;cursor:pointer}
#vj button:focus-visible{outline:3px solid #00BFFF;outline-offset:3px}
#vj-av{position:fixed;inset:0;z-index:10000;pointer-events:none;overflow:hidden}#vj-av i{position:absolute;top:-20vh;height:140vh;left:0;will-change:transform}#vj-av svg{position:absolute;left:0;top:0;will-change:transform}
`;document.head.append(css);

const limpia=s=>(s||'').toLowerCase().normalize('NFD').replace(/[^a-z]/g,'');
let pide=(()=>{try{return limpia(new URLSearchParams(location.search).get('ciudad')||decodeURIComponent(location.hash.slice(1)))}catch{return''}})();
const clave=k=>Object.hasOwn(ALIAS,k)?ALIAS[k]:k,avisa=k=>{window.AKX_DESTINO=k;dispatchEvent(new CustomEvent('akymbo:destino',{detail:k}))};
const VENTANA=1.5,ABRE=.95; // segundos que se ve la ventanilla y lo que tarda en abrirse
let vj=null,corre=0,t0=0,sale_=0,anterior='';
function abre(){
  if(vj)return;const deLiga=!!pide,k=pide?clave(pide):(ks=>ks[Math.random()*ks.length|0])(Object.keys(HIST).filter((x,_,a)=>a.length<2||x!==anterior));pide='';
  if(!Object.hasOwn(HIST,k)){if(CONBEBIDA.includes(k))avisa(k);return} // sin historia: directo al menú, con su bebida
  if(quieto){if(deLiga)avisa(k);return}
  anterior=k;const H=HIST[k],pa=deLiga&&PASE[k];document.documentElement.classList.add('vj-fijo');
  vj=document.createElement('div');vj.id='vj';vj.setAttribute('role','dialog');vj.setAttribute('aria-label',H.textos.map(x=>x[2]).join(' '));vj.style.setProperty('--g',H.piso);
  vj.innerHTML=`<div class="col" style="background:${H.cielo}"><div class="es"></div><div class="deg"></div><div class="muro"></div><div class="vin"></div><p class="tx"></p><p class="pase">${deLiga?'Tu vuelo a '+H.n:'Destino sorpresa'}<small>${pa?`Vuelo ${pa[0]}, puerta ${pa[1]}, ${pa[2]}`:deLiga?'Bienvenidos a bordo':'Listos para despegar'}</small></p><button>Ir al menú</button></div>`;
  document.documentElement.append(vj);$('button',vj).onclick=()=>cierra(true);
  const c=$('.col',vj),W=c.clientWidth,A=c.clientHeight,h=A/W*390,es=$('.es',vj);
  es.innerHTML=`<svg viewBox="0 0 390 ${h}" aria-hidden="true"><g data-i="cam">${H.dibuja(h)}</g></svg>`;
  const el={};es.querySelectorAll('[data-i]').forEach(e=>el[e.dataset.i]=e);
  const T={el,pon:(i,v)=>el[i].setAttribute('transform',v),ve:(i,s)=>el[i].setAttribute('visibility',s?'visible':'hidden'),cam:(s,x,y)=>T.pon('cam',`translate(${mez(x,195,s>1.1?P(s,1,2.5):0)} ${mez(y,h*.44,s>1.1?P(s,1,2.5):0)}) scale(${s}) translate(${-x} ${-y})`)};
  // ventanilla
  const w=W*.62,hh=w*1.42,x=(W-w)/2,cy=A*.4,y=cy-hh/2,rr=(m)=>{const a=x-m,b=y-m,ww=w+2*m,H2=hh+2*m,r=ww*.45;return`M${a+r} ${b}h${ww-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${H2-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${2*r-ww}a${r} ${r} 0 0 1 ${-r} ${-r}v${2*r-H2}a${r} ${r} 0 0 1 ${r} ${-r}z`},an=(m,f)=>`<path fill-rule="evenodd" fill="${f}" d="${rr(m)}${rr(0)}"/>`,m=$('.muro',vj);
  m.innerHTML=`<svg viewBox="0 0 ${W} ${A}" style="overflow:visible"><path fill-rule="evenodd" fill="#0C46D8" d="M${-W} ${-A}h${W*3}v${A*3}h${-W*3}z${rr(-1)}"/>${an(w*.17,'#0736B4')}${an(w*.13,'#fff')}${an(w*.055,'#CBE9FF')}</svg>`;m.style.transformOrigin=`${W/2}px ${cy}px`;
  const tx=$('.tx',vj),pas=$('.pase',vj),im=el.img;let dice='';t0=0;
  H.mueve(0,T,h);const lista=new Promise(r=>{const q=new Image;q.onload=q.onerror=r;q.src=im.getAttribute('href')});
  const yo=vj;Promise.race([lista,new Promise(r=>setTimeout(r,2500))]).then(()=>{if(vj===yo)t0=performance.now()});
  const cuadro=n=>{if(vj!==yo)return;corre=requestAnimationFrame(cuadro);const r=t0?(n-t0)/1000:0,z=P(r,VENTANA,VENTANA+ABRE),t=r-VENTANA-.45;
    m.style.transform=`scale(${(1+7*z*z*z).toFixed(3)})`;m.style.visibility=z>=1?'hidden':'';pas.style.opacity=1-P(r,VENTANA-.1,VENTANA+.25);
    H.mueve(lim(t,0,H.dura),T,h);
    const f=H.textos.find(q=>t>=q[0]&&t<q[1]);if(f&&dice!==f[2]){dice=f[2];tx.textContent=dice}tx.style.opacity=f?Math.min(P(t,f[0],f[0]+.3),1-P(t,f[1]-.2,f[1])):0;
    if(t>H.dura-.15)cierra(false)};
  corre=requestAnimationFrame(cuadro);
}
/* un avión se lleva la escena y deja el menú */
function cierra(rapido){
  if(!vj||sale_)return;sale_=1;avisa(anterior);document.documentElement.classList.remove('vj-fijo');scrollTo(0,0);
  const v=vj,X=innerWidth,Y=innerHeight,L=Math.min(X,440)*1.25,a=document.createElement('div');a.id='vj-av';
  a.innerHTML=`<i style="width:${L*.34}px;background:#fff"></i><i style="width:${L*.12}px;background:#00BFFF"></i><svg width="${L}" height="${L*.62}" viewBox="0 0 400 248"><path d="M150 96L60 6H98L236 92Z" fill="#CBE9FF"/><path d="M28 60H58L96 104L70 118Z" fill="#00BFFF"/><path d="M52 100Q210 70 330 92Q392 104 394 124Q392 144 330 150Q180 164 84 140Q50 128 52 100Z" fill="#fff"/><path d="M60 126Q210 152 393 126Q390 144 330 150Q180 164 84 140Q64 134 60 126Z" fill="#CBE9FF"/><path d="M350 104Q376 108 384 118H352Z" fill="#083FD0"/>${Array.from({length:9},(_,i)=>`<circle cx="${136+i*22}" cy="112" r="6" fill="#083FD0"/>`).join('')}<path d="M206 128L92 240H140L278 132Z" fill="#fff"/><path d="M206 128L92 240H112L238 130Z" fill="#CBE9FF"/><ellipse cx="190" cy="176" rx="28" ry="13" fill="#00BFFF"/></svg>`;
  document.documentElement.append(a);const[b1,b2,av]=a.children,ini=performance.now(),D=rapido?600:900,inc=Y*.22;
  const paso=n=>{const p=lim((n-ini)/D),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2,x=mez(-L*1.1,X+L*1.2,e),sk=-Math.atan(2*inc/Y)*180/Math.PI;
    v.style.clipPath=`polygon(${x+inc}px 0,${X+inc*9}px 0,${X+inc*9}px ${Y}px,${x-inc}px ${Y}px)`;
    b1.style.transform=`translateX(${x-L*.34+2}px) skewX(${sk}deg)`;b2.style.transform=`translateX(${x-L*.46+3}px) skewX(${sk}deg)`;av.style.transform=`translate(${x-L*.42}px,${mez(Y*.62,Y*.2,e)}px) rotate(-13deg)`;
    if(p<1)requestAnimationFrame(paso);else{cancelAnimationFrame(corre);v.remove();a.remove();vj=null;sale_=0}};requestAnimationFrame(paso);
}
window.AkymboViaje={volar:abre,cuantas:Object.keys(HIST).length,tiene:k=>Object.hasOwn(HIST,k)};abre();
})();
