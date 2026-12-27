
let R=7;const rnd=()=>(R=(R*16807)%2147483647)/2147483647;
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
const hills=(y,c)=>P(`M0 ${y}Q80 ${y-46} 180 ${y-8}T360 ${y-20}V720H0z`,c);
const pill=(x,w,t)=>box(x,20,w,38,19,'#0d1c33','opacity=".62"')+T(x+w/2,45,t,18);
const pause=C(332,39,19,'rgba(13,28,51,.62)')+box(325,31,5,16,1,'#fff')+box(334,31,5,16,1,'#fff');
const svg=(c,d='')=>`<svg width="360" height="720" viewBox="0 0 360 720"><defs><linearGradient id="n" x2="0" y2="1"><stop stop-color="#10234a"/><stop offset="1" stop-color="#4b6da0"/></linearGradient><linearGradient id="w" x2="0" y2="1"><stop stop-color="#e3f0fa"/><stop offset="1" stop-color="#bcd6ea"/></linearGradient></defs>${c}</svg>`;
const night=(mx=290,my=120)=>box(0,0,360,720,0,'url(#n)')+C(mx,my,28,'#fff3cf')+flakes(70,600);
const flying=(x,y,s)=>at(x,y,s,L('M34 0L76-4L122-10','#ffd76a',2)+sleigh+at(82,2,.9,deer(0))+at(128,-6,.9,deer(1)),-4);
// silhouettes for snow stamps, about 90 wide
const duck='M-44 0Q-40 34 0 34Q42 34 44-2Q46-16 34-12Q20-4 8-8Q14-18 12-28Q8-44-10-44Q-28-42-28-27L-44-22Q-46-14-30-13Q-42-10-44 0z';
const star='M0-44L13-15L44-13L20 8L28 38L0 22L-28 38L-20 8L-44-13L-13-15z';
const man='M0-46Q22-44 20-24Q19-15 14-11Q34 0 32 20Q28 42 0 42Q-28 42-32 20Q-34 0-14-11Q-19-15-20-24Q-22-44 0-46z';
const heart='M0 38Q-46 6-42-18Q-34-42-10-34Q-2-30 0-22Q2-30 10-34Q34-42 42-18Q46 6 0 38z';
const snow3=(d,f='')=>`<g transform="translate(6 9)">${P(d,'#8fb2cf')}</g>${P(d,'#cfe0ee')}<g transform="translate(-2 -4) scale(.95)">${P(d,'#fff')}</g>`+f;
const duckF=C(-14,-28,3,'#22344a')+P('M-29-27L-46-23Q-46-15-30-16z','#f2a33a')+L('M8 8Q22 16 32 4','#c3d8e8',3);
const manF=C(-7,-28,2.6,'#22344a')+C(7,-28,2.6,'#22344a')+P('M0-24L15-20L0-18z','#f08a3c')+L('M-15-10Q0-4 15-10','#d8443c',5);
const starF=C(-7,-4,2.6,'#22344a')+C(7,-4,2.6,'#22344a')+L('M-5 5Q0 10 5 5','#22344a',2);
const field=box(0,0,360,720,0,'url(#w)')+[[40,200],[300,170],[120,400],[270,470],[60,496],[200,250]].map(([x,y])=>L(`M${x} ${y}q14-6 28 0`,'#a9c8df',2.5)).join('');
const dark='#22405f';
const hdr=(t)=>box(0,0,360,76,0,'#f7fbfe')+L('M28 29L18 39L28 49',dark,4)+T(180,46,t,21,dark);

const menu=()=>{R=11;let c=night(316,52)+T(180,112,'겨울 미니게임',44)+hills(640,'#dbe8f4')+at(40,640,.9,tree)+at(322,650,1.1,tree)+at(180,668,.85,snowman);
 const card=(y,bg,art,t,s)=>`<svg x="24" y="${y}" width="312" height="132" viewBox="0 0 312 132"><clipPath id="k${y}"><rect width="312" height="132" rx="20"/></clipPath><g clip-path="url(#k${y})">${box(0,0,312,132,0,bg)}${art}</g>${T(20,60,t,25,y==456?dark:'#fff','start')}${T(20,86,s,15,y==456?'#3d5f80':'#e4eefb','start')}</svg>`;
 return svg(c+card(148,'#274b86',flakes(18,132)+at(245,150,.75,house(90,'#c9805a'))+at(240,54,.72,sleigh)+at(200,106,.7,gift()), '산타 선물 배달','탭해서 굴뚝에 쏙')
 +card(302,'#3c8a86',P('M190 132L225 0H275L330 132z','#eaf4fa')+at(190,70,.7,tree)+at(296,60,.6,tree)+at(255,92,.95,rider),'썰매 레이싱','장애물을 피해 달리기')
 +card(456,'#d5e7f4',at(255,78,.98,snow3(duck,duckF))+at(200,30,.36,snow3(star)),'눈오리 만들기','내 집게로 눈밭 꾸미기'))};
