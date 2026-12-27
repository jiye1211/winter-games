// 게임에 쓰는 그림. drafts/source 의 초안 그림을 옮긴 것이다.
const Art = (() => {
let R = 7; const rnd = () => (R = (R * 16807) % 2147483647) / 2147483647;
const at=(x,y,s,c,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${c}</g>`;
const T=(x,y,t,s,f='#fff',a='middle')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="${a}">${t}</text>`;
const box=(x,y,w,h,r,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const P=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const L=(d,c,w)=>P(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
const flakes=(n,h,o=.8)=>{let s='';for(let i=0;i<n;i++)s+=`<circle cx="${rnd()*360}" cy="${rnd()*h}" r="${.8+rnd()*1.8}" fill="#fff" opacity="${o*(.4+rnd()*.6)}"/>`;return s};
const gift=(c='#e2483d',r='#ffd76a')=>box(-13,-10,26,22,3,c)+box(-15,-14,30,8,2,c)+box(-3,-14,6,26,0,r)+L('M0-14C-10-26-14-14 0-14C10-26 14-14 0-14',r,3);
const tree=P('M-5 0h10v14h-10z','#7a5138')+P('M0-70L26-32H-26z','#2f7d63')+P('M0-50L34-6Q0 6-34-6z','#276b56')+P('M0-70L11-54Q4-58 0-52Q-5-58-11-54z','#fff')+P('M-26-32Q-13-38 0-32T26-32L20-41Q0-34-20-41z','#fff');
const snowman=C(0,0,24,'#fff')+P('M-24 0A24 24 0 0 0 24 0A30 22 0 0 1-24 0','#d3e3f0')+C(0,-32,17,'#fff')+C(-6,-35,2.4,'#22344a')+C(6,-35,2.4,'#22344a')+P('M0-31L15-27L0-26z','#f08a3c')+L('M-15-19Q0-11 15-19','#d8443c',6)+L('M10-16L14-3','#d8443c',6)+L('M-22-5L-38-18M22-5L38-18','#7a5138',3)+C(0,-3,2.5,'#22344a')+C(0,7,2.5,'#22344a')+box(-17,-49,34,5,2,'#22344a')+box(-11,-66,22,18,2,'#22344a');
const santa=C(0,0,15,'#d8443c')+C(0,-19,11,'#f6cfae')+P('M-11-18Q-10 2 0 1Q10 2 11-18Q0-12-11-18','#fff')+P('M-12-25Q-6-44 12-40Q20-36 21-26Q14-32 12-25z','#d8443c')+C(21,-25,4,'#fff')+box(-14,-28,28,6,3,'#fff')+C(-3,-18,1.6,'#22344a')+C(6,-18,1.6,'#22344a')+C(2,-14,2,'#e58f78');
const deer=(red)=>P('M-18-6Q0-14 17-7L18 4Q0 9-18 5z','#a56b43')+L('M-14 3L-22 16M-9 4L-13 18M12 3L22 13M8 4L15 17','#8a5735',4)+P('M10-6L20-26L30-20L20 0z','#a56b43')+P('M18-28Q28-34 38-22Q36-16 24-18z','#b47a50')+C(38,-22,red?4.5:3,red?'#ff4b3e':'#3a2a22')+C(27,-25,1.6,'#22344a')+L('M20-28L15-42M17-36L9-39M24-30L25-44M25-38L32-42','#e0c39a',2.4)+C(-19,-6,4,'#fff');
const sleigh=at(0,-14,1,santa)+at(-27,-12,.8,gift('#3d8f73'))+at(-40,-6,.7,gift('#f0b93f','#d8443c'))+P('M-56-16Q-48-2-30-4L22-4Q24-18 36-18Q34 14 14 16L-34 16Q-54 12-56-16z','#b7322c')+L('M-50-5Q-30 6 24 3','#ffd76a',3)+L('M-44 26H26Q42 26 42 12M-28 16V26M12 16V26','#ffd76a',3.5);
const house=(w,c)=>box(0,-70,w,70,2,c)+box(w-34,-128,24,44,1,'#8b4a3c')+box(w-38,-134,32,9,4,'#fff')+P(`M-10-68L${w/2}-112L${w+10}-68z`,'#5c3a4c')+P(`M-14-64Q-12-74 -6-76L${w/2}-118L${w+6}-76Q${w+12}-74 ${w+14}-64Q${w+4}-62 ${w}-70L${w/2}-104L0-70Q-6-60-14-64z`,'#fff')+box(12,-52,22,22,2,'#ffdc82')+L('M23-52V-30M12-41H34',c,2)+P(`M${w-32} 0V-34Q${w-22}-44 ${w-12}-34V0z`,'#4a2b2b')+C(w-22,-44,5,'#3d8f73');
const rider=box(-20,-20,7,58,3.5,'#8b4a2c')+box(13,-20,7,58,3.5,'#8b4a2c')+box(-17,-12,34,40,5,'#c97a3f')+L('M-16 0H16M-16 14H16','#8b4a2c',2)+box(-15,-8,30,30,13,'#d8443c')+L('M-13 0L-19-14M13 0L19-14','#d8443c',8)+C(0,-10,13,'#3d8f73')+C(0,-10,5,'#fff')+L('M-9 12L-14 34M9 12L14 34','#22405f',8);
const e=(x,y,a,b=a)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}"/>`,p=d=>`<path d="${d}"/>`;
const eye=(x,y,c,r=2.8)=>C(x,y,r,c);
const body='M-28 44Q-34 4 0 2Q34 4 28 44Q0 51-28 44z';
const SH={
duck:[[p('M-46 6Q-42 40 0 40Q46 40 48-4Q47-16 36-11Q20-2 4-4Q-42-8-46 6z'),p('M-32-28L-54-21Q-53-12-32-13z'),e(-14,-24,23)],c=>eye(-20,-30,c,3.4)+L('M6 12Q24 22 34 4',c,3)],
snowman:[[e(0,20,31,28),e(0,-19,21),p('M-23-33Q0-28 23-33V-39Q14-40 13-42L11-58Q0-62-11-58L-13-42Q-14-40-23-39z')],c=>eye(-7,-21,c)+eye(7,-21,c)+L('M0-15L9-12',c,4)+L('M-17-4Q0 5 17-4M9 0L13 13',c,4)+eye(0,18,c)+eye(0,29,c)],
santa:[[p(body),e(0,-14,23),p('M-24-12Q-27 24 0 27Q27 24 24-12Q0 4-24-12z'),p('M-24-22Q-14-60 14-54Q32-47 33-28Q24-36 21-22z'),e(34,-24,7),p('M-26-28Q0-34 26-28Q31-22 26-17Q0-23-26-17Q-31-22-26-28z')],c=>eye(-8,-11,c)+eye(8,-11,c)+L('M-9 0Q-4 3 0-1Q4 3 9 0',c,3)+L('M-24 36Q0 42 24 36',c,3)],
poop:[[e(0,31,45,17),e(0,10,34,16),e(1,-9,23,14),p('M-14-15Q-14-28 2-34Q8-38 4-50Q24-38 17-15Q2-7-14-15z')],c=>eye(-11,8,c,3.4)+eye(11,8,c,3.4)+L('M-6 15Q0 21 6 15',c,3)],
cat:[[p('M20 40Q60 40 52 4Q46-8 40 2Q44 24 18 26z'),p(body),p('M-30-18L-27-54L-4-38z'),p('M30-18L27-54L4-38z'),e(0,-17,31,25)],c=>eye(-12,-19,c,3.2)+eye(12,-19,c,3.2)+L('M-5-9Q-2-5 0-10Q2-5 5-9',c,2.6)+L('M-20-10L-36-7M20-10L36-7M-20-14L-36-17M20-14L36-17',c,2)+L('M-8 44V34M8 44V34',c,3)],
dog:[[p('M20 34Q46 26 48 4Q42-6 36 2Q34 14 20 18z'),p(body),e(0,-20,28,26),e(0,-9,15,12),p('M-18-42Q-46-42-44-8Q-40 10-28-2Q-24-22-14-36z'),p('M18-42Q46-42 44-8Q40 10 28-2Q24-22 14-36z')],c=>eye(-10,-24,c,3.2)+eye(10,-24,c,3.2)+`<ellipse cx="0" cy="-14" rx="5" ry="3.6" fill="${c}"/>`+L('M0-10V-6Q-4-2-7-5M0-6Q4-2 7-5',c,2.4)+L('M-8 44V34M8 44V34',c,3)]};
const COL={duck:['#7fd6cb','#2f9c92','#1d6f69'],snowman:['#8fb8f2','#4a7fd0','#2c569b'],santa:['#f58a7f','#d8443c','#96281f'],poop:['#dcb5f0','#a873cb','#734495'],cat:['#ffc0cf','#e77f9b','#a94a67'],dog:['#c4df8b','#83ad43','#56772a']};
let N=0;const grad=(a,b)=>{const id='z'+(N++);return[id,`<radialGradient id="${id}" cx=".36" cy=".26" r=".85"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`]};
const solid=(k,a,b,edge,det,w=7)=>{const[i,g]=grad(a,b),s=SH[k][0].join('');return `<defs>${g}</defs><g fill="${edge}" stroke="${edge}" stroke-width="${w}" stroke-linejoin="round">${s}</g><g fill="url(#${i})">${s}</g>${SH[k][1](det)}`};
const outer=k=>{const[a,b,c]=COL[k];return solid(k,a,b,c,c)+`<ellipse cx="-12" cy="-32" rx="7" ry="4" fill="#fff" opacity=".55" transform="rotate(-30 -12 -32)"/>`};
const inner=(k,fill)=>{const[a,b,c]=COL[k],s=SH[k][0].join('');const id='y'+(N++);return `<clipPath id="${id}">${s}</clipPath><g fill="${b}" stroke="${b}" stroke-width="15" stroke-linejoin="round">${s}</g><g fill="${a}" stroke="${a}" stroke-width="9" stroke-linejoin="round">${s}</g><g fill="${c}">${s}</g>${fill?`<g clip-path="url(#${id})">${P(`M-70 ${40-fill*90}Q-40 ${28-fill*90}-16 ${42-fill*90}T30 ${36-fill*90}T70 ${40-fill*90}V70H-70z`,'#eef6fc')}${P('M-70 34Q0 20 70 36V70H-70z','#d3e3f0')}</g>`:''}`};
const hand=(flip)=>`<g transform="scale(${flip?-1:1} 1)">${P('M-36 62L-62 260H54L38 62z','#33527c')+L('M-20 92L-34 250M14 92L18 250','#294467',4)+box(-43,46,88,30,13,'#f3e9da')+L('M-28 52V70M-14 52V70M0 52V70M14 52V70M28 52V70','#d9c9b2',3)}${P('M-34 50Q-46 0-34-30Q-20-46 8-42Q36-36 38 0Q38 30 32 50z','#a8322c')}</g>`;
const fing=(flip)=>`<g transform="scale(${flip?-1:1} 1)">${[-34,-13,8,28].map((y,i)=>box(-38+(i==3?4:0),y,56-(i==3?8:0),20,10,'#d8443c')+box(-32,y+4,34,5,2.5,'#ee7a70')).join('')}${P('M40 26Q46-6 30-34Q20-48 12-40Q8-32 16-18Q22 0 18 30z','#c23a33')}</g>`;
// 눈으로 뭉친 모양. cracks: 부서진 곳 수, comp: 완성도(0~100)
const CRACKS=['M-34 8L-26 16L-30 24L-22 32','M31 12L18 16L12 26L2 28','M-14 -40L-10 -30L-16 -20','M14 34L8 26L12 18','M6 -6L-2 2L4 10'];
const BITES=['M58 -8L30 -2L36 8L24 14L34 24L60 30z','M-60 -34L-40 -28L-36 -20L-42 -14L-38 -6L-60 -4z','M-26 -66L-14 -42L-6 -46L0 -38L8 -44L12 -66z','M-60 50L-34 44L-26 34L-18 38L-14 60z'];
const crumbs=[[44,38,7],[56,42,5],[-54,40,6],[-62,46,4],[60,30,3.5],[36,48,4]].map(([x,y,r])=>P(`M${x-r} ${y}L${x-r*.3} ${y-r}L${x+r} ${y-r*.4}L${x+r*.7} ${y+r*.7}L${x-r*.5} ${y+r*.8}z`,'#fff','stroke="#a9c5dc" stroke-width="1.5"')).join('');
const snow=(k,cracks=0,comp=100)=>{const m='m'+(N++),i='i'+(N++);R=77;let dots='';for(let n=0;n<Math.round((100-comp)/4);n++)dots+=`<ellipse cx="${-46+rnd()*92}" cy="${-46+rnd()*88}" rx="${2+rnd()*4}" ry="${1.5+rnd()*2.5}" fill="#b4cde1"/>`;
 return `<ellipse cx="4" cy="46" rx="56" ry="10" fill="#9dbdd6" opacity=".7"/><mask id="${m}"><rect x="-80" y="-80" width="160" height="160" fill="#fff"/>${BITES.slice(0,Math.max(0,cracks-1)).map(d=>P(d,'#000')).join('')}</mask><clipPath id="${i}">${SH[k][0].join('')}</clipPath><g mask="url(#${m})">${solid(k,'#ffffff','#d6e5f1','#a9c5dc','#86a9c5',4)}<g clip-path="url(#${i})">${dots}${CRACKS.slice(0,cracks).map(d=>L(d,'#6f97b8',2.6)).join('')}</g></g>${cracks>1?crumbs:''}`};
const names={duck:'오리',snowman:'눈사람',santa:'산타',poop:'똥',cat:'고양이',dog:'강아지'};
// 플레이어가 그린 외곽선을 틀로 등록한다
const custom=pts=>{const xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys),k=96/Math.max(b-a,d-c,1);
 const n=pts.map(q=>[((q[0]-(a+b)/2)*k).toFixed(1),((q[1]-(c+d)/2)*k).toFixed(1)]);SH.custom=[[p('M'+n.map(q=>q.join(' ')).join('L')+'z')],()=>''];COL.custom=['#ffd98a','#e0a13a','#94661a'];names.custom='내 모양'};
// 산타가 하늘에서 피할 것
const storm=C(-24,2,17,'#7f8fb0')+C(24,3,16,'#7f8fb0')+C(-5,-10,22,'#97a6c4')+C(15,-7,16,'#97a6c4')+box(-38,2,74,18,9,'#6f7fa1')+P('M2 14L-10 34H-1L-6 50L14 27H4L10 14z','#ffd76a')+eye(-9,-2,'#22344a')+eye(7,-2,'#22344a')+L('M-14 -10L-6 -7M12 -10L4 -7M-5 7Q-1 3 3 7','#22344a',2.6);
const owl=P('M-12 -4Q-44 -30 -52 -8Q-36 2 -14 12zM12 -4Q44 -30 52 -8Q36 2 14 12z','#a97b52')+`<ellipse cx="0" cy="2" rx="19" ry="23" fill="#c79a6b"/>`+P('M-17 -12L-15 -29L-4 -19zM17 -12L15 -29L4 -19z','#a97b52')+`<ellipse cx="0" cy="10" rx="11" ry="13" fill="#f3e2c8"/>`+C(-7,-7,7.5,'#fff')+C(7,-7,7.5,'#fff')+eye(-7,-7,'#22344a',3.4)+eye(7,-7,'#22344a',3.4)+P('M-4 -3H4L0 4z','#f2a33a');
const balloon=P('M0 -46Q34 -46 34 -14Q34 6 10 24H-10Q-34 6 -34 -14Q-34 -46 0 -46z','#e8776d')+P('M0 -46Q14 -46 14 -14Q14 6 5 24H-5Q-14 6 -14 -14Q-14 -46 0 -46z','#fff3cf')+L('M-9 24L-7 36M9 24L7 36','#f3e2c8',2)+box(-10,35,20,14,3,'#a56b43')+L('M-9 40H9','#7a5138',2);
// 썰매에 앉아서 보이는 썰매 앞부분. 가운데 위가 진행 방향이다
const sledFront=P('M-104 60Q-74 6 -58 -26H58Q74 6 104 60V120H-104z','#c97a3f')+[-72,-36,0,36,72].map(x=>L(`M${x*.72} -24L${x*1.3} 110`,'#a35c2c',3)).join('')+P('M-70 -24Q0 -40 70 -24V-8Q0 -24 -70 -8z','#8b4a2c')+L('M-112 116Q-96 20 -72 -30Q-66 -58 -84 -58','#d8443c',13)+L('M112 116Q96 20 72 -30Q66 -58 84 -58','#d8443c',13)+L('M-110 112Q-94 20 -71 -30','#ee7a70',4)+L('M110 112Q94 20 71 -30','#ee7a70',4);
// 붕어빵 장사
SH.bung=[[p('M30 -6L52 -30Q62 -2 54 30L30 10z'),p('M-14 -24Q4 -46 24 -20z'),p('M-50 4Q-40 -32 0 -31Q30 -28 38 0Q30 31 0 32Q-38 32 -50 4z')],c=>eye(-29,-6,c,4)+L('M-47 9Q-40 13 -35 9',c,3)+L('M-15 -20Q-6 2 -15 23M-2 -14Q6 -7 -2 0Q6 7 -2 14M12 -14Q20 -7 12 0Q20 7 12 14M44 -12L52 -18M44 2H55M44 14L51 20',c,3)];
SH.carp=[[p('M28 4Q44 -6 48 -34Q66 -16 58 8Q54 28 34 24z'),p('M-20 -14Q0 -38 26 -10z'),p('M-54 -8Q-40 -28 -8 -22Q26 -14 38 10Q26 30 -6 24Q-40 18 -54 -8z')],c=>eye(-34,-9,c,3.6)+L('M-52 -2Q-60 6 -56 14M-46 4Q-52 14 -46 20',c,2.6)+L('M-20 -16Q-14 2 -24 14M-8 -10Q0 -3 -8 4Q0 11 -8 18M6 -6Q14 1 6 8Q14 14 8 20M20 0Q26 7 20 14M46 -14L52 -8M42 10L52 12',c,2.8)];
const bake={raw:['#fdf0cd','#f2d99c','#d9b56c','#c99f52'],good:['#f9cf86','#dd9440','#a86321','#8a4b16'],burnt:['#7b5a45','#4a3226','#2d1d16','#1f130e']};
const bun=(k,b='good')=>solid(k,...bake[b],5);
const FILL={팥:'#6d2b35',슈크림:'#ffd35c',고구마:'#e79a3c',초코:'#5a3522',치즈:'#fff0a8',김치:'#d8442f'};
const person=(o)=>{const[skin,coat,hat,kind]=o;let c=P('M-38 62Q-38 18 0 16Q38 18 38 62z',coat)+C(0,-6,24,skin);
 if(kind=='beanie')c+=P('M-26 -8Q-28 -40 0 -40Q28 -40 26 -8Q0 -18 -26 -8z',hat)+C(0,-42,7,'#fff')+L('M-22 20Q0 32 22 20','#ffd76a',9);
 if(kind=='bun')c+=P('M-25 -8Q-27 -34 0 -34Q27 -34 25 -8Q14 -24 0 -22Q-14 -24 -25 -8z',hat)+C(0,-38,10,hat)+L('M-13 -5a6 6 0 1 0 .1 0M13 -5a6 6 0 1 0 .1 0M-7 0H7','#7a5a48',2)+L('M-20 20Q0 32 20 20','#a873cb',9);
 if(kind=='muff')c+=P('M-26 4Q-30 -34 0 -34Q30 -34 26 4Q20 -20 0 -22Q-20 -20 -26 4z',hat)+L('M-26 -6Q-24 -38 0 -38Q24 -38 26 -6','#d8443c',4)+C(-26,-2,8,'#f58a7f')+C(26,-2,8,'#f58a7f');
 return c+C(-8,-2,2.6,'#3b2a1f')+C(8,-2,2.6,'#3b2a1f')+C(-14,5,4,'#f3a48c')+C(14,5,4,'#f3a48c')};
const PPL=[['#f6cfae','#3d8f73','#d8443c','beanie'],['#efc3a0','#8c7fb0','#c9ccd3','bun'],['#f2c7a5','#3f6fb0','#4a3226','muff']];
const kettle=P('M-30 -14H18Q26 -14 26 -4L22 30Q20 36 12 36H-24Q-32 36 -34 30L-38 -4Q-38 -14 -30 -14z','#f2c14e')+P('M24 -2L46 -18L52 -10L24 16z','#e0a93a')+L('M-30 -16Q-8 -48 18 -16','#8a5530',6)+`<ellipse cx="-6" cy="-13" rx="25" ry="6" fill="#fbe7b4"/>`+T(-6,20,'반죽',16,'#3b2a1f');
const breads={bung:'붕어',carp:'잉어',snowman:'눈사람',santa:'산타',poop:'똥'};
const awning=()=>{let c=box(0,0,360,26,0,'#d8443c');for(let i=0;i<9;i++)c+=P(`M${i*40} 0H${i*40+40}V26A20 16 0 0 1 ${i*40} 26z`,i%2?'#fff3dc':'#d8443c');return c};
const iron=(k,pour)=>{const s=SH[k][0].join(''),i='w'+(N++);return box(-52,-52,104,104,16,'#4b5563')+box(-47,-47,94,94,13,'#38414d')+`<g transform="scale(.78)"><g fill="#1f262e" stroke="#59646f" stroke-width="7" stroke-linejoin="round">${s}</g>`+(pour?`<clipPath id="${i}">${s}</clipPath><g clip-path="url(#${i})">${P('M-70 -6Q-30 -20 0 -8T70 -12V70H-70z','#fbe7b4')}</g>`:'')+'</g>'};
const svg=(body,x,y,w,h,extra='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" ${extra}>${body}</svg>`;
const night='<defs><linearGradient id="n" x2="0" y2="1"><stop stop-color="#10234a"/><stop offset="1" stop-color="#4b6da0"/></linearGradient></defs>'+box(0,0,360,800,0,'url(#n)')+C(296,120,28,'#fff3cf')+flakes(70,640);
const hill=(y,c)=>P(`M0 ${y}Q80 ${y-46} 180 ${y-8}T360 ${y-20}V800H0z`,c);
const field=()=>{let c=box(0,0,360,800,0,'#a9cdea')+P('M0 128Q90 84 190 118T360 104V240H0z','#c8dfef');[[24,150,.75],[70,140,.5],[300,136,.6],[340,150,.85]].forEach(([x,y,s])=>c+=at(x,y,s,tree));
 c+=P('M0 150Q180 126 360 150V800H0z','#eaf3fa')+P('M0 370Q120 340 220 380T360 370V800H0z','#dfecf6')+P('M0 580Q160 540 360 590V800H0z','#d3e4f1');[[40,215],[290,205],[60,460],[310,480],[170,190],[24,350]].forEach(([x,y])=>c+=L(`M${x} ${y}q16-7 34 0`,'#bcd4e6',3));return c};
return {at,T,box,C,P,L,gift,tree,snowman,santa,deer,sleigh,house,rider,COL,outer,inner,hand,fing,snow,names,custom,svg,bun,FILL,person,PPL,kettle,breads,awning,iron,storm,owl,balloon,sledFront,night,hill,field};
})();
