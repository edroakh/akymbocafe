/* Akymbo: despegas, la ventanilla se abre a un paisaje de la ciudad y llegas al menú.
   ?ciudad=tokio elige el paisaje. Si la ciudad todavía no tiene, se abre el menú con su bebida. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const PASE={tokio:['AK 81','M7','16:20'],paris:['AK 33','C4','08:30']};
const CONBEBIDA=['tokio','paris','londres','italia','madrid','cdmx','lisboa','nyc','japon','chamonix','belgica'];
const ALIAS={tokyo:'tokio',roma:'italia',seul:'japon',nuevayork:'nyc',newyork:'nyc',mexico:'cdmx',ciudaddemexico:'cdmx',brujas:'belgica',bruselas:'belgica',london:'londres',lisbon:'lisboa'};
const lim=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),P=(t,a,b)=>lim((t-a)/(b-a)),mez=(a,b,k)=>a+(b-a)*k;
const suave=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,sale=x=>1-Math.pow(1-x,3),entra=x=>x*x*x,brota=x=>x<=0?0:x>=1?1:1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2);

const azar=n=>()=>(n=(n*16807)%2147483647)/2147483647;
const nube=(x,y,s,c,o=1)=>`<path transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity="${o}" d="M-120 20a20 20 0 0 1 0 -40h22a34 34 0 0 1 58 -22a44 44 0 0 1 78 6a30 30 0 0 1 44 16h38a20 20 0 0 1 0 40z"/>`;
const casas=(n,x0,x1,b,a1,a2,cs,luz)=>{const r=azar(n);let x=x0,o='';while(x<x1){const w=14+r()*20,a=a1+r()*(a2-a1);o+=`<rect x="${x}" y="${b-a}" width="${w+.6}" height="${a+4}" fill="${cs[r()*cs.length|0]}"/>`;for(let i=x+4;i<x+w-4;i+=6)for(let j=b-a+6;j<b-5;j+=8)if(r()<luz)o+=`<rect x="${i}" y="${j}" width="2.600" height="3.600" fill="${r()<.6?'#FFD98A':'#BFD0FF'}"/>`;x+=w+(r()<.25?3:0)}return o};

/* ---------- el despegue, visto desde tu asiento ---------- */
const PISTA=c=>`<rect x="-500" y="-900" width="1400" height="1800" fill="#1B2F9E"/><g data-i="suelo"><g data-i="lejos">${[0,1,2,3].map(k=>`<g transform="translate(${k*330} ${c+58})"><path d="M0 0V-20H70V-34H150V-20H240V0Z" fill="#101C6B"/><path d="M190 0V-64H184L178 -84H214L208 -64H202V0Z" fill="#101C6B"/><path d="M181 -80H211L208 -70H184Z" fill="#FFD98A"/>${[10,26,42,84,100,116,132].map(x=>`<rect x="${x}" y="-13" width="8" height="5" fill="#FFD98A"/>`).join('')}</g>`).join('')}</g><rect x="-500" y="${c+57}" width="2400" height="900" fill="#0B1452"/><g data-i="cerca">${Array.from({length:26},(_,k)=>`<rect x="${k*110}" y="${c+92}" width="26" height="6" rx="3" fill="#FFC531"/><rect x="${k*110+50}" y="${c+122}" width="60" height="9" rx="4" fill="#DCE6FB"/>`).join('')}</g></g>`;
const ALA=c=>`<path d="M-160 ${c+190}L205 ${c+74}L226 ${c+75}L236 ${c+44}L243 ${c+44}L242 ${c+84}L40 ${c+215}Z" fill="#E6EEFD"/><path d="M-160 ${c+190}L205 ${c+74}L222 ${c+75}L-60 ${c+190}Z" fill="#fff"/><path d="M236 ${c+44}L243 ${c+44}L242 ${c+76}L229 ${c+75}Z" fill="#00BFFF"/><circle data-i="foco" cx="240" cy="${c+42}" r="4" fill="#FF5A4A"/>`;