const rider=box(-20,-20,7,58,3.5,'#8b4a2c')+box(13,-20,7,58,3.5,'#8b4a2c')+box(-17,-12,34,40,5,'#c97a3f')+L('M-16 0H16M-16 14H16','#8b4a2c',2)+box(-15,-8,30,30,13,'#d8443c')+L('M-13 0L-19-14M13 0L19-14','#d8443c',8)+C(0,-10,13,'#3d8f73')+C(0,-10,5,'#fff')+L('M-9 12L-14 34M9 12L14 34','#22405f',8);
const santaG=()=>{R=5;return svg(night()+hills(560,'#7f9fc8')+hills(610,'#b9cee5')+box(0,650,360,70,0,'#eef5fb')
 +at(-34,652,1,house(96,'#7d9b8a'))+at(128,652,1.12,house(112,'#c9805a'))+at(306,652,1,house(96,'#8c7fb0'))+at(96,652,.8,tree)+at(286,654,.6,tree)
 +flying(92,178,1.02)+L('M108 232Q190 290 218 400','#ffffff66',2.5).replace('stroke-width','stroke-dasharray="2 9" stroke-width')+at(222,432,1.2,gift(),12)
 +pill(16,96,'점수 12')+pill(122,112,'선물 8개')+pause+T(180,694,'화면을 탭하면 선물이 떨어져요',17,'#3d5f80'))};
const over=()=>{R=9;return svg(night()+hills(610,'#b9cee5')+box(0,650,360,70,0,'#eef5fb')+at(20,652,1,house(96,'#c9805a'))+at(230,652,1.05,house(100,'#8c7fb0'))+box(0,0,360,720,0,'#0b1a35','opacity=".45"')
 +at(180,184,1.5,santa)+box(32,190,296,330,26,'#f9fcff')+T(180,272,'선물을 다 썼어요!',24,dark)+T(180,350,'18점',62,'#d8443c')+T(180,384,'선물 20개 중 18개 성공',16,'#4d6c8b')
 +box(56,408,248,48,24,'#d8443c')+T(180,439,'다시 하기',20)+T(180,492,'메뉴로',18,dark))};
const sled=()=>{let c=box(0,0,360,720,0,'#d2e4f0')+P('M42 0H318V720H42z','#f6fafd')+L('M42-9V730M318-9V730','#b3cde0',5);
 for(let y=-10;y<720;y+=62)c+=box(131,y,5,32,2.5,'#c5dbea')+box(224,y,5,32,2.5,'#c5dbea');
 c+=L('M168 610V730M192 610V730','#bdd4e5',4);
 [[18,120,.7],[342,190,.75],[14,300,.8],[346,390,.7],[18,500,.75],[344,590,.85]].forEach(([x,y,s])=>c+=at(x,y,s,tree));
 c+=`<ellipse cx="91" cy="232" rx="36" ry="9" fill="#c5dbea"/>`+at(91,218,1.05,tree)+`<ellipse cx="272" cy="386" rx="32" ry="9" fill="#c5dbea"/>`+at(272,362,1.05,snowman)+at(180,140,.8,snowman)
 +at(180,560,1.45,rider)+L('M112 540L96 556L112 572M248 540L264 556L248 572','#3c8a86',6)
 +pill(16,112,'328 m')+pause;return svg(c+box(56,664,248,36,18,'#0d1c33','opacity=".62"')+T(180,688,'좌우로 밀어 차선을 바꿔요',17))};
const draw=()=>svg(field+hdr('집게 만들기')+T(180,118,'한 번에 모양을 그려보세요',19,dark)
 +box(30,142,300,330,24,'#f9fcff','stroke="#9dbfd8" stroke-width="2.5" stroke-dasharray="7 8"')
 +at(184,310,2.55,P(duck,'#3c8a8622')+`<path d="${duck}" fill="none" stroke="#3c8a86" stroke-width="3" stroke-linejoin="round" pathLength="100" stroke-dasharray="93 100"/>`)
 +C(74,292,11,'#f2a33a')+C(74,292,19,'#f2a33a44')
 +T(34,512,'저장한 집게',17,dark,'start')
 +[[star,72],[man,148],[heart,224]].map(([d,x])=>box(x-34,526,68,68,16,'#f9fcff')+at(x,561,.52,P(d,'#7fb0c9'))).join('')+box(266,526,68,68,16,'none','stroke="#7fa5c0" stroke-width="2.5" stroke-dasharray="6 6"')+L('M300 548V572M288 560H312','#4d7898',4)
 +box(30,628,112,54,27,'#f9fcff')+T(86,662,'다시 그리기',17,dark)+box(154,628,176,54,27,'#3c8a86')+T(242,662,'이 모양으로 찍기',19));
const stamp=()=>svg(field+hdr('눈오리 만들기')+at(108,178,1.15,snow3(duck,duckF))+at(248,150,.7,snow3(star,starF),12)+at(262,262,1.2,snow3(man,manF))+at(92,318,.78,snow3(duck,duckF))+at(176,346,.62,snow3(duck,duckF))+at(242,406,.5,snow3(duck,duckF))+at(70,440,.7,snow3(heart),-10)+at(168,476,.62,snow3(star,starF),-14)+at(300,490,.6,snow3(heart),10)
 +box(0,556,360,164,0,'#f7fbfe')+T(20,584,'집게',16,dark,'start')+[[duck,56],[star,130],[man,204],[heart,278]].map(([d,x],i)=>box(x-32,594,64,58,15,i?'#e3eef6':'#3c8a86')+at(x,624,.48,P(d,i?'#7fa9c4':'#fff'))).join('')
 +T(20,692,'꾸미기',16,dark,'start')+C(96,687,6,'#22344a')+C(114,687,6,'#22344a')+P('M144 680L170 687L144 694z','#f2a33a')+L('M194 696L216 678M206 686L204 676','#7a5138',4)+L('M238 684Q254 694 270 684','#d8443c',7)+T(338,692,'새 집게',16,'#3c8a86','end'));
