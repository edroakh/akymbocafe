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
  for(let i=0;i<14;i++){const q=(t*.075+i*.127+.05)%1;const dy=(h-AL)*.33,y=q*(dy+AL-40)-dy;T.el['pet'+i].setAttribute('opacity',1-P(y,AL-190,AL-70));T.pon('pet'+i,`translate(${(i*61+t*34+Math.sin(t*1.4+i)*16)%680-30} ${y}) rotate(${t*45+i*50}) scale(1.5)`)}}}};

/* ---------- piezas para dibujar ciudades ---------- */
const V=515,r0=(x,y,w,h,c,k=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${k?` rx="${k}"`:''}/>`,pa=(d,c,x='')=>`<path d="${d}" fill="${c}"${x}/>`,ci=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,li=(d,c,w)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,gr=(x,y,s,h)=>`<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`,rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const arco=(x,y,w,h,c)=>pa(`M${x} ${y}V${y-h+w/2}A${w/2} ${w/2} 0 0 1 ${x+w} ${y-h+w/2}V${y}Z`,c),LUZ='#FFD98A',SOM=' opacity=".22"';
const arbol=(x,y,s,a,b,c)=>gr(x,y,s,`${pa('M-2 0L-1 -22H1.500L3 0Z','#3A1F5C')}${ci(-11,-26,13,a)}${ci(11,-25,14,a)}${ci(0,-36,15,b)}${ci(-13,-31,8,c)}${ci(6,-40,7,c)}`);
const pino=(x,y,s,a='#17408F',n='#EAF4FF')=>gr(x,y,s,r0(-2.5,-8,5,9,'#3A1F5C')+[0,1,2].map(i=>pa(`M${-22+i*5} ${-6-i*17}L0 ${-40-i*17}L${22-i*5} ${-6-i*17}Z`,a)+pa(`M${-9+i*1.5} ${-26-i*17}L0 ${-40-i*17}L${9-i*1.5} ${-26-i*17}L4 ${-23-i*17}L0 ${-28-i*17}L-4 ${-23-i*17}Z`,n)).join(''));
const cipres=(x,y,s,c='#17306F')=>gr(x,y,s,pa('M0 0C-11 -10 -10 -46 0 -74C10 -46 11 -10 0 0Z',c));
const pinoR=(x,y,s,a='#2C6A6A',b='#3F8A7A')=>gr(x,y,s,pa('M-3 0Q0 -40 -5 -70L5 -70Q3 -40 4 0Z','#4A2A5C')+pa('M-46 -66Q-48 -92 -18 -96Q0 -108 20 -96Q48 -92 46 -66Q0 -58 -46 -66Z',a)+pa('M-34 -80Q-30 -94 -12 -94Q0 -104 16 -94Q30 -92 33 -82Q0 -74 -34 -80Z',b));

const IC={
eiffel(){const H=340,f=k=>76*Math.exp(-3.25*k)+3,ks=rep;let L='',D='';for(let i=0;i<=30;i++){const k=i/30;L+=`${i?'L':'M'}${-f(k)} ${-H*k}`;D=`L${f(k)} ${-H*k}`+D}
 const g=(a,b,m)=>`M${-(f(a)-m)} ${-H*a}L${-(f(b)-m)} ${-H*b}H${f(b)-m}L${f(a)-m} ${-H*a}Z`,X=[];[[.02,.09],[.09,.17],[.22,.29],[.29,.36],[.42,.49],[.49,.56],[.56,.63],[.63,.7],[.7,.78],[.78,.86]].forEach(([a,b])=>{const w=a<.4?16:0;X.push(w?`M${-f(a)} ${-H*a}L${-f(b)+w} ${-H*b}M${-f(a)+w} ${-H*a}L${-f(b)} ${-H*b}M${f(a)} ${-H*a}L${f(b)-w} ${-H*b}M${f(a)-w} ${-H*a}L${f(b)} ${-H*b}`:`M${-f(a)} ${-H*a}L${f(b)} ${-H*b}M${f(a)} ${-H*a}L${-f(b)} ${-H*b}`)});
 return `<path fill-rule="evenodd" d="${L}${D}ZM-48 0Q-44 -52 0 -54Q44 -52 48 0Z${g(.225,.36,15)}" fill="#F4B860"/><path fill-rule="evenodd" d="M0 -${H}L3 -${H}${rep(31,i=>{const k=1-i/30;return`L${f(k)} ${-H*k}`})}H48Q44 -52 0 -54ZM0 ${-H*.225}H${f(.225)-15}L${f(.36)-15} ${-H*.36}H0Z" fill="#B4602E" opacity=".34"/>${li(X.join(''),'#A5562A',1.6)}${r0(-f(.19)-6,-H*.205,2*f(.19)+12,9,'#FFE0A3',2)}${r0(-f(.38)-5,-H*.395,2*f(.38)+10,8,'#FFE0A3',2)}${r0(-6,-H*.95,12,7,'#FFE0A3',2)}${r0(-1,-H-20,2,22,'#F4B860')}`},
bigben(){return r0(-23,-196,46,196,'#E8B870')+r0(6,-196,17,196,'#A5603A').replace('/>',SOM+'/>')+rep(4,i=>r0(-19+i*10.5,-150,5,140,'#C48A4C',2))+rep(5,i=>r0(-23,-30-i*30,46,2.5,'#F9DDA6'))+r0(-28,-206,56,10,'#F9DDA6',1)+r0(-26,-252,52,48,'#E8B870')+ci(0,-228,19,'#FFF7E6')+`<circle cx="0" cy="-228" r="19" fill="none" stroke="#8A4A2E" stroke-width="2.500"/>`+li('M0 -228V-241M0 -228L8 -223','#16237E',2.6)+r0(-29,-258,58,8,'#F9DDA6',1)+r0(-20,-278,40,20,'#C48A4C')+rep(4,i=>arco(-17+i*9.3,-259,6,16,LUZ))+pa('M-25 -278H25L6 -326H-6Z','#24408F')+pa('M4 -278H25L6 -326H1Z','#16237E')+r0(-1,-344,2,20,LUZ)+ci(0,-345,3,LUZ)},
parlamento(){return r0(-200,-66,400,66,'#D49A5C')+rep(27,i=>arco(-194+i*14.6,-10,7,44,i%4?LUZ:'#8A4A2E'))+r0(-200,-70,400,5,'#F9DDA6')+rep(14,i=>pa(`M${-199+i*29.5} -70L${-195+i*29.5} -92L${-191+i*29.5} -70Z`,'#D49A5C'))+r0(-196,-118,38,118,'#C48A4C')+rep(3,i=>r0(-190+i*11,-106,5,90,'#E8B870'))+rep(4,i=>pa(`M${-197+i*11.5} -118L${-194+i*11.5} -136L${-191+i*11.5} -118Z`,'#E8B870'))},
noria(){return li('M-34 0L0 -108L34 0','#C9D8FF',5)+`<g data-i="giro"><circle r="92" fill="none" stroke="#E9F0FF" stroke-width="4"/><circle r="82" fill="none" stroke="#9DB4F7" stroke-width="1.500"/>${rep(16,i=>`<path transform="rotate(${i*22.5})" d="M0 0V-92" stroke="#9DB4F7" stroke-width="1.200"/><g transform="rotate(${i*22.5}) translate(0 -98)"><ellipse rx="5" ry="6.500" fill="${i%4?'#FFF3E4':'#FF5A4A'}"/></g>`)}</g>`.replace('<g data-i="giro">','<g transform="translate(0 -108)"><g data-i="giro">')+'</g>'+ci(0,-108,6,'#fff')},
coliseo(){const w=172,xs=th=>w*Math.sin(th);let o=pa(`M${-w} 0V-168Q-120 -178 -40 -176L-20 -150L0 -156L14 -122L52 -124L${w} -114V0Q0 14 ${-w} 0Z`,'#E59A66')+pa(`M20 6V-122L52 -124L${w} -114V0Q90 7 20 6Z`,'#7A2F5A',SOM);
 const fila=(y,h,luz,n,x1)=>rep(n,i=>{const a=-1.42+i*(2.84/(n-1)),x=xs(a),q=Math.max(3,17*Math.cos(a));return x>x1?'':arco(x-q/2,y,q,h,luz)});
 o+=fila(-4,38,'#5A2352',15,999)+fila(-58,38,'#FFC27A',15,999)+fila(-110,34,'#FFC27A',15,-24);for(const y of[-50,-104])o+=pa(`M${-w} ${y+2}Q0 ${y+8} ${w} ${y+2}V${y-3}Q0 ${y+3} ${-w} ${y-3}Z`,'#F8C592');
 return o+rep(6,i=>r0(-160+i*22,-162,7,9,'#5A2352'))+pa(`M${-w} -168Q-120 -178 -40 -176V-171Q-120 -173 ${-w} -163Z`,'#F8C592')},
sanpedro(){return r0(-70,-54,140,54,'#B98FC0')+rep(8,i=>r0(-62+i*17,-46,7,40,'#E3C4E0'))+r0(-42,-84,84,32,'#C9A3CC')+rep(6,i=>r0(-36+i*13,-80,6,24,LUZ))+pa('M-44 -84C-44 -130 -20 -146 0 -148C20 -146 44 -130 44 -84Z','#7E8FE8')+li('M-22 -86Q-20 -130 0 -147M0 -86V-147M22 -86Q20 -130 0 -147','#C6D2FF',2)+r0(-7,-164,14,18,'#E3C4E0')+pa('M-8 -164L0 -178L8 -164Z','#7E8FE8')+li('M0 -178V-190M-4 -186H4',LUZ,2)},
alcala(){return r0(-140,-104,280,104,'#F0D3B4')+r0(-50,-128,100,128,'#F7E2CA')+r0(60,-104,80,104,'#8A3A5A').replace('/>',SOM+'/>')+[-1,0,1].map(i=>arco(i*62-19,0,38,84,'#4A2A7E')+arco(i*62-14,0,28,76,'#FFB86A')).join('')+[-1,1].map(i=>r0(i*116-13,-56,26,56,'#4A2A7E')+r0(i*116-9,-52,18,52,'#FFB86A')).join('')+rep(8,i=>r0([-137,-101,-90,-44,36,82,93,129][i],-98,7,98,'#FFF3E4'))+r0(-146,-112,292,9,'#FFF3E4')+r0(-54,-134,108,8,'#FFF3E4')+r0(-44,-154,88,22,'#F0D3B4')+pa('M-50 -154H50Q0 -188 -50 -154Z','#FFF3E4')+r0(-28,-149,56,12,'#C99A7E')+[-138,-108,-78,78,108,138].map(x=>pa(`M${x-5} -112L${x-3} -126H${x+3}L${x+5} -112Z`,'#F0D3B4')+ci(x,-130,4,'#F0D3B4')).join('')+pa('M-9 -170L-5 -190H5L9 -170Z','#F0D3B4')+ci(0,-194,5,'#F0D3B4')},
metropolis(){return r0(-52,-170,104,170,'#C98FB0')+r0(12,-170,40,170,'#5A2A7E').replace('/>',SOM+'/>')+rep(3,j=>rep(5,i=>arco(-46+i*20,-14-j*50,11,34,(i*2+j)%3?LUZ:'#5A3A8E')))+[-6,-60,-110,-166].map(y=>r0(-56,y,112,5,'#F2CBD8')).join('')+r0(-36,-206,72,40,'#D9A3BE')+rep(5,i=>arco(-31+i*13.5,-170,8,28,LUZ))+pa('M-38 -206C-38 -244 -16 -262 0 -266C16 -262 38 -244 38 -206Z','#2A2F8E')+li('M-19 -208Q-17 -248 0 -265M0 -208V-265M19 -208Q17 -248 0 -265',LUZ,2.4)+r0(-6,-280,12,16,LUZ)+pa('M-3 -278L0 -304L3 -278Z','#FFE9BD')+pa('M0 -292Q-14 -302 -24 -318Q-18 -290 -1 -284ZM0 -292Q14 -302 24 -318Q18 -290 1 -284Z','#FFE9BD')+ci(0,-306,3.6,'#FFE9BD')},
angel(){return r0(-62,-10,124,10,'#D9C6E8')+r0(-50,-20,100,10,'#EADCF2')+r0(-30,-54,60,34,'#F6EBF4')+r0(-34,-58,68,6,'#FFF')+[-38,38].map(x=>pa(`M${x-6} -20L${x-3} -40H${x+3}L${x+6} -20Z`,'#C79A5A')+ci(x,-43,4,'#C79A5A')).join('')+pa('M-10 -58L-8 -246H8L10 -58Z','#F6EBF4')+pa('M2 -58V-246H8L10 -58Z','#6A3A8E',SOM)+[-90,-130,-170,-210].map(y=>r0(-11,y,22,4,'#E0B25A',1)).join('')+pa('M-18 -262L-9 -246H9L18 -262Z','#E0B25A')+r0(-20,-267,40,6,'#FFE0A3',1)+pa('M-7 -267Q-9 -288 -3 -298H3Q9 -288 9 -267Z','#FFC94A')+ci(0,-304,5,'#FFC94A')+pa('M-2 -294Q-24 -304 -42 -334Q-46 -304 -26 -288Q-14 -280 -2 -284ZM2 -294Q24 -304 42 -334Q46 -304 26 -288Q14 -280 2 -284Z','#FFD86E')+li('M3 -295L17 -316','#FFC94A',3.4)+`<circle cx="19" cy="-321" r="5" fill="none" stroke="#FFE9A8" stroke-width="2.400"/>`+li('M0 -270Q8 -276 14 -270','#FFC94A',3)},
bellas(){const cu=(x,w,h)=>pa(`M${x-w} 0C${x-w} ${-h*.7} ${x-w*.4} ${-h} ${x} ${-h}C${x+w*.4} ${-h} ${x+w} ${-h*.7} ${x+w} 0Z`,'#FF9A4A')+li(`M${x-w*.5} -2Q${x-w*.45} ${-h*.75} ${x} ${-h}M${x} -2V${-h}M${x+w*.5} -2Q${x+w*.45} ${-h*.75} ${x} ${-h}`,'#FFD08A',2);
 return r0(-130,-62,260,62,'#EFE3F6')+r0(40,-62,90,62,'#5A3A9E').replace('/>',SOM+'/>')+rep(12,i=>i>4&&i<7?'':arco(-124+i*21.2,-6,11,42,i%3?LUZ:'#8E7AD0'))+r0(-134,-68,268,7,'#FFF')+r0(-36,-84,72,84,'#FAF2FC')+arco(-20,0,40,64,'#7A5AC0')+arco(-14,0,28,56,LUZ)+pa('M-40 -84Q0 -104 40 -84Z','#FFF')+gr(-82,-68,1,r0(-26,-10,52,11,'#EFE3F6')+gr(0,-9,1,cu(0,25,28)))+gr(82,-68,1,r0(-26,-10,52,11,'#EFE3F6')+gr(0,-9,1,cu(0,25,28)))+gr(0,-96,1,r0(-42,-18,84,20,'#EFE3F6')+rep(7,i=>r0(-37+i*11.4,-14,6,12,LUZ))+gr(0,-17,1,cu(0,41,46)+r0(-4,-60,8,14,'#EFE3F6')+pa('M0 -72L6 -60H-6Z',LUZ)))},
belem(){return r0(-54,-34,118,34,'#E9D6EA')+rep(5,i=>arco(-46+i*22,-6,11,18,i%2?'#6A5AC0':LUZ))+rep(9,i=>r0(-54+i*13.6,-42,8,9,'#FFF3F8'))+r0(-54,-35,118,4,'#FFF')+r0(-34,-126,58,92,'#F6E8F4')+r0(6,-126,18,92,'#5A3A9E').replace('/>',SOM+'/>')+r0(-24,-78,36,4,'#fff')+rep(3,i=>arco(-22+i*13,-52,8,20,LUZ))+rep(2,i=>arco(-18+i*18,-90,10,20,LUZ))+r0(-38,-134,66,9,'#fff')+rep(5,i=>r0(-38+i*14.4,-142,8,9,'#F6E8F4'))+r0(-24,-162,38,28,'#E9D6EA')+rep(4,i=>r0(-25+i*11,-169,7,8,'#fff'))+[[-54,-34],[64,-34],[-36,-126],[26,-126]].map(q=>r0(q[0]-6,q[1]-12,12,16,'#E9D6EA')+pa(`M${q[0]-8} ${q[1]-12}Q${q[0]} ${q[1]-30} ${q[0]+8} ${q[1]-12}Z`,'#FF8A5C')).join('')+li('M-5 -169V-196','#E9D6EA',2)+pa('M-4 -196H16L11 -190L16 -184H-4Z','#FF5A4A')},
puente(){const y=-70;return li(`M-360 -92Q-250 -60 -150 -176Q0 0 150 -176Q250 -60 360 -92`,'#FF6A4A',4)+rep(35,i=>{const x=-340+i*20,a=Math.abs(x),t=a<150?a/150:0,k=a<150?-176+ (1-t*t)*88:a<360?-176+Math.min(100,(a-150)*.95):-70;return a<=150||a<260?li(`M${x} ${Math.min(k,y)}V${y}`,'#FF9A7A',1.4):''})+r0(-420,y,840,8,'#FF6A4A')+r0(-420,y+8,840,4,'#A5305A')+[-150,150].map(x=>r0(x-13,-178,7,178,'#FF6A4A')+r0(x+6,-178,7,178,'#C23A4A')+[-160,-124,-40].map(q=>r0(x-10,q,20,5,'#FF6A4A')).join('')+li(`M${x-8} -38L${x+8} -4M${x+8} -38L${x-8} -4`,'#C23A4A',3)+r0(x-20,-4,40,10,'#5A5AB8',3)).join('')},
castillo(){const t=(x,w,h)=>r0(x,-h,w,h,'#E8B890')+rep(Math.round(w/10),i=>r0(x+i*(w/Math.round(w/10)),-h-6,5.5,7,'#E8B890'));return t(-80,160,34)+t(-84,26,56)+t(-30,30,66)+t(20,22,52)+t(60,28,60)+[-74,-18,28,70].map(x=>arco(x,-24,6,14,'#5A2A6E')).join('')+li('M-15 -72V-98','#E8B890',2)+pa('M-14 -98H8L2 -91L8 -84H-14Z','#FF5A4A')},
empire(){const c='#7F92F0',d='#5468D0',w=(x,y,a,b)=>rep(Math.floor(a/9),i=>rep(Math.floor(b/13),j=>(i*7+j*5)%4?r0(x+3+i*9,y+6+j*13,4,7,LUZ):''));return r0(-46,-90,92,90,d)+w(-46,-90,92,88)+r0(-34,-222,68,222,c)+r0(12,-222,22,222,'#2A2F9E').replace('/>',SOM+'/>')+w(-32,-222,66,214)+r0(-24,-246,48,26,d)+w(-22,-246,46,24)+r0(-14,-264,28,20,c)+r0(-8,-284,16,22,'#FFE0A3')+pa('M-8 -284L-2 -298H2L8 -284Z','#FFC94A')+r0(-1.2,-330,2.4,34,'#fff')+`<circle data-i="punta" cx="0" cy="-331" r="3.500" fill="#FF5A4A"/>`},
chrysler(){return r0(-26,-196,52,196,'#6A7DE0')+r0(8,-196,18,196,'#2A2F9E').replace('/>',SOM+'/>')+rep(4,i=>rep(14,j=>(i*3+j)%4?r0(-21+i*12,-188+j*13,5,7,LUZ):''))+pa('M-26 -196C-24 -232 -8 -250 0 -286C8 -250 24 -232 26 -196Z','#DCE6FF')+[[24,-198],[18,-214],[12,-230]].map(([a,y])=>`<path d="M${-a} ${y}A${a} ${a*1.05} 0 0 1 ${a} ${y}" fill="none" stroke="#8094E8" stroke-width="2.400"/>`).join('')+rep(5,i=>pa(`M${-18+i*9} -200l3.500 -8l3.500 8Z`,LUZ))+rep(3,i=>pa(`M${-11+i*8} -216l3 -8l3 8Z`,LUZ))+r0(-1,-318,2,34,'#fff')},
libertad(){return r0(-44,-14,88,14,'#C79A8E')+pa('M-30 -14L-24 -74H24L30 -14Z','#E8C0A8')+pa('M6 -14V-74H24L30 -14Z','#5A2A6E',SOM)+r0(-28,-80,56,7,'#F8DCC4')+r0(-12,-62,24,34,'#C79A8E')+pa('M-19 -80Q-17 -128 -12 -150Q-4 -160 8 -152Q15 -128 18 -80Z','#6FD0C0')+li('M-8 -84Q-6 -120 0 -148M4 -84Q5 -118 4 -140M12 -84Q11 -110 8 -130','#3F9E9A',2)+pa('M8 -148L22 -186L29 -183L17 -136Z','#6FD0C0')+r0(20,-192,12,6,'#FFC531',2)+pa('M26 -194Q17 -204 27 -218Q36 -204 26 -194Z','#FFC531')+ci(0,-164,9,'#8BE0D0')+rep(7,i=>`<path transform="translate(0 -168) rotate(${-66+i*22})" d="M-2 -6L0 -20L2 -6Z" fill="#6FD0C0"/>`)+pa('M-18 -140L-6 -146L-3 -120L-15 -114Z','#3F9E9A')},
puerta(){const t=(y,w,h)=>r0(-w*.4,y-h,w*.8,h,'#C23A3A')+rep(9,i=>r0(-w*.38+i*w*.089,y-h+4,w*.05,h-6,i%2?'#1F7A78':LUZ))+pa(`M${-w*.62} ${y-h+6}Q${-w*.5} ${y-h-4} ${-w*.4} ${y-h-30}H${w*.4}Q${w*.5} ${y-h-4} ${w*.62} ${y-h+6}Q0 ${y-h-8} ${-w*.62} ${y-h+6}Z`,'#1B2F8E')+rep(17,i=>li(`M${-w*.38+i*w*.0475} ${y-h-28}L${-w*.52+i*w*.065} ${y-h}`,'#3A55C0',1.3))+r0(-w*.41,y-h-34,w*.82,6,'#EAF0FF',2)+pa(`M${-w*.62} ${y-h+6}Q0 ${y-h-8} ${w*.62} ${y-h+6}L${w*.57} ${y-h+10}Q0 ${y-h-2} ${-w*.57} ${y-h+10}Z`,'#2FA39A');
 return pa('M-140 0L-130 -62H130L140 0Z','#C9BEDC')+pa('M40 0V-62H130L140 0Z','#4A3A8E',SOM)+[-44,-22].map(y=>li(`M-136 ${y}H136`,'#A597C4',1.4)).join('')+[[-74,28],[0,38],[74,28]].map(([x,w])=>arco(x-w/2,0,w,46,'#2A1F6E')+arco(x-w/2+5,0,w-10,40,'#FFB86A')).join('')+r0(-134,-68,268,7,'#EAE2F4')+t(-66,232,28)+t(-126,190,24)},
namsan(){return r0(-3,-150,6,30,'#fff')+r0(-1,-190,2,44,'#FF6A5A')+pa('M-7 0L-5 -92H5L7 0Z','#E9F0FF')+pa('M1 0V-92H5L7 0Z','#3A3A9E',SOM)+pa('M-20 -92L-26 -106H26L20 -92Z','#9DB4F7')+r0(-28,-116,56,11,LUZ,3)+r0(-24,-126,48,10,'#E9F0FF',3)+r0(-15,-134,30,9,'#9DB4F7',3)+`<circle data-i="punta" cx="0" cy="-191" r="3" fill="#FF8A6A"/>`},
montes(){const n=(d,c)=>pa(d,c);return n('M-340 0L-250 -120L-214 -96L-150 -190L-112 -150L-40 -290Q-22 -306 0 -300L30 -262L62 -274L120 -176L156 -196L230 -96L262 -112L350 0Z','#8FA8F5')+n('M-150 -190L-112 -150L-40 -290Q-22 -306 0 -300L30 -262L62 -274L120 -176L156 -196L230 -96L262 -112L350 0H160L110 -70L70 -90L40 -160L8 -196L-6 -160L-40 -130L-60 -60L-110 0H-340L-250 -120L-214 -96Z','#FFF8F2')+n('M0 -300L30 -262L62 -274L120 -176L156 -196L230 -96L262 -112L350 0H210L170 -90L130 -110L100 -180L56 -214L30 -200Z','#C3CFFA')+n('M-150 -190L-112 -150L-128 -110L-170 -84L-190 -40L-230 0H-300L-214 -96ZM-60 -250L-20 -200L-44 -170L-76 -150L-100 -96L-112 -150Z','#D6DEFC')+n('M-340 0L-280 -40L-240 -22L-180 -58L-120 -26L-60 -70L0 -30L60 -64L130 -24L190 -60L260 -22L310 -44L350 0Z','#5E78DC')},
chalet(){return r0(-40,-24,80,24,'#E9DDF0')+r0(-40,-52,80,30,'#B0623E')+rep(7,i=>r0(-40+i*13,-52,2,30,'#8A4530'))+pa('M-32 -52L0 -82L32 -52Z','#B0623E')+[-26,-2,20].map(x=>r0(x-5,-46,13,14,LUZ,1)).join('')+r0(-6,-72,12,12,LUZ,1)+r0(-46,-29,92,6,'#D98A52')+rep(12,i=>r0(-44+i*7.8,-37,2.4,9,'#D98A52'))+r0(-10,-20,14,20,'#5A2A3E')+r0(14,-18,16,11,LUZ)+pa('M-60 -44L0 -96L60 -44L55 -38L0 -84L-55 -38Z','#8A4530')+pa('M-62 -48L0 -102L62 -48L58 -42Q30 -66 0 -92Q-30 -66 -58 -42Z','#FFFFFF')+r0(20,-92,10,20,'#8A4530')+r0(18,-96,14,6,'#fff',2)},
iglesia(){return r0(-10,-52,64,52,'#F3E4EC')+pa('M-14 -52L22 -82H46L58 -52Z','#fff')+rep(3,i=>arco(4+i*16,-14,8,24,LUZ))+r0(-34,-96,28,96,'#FFF3EE')+r0(-14,-96,8,96,'#5A3A9E').replace('/>',SOM+'/>')+arco(-25,-66,10,18,LUZ)+ci(-20,-50,6,'#16237E')+r0(-38,-100,36,6,'#C7B4DC')+pa('M-35 -100Q-36 -122 -23 -130L-20 -184L-17 -130Q-4 -122 -5 -100Z','#2E57C8')+li('M-20 -184V-198M-25 -193H-15',LUZ,2.2)},
gremio(k=0,w=58,h=130){const c=['#D9603F','#F0A95A','#B84A5A','#E8C48A','#C9553A'][k%5],d='#FFF3E4';let p=`M${-w/2} 0V${-h}`;const n=4,st=w/2/(n+.6);for(let i=0;i<n;i++)p+=`v-12h${st}`;p+=`v-12h${w-2*st*n}v12`;for(let i=0;i<n;i++)p+=`h${st}v12`;p+='V0Z';return pa(p,c)+`<g opacity=".16">${r0(w*.18,-h,w*.32,h,'#2A0F5A')}</g>`+rep(Math.floor((h-28)/34),j=>rep(3,i=>r0(-w/2+8+i*(w-16-10)/2,-h+7+j*34,10,20,(i+j+k)%4?LUZ:'#3A2A7E',1)))+r0(-5,-h-26,10,14,LUZ,5)+[-h-1,-h+34].map(y=>r0(-w/2,y,w,3,d)).join('')+arco(-7,0,14,22,'#3A1F5C')},
campanario(){return r0(-34,-150,68,150,'#D9774A')+r0(12,-150,22,150,'#3A1250').replace('/>',SOM+'/>')+rep(3,i=>arco(-25+i*20,-86,10,46,LUZ))+arco(-12,0,24,40,'#3A1F5C')+[-148,-80].map(y=>r0(-38,y,76,6,'#FFE0BD')).join('')+[-34,34].map(x=>pa(`M${x-5} -150L${x} -178L${x+5} -150Z`,'#FFE0BD')).join('')+r0(-24,-222,48,74,'#E8905A')+rep(2,i=>arco(-18+i*20,-162,14,44,LUZ))+r0(-28,-226,56,6,'#FFE0BD')+pa('M-19 -226V-272L-12 -282H12L19 -272V-226Z','#D9774A')+arco(-6,-232,12,34,LUZ)+rep(5,i=>pa(`M${-14+i*6} -280L${-12+i*6} -294L${-10+i*6} -280Z`,'#FFE0BD'))+ci(0,-186+60,0,'#fff')},
atomium(){const p=[[0,-20],[-40,-52],[40,-52],[0,-76],[-40,-112],[40,-112],[0,-140],[0,-20],[0,-76]],e=[[0,1],[0,2],[0,3],[1,3],[2,3],[1,4],[2,5],[3,4],[3,5],[4,6],[5,6],[3,6]];return li(e.map(([a,b])=>`M${p[a][0]} ${p[a][1]}L${p[b][0]} ${p[b][1]}`).join(''),'#C9D8FF',4)+li('M-14 0L0 -20L14 0','#C9D8FF',4)+p.slice(0,7).map(q=>ci(q[0],q[1],14,'#E9F0FF')+pa(`M${q[0]+4} ${q[1]-13}A14 14 0 0 1 ${q[0]-6} ${q[1]+12.6}A18 18 0 0 0 ${q[0]+4} ${q[1]-13}Z`,'#8FA8F5')+ci(q[0]-5,q[1]-4,2.4,LUZ)+ci(q[0]+1,q[1]-4,2.4,LUZ)).join('')},
volcanes(){return pa('M-380 0C-300 -40 -250 -120 -210 -132L-190 -122L-170 -140L-146 -128L-124 -136C-80 -120 -40 -50 20 0Z','#5A62D0')+pa('M-210 -132L-190 -122L-170 -140L-146 -128L-124 -136Q-104 -128 -86 -108L-110 -112L-130 -98L-150 -112L-176 -100L-196 -112L-236 -106Q-222 -126 -210 -132Z','#FFF3E9')+pa('M-60 0C30 -40 90 -140 118 -196Q130 -204 142 -196Q152 -192 160 -196C190 -130 250 -40 350 0Z','#4C56C8')+pa('M140 -197Q152 -192 160 -196C190 -130 250 -40 350 0H200Q160 -90 140 -197Z','#3A42AE')+pa('M118 -196Q130 -204 142 -196Q152 -192 160 -196Q172 -170 188 -146L172 -152L160 -132L146 -154L130 -134L118 -152L94 -146Q108 -174 118 -196Z','#FFF3E9')+gr(168,-226,.5,nube(0,0,1,'#FFE3E6',.85))+gr(204,-250,.7,nube(0,0,.8,'#FFE3E6',.6))},
haus(k=0,w=74,h=96){const c=['#6F7FDC','#7F8CE6','#6272D0'][k%3];return r0(-w/2,-h,w,h,c)+rep(Math.floor(h/28),j=>rep(4,i=>r0(-w/2+8+i*(w-24)/3,-h+8+j*28,8,16,(i*3+j+k)%4?LUZ:'#3A49A8',1)))+rep(Math.floor(h/28),j=>r0(-w/2-2,-h+26+j*28,w+4,2,'#B9C6FF'))+pa(`M${-w/2-2} ${-h}L${-w/2+6} ${-h-24}H${w/2-6}L${w/2+2} ${-h}Z`,'#26348F')+rep(3,i=>arco(-w/2+13+i*(w-36)/2,-h-3,10,16,LUZ))+r0(-w/2+10,-h-36,7,14,'#B9604A')+r0(w/2-20,-h-34,7,12,'#B9604A')},
tranvia(){return li('M0 -44L-10 -58H12','#0B1452',2.4)+r0(-40,-44,80,8,'#FFF3E4',4)+r0(-44,-37,88,30,'#FFC531',4)+rep(6,i=>r0(-39+i*13.4,-33,10,13,i===0||i===5?'#9DB4F7':'#FFF3C9',1.500))+r0(-44,-17,88,3,'#FFF3E4')+r0(-36,-8,72,5,'#16237E',2)+ci(-20,-3,5,'#0B1452')+ci(20,-3,5,'#0B1452')+ci(-40,-13,2.6,'#FFF3C9')},
puesta(w,t,k){return r0(-30,-34,60,35,w)+`<g opacity=".14">${r0(8,-34,22,35,'#2A0F5A')}</g>`+pa('M-38 -32L-22 -56H22L38 -32Z',t)+r0(12,-68,9,18,t)+r0(-22,-24,14,13,LUZ,1)+li('M-15 -24V-11M-22 -17.500H-8',k,1.6)+r0(8,-24,14,13,LUZ,1)+li('M15 -24V-11M8 -17.500H22',k,1.6)+r0(-5,-20,11,21,k,1)},
azul(){return r0(-36,-36,72,37,'#2F62E8')+r0(-38,-41,76,7,'#E5533A')+[-22,20].map(x=>r0(x-8,-27,16,18,'#E5533A',1)+r0(x-5.5,-24,11,13,LUZ)).join('')+arco(-7,1,14,27,'#3FA06A')+rep(5,i=>pa(`M${-37+i*3} 1V${-10-(i%2)*5}h2V1Z`,'#4FAE72'))+gr(43,1,1,li('M0 0V-26M0 -10H-7V-18M0 -14H7V-22','#3FA06A',5))},
hanok(){return r0(-34,-26,68,27,'#FFF3E4')+rep(5,i=>r0(-34+i*16.2,-26,3,27,'#8A4530'))+rep(4,i=>r0(-29+i*16.2,-20,10,13,LUZ))+r0(-38,-2,76,5,'#C9BEDC')+pa('M-56 -24Q-40 -30 -30 -50H30Q40 -30 56 -24Q0 -31 -56 -24Z','#26348F')+rep(9,i=>li(`M${-26+i*6.5} -49L${-42+i*10.5} -27`,'#4A60C8',1.2))+r0(-31,-54,62,5,'#EAF0FF',2)},
ladrillo(){return r0(-26,-62,52,63,'#B8553F')+`<g opacity=".16">${r0(6,-62,20,63,'#2A0F5A')}</g>`+r0(-29,-67,58,7,'#F2CBA8')+rep(3,i=>rep(2,j=>i===1&&j===1?'':r0(-20+i*15,-54+j*24,9,14,LUZ,1)))+r0(-5,-22,11,23,'#3A1F5C')+pa('M-10 1H11L15 7H-14Z','#F2CBA8')+li('M8 -67V-76M20 -67V-76','#5A2A4E',2)+r0(5,-90,18,15,'#8A5A4A')+pa('M3 -90L14 -99L25 -90Z','#5A2A4E')},
cabinaT(){return r0(-9,-38,18,39,'#E5352B',2)+pa('M-10 -37Q0 -45 10 -37Z','#E5352B')+rep(3,i=>rep(2,j=>r0(-6+j*6.5,-30+i*9,5.5,7.5,'#FFF3C9')))+r0(-6,-35,12,3,'#FFF3E4')},
casaL(k=0){const c=['#FFE3C2','#FFC1B0','#BFE3F5','#FFF3E4','#FFD98A'][k%5];return r0(-17,-34,34,34,c)+pa('M-20 -33L-12 -46H12L20 -33Z','#E8643F')+r0(-11,-26,7,10,'#3A49A8')+r0(4,-26,7,10,LUZ)+r0(-4,-13,8,13,'#8A3A5A')}
};
/* barquitos y otros que pasan */
const MV={
bateau:pa('M-54 0H54L44 14H-46Z','#FFF3E4')+r0(-44,-16,82,16,'#9DD4FF')+rep(8,i=>r0(-41+i*10,-13,7,10,LUZ,1))+r0(-48,-20,90,5,'#FFF3E4',2)+r0(-46,5,90,3,'#E5352B'),
bus:r0(-34,-44,68,42,'#E5352B',5)+r0(-30,-40,60,12,'#FFE9BD',2)+r0(-30,-22,46,11,'#FFE9BD',2)+[-16,-1,14].map(x=>r0(x,-40,2,12,'#E5352B')).join('')+r0(19,-22,10,18,'#9DB4F7',1)+ci(-19,-2,7,'#101C6B')+ci(19,-2,7,'#101C6B')+ci(-19,-2,2.6,'#C9D8FF')+ci(19,-2,2.6,'#C9D8FF'),
remo:pa('M-34 0H34Q26 13 14 13H-16Q-28 13 -34 0Z','#B0553E')+r0(-34,-2,68,4,'#FFD08A',2)+li('M-6 2L-28 18M10 2L30 18','#FFD08A',2.4)+ci(-2,-15,5,'#FFCFA0')+pa('M-9 0Q-8 -11 -2 -11Q5 -11 6 0Z','#FFC531'),
trajinera:pa('M-54 0H54L46 12H-46Z','#FF5A8A')+r0(-50,3,100,3,'#FFC531')+r0(-34,-26,4,26,'#FFC531')+r0(30,-26,4,26,'#FFC531')+pa('M-42 -26Q0 -40 42 -26Z','#00BFFF')+pa('M-50 0V-24Q-42 -44 -32 -24V0H-37V-22Q-41 -32 -45 -22V0Z','#FFC531')+rep(6,i=>ci(-49+i*3.6,-24-Math.sin(i/5*Math.PI)*12,3.4,['#FF5A8A','#fff','#9B7BE0'][i%3]))+rep(4,i=>r0(-24+i*13,-9,8,7,['#E5352B','#FFC531','#7DC45A','#FF9A4A'][i],2)),
velero:pa('M-30 0H34Q26 13 14 13H-16Q-26 13 -30 0Z','#FFF3E4')+r0(-29,2,60,3,'#FF5A4A')+r0(-1,-62,2.4,62,'#C79A6E')+pa('M4 -60Q34 -30 32 -6H4Z','#FFF3E4')+pa('M-4 -52Q-24 -24 -24 -6H-4Z','#FF9A6A'),
ferry:pa('M-56 0H56L48 14H-48Z','#FF8A3C')+r0(-48,-14,96,14,'#FFB06A')+rep(9,i=>r0(-44+i*10,-11,6,7,'#FFF3C9',1))+r0(-36,-26,72,12,'#FF8A3C')+rep(6,i=>r0(-31+i*11,-23,6,6,'#FFF3C9',1))+r0(-6,-38,10,13,'#16237E')+r0(-6,-38,10,3,'#FFC531'),
farol:pa('M-26 0Q0 10 26 0L18 10H-18Z','#1F7A78')+[-20,-10,0,10,20].map((x,i)=>pa(`M${x-9} 0Q${x-10} -14 ${x} ${-22+Math.abs(i-2)*3}Q${x+10} -14 ${x+9} 0Z`,i%2?'#FF9DBF':'#FFC1D6')).join('')+ci(0,-9,5,'#FFF3C9'),
cisne:pa('M-24 0Q-30 -14 -14 -14Q0 -16 8 -8Q14 -4 14 -16Q14 -34 24 -34Q32 -34 32 -26L26 -26Q22 -26 22 -18Q24 4 6 6H-12Q-22 6 -24 0Z','#FFF8F2')+pa('M31 -28L40 -24L31 -23Z','#FF8A3C')+ci(27,-29,1.5,'#101C6B')+pa('M-18 -4Q-4 -12 6 -2Q-6 4 -18 -4Z','#D6DEFC'),
cabina:li('M0 -30V-14','#E9F0FF',2.6)+ci(0,-31,4,'#E9F0FF')+r0(-22,-15,44,32,'#E5352B',7)+r0(-17,-10,34,14,'#FFF3C9',2)+r0(-1,-10,2,14,'#E5352B')+r0(-22,7,44,3,'#FFF3E4')
};
/* lo que enmarca el paisaje arriba a la izquierda */
const HO={
dorada:q=>[0,75,150,225,300].map((a,i)=>`<path transform="rotate(${a+q*20})" d="M0 0Q-8 -8 0 -19Q8 -8 0 0Z" fill="${['#FFC531','#F7A531','#FFD86E'][(i+q)%3]}"/>`).join(''),
rosa:q=>[0,72,144,216,288].map(a=>`<path transform="rotate(${a})" d="M0 0Q-12 -5 -8 -14Q0 -18 8 -14Q12 -5 0 0Z" fill="${a%144?'#FF5A6A':'#FF7A84'}"/>`).join('')+ci(0,0,6,'#E5352B')+li('M-3 1Q0 -5 3 0','#FFB3B8',1.4),
limon:q=>q%3?[-40,30,160].map(a=>`<path transform="rotate(${a+q*30})" d="M0 0Q-8 -8 0 -20Q8 -8 0 0Z" fill="${a>0?'#5FAE72':'#7CC98A'}"/>`).join(''):`<path d="M0 -13Q11 -10 11 1Q10 12 0 17Q-10 12 -11 1Q-11 -10 0 -13Z" fill="#FFD23C"/><path d="M-5 -6Q-8 0 -5 6" stroke="#FFF3B0" stroke-width="2.400" fill="none" stroke-linecap="round"/>`,
clavel:q=>rep(9,i=>`<path transform="rotate(${i*40})" d="M0 0L-7 -13L-3 -12L0 -16L3 -12L7 -13Z" fill="${i%2?'#FF5A4A':'#E5352B'}"/>`)+rep(6,i=>`<path transform="rotate(${i*60+20})" d="M0 0L-4 -8L0 -10L4 -8Z" fill="#FF8A7A"/>`),
jaca:q=>[0,60,120,180,240,300].map((a,i)=>`<path transform="rotate(${a+q*13})" d="M-2 0L-4 -11Q-7 -15 -2 -16Q0 -18 2 -16Q7 -15 4 -11L2 0Z" fill="${i%2?'#A98AF0':'#C6AEFA'}"/>`).join('')+ci(0,0,3,'#7A5AD0'),
buga:q=>[0,120,240].map(a=>`<path transform="rotate(${a+q*25})" d="M0 0Q-13 -8 0 -20Q13 -8 0 0Z" fill="${a?'#FF5AA0':'#FF86BC'}"/>`).join('')+ci(0,0,2.6,'#FFF3C9'),
maple:q=>`<g transform="rotate(${q*37})"><path d="M0 14L-1 6L-10 9L-8 3L-15 -2L-9 -4L-11 -10L-4 -7L0 -16L4 -7L11 -10L9 -4L15 -2L8 3L10 9L1 6Z" fill="${['#FF6A4A','#FF9A3C','#E5352B'][q%3]}"/></g>`,
gink:q=>[0,130,240].map((a,i)=>`<path transform="rotate(${a+q*21})" d="M0 0L-1 -5C-10 -5 -13 -13 -9 -17Q-4 -15 0 -18Q4 -15 9 -17C13 -13 10 -5 1 -5Z" fill="${i%2?'#FFC531':'#FFDA6E'}"/>`).join(''),
nieve:q=>rep(13,i=>`<path transform="rotate(${i*27.7+q*10})" d="M0 0L0 ${i%2?-17:-21}" stroke="${i%2?'#2E7A7A':'#3F9A8E'}" stroke-width="3.4" stroke-linecap="round"/>`)+pa('M-9 -4Q-6 -11 0 -9Q7 -11 9 -4Q0 0 -9 -4Z','#fff'),
hiedra:q=>[0,90,200,290].map((a,i)=>`<path transform="rotate(${a+q*17})" d="M0 0L-8 -5L-7 -12L0 -18L7 -12L8 -5Z" fill="${i%2?'#4FAE8A':'#7CCBA0'}"/>`).join('')
};
const RAMA=(t,h)=>`<path d="M-40 ${h*.045}Q60 ${h*.075} 118 ${h*.06}Q160 ${h*.052} 206 ${h*.085}M60 ${h*.068}Q88 ${h*.11} 134 ${h*.125}M8 ${h*.058}Q18 ${h*.12} 52 ${h*.165}" stroke="#2A1650" stroke-width="5" fill="none" stroke-linecap="round"/>`+[[205,.086,1.1],[184,.07,1],[160,.056,1.2],[136,.066,.9],[112,.05,1.1],[134,.126,1.15],[112,.118,.95],[92,.1,1.1],[52,.166,1.15],[36,.142,1],[22,.115,1.15],[74,.058,1.15],[44,.076,1],[10,.05,1.3],[58,.036,1]].map((q,i)=>gr(q[0],h*q[1],q[2],HO[t](i))).join('');
const orilla=(c='#17237E')=>pa(`M-160 ${V+52}V${V-34}Q-10 ${V-66} 116 ${V-32}Q216 ${V-4} 262 ${V+16}Q90 ${V+52} -160 ${V+52}Z`,c);
const olas=[[540,22,54],[575,54,34],[40,84,60],[350,118,46],[150,140,54],[480,130,64]].map(q=>r0(q[0],V+q[1],q[2],2.5,'#BFD0FF',1.2)).join('');
const lomas=(c,k)=>pa(`M-140 ${V}V${V-60*k}Q-20 ${V-120*k} 90 ${V-70*k}Q190 ${V-130*k} 310 ${V-76*k}Q440 ${V-140*k} 560 ${V-70*k}Q660 ${V-110*k} 760 ${V-60*k}V${V}Z`,c);
const AZ=['#5B62CF','#6A6FD8','#5058C4'],AZ2=['#2C3BA8','#24329A','#3444B4'];
/* cielo: arriba, medio, bajo, casi horizonte, horizonte */
const VI={
paris:{n:'París',cielo:['#0C1A6B','#2A3DB4','#7A6FDC','#E09AC8','#FFC08A'],luna:[150,196,34],hoja:'dorada',
 c1:()=>casas(41,-140,760,V,26,52,AZ,.2),c2:()=>[60,140,212,520,596,672].map((x,i)=>gr(x,V,1,IC.haus(i,76,[92,108,84,104,90,112][i]))).join(''),
 c3:()=>`<g transform="translate(366 ${V-338})"><g data-i="haz" opacity=".28"><path d="M0 0L-420 -46V46Z" fill="#FFF3C9"/><path d="M0 0L420 -46V46Z" fill="#FFF3C9"/></g></g>`+gr(366,V,1,`<circle cx="0" cy="-130" r="190" fill="url(#hal)"/>`+IC.eiffel()),
 c4:()=>orilla()+[[10,-46,1.5],[66,-46,1.7],[128,-26,1.4],[190,-8,1.05]].map(q=>arbol(q[0],V+q[1]+6,q[2],'#E08A3C','#F7A531','#FFC96A')).join('')+[96,160].map(x=>li(`M${x} ${V-22+(x-96)*.24}V${V-74+(x-96)*.24}`,'#0B1452',3)+ci(x,V-78+(x-96)*.24,6,'#FFE9A8')).join(''),
 mv:['bateau',420,330,94,1.25],ref:[366,'#FFC531']},
londres:{n:'Londres',cielo:['#0B1A66','#26409E','#5F7CC8','#A9B4DC','#F2C8B0'],luna:[500,150,40],hoja:'rosa',
 c1:()=>casas(17,-140,760,V,30,74,AZ,.2),c2:()=>`<g transform="translate(168 ${V-10}) scale(1.12)">${IC.noria()}</g>`,
 c3:()=>gr(560,V,1.02,IC.parlamento())+gr(384,V,1.02,`<circle cx="0" cy="-210" r="150" fill="url(#hal)"/>`+IC.bigben()),
 c4:()=>`<g>${pa(`M-140 ${V+92}V${V+34}H760V${V+92}H700A60 40 0 0 0 580 ${V+92}H540A60 40 0 0 0 420 ${V+92}H380A60 40 0 0 0 260 ${V+92}H220A60 40 0 0 0 100 ${V+92}H60A60 40 0 0 0 -60 ${V+92}Z`,'#17237E')}${r0(-140,V+28,900,7,'#5FB79E')}${rep(38,i=>r0(-140+i*24,V+16,3,13,'#5FB79E'))}${r0(-140,V+14,900,3.5,'#8AD6BE')}${[40,240,400,560].map(x=>li(`M${x} ${V+16}V${V-30}`,'#0B1452',3)+ci(x,V-33,6,'#FFE9A8')).join('')}</g>`,
 mv:['bus',90,300,27,1.15],ref:[384,'#FFC96A'],alto:92},
italia:{n:'Roma',cielo:['#141A6E','#3A3DB0','#8E63C8','#F08A8E','#FFC07A'],luna:[160,190,34],hoja:'limon',
 c1:()=>lomas('#6A5AC8',1.1)+gr(150,V-34,1,IC.sanpedro()),c2:()=>casas(12,-140,190,V,22,46,['#8A5AB8','#9A66C0','#7A50AE'],.25)+pinoR(236,V,1.5)+pinoR(596,V,1.8),
 c3:()=>gr(410,V+2,1.06,`<circle cx="0" cy="-90" r="210" fill="url(#hal)"/>`+IC.coliseo()),
 c4:()=>orilla('#1B1F78')+cipres(-6,V-26,1.9)+cipres(30,V-30,1.6)+pinoR(104,V-22,1.45,'#24596A','#357A7A')+cipres(176,V+2,1.15)+cipres(204,V+8,.9),
 mv:['remo',400,340,96,1.35],ref:[410,'#FFA86A']},
madrid:{n:'Madrid',cielo:['#101A6E','#3B3AAE','#A05CC0','#FF7F80','#FFC26A'],luna:[492,132,40],hoja:'clavel',
 c1:()=>[[430,170],[470,200],[512,186],[550,160]].map(q=>r0(q[0],V-q[1],26,q[1],'#7A5CC4')+rep(9,j=>r0(q[0]+4,V-q[1]+10+j*15,18,3,'#FFC9A0'))).join('')+casas(31,-140,760,V,30,64,['#7A5CC4','#8A66CC','#6E54BA'],.2),
 c2:()=>casas(8,400,760,V,50,110,['#5A3AA8','#4E349A','#6644B4'],.32)+gr(142,V,1.05,IC.metropolis()),
 c3:()=>gr(392,V,1.12,`<circle cx="0" cy="-70" r="200" fill="url(#hal)"/>`+IC.alcala()),
 c4:()=>orilla('#221C78')+[[-10,-44,1.6],[44,-46,1.8],[118,-26,1.4],[176,-10,1.1]].map(q=>arbol(q[0],V+q[1]+6,q[2],'#2F8A7A','#46A88A','#7CCBA0')).join(''),
 mv:['remo',420,350,92,1.35],ref:[392,'#FFB86A']},
cdmx:{n:'CDMX',cielo:['#14186E','#3F3AB4','#8A5CD0','#E878B4','#FFB27A'],luna:[122,206,30],hoja:'jaca',
 c1:()=>gr(330,V,1.12,IC.volcanes()),c2:()=>casas(19,-140,760,V,30,84,['#5A48BC','#6A54C8','#4E3EAE'],.28)+r0(556,V-210,34,210,'#5A48BC')+rep(13,j=>r0(561,V-202+j*15,24,4,LUZ))+r0(564,V-232,18,22,'#6A54C8')+r0(572,V-282,2.5,52,'#FFF3E4'),
 c3:()=>gr(480,V,.98,IC.bellas())+gr(300,V,1.05,`<circle cx="0" cy="-250" r="120" fill="url(#hal)"/>`+IC.angel()),
 c4:()=>orilla('#1E1B78')+[[-6,-44,1.7],[60,-46,1.95],[130,-24,1.5],[190,-8,1.1]].map(q=>arbol(q[0],V+q[1]+6,q[2],'#8A66D8','#A98AF0','#C6AEFA')).join(''),
 mv:['trajinera',420,340,96,1.3],ref:[300,'#FFC94A']},
lisboa:{n:'Lisboa',cielo:['#0E1F74','#2E4FC0','#6F8CE8','#F0A0A8','#FFC98A'],luna:[470,136,38],hoja:'buga',
 c1:()=>lomas('#6A78D8',.8)+gr(500,V,.92,IC.puente()),c2:()=>'',
 c3:()=>pa(`M-160 ${V}V${V-150}Q-20 ${V-214} 110 ${V-186}Q230 ${V-168} 300 ${V-84}Q340 ${V-20} 390 ${V}Z`,'#3F56C4')+gr(118,V-190,1,IC.castillo())+rep(5,j=>rep(11-j,i=>gr(-10+i*35+(j%2)*17,V-4-j*36,1.02,IC.casaL(i*2+j*3)))),
 c4:()=>orilla('#17237E')+gr(112,V-18,1.2,IC.tranvia())+arbol(-10,V-32,1.4,'#D94A8A','#FF6AA8','#FF9DC6')+arbol(206,V+4,.9,'#D94A8A','#FF6AA8','#FF9DC6'),
 mv:['velero',470,390,92,1.3],ref:[500,'#FF8A6A']},
nyc:{n:'Nueva York',cielo:['#0A145E','#1F36A8','#4F62D8','#B48AD8','#FFB08A'],luna:[494,140,42],hoja:'maple',
 c1:()=>casas(61,-140,760,V,70,150,['#4A58C8','#5463D2','#414EBC'],.3),c2:()=>casas(27,-140,760,V,60,190,['#3444B4','#2C3BA8','#3E4EC0'],.42)+gr(506,V,1,IC.chrysler()),
 c3:()=>gr(352,V,1.02,`<circle cx="0" cy="-250" r="130" fill="url(#hal)"/>`+IC.empire())+casas(15,196,306,V,50,96,['#24329A','#1E2B8E'],.45)+casas(44,408,470,V,50,110,['#24329A','#1E2B8E'],.45)+casas(5,548,760,V,60,130,['#24329A','#1E2B8E','#2A3AA4'],.45),
 c4:()=>pa(`M-160 ${V+58}V${V-6}Q20 ${V-26} 130 ${V-4}Q196 ${V+10} 222 ${V+26}Q90 ${V+58} -160 ${V+58}Z`,'#131E70')+gr(100,V-4,1.3,IC.libertad())+arbol(6,V-2,1.2,'#D9553A','#FF7A4A','#FFA86A')+arbol(180,V+18,.8,'#D9553A','#FF7A4A','#FFA86A'),
 mv:['ferry',430,340,92,1.25],ref:[352,'#FFD98A']},
japon:{n:'Seúl',cielo:['#0C1A6B','#2B43BC','#6C7BE4','#D59AD8','#FFB9A0'],luna:[250,178,36],hoja:'gink',
 c1:()=>pa(`M-140 ${V}V${V-90}L-40 ${V-170}L20 ${V-130}L110 ${V-236}L150 ${V-206}L240 ${V-120}L320 ${V-168}L420 ${V-110}L540 ${V-190}L640 ${V-130}L760 ${V-160}V${V}Z`,'#5E70DC')+pa(`M110 ${V-236}L150 ${V-206}L240 ${V-120}L200 ${V-110}L150 ${V-150}Z`,'#4A5CC8'),
 c2:()=>pa(`M360 ${V}Q460 ${V-140} 520 ${V-146}Q590 ${V-140} 760 ${V-40}V${V}Z`,'#3444B4')+gr(520,V-142,1.05,IC.namsan())+casas(37,-140,760,V,24,64,AZ2,.35),
 c3:()=>gr(344,V+2,1.12,`<circle cx="0" cy="-90" r="200" fill="url(#hal)"/>`+IC.puerta()),
 c4:()=>orilla()+[[-6,-44,1.7],[56,-46,1.95],[126,-24,1.5],[186,-8,1.1]].map(q=>arbol(q[0],V+q[1]+6,q[2],'#E8A21E','#FFC531','#FFDA6E')).join(''),
 mv:['farol',420,350,96,1.35],ref:[344,'#FFB86A']},
chamonix:{n:'Chamonix',cielo:['#0B1A66','#2344B4','#5E86E4','#C3B4EC','#FFD0C0'],luna:[120,212,32],hoja:'nieve',
 c1:()=>gr(330,V,1.18,IC.montes()),c2:()=>pa(`M-140 ${V}V${V-40}Q100 ${V-80} 300 ${V-46}Q520 ${V-90} 760 ${V-40}V${V}Z`,'#DCE8FF')+[250,286,330,470,520,590,640].map((x,i)=>pino(x,V-34+(i%3)*8,[1,1.3,1.1,1,1.35,1.2,1.4][i],'#3A62B8')).join(''),
 c3:()=>r0(-140,V-14,900,16,'#F3F8FF')+gr(400,V-6,1.15,IC.iglesia())+gr(536,V-4,1.02,IC.chalet())+gr(292,V-4,.86,IC.chalet()),
 c4:()=>li(`M-80 ${V-240}L760 ${V-420}`,'#E9F0FF',1.6)+orilla('#EAF3FF')+pa(`M-160 ${V+52}V${V+30}Q60 ${V+34} 262 ${V+16}Q90 ${V+52} -160 ${V+52}Z`,'#A9C2F5')+pino(-4,V-34,2.2)+gr(92,V-26,1.2,IC.chalet())+pino(186,V+2,1.4)+pino(214,V+8,1),
 mv:['cabina',190,440,0,1.1,-1],ref:[392,'#FFD98A'],hielo:1},
belgica:{n:'Bélgica',cielo:['#0D1968','#2F3FB4','#7A72DA','#DE9AC0','#FFC493'],luna:[168,190,34],hoja:'hiedra',
 c1:()=>casas(29,-140,760,V,30,70,AZ,.2)+gr(214,V-20,1.05,IC.atomium()),c2:()=>gr(352,V,1.02,`<circle cx="0" cy="-190" r="150" fill="url(#hal)"/>`+IC.campanario()),
 c3:()=>[[262,1,60,96],[434,0,64,118],[498,3,58,104],[558,2,62,128],[622,4,60,110],[684,1,60,120]].map(q=>gr(q[0],V,1,IC.gremio(q[1],q[2],q[3]))).join('')+r0(-140,V-3,900,5,'#3A1F5C'),
 c4:()=>orilla('#1B1F78')+gr(44,V-34,1.25,IC.gremio(3,60,84))+gr(120,V-24,1.15,IC.gremio(2,58,70))+arbol(-14,V-30,1.5,'#2F8A7A','#46A88A','#7CCBA0')+arbol(186,V-4,1.15,'#2F8A7A','#46A88A','#7CCBA0'),
 mv:['cisne',400,340,92,1.35],ref:[466,'#FFB86A']}
};
const VISTA=(k,c)=>({n:c.n,cielo:c.cielo[0],
 dibuja:alto=>{const h=AL,dy=(alto-AL)*.33,r=azar(77),L=c.luna,s=c.cielo,hoja=CAE[k];
  return`<defs><linearGradient id="cie" x1="0" y1="0" x2="0" y2="1">${[0,.42,.7,.88,1].map((o,i)=>`<stop offset="${o}" stop-color="${s[i]}"/>`).join('')}</linearGradient><linearGradient id="agu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.hielo?'#A9BEF2':'#8F86DC'}"/><stop offset=".3" stop-color="${c.hielo?'#5F82DC':'#3E54C6'}"/><stop offset="1" stop-color="#0B1660"/></linearGradient><radialGradient id="hal"><stop offset="0" stop-color="#FFB37A" stop-opacity=".5"/><stop offset="1" stop-color="#FFB37A" stop-opacity="0"/></radialGradient><radialGradient id="lun"><stop offset=".3" stop-color="#FFF3E4" stop-opacity=".35"/><stop offset="1" stop-color="#FFF3E4" stop-opacity="0"/></radialGradient><linearGradient id="baj" gradientUnits="userSpaceOnUse" x1="0" y1="${h-120}" x2="0" y2="${h+560}"><stop offset="0" stop-color="#0B1A74" stop-opacity="0"/><stop offset=".19" stop-color="#0B1F86"/><stop offset="1" stop-color="#0C46D8"/></linearGradient></defs>
  <g transform="translate(0 ${dy})"><rect x="-60" y="${-dy-60}" width="740" height="${dy+62}" fill="${s[0]}"/><rect x="-60" y="0" width="740" height="${V+2}" fill="url(#cie)"/>
  <g data-i="c0">${rep(34,()=>`<circle cx="${r()*620}" cy="${r()*(V*.42+dy)-dy}" r="${.7+r()*.9}" fill="#fff" opacity="${.45+r()*.5}"/>`)}${ci(L[0],L[1],L[2]*2.2,'url(#lun)')}${ci(L[0],L[1],L[2],'#FFF3E4')}<g data-i="avioncito"><path d="M-15 0Q-13 -3 -4 -3L-9 -10H-6L4 -3H11Q16 -2 16 0Q15 2 10 2H4L-5 9H-8L-4 2H-12L-16 -5H-14Z" fill="#101C6B"/></g></g>
  <g data-i="n1">${nube(130,V-214,.6,'#FFE3E6',.55)}${nube(560,V-250,.55,'#FFE3E6',.5)}</g><g data-i="c1">${c.c1()}</g><g data-i="c2">${c.c2()}</g><g data-i="c3">${c.c3()}</g>
  <path d="M-60 ${V}H690V${h+4}H-60Z" fill="url(#agu)"/><g data-i="ref">${rep(8,i=>r0(c.ref[0]-(44-i*4.2),V+7+i*13,88-i*8.4,5,c.ref[1],2.5).replace('/>',` opacity="${.7-i*.075}"/>`))}</g><g data-i="ref2" opacity=".45">${olas}</g>
  ${c.mv[5]===-1?`<g data-i="c4">${c.c4()}</g><g data-i="barca">${MV[c.mv[0]]}</g>`:c.alto?`<g data-i="c4">${c.c4()}</g><g data-i="barca">${MV[c.mv[0]]}</g>`:`<g data-i="c4">${c.c4()}</g><g data-i="barca">${MV[c.mv[0]]}${li('M-34 19H30M-16 25H18',c.ref[1],2).replace('/>',' opacity=".5"/>')}</g>`}
  <g data-i="rama"><g transform="translate(0 ${-dy}) scale(1.32)">${RAMA(c.hoja,h)}</g></g><rect x="-60" y="${h-120}" width="740" height="1400" fill="url(#baj)"/>
  ${rep(14,i=>`<g data-i="pet${i}">${hoja[i%hoja.length]}</g>`)}</g>`},
 mueve:(t,T,h)=>{const e=T.el,z=sale(P(t,0,4.8)),cap=(i,d)=>{const s=1+d*z;T.pon(i,`translate(${AN/2*(1-s)} ${V*(1-s)}) scale(${s})`)},m=c.mv,L=c.luna,p=P(t,.5,5);
  cap('c0',.02);cap('c1',.04);cap('c2',.06);cap('c3',.09);cap('ref',.09);cap('c4',c.alto?0:m[5]===-1?0:.12);
  T.pon('n1',`translate(${mez(-30,34,t/5)} 0)`);T.pon('ref2',`translate(${Math.sin(t*1.3)*8} 0)`);const x=mez(m[1],m[2],t/5),aire=m[5]===-1;
  T.pon('barca',aire?`translate(${x} ${V-240-(x+80)*180/840+33}) rotate(${Math.sin(t*1.6)*2} 0 -30) scale(${m[4]})`:`translate(${x} ${V+m[3]+(c.alto?0:Math.sin(t*1.8)*1.8)}) scale(${m[4]})`);
  T.pon('avioncito',`translate(${mez(L[0]-150,L[0]+130,p)} ${mez(L[1]+34,L[1]-30,p)}) rotate(-13) scale(1.3)`);T.pon('rama',`translate(${mez(-60,0,z)} ${mez(-46,0,z)}) rotate(${Math.sin(t*1.1)*.8})`);
  if(e.punta)e.punta.setAttribute('opacity',Math.sin(t*5)>0?1:.35);if(e.haz)T.pon('haz',`rotate(${mez(-26,40,t/5)})`);if(e.giro)T.pon('giro',`rotate(${t*7})`);
  for(let i=0;i<14;i++){const q=(t*.075+i*.127+.05)%1,dy=(h-AL)*.33,y=q*(dy+AL-40)-dy;e['pet'+i].setAttribute('opacity',.95*(1-P(y,AL-190,AL-70)));T.pon('pet'+i,`translate(${(i*61+t*34+Math.sin(t*1.4+i)*16)%680-30} ${y}) rotate(${t*45+i*50}) scale(.85)`)}}});
/* ---------- la misma ciudad, de día ---------- */
const CIELO_DIA=['#2F86EE','#5EABF8','#93CBFC','#C9E6FE','#FFF0DC'];
const CD={'#0C1A6B':'#2F86EE','#2741B8':'#5EABF8','#6C7BE4':'#93CBFC','#C79BE0':'#C9E6FE','#FFB7B0':'#FFF0DC',
 '#4C62D8':'#6E9DF4','#3A4DC2':'#5686E8','#5B62CF':'#A9C9FB','#6A6FD8':'#B9D5FD','#5058C4':'#9CC0F8','#2C3BA8':'#86AEF4','#24329A':'#779FEC','#3444B4':'#94B9F7','#1E2B8E':'#6E97E6','#2A3AA4':'#82AAF2','#3E4EC0':'#94B9F7',
 '#8F86DC':'#A9D6FC','#3E54C6':'#4C9AF2','#A9BEF2':'#C4E2FE','#5F82DC':'#6CB0F6','#0B1660':'#1F66E0','#0B1A74':'#1F66E0','#0B1F86':'#1B5ADC',
 '#17237E':'#4DB586','#1B1F78':'#4DB586','#221C78':'#4DB586','#1E1B78':'#4DB586','#131E70':'#4DB586','#3F56C4':'#86C99C','#2A1650':'#7A5444',
 '#FFD98A':'#8EC3F7','#BFD0FF':'#E4F2FF','#FFB86A':'#8CC4F9','#FFC27A':'#A4583F','#5A2352':'#8A4632','#FFE3E6':'#FFFFFF','#0B1452':'#3A5CA8',
 '#0F1A66':'#24408F','#3A2A86':'#C24A3C','#3E8DEE':'#FFFFFF','#6FA8F5':'#E4F2FF','#5FB4F2':'#FFFFFF','#8CCBF8':'#E4F2FF','#7FC4F5':'#FFFFFF'};
const cambia=(s,m)=>s.replace(/#[0-9A-F]{6}\b/g,c=>m[c]||c);
const clara=c=>{ // fondos morados y azules oscuros se vuelven azul claro de lejanía
  const[r,g,b]=[1,3,5].map(i=>parseInt(c.substr(i,2),16)/255),M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,d=M-m;if(!d)return c;
  let h=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<205||h>300||l>.75||l<.36||['#24408F','#2A2F8E','#3A49A8'].includes(c))return c;
  return`hsl(${mez(h,216,.85).toFixed(0)} 82% ${(58+l*32).toFixed(0)}%)`};
const deDia=(s,k)=>{
  const a=s.indexOf('data-i="c1"'),z=s.indexOf('data-i="c3"');
  if(k!=='tokio')s=s.slice(0,a)+cambia(s.slice(a,z),{'#FFD98A':'#8EC3F7',...Object.fromEntries(Object.entries(CD).filter(e=>/^#(5B|6A6|505|2C3|243|344|3E4|3F5)/.test(e[0])))}).replace(/#[0-9A-F]{6}\b/g,clara)+s.slice(z);
  s=s.replace(/(<linearGradient id="cie"[^>]*>)(.*?)<\/linearGradient>/,(m,q,p)=>{let i=0;return q+p.replace(/stop-color="[^"]+"/g,()=>`stop-color="${CIELO_DIA[i++]}"`)+'</linearGradient>'}).replace(/(<g transform="translate\(0 [\d.]+\)"><rect [^>]*fill=")#[0-9A-F]{6}/,'$1'+CIELO_DIA[0]);
  if(k==='londres')s=s.replace(/#17237E/g,'#5B7FC4');
  s=s.replace(/(url\(#lun\)"\/>)<circle ([^>]*)fill="#FFF3E4"/,'$1<circle $2fill="#FFDC5E"').replace(/<circle cx="[\d.]+" cy="[-\d.]+" r="[\d.]+" fill="#fff" opacity="[\d.]+"\/>/g,'');
  s=cambia(s,CD).replace(/stop-color="#FFB37A" stop-opacity="\.5\d?"/g,'stop-color="#fff" stop-opacity=".35"').replace(/<g data-i="haz" opacity="[^"]*"/,'<g data-i="haz" opacity="0"');
  return s.replace('fill="#101C6B"/></g></g>','fill="#fff"/></g></g>')};
const PISTA_DIA={'#1B2F9E':'#5EABF8','#101C6B':'#5B83D6','#0B1452':'#8FA9D6','#FFD98A':'#DDF0FF'};
for(const k in VI)PAIS[k]=VISTA(k,VI[k]);

const css=document.createElement('style');css.textContent=`
html.vj-fijo,html.vj-fijo body{overflow:hidden!important;height:100%}
#vj{position:fixed;inset:0;z-index:9999;background:#0736B4;color:#fff;font-family:Poppins,system-ui,sans-serif;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
#vj .col{position:absolute;top:0;bottom:0;left:50%;width:min(100vw,440px);transform:translateX(-50%);overflow:hidden}
#vj svg{position:absolute;inset:0;width:100%;height:100%;display:block}
#vj p{position:absolute;margin:0;left:26px;right:26px;text-align:center;font-family:Margo,Poppins,sans-serif;font-weight:500;line-height:1.16;font-size:min(6.6vw,29px);text-wrap:balance}
#vj .tx .pal{display:inline-block;white-space:nowrap}#vj .tx i{display:inline-block;font-style:normal;will-change:transform}
#vj .tx small{display:flex;align-items:center;justify-content:center;gap:9px;font:600 17px/1 Poppins,system-ui,sans-serif;font-variant-numeric:tabular-nums;margin-top:14px}#vj .tx small svg{position:static;width:18px;height:18px}#vj .tx small b{margin:0 -8px;font-weight:600}
#vj .tx{font-size:min(9.4vw,40px);line-height:1.12}
#vj .muro{position:absolute;inset:0;will-change:transform}
#vj p small{display:block;font:600 16px/1.5 Poppins,system-ui,sans-serif;margin-top:8px}
#vj .vin{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 78% 62% at 50% 41%,rgba(4,16,84,0) 55%,rgba(4,16,84,.42) 100%)}
#vj button{position:absolute;top:calc(14px + env(safe-area-inset-top));right:14px;min-height:44px;padding:0 18px;border:0;border-radius:999px;background:#0C2A77;color:#fff;font:600 14px/1 Poppins,system-ui,sans-serif;cursor:pointer}
#vj .son{right:132px;width:44px;padding:0;display:grid;place-items:center}
#vj .son svg{position:static;width:20px;height:20px}
#vj button:focus-visible{outline:3px solid #00BFFF;outline-offset:3px}
#vj-av{position:fixed;inset:0;z-index:10000;pointer-events:none;overflow:hidden}#vj-av svg{position:absolute;left:0;top:0;will-change:transform}
#vj-cae{position:fixed;inset:0;z-index:9990;pointer-events:none;overflow:hidden;opacity:.9}
#vj-cae i{position:absolute;top:0;will-change:transform}#vj-cae b{display:block;animation:vjmece 3s ease-in-out infinite alternate}#vj-cae svg{display:block}
@keyframes vjcae{from{transform:translateY(-6vh)}to{transform:translateY(106vh)}}@keyframes vjmece{from{transform:translateX(-7px) rotate(-50deg)}to{transform:translateX(7px) rotate(70deg)}}
`;document.head.append(css);

/* ---------- un detalle de cada ciudad cae sobre el menú ---------- */
const copo='<path d="M0 -9V9M-7.800 -4.500L7.800 4.500M-7.800 4.500L7.800 -4.500" stroke="#7FC4F5" stroke-width="2.200" stroke-linecap="round"/>';
const CAE={
 tokio:['#FFB4CF','#FF9DBF','#FFCFE0'].map(c=>`<path d="M0 -9C6 -6 8 1 0 9C-8 1 -6 -6 0 -9Z" fill="${c}"/>`), // cerezo
 japon:['#FFC531','#F7B21A'].map(c=>`<path d="M0 9L-1 2C-9 2 -11 -4 -8 -8Q-4 -6 0 -9Q4 -6 8 -8C11 -4 9 2 1 2Z" fill="${c}"/>`), // ginkgo de Seúl
 cdmx:['#9B7BE0','#B79AF0'].map(c=>`<path d="M-3 -9Q0 -11 3 -9L4 2Q9 3 8 7Q4 10 0 7Q-4 10 -8 7Q-9 3 -4 2Z" fill="${c}"/>`), // jacaranda
 paris:['#FFC531','#00BFFF'].map(c=>`<path d="M0 -10Q1.500 -1.500 10 0Q1.500 1.500 0 10Q-1.500 1.500 -10 0Q-1.500 -1.500 0 -10Z" fill="${c}"/>`), // destellos de la torre
 londres:['#5FB4F2','#8CCBF8'].map(c=>`<path d="M0 -10C5 -3 6 1 6 4A6 6 0 0 1 -6 4C-6 1 -5 -3 0 -10Z" fill="${c}"/>`), // lluvia
 madrid:['#E5352B','#FF6A5C'].map(c=>`<path d="M0 10L-8 -3L-5 -4L-4 -8L-1 -6L1 -9L3 -6L6 -7L8 -3Z" fill="${c}"/>`), // clavel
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
  d.innerHTML=Array.from({length:12},(_,i)=>{const s=15+r()*8,lado=i%2?86+r()*8:2+r()*8;return`<i style="left:${lado}%;animation:vjcae ${8+r()*5}s linear ${i<5?-r()*3+i*1.6:r()*2.500}s ${i<5?'infinite':1} both"><b style="animation-duration:${2.6+r()*1.8}s"><svg width="${s}" height="${s}" viewBox="-12 -12 24 24">${c[i%c.length]}</svg></b></i>`}).join('');
  document.documentElement.append(d);
}

const limpia=s=>(s||'').toLowerCase().normalize('NFD').replace(/[^a-z]/g,'');
// el paisaje sale de día o de noche según la hora real de esa ciudad; ?luz=dia o ?luz=noche lo fijan
const ZONA={tokio:'Asia/Tokyo',paris:'Europe/Paris',londres:'Europe/London',italia:'Europe/Rome',madrid:'Europe/Madrid',cdmx:'America/Mexico_City',lisboa:'Europe/Lisbon',nyc:'America/New_York',japon:'Asia/Seoul',chamonix:'Europe/Paris',belgica:'Europe/Brussels'};
const reloj=k=>{try{return new Intl.DateTimeFormat('en-GB',{timeZone:ZONA[k],hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date)}catch{return''}};
const ASTRO=[`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z" fill="#FFF3E4"/></svg>`,`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="#FFDC5E"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800" stroke="#FFDC5E" stroke-width="2" stroke-linecap="round"/></svg>`];
let esDia=false;
let luz=(()=>{try{return limpia(new URLSearchParams(location.search).get('luz'))}catch{return''}})();
let pide=(()=>{try{return limpia(new URLSearchParams(location.search).get('ciudad')||decodeURIComponent(location.hash.slice(1)))}catch{return''}})();
const clave=k=>Object.hasOwn(ALIAS,k)?ALIAS[k]:k,avisa=k=>{adorna(k);window.AKX_DESTINO=k;dispatchEvent(new CustomEvent('akymbo:destino',{detail:k}))};
const ZOOM=2.35,ABRE=1.5,FIN=7; // segundos: empieza el zoom, cuánto tarda en abrirse la ventanilla y cuándo llega el menú
let vj=null,corre=0,t0=0,sale_=0,anterior='';
/* destino al azar: en el mismo teléfono no se repite hasta que salieron todos */
function sorteo(){
  const T=Object.keys(PAIS);let v=[];try{v=JSON.parse(localStorage.getItem('akymbo-vistos'))||[]}catch{}
  if(!Array.isArray(v))v=[];v=v.filter(x=>T.includes(x));const ult=v[v.length-1]||anterior;if(v.length>=T.length)v=[];
  const q=T.filter(x=>!v.includes(x)&&x!==ult),k=q[Math.random()*q.length|0]||T[0];
  try{localStorage.setItem('akymbo-vistos',JSON.stringify([...v,k]))}catch{}return k}
function abre(){
  if(vj)return;const deLiga=!!pide,k=pide?clave(pide):sorteo();pide='';
  if(!Object.hasOwn(PAIS,k)){if(CONBEBIDA.includes(k))avisa(k);return} // sin historia: directo al menú, con su bebida
  if(quieto){avisa(k);return}
  anterior=k;const hora=reloj(k),h0=parseInt(hora)||0,sol=esDia=luz?luz==='dia':h0>=7&&h0<19,H=PAIS[k],pa=deLiga&&PASE[k];document.documentElement.classList.add('vj-fijo');
  vj=document.createElement('div');vj.id='vj';vj.setAttribute('role','dialog');vj.setAttribute('aria-label','Tu vuelo a '+H.n);
  vj.innerHTML=`<div class="col" style="background:${sol?CIELO_DIA[0]:H.cielo}"><div class="es"></div><div class="muro"></div><div class="vin"></div><p class="tx"><span aria-hidden="true">${'Bienvenido a bordo'.split(' ').map((w,j)=>`<span class="pal">${[...w].map(c=>`<i>${c}</i>`).join('')}</span>`).join(' ')}</span><small>${H.n}${ASTRO[+sol]}${hora.replace(':','<b>:</b>')}</small></p><p class="pase">${deLiga?'Tu vuelo a '+H.n:'Destino sorpresa'}<small>${pa?`Vuelo ${pa[0]}, puerta ${pa[1]}, ${pa[2]}`:deLiga?'Abrocha tu cinturón':'Abrocha tu cinturón'}</small></p><button class="son"></button><button class="ir">Ir al menú</button></div>`;
  document.documentElement.append(vj);$('.ir',vj).onclick=()=>cierra(true);mudo=true;puesto=false;icono();
  const son=$('.son',vj),toca=e=>{if(!e.target.closest('button')&&mudo&&!callado)prende()};let callado=false;
  son.onclick=()=>{if(mudo){callado=false;prende()}else{callado=true;mudo=true;vol.gain.value=0;icono()}};vj.addEventListener('touchend',toca);vj.addEventListener('click',toca);prende();
  const c=$('.col',vj),W=c.clientWidth,A=c.clientHeight,h=A/W*390,es=$('.es',vj);
  es.innerHTML=`<svg viewBox="0 0 ${AN} ${h*AN/390}" aria-hidden="true">${sol?deDia(H.dibuja(h*AN/390),k):H.dibuja(h*AN/390)}<g transform="scale(${AN/390})"><g data-i="pista">${sol?cambia(PISTA(h*.4),PISTA_DIA):PISTA(h*.4)}</g><g data-i="nubes">${nube(120,h*.4-90,1.5,"#A9C2F5")}${nube(330,h*.4+10,1.8,"#DCE6FB")}${nube(90,h*.4+120,1.7,"#fff")}${nube(470,h*.4-60,1.9,"#fff")}</g><rect data-i="blanco" x="-60" y="-60" width="510" height="${h+120}" fill="#DCE6FB"/><g data-i="ala">${ALA(h*.4)}</g></g></svg>`;
  const el={};es.querySelectorAll('[data-i]').forEach(e=>el[e.dataset.i]=e);
  const T={el,pon:(i,v)=>el[i].setAttribute('transform',v),ve:(i,s)=>el[i].setAttribute('visibility',s?'visible':'hidden')};
  // ventanilla
  const w=W*.62,hh=w*1.42,x=(W-w)/2,cy=A*.4,y=cy-hh/2,rr=(m)=>{const a=x-m,b=y-m,ww=w+2*m,H2=hh+2*m,r=ww*.45;return`M${a+r} ${b}h${ww-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${H2-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${2*r-ww}a${r} ${r} 0 0 1 ${-r} ${-r}v${2*r-H2}a${r} ${r} 0 0 1 ${r} ${-r}z`},an=(m,f)=>`<path fill-rule="evenodd" fill="${f}" d="${rr(m)}${rr(0)}"/>`,m=$('.muro',vj);
  m.innerHTML=`<svg viewBox="0 0 ${W} ${A}" style="overflow:visible"><path fill-rule="evenodd" fill="#0C46D8" d="M${-W} ${-A}h${W*3}v${A*3}h${-W*3}z${rr(-1)}"/>${an(w*.17,'#0736B4')}${an(w*.13,'#fff')}${an(w*.055,'#CBE9FF')}</svg>`;m.style.transformOrigin=`${W/2}px ${cy}px`;
  const tx=$('.tx',vj),pas=$('.pase',vj),medio=(e,a,q=.46)=>{e.style.top=a+(A-a)*q+'px';e.style.transform='translateY(-50%)'},yo=vj,c4=h*.4;t0=0;
  // despegue: corre la pista, sube la nariz, cruza las nubes y aparece la ciudad
  const vuela=r=>{const v=r<1.3?210*r*r:355+546*(r-1.3),sube=entra(P(r,1,2.2)),nar=suave(P(r,.85,1.7))-suave(P(r,2.1,3)),tie=(1-P(r,1,1.25))*P(r,.1,.6)*Math.sin(r*70)*1.1;
    T.ve('pista',r<2.1);T.pon('pista',`translate(0 ${tie}) rotate(${9*nar} 195 ${c4})`);T.pon('suelo',`translate(0 ${sube*430})`);T.pon('cerca',`translate(${-300-v} 0)`);T.pon('lejos',`translate(${-60-v*.16} 0)`);
    const n=P(r,1.35,2.75);T.ve('nubes',n>0&&n<1);T.pon('nubes',`translate(${mez(330,-420,n)} ${mez(-150,170,n)})`);el.blanco.setAttribute('opacity',.96*(suave(P(r,1.6,2))-suave(P(r,2.12,2.6))));
    const a=suave(P(r,ZOOM,ZOOM+.9));T.ve('ala',a<1);T.pon('ala',`translate(${-260*a} ${tie*.6+230*a}) rotate(${-2.500*nar} 0 ${c4+190})`);el.foco.setAttribute('opacity',r%.7<.35?1:.25)};
  const pinta=r=>{const z=P(r,ZOOM,ZOOM+ABRE),e=z*z*(3-2*z);m.style.transform=`scale(${Math.pow(7.5,e).toFixed(3)})`;m.style.visibility=z>=1?'hidden':'';pas.style.opacity=1-P(r,ZOOM-.05,ZOOM+.4);vin.style.opacity=1-.75*z;
    vuela(r);H.mueve(Math.max(0,r-2),T,h*AN/390);saluda(r-ZOOM-ABRE+.45)};
  const LE=[...vj.querySelectorAll('.tx i')],me=$('.tx small',vj),saluda=t=>{
    // cada letra sube y cae en su lugar, luego quedan flotando como ola
    LE.forEach((e,i)=>{const p=P(t,i*.055,i*.055+.5),b=brota(p),ola=Math.sin(t*2.6-i*.42)*3.2*P(t,1.5,2.1);e.style.opacity=Math.min(1,p*3);e.style.transform=`translateY(${(1-b)*46+ola}px) rotate(${(1-b)*(i%2?16:-16)}deg) scale(${.55+.45*b})`});
    if(me){const p=sale(P(t,1.15,1.6));me.style.opacity=p;const dos=me.querySelector('b');if(dos)dos.style.opacity=t%1<.55?1:.25;me.style.transform=`translateY(${(1-p)*14}px)`}};
  medio(tx,((h*AN/390-AL)*.33+668)*W/AN,0);tx.style.transform='none';medio(pas,cy+hh/2+w*.17);const vin=$('.vin',vj);pinta(0);requestAnimationFrame(()=>{if(vj===yo)t0=performance.now()});
  const cuadro=n=>{if(vj!==yo)return;corre=requestAnimationFrame(cuadro);const r=t0?(n-t0)/1000:0;pinta(r);if(r>FIN)cierra(false)};
  corre=requestAnimationFrame(cuadro);
}
/* un banco de nubes sube, tapa la ciudad y al irse deja el menú */
function banco(X,alto,m,sem,c){const r=azar(sem);let o=`<rect x="-20" y="${m}" width="${X+40}" height="${alto-2*m}" fill="${c}"/>`;for(const y of[m,alto-m])for(let x=-30;x<X+60;){const q=m*(.55+r()*.42);o+=`<circle cx="${x+q*.5}" cy="${y+(r()-.5)*m*.25}" r="${q}" fill="${c}"/>`;x+=q*1.05}return o}
function cierra(rapido){
  if(!vj||sale_)return;sale_=1;const v=vj,X=innerWidth,Y=innerHeight,m=Math.min(120,Math.max(72,X*.2)),a=document.createElement('div'),D=rapido?1200:2100;a.id='vj-av';
  // tres capas: la azul entra primero y se va al final, la blanca tapa todo
  const capas=[[Y*1.3+m*5,'#8FC4FA',11],[Y*1.22+m*3.4,'#C4E2FE',29],[Y*1.14+m*2,'#fff',53]];
  a.innerHTML=capas.map(([h,c,s])=>`<svg width="${X}" height="${h}" viewBox="0 0 ${X} ${h}" style="overflow:visible">${banco(X,h,m,s,c)}</svg>`).join('');
  document.documentElement.append(a);calla(D/2200);const ini=performance.now(),H0=capas[0][0]+m;let listo=false;
  const paso=n=>{const p=lim((n-ini)/D),e=p-Math.sin(2*Math.PI*p)/(2*Math.PI)*.55,y=mez(Y/2+(Y+H0)/2,Y/2-(Y+H0)/2,e);
    [...a.children].forEach((s,k)=>s.style.transform=`translate(${Math.sin(p*3+k*2)*10}px,${y-capas[k][0]/2}px)`);
    if(!listo&&p>=.5){listo=true;cancelAnimationFrame(corre);v.remove();document.documentElement.classList.remove('vj-fijo');scrollTo(0,0);avisa(anterior)}
    if(p<1)requestAnimationFrame(paso);else{a.remove();vj=null;sale_=0}};requestAnimationFrame(paso);
}

/* ---------- sonido de cabina: motor y campanita, sin voz ---------- */
// Los teléfonos no dejan sonar una página hasta que la tocas: al primer toque entra en el punto donde va.
let ax=null,vol=null,mudo=true,puesto=false;
const trae=n=>fetch('./viaje/'+n+'.mp3').then(r=>r.arrayBuffer()).catch(()=>null),crudo={};
const seg=()=>t0?(performance.now()-t0)/1000:0;
function icono(){const b=vj&&$('.son',vj);if(b){b.setAttribute('aria-label',mudo?'Activar sonido':'Quitar sonido');b.innerHTML=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="#fff"/>${mudo?'<path d="M17 9.500l5 5M22 9.500l-5 5"/>':'<path d="M17 9a4 4 0 0 1 0 6M19.500 6.500a8 8 0 0 1 0 11"/>'}</svg>`}}
async function prende(){
  try{
    if(!ax){ax=new(window.AudioContext||window.webkitAudioContext)();vol=ax.createGain();vol.connect(ax.destination)}
    try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
    ax.resume();await Promise.race([ax.resume(),new Promise(r=>setTimeout(r,400))]);if(ax.state!=='running'||!vj||sale_)return;
    mudo=false;icono();vol.gain.cancelScheduledValues(0);vol.gain.value=1;if(puesto)return;puesto=true;
    const[mo,di]=await Promise.all(['motor','ding'].map(async n=>{const b=await(crudo[n]??=trae(n));return b&&ax.decodeAudioData(b.slice(0))}));
    if(!vj||sale_)return;const r=seg(),A=ax.currentTime,g=ax.createGain();
    if(mo){const s=ax.createBufferSource();s.buffer=mo;s.loop=true;s.loopStart=9.5;s.loopEnd=14.5;s.connect(g).connect(vol);
      const pts=[[0,.18],[1,.55],[1.9,.8],[2.6,.6],[3.9,.28],[FIN+2,.22]],en=x=>{for(let k=1;k<pts.length;k++)if(x<pts[k][0])return mez(pts[k-1][1],pts[k][1],P(x,pts[k-1][0],pts[k][0]));return .22};
      g.gain.setValueAtTime(0,A);g.gain.linearRampToValueAtTime(en(r+.25),A+.25);pts.filter(q=>q[0]>r+.3).forEach(q=>g.gain.linearRampToValueAtTime(q[1],A+q[0]-r));s.start(A,Math.min(r,9));sonando.push(s)}
    if(di)for(const x of[.15,ZOOM+ABRE])if(x>=r-.05){const s=ax.createBufferSource(),q=ax.createGain();q.gain.value=.4;s.buffer=di;s.connect(q).connect(vol);s.start(A+Math.max(0,x-r));sonando.push(s)}
  }catch{}
}
let sonando=[];
function calla(s){if(!ax)return;const v=sonando;sonando=[];puesto=false;vol.gain.setValueAtTime(vol.gain.value,ax.currentTime);vol.gain.linearRampToValueAtTime(0,ax.currentTime+s);setTimeout(()=>{v.forEach(q=>{try{q.stop()}catch{}});if(!puesto)ax.suspend()},s*1000+60)}
document.addEventListener('visibilitychange',()=>{if(ax&&vj)document.hidden?ax.suspend():ax.resume()});

window.AkymboViaje={volar:abre,cuantas:Object.keys(PAIS).length,tiene:k=>Object.hasOwn(PAIS,k)};abre();
})();