/* ---------- los paisajes ---------- */
const AN=620,AL=AN*1360/1080; // el paisaje mide 1080 x 1360, abajo sigue un degradado
const PAIS={tokio:{n:'Tokio',cielo:'#0C1A6B',
 dibuja:alto=>{const h=AL,dy=(alto-AL)*.33,v=AL*.66,r=azar(77);
  const flor=(x,y,s,g=0)=>`<g transform="translate(${x} ${y}) rotate(${g}) scale(${s})">${[0,72,144,216,288].map(a=>`<path transform="rotate(${a})" d="M0 -1C-7 -5 -6 -13 -1.500 -14L0 -12L1.500 -14C6 -13 7 -5 0 -1Z" fill="${a%144?'#FFC9DC':'#FFDCE8'}"/>`).join('')}<circle r="2.600" fill="#E8608C"/></g>`;
  const copa=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 0L-1 -22H1.500L3 0Z" fill="#3A1F5C"/><circle cx="-11" cy="-26" r="13" fill="#E68FB6"/><circle cx="11" cy="-25" r="14" fill="#E68FB6"/><circle cx="0" cy="-36" r="15" fill="#FFB4CF"/><circle cx="-13" cy="-31" r="8" fill="#FFCFE0"/><circle cx="6" cy="-40" r="7" fill="#FFDCE8"/></g>`;
  const f=k=>31*Math.exp(-3.2*k)+1.3,H=196,ban=[0,.11,.22,.32,.42,.51,.6,.69,.78,.87,1];
  const torre=`<circle cx="0" cy="-90" r="120" fill="url(#hal)"/>${ban.slice(0,-1).map((a,i)=>{const b=ban[i+1];return`<path d="M${-f(a)} ${-H*a}L${-f(b)} ${-H*b}H${f(b)}L${f(a)} ${-H*a}Z" fill="${i%2?'#FFF3E4':'#FF5A3C'}"/><path d="M${f(a)*.3} ${-H*a}L${f(b)*.3} ${-H*b}H${f(b)}L${f(a)} ${-H*a}Z" fill="#7A1B4A" opacity=".28"/>`}).join('')}${ban.slice(0,6).map((a,i)=>{const b=ban[i+1];return`<path d="M${-f(a)} ${-H*a}L${f(b)} ${-H*b}M${f(a)} ${-H*a}L${-f(b)} ${-H*b}" stroke="#8E1F3C" stroke-width="1.300" opacity=".7"/>`}).join('')}<path d="M-18 0Q0 -40 18 0Z" fill="#141F78"/><path d="M-13 -92H13L10 -78H-10Z" fill="#FFF3E4"/><path d="M-11 -88H11" stroke="#FFC531" stroke-width="3" stroke-dasharray="3 2"/><rect x="-5" y="-146" width="10" height="7" fill="#FFF3E4"/><rect x="-.8" y="-222" width="1.600" height="28" fill="#FF5A3C"/><circle data-i="punta" cx="0" cy="-223" r="2.800" fill="#FF8A6A"/>`;
  const pag=[0,1,2,3,4].map(i=>{const w=76-i*10,y=-i*27;return`<rect x="${-w*.3}" y="${y-21}" width="${w*.6}" height="22" fill="#3A2A86"/>${[-1,0,1].map(k=>`<rect x="${k*w*.19-3}" y="${y-15}" width="6" height="13" fill="#FFD98A"/>`).join('')}<path d="M${-w*.62} ${y-17}Q${-w*.42} ${y-22} ${-w*.32} ${y-33}H${w*.32}Q${w*.42} ${y-22} ${w*.62} ${y-17}Q0 ${y-24} ${-w*.62} ${y-17}Z" fill="#0F1A66"/><path d="M${-w*.62} ${y-17}Q0 ${y-24} ${w*.62} ${y-17}L${w*.55} ${y-14.500}Q0 ${y-20} ${-w*.55} ${y-14.500}Z" fill="#FF7A5C"/>`}).join('')+`<path d="M-1.300 -138V-172H1.300V-138Z" fill="#FFD98A"/>${[0,1,2,3].map(k=>`<rect x="${-5+k*.8}" y="${-146-k*6}" width="${10-k*1.600}" height="2" fill="#FFD98A"/>`).join('')}`;
  const fuji=`<path d="M-130 0C10 -34 86 -110 128 -196Q134 -208 147 -207L154 -203L163 -208L172 -204Q184 -207 191 -195C236 -106 320 -34 470 0Z" fill="#4C62D8"/><path d="M172 -204Q184 -207 191 -195C236 -106 320 -34 470 0H215C196 -60 190 -130 172 -204Z" fill="#3A4DC2"/><path d="M128 -196Q134 -208 147 -207L154 -203L163 -208L172 -204Q184 -207 191 -195C201 -175 212 -157 225 -139L210 -146L204 -128L189 -147L178 -118L165 -145L150 -122L140 -146L124 -130L119 -148L96 -139C109 -157 119 -176 128 -196Z" fill="#FFF3E9"/><path d="M172 -204Q184 -207 191 -195C201 -175 212 -157 225 -139L210 -146L204 -128L189 -147L183 -134Q180 -170 172 -204Z" fill="#D9D3F6"/>`;
  return`<defs><linearGradient id="cie" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0C1A6B"/><stop offset=".45" stop-color="#2741B8"/><stop offset=".72" stop-color="#6C7BE4"/><stop offset=".88" stop-color="#C79BE0"/><stop offset="1" stop-color="#FFB7B0"/></linearGradient><linearGradient id="agu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8F86DC"/><stop offset=".3" stop-color="#3E54C6"/><stop offset="1" stop-color="#0B1660"/></linearGradient><linearGradient id="nie" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC4C0" stop-opacity="0"/><stop offset="1" stop-color="#FFC4C0" stop-opacity=".85"/></linearGradient><radialGradient id="hal"><stop offset="0" stop-color="#FFB37A" stop-opacity=".55"/><stop offset="1" stop-color="#FFB37A" stop-opacity="0"/></radialGradient><radialGradient id="lun"><stop offset=".3" stop-color="#FFF3E4" stop-opacity=".35"/><stop offset="1" stop-color="#FFF3E4" stop-opacity="0"/></radialGradient><linearGradient id="baj" gradientUnits="userSpaceOnUse" x1="0" y1="${h-120}" x2="0" y2="${h+560}"><stop offset="0" stop-color="#0B1A74" stop-opacity="0"/><stop offset=".19" stop-color="#0B1F86"/><stop offset="1" stop-color="#0C46D8"/></linearGradient></defs>
  <g transform="translate(0 ${dy})"><rect x="-60" y="${-dy-60}" width="740" height="${dy+62}" fill="#0C1A6B"/><rect x="-60" y="0" width="740" height="${v+2}" fill="url(#cie)"/>
  <g data-i="c0">${Array.from({length:38},()=>`<circle cx="${r()*620}" cy="${r()*(v*.5+dy)-dy}" r="${.7+r()*.9}" fill="#fff" opacity="${.45+r()*.5}"/>`).join('')}<circle cx="462" cy="${v-396}" r="104" fill="url(#lun)"/><circle cx="462" cy="${v-396}" r="46" fill="#FFF3E4"/><g data-i="avioncito"><path d="M-15 0Q-13 -3 -4 -3L-9 -10H-6L4 -3H11Q16 -2 16 0Q15 2 10 2H4L-5 9H-8L-4 2H-12L-16 -5H-14Z" fill="#101C6B"/></g></g>
  <g data-i="c1"><g transform="translate(34 ${v}) scale(1.42)">${fuji}</g><rect x="-140" y="${v-120}" width="900" height="122" fill="url(#nie)"/></g>
  <g data-i="n1">${nube(130,v-128,.72,'#FFE3E6',.75)}${nube(560,v-176,.6,'#FFE3E6',.6)}${nube(330,v-86,.45,'#FFE3E6',.55)}</g>
  <g data-i="c2">${casas(5,-60,690,v,30,82,['#5B62CF','#6A6FD8','#5058C4'],.16)}</g>
  <g data-i="c3">${casas(23,205,392,v,32,88,['#2C3BA8','#24329A','#3444B4'],.34)}<g transform="translate(446 ${v}) scale(1.27)">${torre}</g>${casas(9,500,700,v,44,128,['#2C3BA8','#24329A','#3444B4'],.34)}</g>
  <path d="M-60 ${v}H690V${h+4}H-60Z" fill="url(#agu)"/>
  <g opacity=".3" transform="translate(34 ${v}) scale(1.42 -.6)"><g>${fuji}</g></g>
  <g data-i="ref">${[0,1,2,3,4,5,6,7].map(k=>`<rect x="${446-(38-k*3.600)}" y="${v+7+k*13}" width="${76-k*7.200}" height="5" rx="2" fill="#FF7A5C" opacity="${.75-k*.08}"/>`).join('')}</g><g data-i="ref2">${[0,1,2,3,4,5,6].map(k=>`<rect x="${268-(12+k%3*7)}" y="${v+12+k*13}" width="${24+k%3*14}" height="3" rx="1.500" fill="#FFF3E4" opacity="${.5-k*.05}"/>`).join('')}${[[540,22,54],[575,54,34],[40,84,60],[350,118,46],[150,140,54],[480,130,64]].map(q=>`<rect x="${q[0]}" y="${v+q[1]}" width="${q[2]}" height="2.500" rx="1.200" fill="#BFD0FF" opacity=".4"/>`).join('')}</g>
  <g data-i="c4"><g transform="translate(18 ${v}) scale(1.5) translate(0 ${-v})"><path d="M-140 ${v+34}V${v-22}Q-10 ${v-46} 74 ${v-22}Q132 ${v-4} 168 ${v+12}Q60 ${v+34} -140 ${v+34}Z" fill="#17237E"/>${copa(-4,v-20,.95)}<g transform="translate(58 ${v-24}) scale(1.08)">${pag}</g>${copa(16,v-14,1.15)}${copa(104,v-4,1.05)}${copa(132,v+6,.8)}${copa(80,v+4,.75)}</g></g>
  <g data-i="barca"><path d="M-30 0H30Q24 12 14 12H-14Q-24 12 -30 0Z" fill="#0F1A66"/><path d="M-14 0V-13H12V0Z" fill="#3A2A86"/><path d="M-19 -13Q-1 -23 17 -13Z" fill="#FF7A5C"/><rect x="-9" y="-9" width="6" height="6" fill="#FFD98A"/><rect x="1" y="-9" width="6" height="6" fill="#FFD98A"/><circle cx="24" cy="-7" r="4" fill="#FFD98A"/><path d="M-24 17H22M-12 22H12" stroke="#FFD98A" stroke-width="2" stroke-linecap="round" opacity=".55"/></g>
  <g data-i="rama"><g transform="translate(0 ${-dy}) scale(1.32)"><path d="M-40 ${h*.045}Q60 ${h*.075} 118 ${h*.06}Q160 ${h*.052} 206 ${h*.085}M60 ${h*.068}Q88 ${h*.11} 134 ${h*.125}M8 ${h*.058}Q18 ${h*.12} 52 ${h*.165}" stroke="#2A1650" stroke-width="6" fill="none" stroke-linecap="round"/>${[[205,.086,1.5],[184,.07,1.2],[160,.056,1.7],[136,.066,1.1],[112,.05,1.5],[134,.126,1.6],[112,.118,1.2],[92,.1,1.5],[52,.166,1.6],[36,.142,1.3],[22,.115,1.6],[74,.058,1.6],[44,.076,1.3],[10,.05,1.9],[58,.036,1.3],[148,.142,.9],[66,.186,.9]].map((q,i)=>flor(q[0],h*q[1],q[2],i*31)).join('')}</g></g>
  <rect x="-60" y="${h-120}" width="740" height="1400" fill="url(#baj)"/>
  ${Array.from({length:14},(_,i)=>`<g data-i="pet${i}"><path d="M0 -6C4 -4 5 0 0 6 -5 0 -4 -4 0 -6z" fill="#FFC9DC"/></g>`).join('')}</g>`},
 mueve:(t,T,h)=>{const v=AL*.66,z=sale(P(t,0,4.8)),cap=(i,d)=>{const s=1+d*z;T.pon(i,`translate(${AN/2*(1-s)} ${v*(1-s)}) scale(${s})`)};
  cap('c0',.02);cap('c1',.04);cap('c2',.06);cap('c3',.09);cap('c4',.14);cap('ref',.09);
  T.pon('n1',`translate(${mez(-30,34,t/5)} 0)`);T.pon('ref2',`translate(${Math.sin(t*1.3)*8} 0)`);T.pon('barca',`translate(${mez(372,318,t/5)} ${v+88+Math.sin(t*1.8)*1.800}) scale(1.4)`);
  T.pon('avioncito',`translate(${mez(330,600,P(t,.6,4.9))} ${mez(v-362,v-428,P(t,.6,4.9))}) rotate(-13) scale(1.3)`);T.pon('rama',`translate(${mez(-60,0,z)} ${mez(-46,0,z)}) rotate(${Math.sin(t*1.1)*.8})`);
  T.el.punta.setAttribute('opacity',Math.sin(t*5)>0?1:.35);
  for(let i=0;i<14;i++){const q=(t*.075+i*.127+.05)%1;T.pon('pet'+i,`translate(${(i*61+t*34+Math.sin(t*1.4+i)*16)%680-30} ${q*h-(h-AL)*.33}) rotate(${t*45+i*50}) scale(1.5)`)}}}};

