// Dibujos y utilidades compartidas por las explicaciones.
const $=i=>document.getElementById(i),mix=(a,b,k)=>a+(b-a)*k,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const piel='#b9754c',sombra='#9c5d3a',pelo='#2b1b18';
// La niña. lvl: arena 0-1; d: párpados 0-1; luna: reloj en noche; cama, tela, tel
function nina(id,o){
 const {lvl,d,luna,cama,tela,tel}=o,y=212-lvl*112,cer=d>.96;
 const ojo=x=>cer?`<path d="M${x-19} 266q19 15 38 0" fill="none" stroke="${pelo}" stroke-width="5" stroke-linecap="round"/>`:
 `<g clip-path="url(#o${x}${id})"><rect x="${x-22}" y="240" width="44" height="44" fill="#fff"/><circle cx="${x}" cy="${tel?270:264}" r="11" fill="${pelo}"/><circle cx="${x+4}" cy="${tel?266:260}" r="3.5" fill="#fff"/><rect x="${x-22}" y="244" width="44" height="${38*d}" fill="${sombra}"/></g><path d="M${x-20} ${244+38*d}h40" stroke="${pelo}" stroke-width="${d>.12?4:0}" stroke-linecap="round" clip-path="url(#o${x}${id})"/>`;
 const boca=cer?`<path d="M190 318q10 5 20 0" fill="none" stroke="#5e2a20" stroke-width="5" stroke-linecap="round"/>`:d>.5?`<ellipse cx="200" cy="318" rx="13" ry="${10+d*9}" fill="#5e2a20"/><path d="M191 ${322+d*7}q9-8 18 0" fill="#e8786e"/>`:`<path d="M176 310q24 ${24-d*50} 48 0" fill="none" stroke="#5e2a20" stroke-width="5" stroke-linecap="round"/>`;
 return `<defs><clipPath id="v${id}"><path d="M100 214C94 134 138 88 200 88S306 134 300 214Z"/></clipPath>${[158,242].map(x=>`<clipPath id="o${x}${id}"><ellipse cx="${x}" cy="263" rx="20" ry="19"/></clipPath>`).join('')}</defs>
 ${cama?'<rect x="22" y="120" width="356" height="250" rx="58" fill="#f7f3ea"/><path d="M22 300v12q0 58 58 58h240q58 0 58-58v-12q0 40-58 40H80q-58 0-58-40Z" fill="#d9e3e2"/>':''}
 <path d="M96 222C40 214 34 300 60 336c10 16 34 14 36-6ZM304 222c56-8 62 78 36 114-10 16-34 14-36-6Z" fill="${pelo}"/>
 <path d="M52 322l42 10M348 322l-42 10" stroke="#e8483a" stroke-width="11" stroke-linecap="round"/>
 <path d="M172 330h56v40h-56Z" fill="${sombra}"/><path d="M84 400c4-34 40-44 88-46q28 20 56 0c48 2 84 12 88 46Z" fill="#2f8f83"/>
 <path d="M102 208h196v44c0 62-46 98-98 98s-98-36-98-98Z" fill="${piel}"/><path d="M298 208v44c0 62-46 98-98 98 44-14 72-50 72-98v-44Z" fill="${sombra}" opacity=".45"/>
 ${o.pelo?`<path d="M100 214C94 134 138 88 200 88S306 134 300 214Z" fill="${pelo}"/><path d="M200 92v112" stroke="#4a312b" stroke-width="5"/><path d="M126 176q4-40 36-58" fill="none" stroke="#4a312b" stroke-width="8" stroke-linecap="round"/>`:`<g clip-path="url(#v${id})"><rect x="90" y="80" width="220" height="140" fill="#fff" opacity=".62"/>
 <path d="M90 ${y+8}Q150 ${y+4} 200 ${y-10}T310 ${y+8}V220H90Z" fill="#f2c46d"/><path d="M200 ${y-10}Q250 ${y+4} 310 ${y+8}V220H226Z" fill="#dda84c"/>
 ${[[130,20],[160,34],[182,14],[214,30],[244,18],[270,36],[146,52],[232,56],[198,58]].map(([x,k])=>y+k<206?`<circle cx="${x}" cy="${y+k}" r="3" fill="#b98232"/>`:'').join('')}
 ${o.cae?`<g fill="#dda84c"><circle class="g" cx="198" cy="${mix(96,y-12,o.f)}" r="4"/><circle cx="203" cy="${mix(96,y-12,(o.f+.5)%1)}" r="4"/></g>`:''}
 ${tela?'<path d="M80 80h240v96q-20 26-40 0t-40 0-40 0-40 0-40 0-40 0Z" fill="#6d4027"/><path d="M200 80h120v96q-20 26-40 0t-40 0-40 0Z" fill="#58311c"/>':''}</g>
 <path d="M100 214C94 134 138 88 200 88S306 134 300 214Z" fill="none" stroke="#fff" stroke-width="7"/><path d="M122 182q0-44 32-66" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".9"/>`}
 <rect x="92" y="203" width="216" height="22" rx="11" fill="#e8483a"/>
 ${o.pelo?"":`<circle cx="200" cy="213" r="23" fill="${luna?'#0f3b4c':'#fff'}" stroke="#e8483a" stroke-width="5"/>${luna?'<path d="M207 200a14 14 0 1 0 5 21 12 12 0 0 1-5-21Z" fill="#fff"/>':`<circle cx="200" cy="213" r="8" fill="#f0a52e"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M200 201v-4" stroke="#f0a52e" stroke-width="3.5" stroke-linecap="round" transform="rotate(${a} 200 213)"/>`).join('')}`}`}
 ${ojo(158)}${ojo(242)}<path d="M194 288q6 7 13 0" fill="none" stroke="${sombra}" stroke-width="5" stroke-linecap="round"/>${boca}
 ${cama?'<path d="M0 372q100-24 200-6t200-6v60H0Z" fill="#e8483a"/><path d="M0 372q100-24 200-6t200-6v16q-100-10-200 6T0 388Z" fill="#fff"/>':''}
 ${tel?'<path d="M150 346L112 214 288 214 250 346Z" fill="#dff6ff" opacity=".2"/><rect x="152" y="340" width="96" height="70" rx="12" fill="#1c1a17"/><path d="M160 340h80" stroke="#dff6ff" stroke-width="5"/><path d="M146 366q-14 4-12 34h20v-30ZM254 366q14 4 12 34h-20v-30Z" fill="#b9754c"/>':''}`;
}
// El bicho de la deuda. r: tamaño; h: largo del pelo; feliz: 0-1. Se para sobre y=0.
const azar=[...Array(97)].map((_,i)=>Math.abs(Math.sin(i*78.233+1.7)*43758.5453)%1);
function bicho(r,h){
 const N=44,cy=-r*.98,P=(a,q)=>`${(Math.cos(a)*q).toFixed(1)} ${(cy+Math.sin(a)*q*.96).toFixed(1)}`;
 let d='';for(let i=0;i<=N;i++){const a=i/N*6.2832-1.5708,b=(i-.45)/N*6.2832-1.5708;d+=i?`Q${P(b-.02,r+h*(.75+azar[i%N]*.7))} ${P(a,r)}`:`M${P(a,r)}`}
 const k=r/100;
 return `<ellipse cx="0" cy="2" rx="${r*1.05}" ry="${r*.1}" fill="#1c1a17" opacity=".16"/>
 <path d="M${-r*.45} ${-r*.2}v${r*.2}h${-r*.22}M${r*.45} ${-r*.2}v${r*.2}h${r*.22}" stroke="#e8483a" stroke-width="${Math.max(2,r*.11)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M${-r*.5} ${cy-r*.72}l${-r*.12} ${-r*.42} ${r*.36} ${r*.26}ZM${r*.5} ${cy-r*.72}l${r*.12} ${-r*.42} ${-r*.36} ${r*.26}Z" fill="#e8483a"/>
 <path d="${d}Z" fill="#4a3d9e" stroke="#4a3d9e" stroke-width="${Math.max(1,3*k)}" stroke-linejoin="round"/>
 <path d="M${P(.05,r*.9)}A${r*.9} ${r*.87} 0 0 1 ${P(2.2,r*.9)}Q${r*.45} ${cy+r*.55} ${P(.05,r*.9)}Z" fill="#372c80"/>
 <g transform="translate(0 ${cy}) scale(${k})"><circle cx="-32" cy="-18" r="27" fill="#fff"/><circle cx="34" cy="-18" r="22" fill="#fff"/><circle cx="-36" cy="-14" r="12" fill="#1c1a17"/><circle cx="29" cy="-14" r="10" fill="#1c1a17"/><circle cx="-32" cy="-19" r="4" fill="#fff"/><circle cx="33" cy="-18" r="3.5" fill="#fff"/><path d="M-40 26q40 34 80 0Z" fill="#1f1850"/><path d="M-22 33l8 14 9-9ZM12 38l8 10 8-15Z" fill="#fff"/></g>`;
}
const tijera=(x,y,ab)=>`<g transform="translate(${x} ${y})"><g transform="rotate(${ab})"><path d="M-6-3L78-9 80 0Z" fill="#dfe6ea"/><circle cx="-22" cy="7" r="14" fill="none" stroke="#2f8f83" stroke-width="8"/></g><g transform="rotate(${-ab})"><path d="M-6 3L78 9 80 0Z" fill="#fff"/><circle cx="-22" cy="-7" r="14" fill="none" stroke="#2f8f83" stroke-width="8"/></g><circle r="4" fill="#1c1a17"/></g>`;
const pesos=n=>Math.round(n).toLocaleString('es-CO');
// Personas mayores, en el mismo cuadro de la niña (400 de ancho). tipo: 'bigote' o 'gafas'
function adulto(o){
 const {piel:p,sombra:s,pelo:h,camisa:c,tipo}=o,b=tipo=='bigote';
 return `${b?'':`<circle cx="200" cy="92" r="40" fill="${h}"/>`}
 <path d="M172 330h56v40h-56Z" fill="${s}"/><path d="M70 400c4-38 48-46 102-48q28 20 56 0c54 2 98 10 102 48Z" fill="${c}"/>${b?'':'<path d="M172 352l28 46 28-46" fill="#fff"/>'}
 <circle cx="100" cy="256" r="19" fill="${p}"/><circle cx="300" cy="256" r="19" fill="${s}"/>
 <path d="M102 190q0-70 98-70t98 70v62c0 62-46 98-98 98s-98-36-98-98Z" fill="${p}"/><path d="M298 190v62c0 62-46 98-98 98 44-14 72-50 72-98V136q26 18 26 54Z" fill="${s}" opacity=".45"/>
 ${b?`<path d="M96 238c-14-70 8-126 104-128s118 58 104 128l-14-6q-4-44-22-62-68 18-136 0-18 18-22 62Z" fill="${h}"/>`:`<path d="M94 250c-10-84 20-144 106-144s116 60 106 144l-14-22c-10-40-60-62-92-70-32 8-82 30-92 70Z" fill="${h}"/>`}
 ${[158,242].map(x=>`<ellipse cx="${x}" cy="258" rx="19" ry="18" fill="#fff"/><circle cx="${x}" cy="260" r="10.5" fill="${pelo}"/><circle cx="${x+4}" cy="256" r="3.5" fill="#fff"/>`).join('')}
 ${b?`<path d="M140 228q18-10 34 0M226 228q18-10 34 0" stroke="${h}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M200 292q-14-14-34-4-16 8-26 2 6 24 34 22 18-2 26-10 8 8 26 10 28 2 34-22-10 6-26-2-20-10-34 4Z" fill="${h}"/><path d="M186 322q14 9 28 0" fill="none" stroke="#5e2a20" stroke-width="5" stroke-linecap="round"/>`:`<g fill="none" stroke="#e8483a" stroke-width="7"><circle cx="158" cy="258" r="31"/><circle cx="242" cy="258" r="31"/><path d="M189 254q11-8 22 0M127 252l-22-6M273 252l22-6"/></g><path d="M176 312q24 18 48 0" fill="none" stroke="#5e2a20" stroke-width="5" stroke-linecap="round"/>`}
 <path d="M192 282q8 8 16 0" fill="none" stroke="${s}" stroke-width="5" stroke-linecap="round"/>`;
}
const JULIO={piel:'#e3a981',sombra:'#c98a62',pelo:'#8b8680',camisa:'#f0a52e',tipo:'bigote'},NOTARIA={piel:'#8a5638',sombra:'#6f4129',pelo:'#1f1614',camisa:'#4a3d9e',tipo:'gafas'};
// Edificio de w por h apoyado en y=0; ventana(i) devuelve el dibujo de cada ventana de 40x40
const edificio=(w,pisos,col,ventana)=>{let s=`<path d="M${-w/2} 0V${-pisos*52-16}H${w/2}V0Z" fill="#e8483a"/><path d="M${w/2-14} 0V${-pisos*52-16}H${w/2}V0Z" fill="#c73a2d"/><path d="M${-w/2-8} ${-pisos*52-26}h${w+16}v14h${-w-16}Z" fill="#fff"/>`;
 for(let p=0;p<pisos;p++)for(let c=0;c<col;c++)s+=`<g transform="translate(${-w/2+(w-14)*(c+.5)/col-20} ${-p*52-50})">${ventana(p*col+c)}</g>`;return s};
const letra=(x,y,t,s,a='middle',f='#1c1a17')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="Instrument Serif,serif" font-size="${s}" fill="${f}">${t}</text>`;
const persona=(x,y,e,c)=>`<g transform="translate(${x} ${y}) scale(${e})">${c}</g>`;
const casco='<path d="M92 190q0-96 108-96t108 96Z" fill="#ffd75e"/><path d="M200 94q108 0 108 96h-48q0-70-60-96Z" fill="#e6b62f"/><path d="M78 184h244v18H78Z" fill="#ffd75e"/><path d="M186 88h28v96h-28Z" fill="#fff" opacity=".7"/>';
// Alcancía con candado (viewBox 0 0 440 360): v vendidos de 20, meta para abrirla.
function alcancia(v,META){
 const ok=v>=META,X=226,W=192,h=cl(v/20)*118,m=(x,y)=>`<circle cx="${x}" cy="${y}" r="10" fill="#ffd75e" stroke="#d99a1f" stroke-width="3"/>`;
 let s=`<path d="M0 340h440v20H0Z" fill="#e3b52f"/>`+(ok?`<path d="M${X} 340V56h${W}v284Z" fill="#e8483a"/><path d="M${X+W-12} 56h12v284h-12Z" fill="#c73a2d"/>`:`<path d="M${X} 340V56h${W}v284" fill="#fff" fill-opacity=".45" stroke="#1c1a17" stroke-width="3.5" stroke-dasharray="9 8"/>`);
 for(let i=0;i<20;i++){const x=X+16+(i%4)*42,y=286-Math.floor(i/4)*54,on=i<v;s+=`<rect x="${x}" y="${y}" width="32" height="36" rx="3" fill="${on?'#fff':ok?'#8b2a20':'none'}" ${on?'stroke="#1c1a17" stroke-width="3"':ok?'':'stroke="#1c1a17" stroke-width="2.5" stroke-dasharray="6 6"'}/>${on?`<path d="M${x+8} ${y+19}l6 7 11-14" fill="none" stroke="#1c7a52" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`:''}`}
 return s+`<clipPath id="al"><rect x="40" y="188" width="126" height="146" rx="26"/></clipPath><rect x="40" y="188" width="126" height="152" rx="26" fill="#fff" fill-opacity=".7"/><g clip-path="url(#al)"><rect x="40" y="${334-h}" width="126" height="${h+6}" fill="#f0a52e"/>${[...Array(v)].map((_,i)=>m(58+(i%5)*23,328-Math.floor(i/5)*28)).join('')}</g><rect x="40" y="188" width="126" height="152" rx="26" fill="none" stroke="#1c1a17" stroke-width="5"/><path d="M82 188h42" stroke="#1c1a17" stroke-width="11" stroke-linecap="round"/>
 <path d="M34 ${334-META/20*118}h138" stroke="#e8483a" stroke-width="4" stroke-dasharray="8 6"/>${letra(177,340-META/20*118,'meta',23,'start','#b92f22')}
 <path d="M${ok?'86 142V124a17 17 0 0 1 34 0v4':'86 152V134a17 17 0 0 1 34 0v18'}" fill="none" stroke="#1c1a17" stroke-width="8" stroke-linecap="round"/><rect x="74" y="146" width="58" height="40" rx="8" fill="${ok?'#1c7a52':'#e8483a'}"/><circle cx="103" cy="163" r="5" fill="#fff"/><path d="M103 164v10" stroke="#fff" stroke-width="4"/>`;
}
