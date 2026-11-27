// The World Today - Friday 27 November 2026. Draws a 1024x1024 newspaper front page.
// Node 22+, standard library only, no network. Writes entry.png to MAKEFUN_OUTPUT_DIR.
import {mkdirSync,readdirSync,rmSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {deflateSync} from 'node:zlib';
const W=1024,H=1024;
const PAPER=[247,242,231],INK=[26,26,26],RED=[160,30,30],BLUE=[30,60,120];
const GREY=[112,106,94],GREEN=[32,102,62],GOLD=[176,141,44],TEAL=[24,110,110];
const px=new Uint8Array(W*H*3);
function fill(c){for(let i=0;i<W*H;i++){px[i*3]=c[0];px[i*3+1]=c[1];px[i*3+2]=c[2];}}
function set(x,y,c){if(x<0||y<0||x>=W||y>=H)return;const o=(y*W+x)*3;px[o]=c[0];px[o+1]=c[1];px[o+2]=c[2];}
function rect(x,y,w,h,c){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)set(i,j,c);}
function hline(x,y,w,c){rect(x,y,w,1,c);}
function vline(x,y,h,c){rect(x,y,1,h,c);}
function line(x0,y0,x1,y1,c,t=1){const dx=Math.abs(x1-x0),dy=Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx-dy,x=x0,y=y0;
while(true){for(let a=0;a<t;a++)for(let b=0;b<t;b++)set(x+a,y+b,c);if(x===x1&&y===y1)break;const e2=2*e;if(e2>-dy){e-=dy;x+=sx;}if(e2<dx){e+=dx;y+=sy;}}}
function poly(p,c,t=1){for(let i=0;i<p.length-2;i+=2)line(p[i],p[i+1],p[i+2],p[i+3],c,t);}
function circle(cx,cy,r,c){for(let a=0;a<360;a+=2){const q=a*Math.PI/180;set(Math.round(cx+r*Math.cos(q)),Math.round(cy+r*Math.sin(q)),c);}}
function disc(cx,cy,r,c){for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if(x*x+y*y<=r*r)set(cx+x,cy+y,c);}
const F={};
F.A="09 30 69;15 45";F.B="00 09;00 30 50 62 54 34 04;04 34 56 69 49 09";F.C="61 30 02 07 09 39 68";
F.D="00 09;00 30 50 63 69 39 09";F.E="00 60;00 09;04 34;09 69";F.F="00 60;00 09;04 34";
F.G="62 30 02 07 09 29 59 67 64;46 66 69";F.H="00 09;60 69;04 64";F.I="30 39;00 60;09 69";
F.J="60 69 49 06;00 60";F.K="00 09;60 34;34 69;04 34";F.L="00 09;09 69";
F.M="09 00 35 60 69";F.N="09 00 69 60";F.O="20 50 62 67 69 29 02 07 20";
F.P="00 09;00 30 62 64 35 05";F.Q="20 50 62 67 69 29 02 07 20;46 69";F.R="00 09;00 30 62 64 35 05;35 69";
F.S="61 40 10 02 14 35 56 69 49 19 08";F.T="00 60;30 39";F.U="00 09 19 49 69 60";
F.V="00 39 60";F.W="00 19 34 59 60";F.X="00 69;60 09";
F.Y="00 33 60;33 39";F.Z="00 60 09 69";
F['0']="20 50 62 67 69 29 02 07 20";F['1']="13 33;33 39;09 69";F['2']="02 10 40 62 64 39 09 69";
F['3']="02 10 50 62 53 33;33 35 65 69 59 19 08";F['4']="40 06;06 66;40 49";F['5']="60 00 04;04 34 66 69 49 19 08";
F['6']="60 30 02 05 09 29 59 67 64 34 04";F['7']="00 60 09";F['8']="20 50 62 67 69 29 02 07 20;04 64";
F['9']="06 36 66 64 34 04 02 20 50 63";
F.a="15 07 09 29 59 68 66 45 15;65 69";F.b="01 0a;05 35 67 69 49 19 05";F.c="65 45 15 07 09 29 59";
F.d="61 6a;65 35 07 09 29 59 67 65";F.e="65 35 05 07 09 29 59 67 65;07 67";F.f="41 21 13 19;05 45";
F.g="15 07 09 29 59 68 66 45 15;65 69 59 1a";F.h="01 0a;05 35 65 69";F.i="32 32;35 39";
F.j="63 69 59 1a;53 53";F.k="01 0a;65 36 05;36 69";F.l="31 3a;1a 5a";
F.m="05 0a;05 25 45 49;45 65 69";F.n="05 0a;05 25 45 49";F.o="25 55 67 69 49 19 07 25";
F.p="05 0a;05 25 55 67 69 49 19 05";F.q="65 6a;65 35 05 07 09 29 59 67 65";F.r="05 0a;05 25 45";
F.s="55 35 15 06 07 27 47 67 69 59 39 19 0a";F.t="43 49 39 1a;05 65";F.u="05 09 19 49 69 65";
F.v="05 3a 65";F.w="05 19 34 59 65";F.x="05 65;65 05";
F.y="05 35 65;65 69 59 1a";F.z="05 65 09 69";
F['.']="39 39";F[',']="39 39;39 4a";F[':']="33 33;39 39";
F[';']="33 33;39 39;39 4a";F['-']="05 65";F["'"]="23 14";
F['/']="60 09";F['(']="51 33 15 17 39 5a";F[')']="11 33 55 57 39 1a";
F['"']="13 03;43 03";F['!']="33 37;39 39";F['?']="13 33 53 63 43 36;39 39";
F['%']="12 32 33 13 12;43 63 64 44 43;06 69";F['&']="53 33 13 32 53 66 46 06;06 33";F['$']="61 40 10 02 14 35 56 69 49 19 08;33 39";
F['+']="33 39;06 66";F['=']="03 63;06 66";F['\u2022']="22 42 44 24 22";
function tw(s,sc){return s.length*7*sc;}
function text(x,y,s,sc,c,t=1){let cx=x;
for(const ch of s){if(ch===' '){cx+=7*sc;continue;}const g=F[ch];if(!g){cx+=7*sc;continue;}
for(const st of g.split(';')){const p=st.trim().split(/\s+/);let X0=-1,Y0=-1;
for(const q of p){const X=cx+parseInt(q[0],16)*sc,Y=y+parseInt(q[1],16)*sc;if(X0>=0)line(X0,Y0,X,Y,c,t);X0=X;Y0=Y;}}
cx+=7*sc;}return cx;}
function wrap(s,maxW,sc){const w=s.split(' ');const L=[];let cur='';
for(const x of w){const t=cur?cur+' '+x:x;if(tw(t,sc)<=maxW)cur=t;else{if(cur)L.push(cur);cur=x;}}
if(cur)L.push(cur);return L;}
function ctext(y,s,sc,c,t=1){text(Math.round((W-tw(s,sc))/2),y,s,sc,c,t);}
function panel(x,y,w,h){rect(x,y,w,h,[255,255,255]);rect(x,y,w,1,INK);rect(x,y+h-1,w,1,INK);rect(x,y,1,h,INK);rect(x+w-1,y,1,h,INK);}
function kicker(x,y,s){text(x,y,s,1,RED,1);}
function src(x,y,s){text(x,y,s,1,GREY,1);}
const CRC=new Uint32Array(256);
for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;CRC[n]=c>>>0;}
function crc32(b){let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0;}
function chunk(t,d){const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const tb=Buffer.from(t);const cr=Buffer.alloc(4);cr.writeUInt32BE(crc32(Buffer.concat([tb,d])));return Buffer.concat([l,tb,d,cr]);}
function png(){const raw=Buffer.alloc(H*(1+W*3));
for(let y=0;y<H;y++){raw[y*(1+W*3)]=0;raw.set(px.subarray(y*W*3,(y+1)*W*3),y*(1+W*3)+1);}
const ih=Buffer.alloc(13);ih.writeUInt32BE(W,0);ih.writeUInt32BE(H,4);ih[8]=8;ih[9]=2;
return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]);}
function main(){fill(PAPER);drawPage();const buf=png();
const out=process.env.MAKEFUN_OUTPUT_DIR??'/output';
try{mkdirSync(out,{recursive:true});}catch{}
try{for(const e of readdirSync(out)){try{rmSync(join(out,e),{recursive:true,force:true});}catch{}}}catch{}
try{writeFileSync(join(out,'entry.png'),buf);}catch{}
try{writeFileSync(join(process.cwd(),'entry.png'),buf);}catch{}}
function globe(cx,cy,r){circle(cx,cy,r,BLUE);circle(cx,cy,r*0.55,BLUE);
for(let a=0;a<180;a+=10){const q=a*Math.PI/180;set(Math.round(cx+r*0.55*Math.cos(q)),Math.round(cy+r*Math.sin(q)),BLUE);}
hline(cx-r,cy,2*r,BLUE);}
function illusEU(x,y){for(let i=0;i<12;i++){const a=i*Math.PI/6;disc(Math.round(x+58+34*Math.cos(a)),Math.round(y+44+34*Math.sin(a)),2,GOLD);}
text(x+46,y+34,"EU",3,BLUE,2);line(x+14,y+92,x+50,y+92,RED,2);line(x+66,y+92,x+102,y+92,RED,2);
line(x+50,y+92,x+58,y+86,RED,2);line(x+58,y+86,x+66,y+92,RED,2);}
function illusBag(x,y){poly([x+22,y+34,x+28,y+88,x+88,y+88,x+94,y+34],RED,2);
poly([x+40,y+34,x+46,y+12,x+70,y+12,x+76,y+34],RED,2);
rect(x+72,y+44,34,20,[255,255,255]);rect(x+72,y+44,34,1,RED);rect(x+72,y+63,34,1,RED);text(x+78,y+47,"%",2,RED,1);}
function illusBallot(x,y){poly([x+8,y+40,x+58,y+14,x+108,y+40],BLUE,2);hline(x+8,y+40,100,BLUE);
vline(x+22,y+44,34,BLUE);vline(x+58,y+44,34,BLUE);vline(x+94,y+44,34,BLUE);hline(x+8,y+80,100,BLUE);
rect(x+30,y+52,56,26,[255,255,255]);rect(x+30,y+52,56,1,RED);rect(x+30,y+77,56,1,RED);line(x+52,y+52,x+64,y+30,RED,2);}
function illusCloud(x,y){circle(x+38,y+40,20,BLUE);circle(x+62,y+32,24,BLUE);circle(x+86,y+44,18,BLUE);
hline(x+20,y+58,84,BLUE);poly([x+62,y+52,x+50,y+76,x+62,y+76,x+52,y+96],GOLD,3);}
function illusScales(x,y){vline(x+58,y+8,80,INK);hline(x+18,y+14,80,INK);hline(x+38,y+88,40,INK);
poly([x+18,y+14,x+8,y+44,x+28,y+44,x+18,y+14],BLUE,2);poly([x+98,y+14,x+88,y+44,x+108,y+44,x+98,y+14],BLUE,2);
hline(x+8,y+44,20,BLUE);hline(x+88,y+44,20,BLUE);}
function illusChart(x,y){hline(x+10,y+88,100,INK);vline(x+10,y+8,80,INK);
rect(x+24,y+52,12,28,GREEN);vline(x+30,y+40,12,GREEN);rect(x+44,y+62,12,20,RED);vline(x+50,y+52,10,RED);
rect(x+64,y+38,12,26,GREEN);vline(x+70,y+26,12,GREEN);rect(x+84,y+22,12,30,GREEN);vline(x+90,y+12,10,GREEN);
poly([x+20,y+60,x+50,y+48,x+78,y+30,x+104,y+12],RED,2);line(x+96,y+12,x+104,y+12,RED,2);line(x+104,y+20,x+104,y+12,RED,2);}
function mpx(lon,lat,bx,by,bw,bh){return [Math.round(bx+(lon+170)/360*bw),Math.round(by+(75-lat)/130*bh)];}
function continent(pts,bx,by,bw,bh,c){const p=[];for(let i=0;i<pts.length;i+=2){const q=mpx(pts[i],pts[i+1],bx,by,bw,bh);p.push(q[0],q[1]);}poly(p,c,1);}
function drawMap(bx,by,bw,bh){
continent([-168,66,-140,70,-125,72,-110,73,-95,80,-85,70,-75,62,-60,55,-55,47,-70,42,-75,35,-80,26,-85,20,-90,15,-95,18,-105,20,-115,28,-125,40,-140,60,-160,58,-168,66],bx,by,bw,bh,GREY);
continent([-80,10,-75,5,-60,0,-50,-5,-40,-10,-35,-20,-40,-30,-50,-35,-60,-40,-70,-50,-73,-40,-70,-25,-75,-15,-80,-5,-80,10],bx,by,bw,bh,GREY);
continent([-10,36,-5,43,0,48,5,53,10,57,18,55,20,60,25,65,30,70,35,68,40,60,30,55,25,50,20,45,15,40,10,38,0,36,-10,36],bx,by,bw,bh,GREY);
continent([-17,15,-10,30,0,35,10,37,20,32,30,31,35,28,40,15,48,10,51,12,43,0,40,-10,35,-20,30,-30,20,-35,15,-25,12,-15,8,4,-8,5,-17,15],bx,by,bw,bh,GREY);
continent([40,70,60,70,80,73,100,75,120,73,140,72,160,70,178,65,160,60,140,55,130,45,120,40,110,30,100,20,90,15,80,8,75,15,70,25,60,25,55,30,50,30,45,35,40,40,40,55,40,70],bx,by,bw,bh,GREY);
continent([113,-22,122,-14,132,-12,142,-11,150,-22,153,-27,150,-37,140,-38,130,-32,120,-34,113,-22],bx,by,bw,bh,GREY);
continent([167,-45,174,-37,178,-38,174,-42,167,-45],bx,by,bw,bh,GREY);}
function pin(bx,by,bw,bh,lon,lat,n,ox,oy){const q=mpx(lon,lat,bx,by,bw,bh);const px2=q[0]+(ox||0),py2=q[1]+(oy||0);
if(ox||oy)line(q[0],q[1],px2,py2,INK,1);disc(px2,py2,8,RED);circle(px2,py2,8,[255,255,255]);text(px2-3,py2-4,String(n),1,[255,255,255],1);}
function dot(bx,by,bw,bh,lon,lat,c){const q=mpx(lon,lat,bx,by,bw,bh);disc(q[0],q[1],3,c||INK);}
const ALSO=[
"07 Trump says he asked Putin to pull back - FRANCE 24 - REPORTED",
"08 Zelensky: befriending Putin like befriending Hitler - AP - REPORTED",
"09 Iran blames Zelensky for Kuwait drone strike - FOX - CLAIM",
"10 Riyadh hit again; coalition strikes 50 sites - ANI - REPORTED",
"11 Russia launches 155 drones; 110 downed - KYIV POST - REPORTED",
"12 Erdogan ratifies Turkey's Mecca defence pact - GAZETTE - OFFICIAL",
"13 Spain's campaign ends; Sanchez defies polls - REUTERS - REPORTED",
"14 Venezuela to lift ban on opposition politicians - AP - REPORTED",
"15 Myanmar will not fully comply with ICJ ruling - AP - REPORTED",
"16 Netanyahu trial judges urge dropping key charges - AP - REPORTED",
"17 Ukraine strike on Russian ships off Libya - REUTERS - REPORTED",
"18 Bangladesh garment workers clash with police - AP - REPORTED",
"19 IAEA seeks truce to repair Zaporizhzhia link - REUTERS - REPORTED",
"20 North Korea to shut its Swiss diplomatic office - AP - REPORTED",
"21 UN names 16 hunger hotspots facing crisis - FAO/WFP - OFFICIAL",
"22 675,000 still without power after storm - POWEROUTAGE.US - REPORTED",
"23 UK benefits sites offline after cyber incident - DWP - OFFICIAL",
"24 FIFA confirms cyberattack; 12GB accessed - REUTERS - REPORTED",
"25 Karachi collapse toll rises to 7; 14 missing - DAWN - REPORTED",
"26 Depardieu faces another judicial proceeding - AP - REPORTED",
"27 Erin Patterson files High Court appeal bid - AAP - REPORTED",
"28 Norse Atlantic halts flights; Poundland fails - REUTERS - REPORTED",
"29 Tokyo inflation at 16-month high; BOJ hike eyed - REUTERS - REPORTED",
"30 China factory slump likely extends to November - REUTERS - FORECAST",
"31 South Korea accuses Apple over iPhone 16 AI ads - KFTC - REPORTED",
"32 Apple pulls MiniMax Talkie over child safety - REUTERS - REPORTED",
"33 SAP to cut 10,000 jobs in AI overhaul - REUTERS - REPORTED",
"34 Meta defends Ray-Ban AI glasses in court - REUTERS - REPORTED",
"35 England beat Australia by 7 wickets at Gabba - REUTERS - CONFIRMED",
"36 Antonelli fastest in Qatar GP practice, 1:23.217 - F1 - CONFIRMED",
"37 North Melbourne win third straight AFLW premiership - AFL - CONFIRMED",
"38 India U-19 women beat England by 36 runs - BCCI - CONFIRMED",
"39 Sri Lanka A chase 318 to reach Asia Cup final - ACC - CONFIRMED",
"40 NZ 5-246 on day one in Christchurch; Brar debuts - NZC - CONFIRMED",
"41 Shami ends Test career, turns to white-ball cricket - BCCI - REPORTED",
"42 OPEC+ likely to roll over output targets Sunday - REUTERS - FORECAST"];
function drawPage(){
rect(6,6,1012,1,INK);rect(6,1017,1012,1,INK);rect(6,6,1,1012,INK);rect(1017,6,1,1012,INK);
globe(96,58,26);ctext(14,"ONE DAY OF WORLD NEWS, ONE PICTURE",1,GREY,1);
text(197,30,"THE WORLD TODAY",6,INK,2);
ctext(96,"FRIDAY 27 NOVEMBER 2026  -  42 STORIES  -  7 REGIONS  -  15 FIELDS",1,INK,1);
hline(12,106,1000,INK);hline(12,109,1000,INK);
panel(12,114,1000,124);kicker(24,124,"1  EUROPE - POLITICS");
text(24,138,"EU SUMMIT ENDS WITHOUT A",3,INK,2);text(24,170,"BUDGET DEAL",3,INK,2);
text(24,204,"After 14 hours in Brussels the 27 leaders leave with no 2028-34 budget and the",1,INK,1);
text(24,215,"EUR 45bn Ukraine loan pushed to December. Costa: 'We didn't reach an agreement.'",1,INK,1);
src(24,228,"EU COUNCIL - REUTERS - CONFIRMED");illusEU(850,132);
panel(12,244,328,132);kicker(24,254,"2  NORTH AMERICA - RETAIL");
text(24,268,"BLACK FRIDAY",2,INK,2);text(24,290,"CROWDS OUT,",2,INK,2);text(24,312,"WALLETS WARY",2,INK,2);
text(24,340,"Adobe sees $12.9bn in",1,INK,1);text(24,351,"online sales today.",1,INK,1);src(24,363,"USA TODAY - CONFIRMED");illusBag(224,258);
panel(348,244,328,132);kicker(360,254,"3  OCEANIA - ELECTIONS");
text(360,268,"NEW ZEALAND",2,INK,2);text(360,290,"DEADLOCKED",2,INK,2);text(360,312,"65-65",2,INK,2);
text(360,340,"Final count strips Luxon's",1,INK,1);text(360,351,"coalition of its majority.",1,INK,1);src(360,363,"NZ ELECTORAL COMMISSION - OFFICIAL");illusBallot(566,258);
panel(684,244,328,132);kicker(696,254,"4  NORTH AMERICA - CYBER");
text(696,268,"HACKERS BREACH",2,INK,2);text(696,290,"US AIR FORCE",2,INK,2);text(696,312,"CLOUD ONE",2,INK,2);
text(696,340,"Migrations paused, updates",1,INK,1);text(696,351,"blocked; attackers unknown.",1,INK,1);src(696,363,"REUTERS - REPORTED");illusCloud(904,258);
panel(12,382,494,132);kicker(24,392,"5  NORTH AMERICA - JUSTICE");
text(24,406,"CANADA'S TOP COURT",2,INK,2);text(24,428,"UPHOLDS QUEBEC BILL 21",2,INK,2);
text(24,456,"The religious-symbols ban for public servants stands; only",1,INK,1);
text(24,467,"the clause for elected members falls. 2026 SCC 41.",1,INK,1);
src(24,480,"SUPREME COURT OF CANADA - OFFICIAL");illusScales(392,396);
panel(518,382,494,132);kicker(530,392,"6  GLOBAL - MARKETS");
text(530,406,"MARKETS REBOUND",2,INK,2);text(530,428,"AS CHINA SOARS",2,INK,2);
text(530,456,"Shanghai +3.7%, Star 50 +13.8% - biggest gain in two",1,INK,1);
text(530,467,"years; gold back above $3,600; Brent near $97.",1,INK,1);
src(530,480,"BLOOMBERG - REUTERS - CONFIRMED");illusChart(898,396);
text(12,522,"THE DAY IN UTC",1,RED,1);hline(12,536,1000,INK);
const TL=[["00:00 UTC","EU summit ends"],["00:30 UTC","NZ count: 65-65"],["06:42 UTC","Apple pulls Talkie"],["08:15 UTC","T20I begins"],["14:37 UTC","Antonelli fastest"],["15:25 UTC","Cloud One breached"]];
for(let i=0;i<6;i++){const cx=24+i*166;disc(cx,536,4,RED);text(cx+8,542,TL[i][0],1,INK,1);text(cx+8,553,TL[i][1],1,GREY,1);}
text(12,578,"WHERE IT HAPPENED",1,RED,1);drawMap(16,592,612,102);
pin(16,592,612,102,4.35,50.85,1);pin(16,592,612,102,-0.1,51.5,2,-15,-13);pin(16,592,612,102,174.8,-41.3,3);
pin(16,592,612,102,-77,38.9,4,15,11);pin(16,592,612,102,-75.7,45.4,5,-17,-14);pin(16,592,612,102,121.5,31.2,6);
dot(16,592,612,102,46.7,24.6);dot(16,592,612,102,34.5,31.5);dot(16,592,612,102,-3.7,40.4);dot(16,592,612,102,-66.9,10.5);
dot(16,592,612,102,15.3,-4.3);dot(16,592,612,102,67,24.9);dot(16,592,612,102,139.7,35.7);dot(16,592,612,102,153,-27.5);dot(16,592,612,102,51.5,25.4);
text(12,700,"1 EU summit  2 Black Friday  3 NZ deadlock  4 Cloud One  5 Bill 21  6 Markets",1,GREY,1);
function iconParl(x,y){vline(x+2,y+4,10,BLUE);vline(x+9,y+4,10,BLUE);vline(x+16,y+4,10,BLUE);hline(x,y+14,20,BLUE);poly([x,y+4,x+10,y-2,x+20,y+4],BLUE,1);}
function iconCoin(x,y){circle(x+10,y+8,8,GOLD);hline(x+5,y+6,10,GOLD);hline(x+5,y+10,10,GOLD);}
function iconBolt(x,y){poly([x+12,y,x+4,y+10,x+10,y+10,x+6,y+18],GOLD,2);}
function iconDrone(x,y){disc(x+2,y+2,2,INK);disc(x+18,y+2,2,INK);disc(x+2,y+16,2,INK);disc(x+18,y+16,2,INK);line(x+2,y+2,x+18,y+16,INK,1);line(x+18,y+2,x+2,y+16,INK,1);}
function iconArrow(x,y){poly([x+2,y+16,x+10,y+8,x+18,y+2],GREEN,2);line(x+12,y+2,x+18,y+2,GREEN,2);line(x+18,y+8,x+18,y+2,GREEN,2);}
function iconBag(x,y){poly([x+4,y+6,x+6,y+16,x+14,y+16,x+16,y+6],RED,1);poly([x+7,y+6,x+9,y+1,x+12,y+1,x+14,y+6],RED,1);}
text(652,578,"THE DAY IN NUMBERS",1,RED,1);
const NUMS=[["65-65","NZ parliament deadlocked","P"],["EUR 45BN","Ukraine loan delayed","C"],["956,412","Peak US power outages","B"],["155","Russian drones overnight","D"],["+13.8%","Shanghai Star 50 surge","A"],["$12.9BN","Adobe Black Friday forecast","G"]];
for(let i=0;i<6;i++){const ry=592+i*20;const k=NUMS[i][2];
if(k==='P')iconParl(652,ry);else if(k==='C')iconCoin(652,ry);else if(k==='B')iconBolt(652,ry);
else if(k==='D')iconDrone(652,ry);else if(k==='A')iconArrow(652,ry);else iconBag(652,ry);
text(682,ry,NUMS[i][0],2,INK,1);text(800,ry+4,NUMS[i][1],1,GREY,1);}
hline(12,712,1000,INK);text(12,718,"ALSO ON FRIDAY 27 NOVEMBER",1,RED,1);
for(let i=0;i<18;i++){text(16,732+i*10,ALSO[i],1,INK,1);text(512,732+i*10,ALSO[i+18],1,INK,1);}
hline(12,920,1000,INK);text(12,926,"DATE CHECK - LEFT OUT ON PURPOSE",1,RED,1);
text(12,938,"LEFT OUT: Kuwait drone strike, 2 Italians killed - broke Thu 26 Nov (Reuters). Only Iran's 27 Nov 'false flag' claim is today's news.",1,INK,1);
text(12,948,"LEFT OUT: Huntingdon train verdict, 14 guilty counts - jury returned Thu 26 Nov. Today's follow-ups are the hero and survivor accounts.",1,INK,1);
text(12,958,"LEFT OUT: Ebola passes 12,000 cases, 5,904 deaths - ministry data released Thu 26 Nov. Cairo tanker fire, 31 killed - Wed 25 Nov.",1,INK,1);
text(12,968,"LEFT OUT: FCC approves SpaceX Starmind; Nvidia halts server shipments - both 26 Nov. Bangkok oil blast, 9 hurt - Thu 26 Nov.",1,INK,1);
text(12,978,"NOT YET: Spain votes Sun 29 Nov; OPEC+ meets Sun 29 Nov; NZ government talks still to come.",1,INK,1);
hline(12,990,1000,INK);
ctext(996,"Every story here happened or was first reported on Friday 27 November 2026. CLAIM = one side's account, not independently confirmed.",1,GREY,1);
ctext(1008,"Sources: Reuters, AP, AFP, Bloomberg, EU Council, Supreme Court of Canada, NZ Electoral Commission. Original drawings.",1,GREY,1);
}
main();