const css=document.createElement('style');css.textContent=`
html.vj-fijo,html.vj-fijo body{overflow:hidden!important;height:100%}
#vj{position:fixed;inset:0;z-index:9999;background:#0736B4;color:#fff;font-family:Poppins,system-ui,sans-serif;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
#vj .col{position:absolute;top:0;bottom:0;left:50%;width:min(100vw,440px);transform:translateX(-50%);overflow:hidden}
#vj svg{position:absolute;inset:0;width:100%;height:100%;display:block}
#vj p{position:absolute;margin:0;left:26px;right:26px;text-align:center;font-family:Margo,Poppins,sans-serif;font-weight:500;line-height:1.16;font-size:min(6.6vw,29px);text-wrap:balance}
#vj .tx{left:36px;right:36px;bottom:calc(8.5% + env(safe-area-inset-bottom));display:grid;place-items:center;opacity:0;font-size:min(9.4vw,40px);line-height:1.12}
#vj .muro{position:absolute;inset:0;will-change:transform}
#vj .pase{top:auto;bottom:11%}#vj .pase small{display:block;font:600 16px/1.5 Poppins,system-ui,sans-serif;margin-top:8px}
#vj .vin{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 78% 62% at 50% 41%,rgba(4,16,84,0) 55%,rgba(4,16,84,.42) 100%)}
#vj button{position:absolute;top:calc(14px + env(safe-area-inset-top));right:14px;min-height:44px;padding:0 18px;border:0;border-radius:999px;background:#0C2A77;color:#fff;font:600 14px/1 Poppins,system-ui,sans-serif;cursor:pointer}
#vj button:focus-visible{outline:3px solid #00BFFF;outline-offset:3px}
#vj-av{position:fixed;inset:0;z-index:10000;pointer-events:none;overflow:hidden}#vj-av i{position:absolute;top:-20vh;height:140vh;left:0;will-change:transform}#vj-av svg{position:absolute;left:0;top:0;will-change:transform}
#vj-cae{position:fixed;inset:0;z-index:9990;pointer-events:none;overflow:hidden;opacity:.9}
#vj-cae i{position:absolute;top:0;will-change:transform}#vj-cae b{display:block;animation:vjmece 3s ease-in-out infinite alternate}#vj-cae svg{display:block}
@keyframes vjcae{from{transform:translateY(-6vh)}to{transform:translateY(106vh)}}@keyframes vjmece{from{transform:translateX(-14px) rotate(-50deg)}to{transform:translateX(14px) rotate(70deg)}}
`;document.head.append(css);

/* ---------- un detalle de cada ciudad cae sobre el menú ---------- */
const copo='<path d="M0 -9V9M-7.800 -4.500L7.800 4.500M-7.800 4.500L7.800 -4.500" stroke="#7FC4F5" stroke-width="2.200" stroke-linecap="round"/>';
const CAE={
 tokio:['#FFB4CF','#FF9DBF','#FFCFE0'].map(c=>`<path d="M0 -9C6 -6 8 1 0 9C-8 1 -6 -6 0 -9Z" fill="${c}"/>`), // cerezo
 japon:['#FFC531','#F7B21A'].map(c=>`<path d="M0 9L-1 2C-9 2 -11 -4 -8 -8Q-4 -6 0 -9Q4 -6 8 -8C11 -4 9 2 1 2Z" fill="${c}"/>`), // ginkgo de Seúl
 cdmx:['#9B7BE0','#B79AF0'].map(c=>`<path d="M-3 -9Q0 -11 3 -9L4 2Q9 3 8 7Q4 10 0 7Q-4 10 -8 7Q-9 3 -4 2Z" fill="${c}"/>`), // jacaranda
 paris:['#FFC531','#00BFFF'].map(c=>`<path d="M0 -10Q1.500 -1.500 10 0Q1.500 1.500 0 10Q-1.500 1.500 -10 0Q-1.500 -1.500 0 -10Z" fill="${c}"/>`), // destellos de la torre
 londres:['#5FB4F2','#8CCBF8'].map(c=>`<path d="M0 -10C5 -3 6 1 6 4A6 6 0 0 1 -6 4C-6 1 -5 -3 0 -10Z" fill="${c}"/>`), // lluvia
 madrid:['#E5352B','#FF6A5C'].map(c=>`<path d="M-8 -5L-4 -9L0 -6L4 -9L8 -5Q7 5 0 9Q-7 5 -8 -5Z" fill="${c}"/>`), // clavel
 lisboa:['#3E8DEE','#6FA8F5'].map(c=>`<path d="M-11 0Q-3 -7 6 0L11 -5V5L6 0Q-3 7 -11 0Z" fill="${c}"/><circle cx="-6.500" cy="-1" r="1.200" fill="#fff"/>`), // sardinas
 italia:['#7DA35A','#9ABF74'].map(c=>`<path d="M0 -10Q6 0 0 10Q-6 0 0 -10Z" fill="${c}"/><path d="M0 -7V8" stroke="#fff" stroke-width="1" opacity=".7"/>`), // olivo
 nyc:['#FFC531','#083FD0','#FF6A5C'].map(c=>`<rect x="-3" y="-8" width="6" height="16" rx="1.500" fill="${c}"/>`), // confeti
 chamonix:[copo],
 belgica:['#E8A44A'].map(c=>`<rect x="-9" y="-9" width="18" height="18" rx="4" fill="${c}"/><path d="M-3 -7V7M3 -7V7M-7 -3H7M-7 3H7" stroke="#B9742A" stroke-width="1.800" stroke-linecap="round"/>`) // waffles
};
function adorna(k){
  document.getElementById('vj-cae')?.remove();if(quieto||!Object.hasOwn(CAE,k))return;
  const d=document.createElement('div'),r=azar(31),c=CAE[k];d.id='vj-cae';d.setAttribute('aria-hidden','true');
  // doce al llegar y luego quedan cinco, para que el menú se lea bien
  d.innerHTML=Array.from({length:12},(_,i)=>{const s=15+r()*8,lado=i%2?68+r()*27:2+r()*27;return`<i style="left:${lado}%;animation:vjcae ${8+r()*5}s linear ${i<5?-r()*3+i*1.6:r()*2.500}s ${i<5?'infinite':1} both"><b style="animation-duration:${2.6+r()*1.8}s"><svg width="${s}" height="${s}" viewBox="-12 -12 24 24">${c[i%c.length]}</svg></b></i>`}).join('');
  document.documentElement.append(d);
}

const limpia=s=>(s||'').toLowerCase().normalize('NFD').replace(/[^a-z]/g,'');
let pide=(()=>{try{return limpia(new URLSearchParams(location.search).get('ciudad')||decodeURIComponent(location.hash.slice(1)))}catch{return''}})();
const clave=k=>Object.hasOwn(ALIAS,k)?ALIAS[k]:k,avisa=k=>{adorna(k);window.AKX_DESTINO=k;dispatchEvent(new CustomEvent('akymbo:destino',{detail:k}))};
const ZOOM=2.35,ABRE=1.5,FIN=7; // segundos: empieza el zoom, cuánto tarda en abrirse la ventanilla y cuándo llega el menú
let vj=null,corre=0,t0=0,sale_=0,anterior='';
function abre(){
  if(vj)return;const deLiga=!!pide,k=pide?clave(pide):(ks=>ks[Math.random()*ks.length|0])(Object.keys(PAIS).filter((x,_,a)=>a.length<2||x!==anterior));pide='';
  if(!Object.hasOwn(PAIS,k)){if(CONBEBIDA.includes(k))avisa(k);return} // sin historia: directo al menú, con su bebida
  if(quieto){if(deLiga)avisa(k);return}
  anterior=k;const H=PAIS[k],pa=deLiga&&PASE[k];document.documentElement.classList.add('vj-fijo');
  vj=document.createElement('div');vj.id='vj';vj.setAttribute('role','dialog');vj.setAttribute('aria-label','Tu vuelo a '+H.n);
  vj.innerHTML=`<div class="col" style="background:${H.cielo}"><div class="es"></div><div class="muro"></div><div class="vin"></div><p class="tx">Bienvenido a bordo</p><p class="pase">${deLiga?'Tu vuelo a '+H.n:'Destino sorpresa'}<small>${pa?`Vuelo ${pa[0]}, puerta ${pa[1]}, ${pa[2]}`:deLiga?'Abrocha tu cinturón':'Abrocha tu cinturón'}</small></p><button>Ir al menú</button></div>`;
  document.documentElement.append(vj);$('button',vj).onclick=()=>cierra(true);
  const c=$('.col',vj),W=c.clientWidth,A=c.clientHeight,h=A/W*390,es=$('.es',vj);
  es.innerHTML=`<svg viewBox="0 0 ${AN} ${h*AN/390}" aria-hidden="true">${H.dibuja(h*AN/390)}<g transform="scale(${AN/390})"><g data-i="pista">${PISTA(h*.4)}</g><g data-i="nubes">${nube(120,h*.4-90,1.5,"#A9C2F5")}${nube(330,h*.4+10,1.8,"#DCE6FB")}${nube(90,h*.4+120,1.7,"#fff")}${nube(470,h*.4-60,1.9,"#fff")}</g><rect data-i="blanco" x="-60" y="-60" width="510" height="${h+120}" fill="#DCE6FB"/><g data-i="ala">${ALA(h*.4)}</g></g></svg>`;
  const el={};es.querySelectorAll('[data-i]').forEach(e=>el[e.dataset.i]=e);
  const T={el,pon:(i,v)=>el[i].setAttribute('transform',v),ve:(i,s)=>el[i].setAttribute('visibility',s?'visible':'hidden')};
  // ventanilla
  const w=W*.62,hh=w*1.42,x=(W-w)/2,cy=A*.4,y=cy-hh/2,rr=(m)=>{const a=x-m,b=y-m,ww=w+2*m,H2=hh+2*m,r=ww*.45;return`M${a+r} ${b}h${ww-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${H2-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${2*r-ww}a${r} ${r} 0 0 1 ${-r} ${-r}v${2*r-H2}a${r} ${r} 0 0 1 ${r} ${-r}z`},an=(m,f)=>`<path fill-rule="evenodd" fill="${f}" d="${rr(m)}${rr(0)}"/>`,m=$('.muro',vj);
  m.innerHTML=`<svg viewBox="0 0 ${W} ${A}" style="overflow:visible"><path fill-rule="evenodd" fill="#0C46D8" d="M${-W} ${-A}h${W*3}v${A*3}h${-W*3}z${rr(-1)}"/>${an(w*.17,'#0736B4')}${an(w*.13,'#fff')}${an(w*.055,'#CBE9FF')}</svg>`;m.style.transformOrigin=`${W/2}px ${cy}px`;
  const tx=$('.tx',vj),pas=$('.pase',vj),yo=vj,c4=h*.4;t0=0;
  // despegue: corre la pista, sube la nariz, cruza las nubes y aparece la ciudad
  const vuela=r=>{const v=r<1.3?210*r*r:355+546*(r-1.3),sube=entra(P(r,1,2.2)),nar=suave(P(r,.85,1.7))-suave(P(r,2.1,3)),tie=(1-P(r,1,1.25))*P(r,.1,.6)*Math.sin(r*70)*1.1;
    T.ve('pista',r<2.1);T.pon('pista',`translate(0 ${tie}) rotate(${9*nar} 195 ${c4})`);T.pon('suelo',`translate(0 ${sube*430})`);T.pon('cerca',`translate(${-300-v} 0)`);T.pon('lejos',`translate(${-60-v*.16} 0)`);
    const n=P(r,1.35,2.75);T.ve('nubes',n>0&&n<1);T.pon('nubes',`translate(${mez(330,-420,n)} ${mez(-150,170,n)})`);el.blanco.setAttribute('opacity',.96*(suave(P(r,1.6,2))-suave(P(r,2.12,2.6))));
    const a=suave(P(r,ZOOM,ZOOM+.9));T.ve('ala',a<1);T.pon('ala',`translate(${-260*a} ${tie*.6+230*a}) rotate(${-2.500*nar} 0 ${c4+190})`);el.foco.setAttribute('opacity',r%.7<.35?1:.25)};
  const pinta=r=>{const z=P(r,ZOOM,ZOOM+ABRE),e=z*z*(3-2*z);m.style.transform=`scale(${Math.pow(7.5,e).toFixed(3)})`;m.style.visibility=z>=1?'hidden':'';pas.style.opacity=1-P(r,ZOOM-.05,ZOOM+.4);vin.style.opacity=1-.75*z;
    vuela(r);H.mueve(Math.max(0,r-2),T,h*AN/390);tx.style.opacity=P(r,ZOOM+ABRE-.1,ZOOM+ABRE+.6)};
  const vin=$('.vin',vj);pinta(0);requestAnimationFrame(()=>{if(vj===yo)t0=performance.now()});
  const cuadro=n=>{if(vj!==yo)return;corre=requestAnimationFrame(cuadro);const r=t0?(n-t0)/1000:0;pinta(r);if(r>FIN)cierra(false)};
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
window.AkymboViaje={volar:abre,cuantas:Object.keys(PAIS).length,tiene:k=>Object.hasOwn(PAIS,k)};abre();
})();
