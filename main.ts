// THE WORLD TODAY - Friday 27 November 2026. Drawn by code, no network.
import * as fs from "node:fs";
import * as zlib from "node:zlib";
const FONT_SRC: string[] = [
  'A=1,10 4,0 7,10;2,7 6,7|B=1,0 1,10;1,0 5,0 6,1 6,4 5,5 1,5;1,5 6,5 7,7 7,9 6,10 1,10|C=7,2 5,0 2,0 1,2 1,8 2,10 5,10 7,8|D=1,0 1,10;1,0 5,0 7,2 7,8 5,10 1,10|E=7,0 1,0 1,10 7,10;1,5 5,5|F=1,0 1,10;1,0 7,0;1,5 5,5|G=7,2 5,0 2,0 1,2 1,8 2,10 5,10 7,8 7,5;5,5 7,5',
  'H=1,0 1,10;7,0 7,10;1,5 7,5|I=4,0 4,10;2,0 6,0;2,10 6,10|J=6,0 6,9 5,10 2,10 1,9;2,0 6,0|K=1,0 1,10;7,0 1,5;2,6 7,10|L=1,0 1,10 7,10|M=1,10 1,0 4,5 7,0 7,10|N=1,10 1,0 7,10 7,0|O=4,0 6,1 7,3 7,7 6,9 4,10 2,9 1,7 1,3 2,1 4,0',
  'P=1,10 1,0;1,0 5,0 7,2 7,4 5,6 1,6|Q=4,0 6,1 7,3 7,7 6,9 4,10 2,9 1,7 1,3 2,1 4,0;5,7 7,11|R=1,10 1,0;1,0 5,0 7,2 7,4 5,6 1,6;3,6 7,10|S=7,2 6,0 3,0 1,2 1,4 3,5 6,5 7,7 7,9 5,10 2,10 1,8|T=1,0 7,0;4,0 4,10|U=1,0 1,8 2,10 6,10 7,8 7,0|V=1,0 4,10 7,0',
  'W=1,0 2,10 4,5 6,10 7,0|X=1,0 7,10;7,0 1,10|Y=1,0 4,5 7,0;4,5 4,10|Z=1,0 7,0 1,10 7,10|a=6,10 6,3 5,3 2,3 1,5 1,8 2,10 5,10 6,8|b=1,0 1,10;1,6 2,5 5,5 6,7 6,9 5,10 2,10 1,8|c=6,5 5,3 2,3 1,5 1,8 2,10 5,10 6,8',
  'd=6,0 6,10;6,6 5,5 2,5 1,7 1,9 2,10 5,10 6,9|e=6,6 5,4 4,3 2,3 1,5 1,8 2,10 5,10 6,8;1,6 6,6|f=4,10 4,1 5,0 6,1;2,4 6,4|g=6,5 5,3 2,3 1,5 1,8 2,10 5,10 6,8;6,8 6,12 5,13 3,13 2,12|h=1,0 1,10;1,6 2,4 4,3 6,4 6,10|i=4,3 4,10;4,0 4,1|j=5,3 5,11 4,12 2,12;5,0 5,1',
  'k=1,0 1,10;6,3 1,6;2,7 6,10|l=4,0 4,10|m=1,10 1,3 2,3 3,4 3,10;3,5 4,3 6,3 7,5 7,10|n=1,10 1,3 2,3 4,3 6,4 6,10|o=4,3 6,4 6,8 4,10 2,10 1,8 1,5 2,3 4,3|p=1,3 1,13;1,7 2,5 5,5 6,7 6,9 5,10 2,10 1,8|q=6,3 6,13;6,7 5,5 2,5 1,7 1,9 2,10 5,10 6,8',
  'r=1,10 1,3;1,6 2,4 4,3 6,4|s=6,4 5,3 2,3 1,5 1,6 2,7 5,7 6,8 6,9 5,10 2,10 1,9|t=3,0 3,10 4,10 6,9;1,4 5,4|u=1,3 1,8 2,10 5,10 6,8 6,3|v=1,3 4,10 7,3|w=1,3 2,10 4,6 6,10 7,3|x=1,3 6,10;6,3 1,10',
  'y=1,3 3,8 4,10 7,3;3,8 3,12 2,13|z=1,3 6,3 1,10 6,10|0=4,0 6,1 7,3 7,7 6,9 4,10 2,9 1,7 1,3 2,1 4,0|1=2,1 4,0 4,10;2,10 6,10|2=1,2 2,0 5,0 6,2 6,4 1,10 7,10|3=2,0 5,0 6,2 6,4 4,5;4,5 6,6 7,8 6,10 3,10 1,8|4=1,7 5,0 5,10;1,7 6,7',
  '5=6,0 1,0 1,4 4,4 6,6 6,8 5,10 2,10 1,8|6=6,2 5,0 2,0 1,2 1,8 2,10 5,10 6,8 6,6 5,5 2,5 1,7|7=1,0 7,0 4,10|8=4,0 6,1 7,3 6,5 4,5 2,5 1,3 2,1 4,0;2,5 1,7 1,9 2,10 4,10 6,10 7,9 7,7 6,5 4,5|9=6,8 6,3 5,0 2,0 1,3 1,5 2,6 5,6 6,8 6,9 5,10 3,10 1,8|.=4,9 4,10|,=4,9 4,10;4,10 3,12',
  ':=4,3 4,4;4,8 4,9|;=4,3 4,4;4,8 4,9;4,9 3,12|!=4,0 4,7;4,9 4,10|?=2,1 4,0 6,1 6,3 5,5 4,6 4,7;4,9 4,10|\u0027=4,0 3,2|"=2,0 3,2;5,0 6,2|(=5,0 3,2 3,8 5,10|)=2,0 4,2 4,8 2,10|-=1,5 7,5|\u2013=1,5 7,5|\u2014=0,5 8,5|/=6,0 2,10',
  '%=6,0 1,10;2,2 3,2 3,3 2,3;5,7 6,7 6,8 5,8|$=4,0 4,12;6,2 5,0 2,0 1,2 1,4 3,5 6,5 7,7 7,9 5,10 2,10 1,8|&=7,0 5,0 3,1 2,3 3,5 6,6 7,8 6,10 4,10 2,9 1,7 1,5 2,3|+=4,2 4,8;1,5 7,5|==1,4 7,4;1,7 7,7|*=4,1 4,9;1,3 7,7;7,3 1,7',
  '#=3,0 3,10;5,0 5,10;1,3 7,3;1,7 7,7|\u00b7=4,5 4,6|\u20ac=7,2 5,0 2,0 1,2 1,8 2,10 5,10 7,8;0,4 7,4;0,7 7,7|\u00b0=4,0 5,1 5,2 4,3 3,2 3,1 4,0|[=4,0 2,0 2,10 4,10|]=3,0 5,0 5,10 3,10',
];
const FONT: Record<string, string> = {};
for (const chunk of FONT_SRC) for (const rec of chunk.split("|")) { const i = rec.indexOf("="); FONT[rec.slice(0, i)] = rec.slice(i + 1); }
function glyphW(size: number): number { return 8 * size / 12; }
function textW(s: string, size: number): number { return s.length * glyphW(size); }
function text(x: number, y: number, s: string, size: number, c: [number, number, number], bold: boolean): void {
  const sc = size / 12, w = bold ? Math.max(1.1, size * 0.1 + 0.6) : Math.max(1, size * 0.08 + 0.4);
  let cx = x;
  for (const ch of s) {
    const def = FONT[ch];
    if (def) for (const stroke of def.split(";")) {
      const pts = stroke.split(" ").map((p) => { const q = p.split(","); return [cx + (+q[0]) * sc, y + (+q[1]) * sc]; });
      PL(pts, w, c);
    }
    cx += glyphW(size);
  }
}
function textC(cx: number, y: number, s: string, size: number, c: [number, number, number], bold: boolean): void { text(cx - textW(s, size) / 2, y, s, size, c, bold); }
function wrapText(s: string, maxW: number, size: number): string[] {
  const words = s.split(" "), lines: string[] = [];
  let cur = "";
  for (const wd of words) {
    const t = cur ? cur + " " + wd : wd;
    if (textW(t, size) <= maxW) cur = t;
    else { if (cur) lines.push(cur); cur = wd; }
  }
  if (cur) lines.push(cur);
  return lines;
}
function fitText(s: string, maxW: number, size: number): string {
  let t = s;
  while (t.length > 3 && textW(t, size) > maxW) t = t.slice(0, -4) + "...";
  return t;
}
// @@FONT@@
const W = 1024, H = 1024, SS = 2, SW = W * SS, SH = H * SS;
const PAPER: [number, number, number] = [246, 241, 229];
const INK: [number, number, number] = [26, 26, 26];
const RED: [number, number, number] = [163, 22, 33];
const BLUE: [number, number, number] = [31, 68, 120];
const GREEN: [number, number, number] = [31, 95, 66];
const GOLD: [number, number, number] = [176, 132, 28];
const GREY: [number, number, number] = [110, 104, 92];
const LGREY: [number, number, number] = [232, 226, 210];
const ORANGE: [number, number, number] = [196, 92, 20];
const TEAL: [number, number, number] = [18, 110, 110];
const PURPLE: [number, number, number] = [96, 58, 120];
type RGB = [number, number, number];
const buf = new Uint8Array(SW * SH * 3);
for (let i = 0; i < SW * SH; i++) { buf[i * 3] = PAPER[0]; buf[i * 3 + 1] = PAPER[1]; buf[i * 3 + 2] = PAPER[2]; }
function px(x: number, y: number, c: RGB): void { if (x < 0 || y < 0 || x >= SW || y >= SH) return; const i = (y * SW + x) * 3; buf[i] = c[0]; buf[i + 1] = c[1]; buf[i + 2] = c[2]; }
function disc(cx: number, cy: number, r: number, c: RGB): void { const x0 = Math.max(0, Math.floor(cx - r)), x1 = Math.min(SW - 1, Math.ceil(cx + r)), y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(SH - 1, Math.ceil(cy + r)); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const dx = x - cx, dy = y - cy; if (dx * dx + dy * dy <= r * r) px(x, y, c); } }
function R(x: number, y: number, w: number, h: number, c: RGB): void { const x0 = Math.round(x * SS), y0 = Math.round(y * SS), x1 = Math.round((x + w) * SS), y1 = Math.round((y + h) * SS); for (let yy = y0; yy < y1; yy++) for (let xx = x0; xx < x1; xx++) px(xx, yy, c); }
function L(x0: number, y0: number, x1: number, y1: number, w: number, c: RGB): void { const dx = (x1 - x0) * SS, dy = (y1 - y0) * SS, d = Math.hypot(dx, dy), n = Math.max(1, Math.ceil(d * 2)); for (let i = 0; i <= n; i++) { const t = i / n; disc(x0 * SS + dx * t, y0 * SS + dy * t, Math.max(1, (w * SS) / 2), c); } }
function PL(pts: number[][], w: number, c: RGB): void { for (let i = 0; i + 1 < pts.length; i++) L(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, c); }
function CIRC(cx: number, cy: number, r: number, c: RGB): void { disc(cx * SS, cy * SS, r * SS, c); }
function POLY(pts: number[][], c: RGB): void { const p = pts.map((q) => [q[0] * SS, q[1] * SS]); let y0 = 1e9, y1 = -1e9; for (const q of p) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); } for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const xs: number[] = []; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; if ((a[1] <= y && b[1] > y) || (b[1] <= y && a[1] > y)) xs.push(a[0] + ((y - a[1]) * (b[0] - a[0])) / (b[1] - a[1])); } xs.sort((m, n) => m - n); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.ceil(xs[k]); x <= Math.floor(xs[k + 1]); x++) px(x, y, c); } }
function outline(x: number, y: number, w: number, h: number, c: RGB): void { R(x, y, w, 1, c); R(x, y + h - 1, w, 1, c); R(x, y, 1, h, c); R(x + w - 1, y, 1, h, c); }
const CRC_T: number[] = []; for (let n = 0; n < 256; n++) { let cc = n; for (let k = 0; k < 8; k++) cc = cc & 1 ? 0xedb88320 ^ (cc >>> 1) : cc >>> 1; CRC_T.push(cc >>> 0); }
function crc32(b: Buffer): number { let c = 0xffffffff; for (const v of b) c = CRC_T[(c ^ v) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
function chunk(type: string, data: Buffer): Buffer { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td)); return Buffer.concat([len, td, crc]); }
function encodePNG(): Buffer { const raw = Buffer.alloc(H * (1 + W * 3)); for (let y = 0; y < H; y++) { raw[y * (1 + W * 3)] = 0; for (let x = 0; x < W; x++) { let r = 0, g = 0, b = 0; for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) { const i = ((y * 2 + dy) * SW + (x * 2 + dx)) * 3; r += buf[i]; g += buf[i + 1]; b += buf[i + 2]; } const o = y * (1 + W * 3) + 1 + x * 3; raw[o] = r >> 2; raw[o + 1] = g >> 2; raw[o + 2] = b >> 2; } } const ih = Buffer.alloc(13); ih.writeUInt32BE(W, 0); ih.writeUInt32BE(H, 4); ih[8] = 8; ih[9] = 2; return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk("IHDR", ih), chunk("IDAT", zlib.deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]); }
// @@CORE@@
type Panel = { n: number; reg: string; field: string; head: string; sum: string; src: string; conf: string; scene: number };
const PANELS: Panel[] = [
  { n: 1, reg: "EUROPE", field: "POLITICS", head: "EU SUMMIT ENDS IN DISARRAY", sum: "Leaders split over the 1.7tn euro budget and a 45bn euro Ukraine loan; talks end with no deal.", src: "EURONEWS", conf: "CONFIRMED", scene: 1 },
  { n: 2, reg: "N. AMERICA", field: "MARKETS", head: "BLACK FRIDAY, CAUTIOUS CROWDS", sum: "US holiday sales seen topping $1tn, up 4.2%; 82% of shoppers are trimming costs.", src: "REUTERS", conf: "CONFIRMED", scene: 2 },
  { n: 3, reg: "MIDDLE EAST", field: "CONFLICT", head: "IRAN CALLS KUWAIT STRIKE SUSPICIOUS", sum: "FM Araghchi questions the deadly drone attack; Kushner says a big prisoner swap is due shortly.", src: "AL JAZEERA", conf: "REPORTED", scene: 3 },
  { n: 4, reg: "EUROPE", field: "COURTS", head: "TRAIN ATTACKER GUILTY ON 14 COUNTS", sum: "Man convicted of attempted murder of 14 people, 10 of them on a London-bound train.", src: "AP", conf: "CONFIRMED", scene: 4 },
  { n: 5, reg: "N. AMERICA", field: "MARKETS", head: "DOLLAR NEARS 22-MONTH PEAK", sum: "Index at 103.81 in thin holiday trade as AI worries roil stocks; yen at 159.36.", src: "REUTERS", conf: "CONFIRMED", scene: 5 },
  { n: 6, reg: "OCEANIA", field: "SPORT", head: "NEW ZEALAND 77-1 AT LUNCH", sum: "Second Test opens in Christchurch; India win the toss and field first.", src: "REUTERS", conf: "CONFIRMED", scene: 6 },
];
const ALSO: [number, string, string, string][] = [
  [7, "SERBIA SETS SNAP VOTE FOR 27 DEC", "WIRE", "REPORTED"], [8, "TUBE DRIVERS BEGIN 8 DAYS OF STRIKES", "WIRE", "REPORTED"], [9, "HOUTHIS CLAIM STRIKES ON SAUDI PORTS", "WIRE", "CLAIM"],
  [10, "IRAQ SHUTS KURDISH BORDER CROSSINGS", "WIRE", "REPORTED"], [11, "UN BODY BACKS PALESTINIAN RECOVERY PLAN", "WIRE", "REPORTED"], [12, "UK WINS SWISS-LIKE SAY IN EU DEALS", "WIRE", "REPORTED"],
  [13, "EUROPE STATES TEAM UP ON BAE VEHICLES", "WIRE", "REPORTED"], [14, "ESTONIA TO CLOSE RAIL BORDER WITH RUSSIA", "WIRE", "REPORTED"], [15, "IRAQ JAILS 8 FRENCHMEN FOR LIFE OVER ISIS", "WIRE", "REPORTED"],
  [16, "BRAZIL CONDEMNS TRUMP TARIFF PROPOSALS", "WIRE", "REPORTED"], [17, "SAUDI-TURKISH TALKS ON DEFENCE PACT", "WIRE", "REPORTED"], [18, "US PRAISES SYRIA FOR SEIZING IRAN ARMS", "WIRE", "REPORTED"],
  [19, "RUSSIA SU-34 BASE HIT IN VOLGOGRAD", "WIRE", "CLAIM"], [20, "UKRAINE DRONES HIT RUSSIAN POWER PLANT", "WIRE", "REPORTED"], [21, "KYIV: KIM SUSPENDS ARMS AID TO KREMLIN", "WIRE", "CLAIM"],
  [22, "KUSHNER: TALKS HALTED OVER ATTACK CLAIM", "WIRE", "CLAIM"], [23, "VANCE: HUANG NEEDS NO PARDON", "WIRE", "REPORTED"], [24, "DOJ PROBE INTO NVIDIA'S HUANG REPORTED", "WIRE", "REPORTED"],
  [25, "FRENCH STUDENTS PLAN NATIONWIDE PROTESTS", "WIRE", "REPORTED"], [26, "EU AND CANADA PLAN CLOSER AI TIES", "WIRE", "REPORTED"], [27, "AUDI PROFIT FALLS ON WEAK CHINA MARKET", "WIRE", "REPORTED"],
  [28, "KASSEL-CALDEN FIRE PROBED AS ARSON", "WIRE", "REPORTED"], [29, "AID REACHES RUSSIAN-HELD OLESHKY", "WIRE", "REPORTED"], [30, "BERLIN ON EDGE OVER HAMAS SYMPATHISERS", "WIRE", "REPORTED"],
  [31, "SISI, QATARI EMIR DISCUSS GAZA CEASEFIRE", "WIRE", "REPORTED"], [32, "GERMANY EXPANDS SYRIAN RETURN PLAN", "WIRE", "REPORTED"], [33, "FRENCH CYBER CHIEF WARNS OF THREAT", "WIRE", "REPORTED"],
  [34, "JAPAN TOBACCO +2% ON IMPERIAL TALK", "REUTERS", "REPORTED"], [35, "UK CAR OUTPUT UP 4.8% IN OCTOBER", "REUTERS", "CONFIRMED"], [36, "DUTERTE TRIAL: FAMILIES SEEK JUSTICE", "REUTERS", "REPORTED"],
  [37, "MET POLICE RUINED MY LIFE, SAYS KENYAN", "BBC", "REPORTED"], [38, "SANDPAPERGATE PROBE TO COVER 2017-18 ASHES", "BBC", "REPORTED"], [39, "CHEAPER HIV JAB REACHES AFRICA", "BBC", "REPORTED"],
  [40, "RAMSAY TO HOST TOP GEAR RETURN IN 2028", "BBC", "REPORTED"], [41, "NHS WARNS OF HORRIBLE SPIKE IN FLU", "BBC", "REPORTED"], [42, "FIREBALL AT THANKSGIVING DRONE SHOW", "BBC", "REPORTED"],
];
const TL: [string, string][] = [["00:06", "UK CAR OUTPUT UP 4.8% IN OCT"], ["00:20", "NZ 77-1 AT LUNCH, 2ND TEST OPENS"], ["00:25", "SERBIA CALLS SNAP VOTE FOR 27 DEC"], ["00:34", "US ENVOY: BIGGEST POW SWAP SHORTLY"], ["01:41", "LONDON TUBE DRIVERS BEGIN 8 STRIKE DAYS"], ["01:59", "KUSHNER: TALKS HALTED OVER ATTACK CLAIM"]];
const NUMS: [string, string][] = [["$1TN+", "FORECAST US HOLIDAY SALES"], ["+4.2%", "HOLIDAY SALES GROWTH"], ["82%", "SHOPPERS TRIMMING COSTS"], ["103.81", "DOLLAR INDEX, NEAR 22-MO PEAK"], ["64,141", "UK VEHICLES BUILT IN OCT"], ["14", "ATTEMPTED-MURDER COUNTS, HUNTINGDON"], ["77-1", "NZ AT LUNCH, CHRISTCHURCH"], ["8", "DAYS OF LONDON TUBE STRIKES"]];
const DC: string[] = ["CAIRO FUEL-TRUCK FIRE, 31 DEAD - 25 NOV", "KIM JONG UN'S NUCLEAR TOUR - 26 NOV", "MACY'S PARADE POSTPONED - 26 NOV", "ARGENTINA CENTRAL-BANK VOTE - 26 NOV", "AFP CYBERATTACK - OVERNIGHT 25-26 NOV", "STEELERS RELEASE AARON RODGERS - 26 NOV", "SPACEX 1M-SATELLITE APPROVAL - 26 NOV", "MAYON ERUPTION - 30 OCT, STILL ALERT 3", "NOT YET: DUTERTE TRIAL OPENS MON 30 NOV", "NOT YET: G20 IN FLORIDA 14-15 DEC; SERBIA VOTES 27 DEC"];
const PINS: [number, number, number, string][] = [[1, 4.4, 50.8, "EU SUMMIT"], [2, 47.9, 29.4, "KUWAIT STRIKE"], [3, -0.1, 51.5, "LONDON VERDICT"], [4, -74, 40.7, "BLACK FRIDAY"], [5, 172.6, -43.5, "CHRISTCHURCH TEST"], [6, 20.5, 44.8, "SERBIA VOTE"]];
const LAND: number[][][] = [
  [[-168, 66], [-140, 70], [-125, 72], [-110, 68], [-95, 69], [-85, 66], [-80, 73], [-65, 60], [-55, 52], [-60, 46], [-70, 42], [-75, 35], [-80, 32], [-90, 21], [-97, 16], [-105, 20], [-115, 28], [-125, 40], [-125, 49], [-140, 60], [-155, 58], [-165, 60]],
  [[-80, 9], [-72, 12], [-62, 10], [-52, 5], [-50, 0], [-44, -3], [-35, -8], [-40, -20], [-48, -28], [-57, -38], [-65, -45], [-68, -52], [-70, -55], [-73, -40], [-73, -20], [-80, -5]],
  [[-10, 36], [-9, 43], [-2, 48], [-4, 49], [0, 51], [3, 53], [8, 57], [10, 59], [5, 60], [12, 56], [18, 56], [21, 55], [24, 59], [30, 60], [30, 70], [40, 68], [44, 66], [40, 60], [35, 55], [30, 50], [28, 46], [23, 40], [19, 42], [12, 44], [8, 44], [3, 43], [0, 39], [-2, 37]],
  [[-6, 35], [10, 37], [20, 32], [32, 31], [35, 28], [43, 12], [51, 11], [48, 0], [40, -10], [35, -18], [32, -28], [26, -34], [19, -35], [15, -27], [12, -18], [9, -1], [4, 6], [-8, 5], [-13, 8], [-17, 15], [-17, 21], [-10, 31]],
  [[40, 68], [60, 69], [70, 72], [90, 75], [110, 76], [130, 72], [150, 70], [170, 67], [178, 65], [170, 60], [162, 56], [156, 51], [150, 59], [142, 50], [140, 40], [135, 35], [127, 35], [122, 30], [120, 22], [110, 20], [105, 10], [100, 8], [97, 16], [92, 21], [88, 22], [80, 13], [77, 8], [73, 16], [66, 25], [60, 25], [57, 26], [52, 28], [48, 30], [44, 29], [40, 32], [36, 36], [30, 36], [27, 37], [23, 36], [26, 40], [30, 46], [35, 50], [40, 55], [45, 60]],
  [[113, -22], [114, -30], [115, -35], [120, -34], [129, -32], [135, -35], [140, -38], [145, -38], [150, -37], [153, -27], [150, -22], [146, -19], [142, -11], [137, -12], [132, -12], [126, -14], [122, -17], [118, -20]],
];
// @@DATA@@
function sceneEU(x: number, y: number, w: number, h: number): void {
  R(x, y, w, h, [213, 224, 238]);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2 - Math.PI / 2; CIRC(x + w / 2 + Math.cos(a) * 15, y + h / 2 + Math.sin(a) * 15, 1.6, GOLD); }
  R(x + w / 2 - 14, y + h - 16, 28, 4, [31, 68, 120]);
  R(x + w / 2 - 14, y + h - 12, 28, 4, [255, 215, 0]);
}
function sceneShop(x: number, y: number, w: number, h: number): void {
  R(x, y, w, h, [238, 226, 205]);
  POLY([[x + w / 2 - 26, y + 22], [x + w / 2 + 26, y + 22], [x + w / 2 + 20, y + h - 8], [x + w / 2 - 20, y + h - 8]], RED);
  L(x + w / 2 - 10, y + 24, x + w / 2 - 10, y + 12, 2, INK);
  L(x + w / 2 - 10, y + 12, x + w / 2 + 10, y + 12, 2, INK);
  L(x + w / 2 + 10, y + 12, x + w / 2 + 10, y + 24, 2, INK);
  POLY([[x + w / 2 + 30, y + 26], [x + w / 2 + 52, y + 26], [x + w / 2 + 48, y + h - 8], [x + w / 2 + 34, y + h - 8]], BLUE);
  R(x + w - 26, y + 10, 18, 12, [255, 255, 255]);
  L(x + w - 24, y + 12, x + w - 10, y + 20, 1, RED);
}
function sceneGulf(x: number, y: number, w: number, h: number): void {
  R(x, y, w, h, [196, 222, 235]);
  POLY([[x + 8, y + h - 14], [x + w - 8, y + h - 14], [x + w - 8, y + 12], [x + w / 2 + 30, y + 26], [x + 8, y + 12]], [232, 226, 210]);
  R(x + w / 2 - 4, y + 10, 8, 16, [90, 90, 90]);
  L(x + w / 2 - 4, y + 10, x + w / 2 - 14, y + 26, 2, INK);
  L(x + w / 2 + 4, y + 10, x + w / 2 + 14, y + 26, 2, INK);
  CIRC(x + w / 2 + 34, y + 20, 4, RED);
  text(x + w / 2 + 31, y + 15, "!", 10, [255, 255, 255], true);
}
function sceneGavel(x: number, y: number, w: number, h: number): void {
  R(x, y, w, h, [238, 226, 205]);
  POLY([[x + w / 2 - 30, y + 18], [x + w / 2 + 30, y + 18], [x + w / 2 + 22, y + 34], [x + w / 2 - 22, y + 34]], [120, 84, 50]);
  L(x + w / 2 + 22, y + 26, x + w / 2 + 52, y + 48, 3, [120, 84, 50]);
  R(x + w / 2 - 26, y + h - 14, 52, 8, [90, 70, 45]);
  R(x + w / 2 - 30, y + h - 10, 60, 4, [70, 55, 35]);
}
function sceneDollar(x: number, y: number, w: number, h: number): void {
  R(x, y, w, h, [228, 238, 226]);
  L(x + 14, y + h - 12, x + 14, y + 12, 1.5, INK);
  L(x + 14, y + h - 12, x + w - 12, y + h - 12, 1.5, INK);
  PL([[x + 20, y + h - 18], [x + w / 2 - 6, y + 26], [x + w / 2 + 22, y + 16], [x + w - 20, y + 10]], 2.5, GREEN);
  POLY([[x + w - 26, y + 6], [x + w - 14, y + 10], [x + w - 26, y + 14]], RED);
  text(x + 18, y + 8, "$", 20, GREEN, true);
}
function sceneCricket(x: number, y: number, w: number, h: number): void {
  R(x, y, w, h, [238, 232, 214]);
  R(x + 18, y + 12, 4, 34, [200, 170, 90]); R(x + 26, y + 12, 4, 34, [200, 170, 90]); R(x + 34, y + 12, 4, 34, [200, 170, 90]);
  R(x + 16, y + 10, 24, 3, [200, 170, 90]); R(x + 16, y + 44, 24, 3, [200, 170, 90]);
  POLY([[x + w - 60, y + 12], [x + w - 34, y + 12], [x + w - 40, y + 46], [x + w - 54, y + 46]], [200, 170, 90]);
  CIRC(x + w - 24, y + 20, 5, RED);
  L(x + w - 30, y + 34, x + w - 18, y + 46, 2, INK);
}
function sceneTube(x: number, y: number, w: number, h: number): void {
  R(x, y, w, h, [220, 214, 196]);
  R(x + w / 2 - 34, y + 12, 68, 26, [196, 32, 40]);
  R(x + w / 2 - 34, y + 38, 68, 8, INK);
  R(x + w / 2 - 26, y + 16, 12, 18, [255, 255, 255]); R(x + w / 2 + 14, y + 16, 12, 18, [255, 255, 255]);
  CIRC(x + w / 2, y + h - 8, 9, RED);
  R(x + w / 2 - 14, y + h - 11, 28, 6, BLUE);
}
function sceneBallot(x: number, y: number, w: number, h: number): void {
  R(x, y, w, h, [238, 226, 205]);
  R(x + w / 2 - 26, y + 22, 52, 28, [31, 68, 120]);
  R(x + w / 2 - 20, y + 26, 40, 4, INK);
  POLY([[x + w / 2 - 14, y + 6], [x + w / 2 + 2, y + 6], [x + w / 2 - 2, y + 20], [x + w / 2 - 18, y + 20]], [255, 255, 255]);
  L(x + w / 2 + 18, y + 30, x + w / 2 + 26, y + 38, 2, RED);
  L(x + w / 2 + 26, y + 38, x + w / 2 + 34, y + 26, 2, RED);
}
function sceneSwap(x: number, y: number, w: number, h: number): void {
  R(x, y, w, h, [228, 238, 226]);
  R(x + 12, y + 14, 26, 18, [200, 40, 40]); R(x + 12, y + 32, 26, 18, [255, 255, 255]);
  R(x + w - 38, y + 14, 26, 18, [31, 68, 120]); R(x + w - 38, y + 32, 26, 18, [255, 255, 255]);
  L(x + 42, y + 22, x + w - 42, y + 22, 2, INK); L(x + w - 42, y + 22, x + w - 50, y + 16, 2, INK); L(x + w - 42, y + 22, x + w - 50, y + 28, 2, INK);
  L(x + 42, y + 40, x + w - 42, y + 40, 2, INK); L(x + 42, y + 40, x + 50, y + 34, 2, INK); L(x + 42, y + 40, x + 50, y + 46, 2, INK);
}
function sceneJab(x: number, y: number, w: number, h: number): void {
  R(x, y, w, h, [228, 238, 226]);
  R(x + w / 2 - 8, y + 10, 16, 26, [255, 255, 255]);
  outline(x + w / 2 - 8, y + 10, 16, 26, INK);
  R(x + w / 2 - 3, y + 4, 6, 6, RED);
  L(x + w / 2 + 14, y + 16, x + w / 2 + 34, y + 36, 4, [200, 200, 200]);
  L(x + w / 2 + 34, y + 36, x + w / 2 + 44, y + 46, 1.5, INK);
  L(x + w / 2 + 8, y + 10, x + w / 2 + 18, y + 20, 2, INK);
}
function sceneCar(x: number, y: number, w: number, h: number): void {
  R(x, y, w, h, [238, 226, 205]);
  POLY([[x + 14, y + 40], [x + 22, y + 22], [x + 34, y + 16], [x + 56, y + 16], [x + 70, y + 26], [x + 84, y + 30], [x + 84, y + 40]], [31, 68, 120]);
  CIRC(x + 30, y + 42, 7, INK); CIRC(x + 30, y + 42, 3, [200, 200, 200]);
  CIRC(x + 68, y + 42, 7, INK); CIRC(x + 68, y + 42, 3, [200, 200, 200]);
  R(x + 36, y + 20, 16, 8, [200, 225, 240]);
}
function scenePlane(x: number, y: number, w: number, h: number): void {
  R(x, y, w, h, [220, 232, 240]);
  POLY([[x + 12, y + 22], [x + 66, y + 22], [x + 78, y + 26], [x + 66, y + 30], [x + 12, y + 30]], [90, 90, 90]);
  POLY([[x + 40, y + 22], [x + 48, y + 10], [x + 54, y + 22]], [90, 90, 90]);
  POLY([[x + 20, y + 30], [x + 26, y + 40], [x + 32, y + 30]], [90, 90, 90]);
  POLY([[x + 30, y + 44], [x + 40, y + 36], [x + 50, y + 44]], RED);
  L(x + 32, y + 44, x + 32, y + 52, 1, INK); L(x + 48, y + 44, x + 48, y + 52, 1, INK);
  R(x + 28, y + 52, 8, 6, [120, 84, 50]); R(x + 44, y + 52, 8, 6, [120, 84, 50]);
}
const SCENES: ((x: number, y: number, w: number, h: number) => void)[] = [sceneEU, sceneShop, sceneGulf, sceneGavel, sceneDollar, sceneCricket, sceneTube, sceneBallot, sceneSwap, sceneJab, sceneCar, scenePlane];
// @@SCENES@@
function drawHeader(): void {
  text(16, 12, "ONE DAY OF WORLD NEWS - ONE PICTURE", 9, GREY, false);
  text(1024 - 16 - textW("FRIDAY 27 NOVEMBER 2026", 9), 12, "FRIDAY 27 NOVEMBER 2026", 9, INK, true);
  R(16, 30, 992, 1, INK);
  textC(512, 36, "THE WORLD TODAY", 58, INK, true);
  R(16, 98, 992, 2, RED);
  textC(512, 104, "42 STORIES  -  7 REGIONS  -  14 FIELDS  -  13 VECTOR SCENES", 11, RED, true);
  textC(512, 120, "EVERY STORY HAPPENED OR WAS FIRST REPORTED ON 27 NOVEMBER 2026", 9, GREY, false);
}
function drawTimeline(): void {
  text(16, 138, "THE DAY IN UTC", 10, RED, true);
  R(16, 152, 992, 1, INK);
  const cw = 992 / 6;
  for (let i = 0; i < 6; i++) {
    const t = TL[i];
    text(16 + i * cw + 4, 158, t[0] + " UTC", 10, INK, true);
    const lines = wrapText(t[1], cw - 10, 8.5);
    for (let j = 0; j < lines.length && j < 2; j++) text(16 + i * cw + 4, 172 + j * 11, lines[j], 8.5, INK, false);
    if (i < 5) L(16 + (i + 1) * cw, 156, 16 + (i + 1) * cw, 194, 0.7, GREY);
  }
  R(16, 198, 992, 1, INK);
}
function drawPanels(): void {
  for (let row = 0; row < 2; row++) for (let col = 0; col < 3; col++) {
    const p = PANELS[row * 3 + col];
    const px0 = 16 + col * 334, py0 = 204 + row * 172, pw = 324, ph = 166;
    outline(px0, py0, pw, ph, INK);
    SCENES[p.scene - 1](px0 + 1, py0 + 1, pw - 2, 58);
    text(px0 + 8, py0 + 64, p.n + "  " + p.reg + " - " + p.field, 8.5, RED, true);
    const hl = wrapText(p.head, pw - 16, 14);
    for (let j = 0; j < hl.length && j < 2; j++) text(px0 + 8, py0 + 78 + j * 17, hl[j], 14, INK, true);
    const sl = wrapText(p.sum, pw - 16, 9.5);
    for (let j = 0; j < sl.length && j < 3; j++) text(px0 + 8, py0 + 114 + j * 12, sl[j], 9.5, INK, false);
    const tag = p.src + " - " + p.conf;
    R(px0 + 8, py0 + 150, textW(tag, 8) + 8, 12, p.conf === "CLAIM" ? RED : INK);
    text(px0 + 12, py0 + 151, tag, 8, [255, 255, 255], true);
  }
  R(16, 548, 992, 1, INK);
  text(16, 554, "ALSO ON FRIDAY 27 NOVEMBER 2026", 11, RED, true);
  text(692 - textW("RED NO. = CLAIM", 8), 556, "RED NO. = CLAIM", 8, GREY, false);
}
function drawAlso(): void {
  for (let col = 0; col < 2; col++) for (let i = 0; i < 18; i++) {
    const a = ALSO[col * 18 + i];
    const ax = 16 + col * 346, ay = 576 + i * 23;
    text(ax, ay, String(a[0]), 10, a[3] === "CLAIM" ? RED : INK, true);
    text(ax + 22, ay, fitText(a[1] + " - " + a[2], 308, 9.5), 9.5, INK, false);
  }
}
function drawRail(): void {
  text(700, 554, "WHERE IT HAPPENED", 11, RED, true);
  const mx = 700, my = 570, mw = 310, mh = 100;
  R(mx, my, mw, mh, [226, 236, 240]);
  outline(mx, my, mw, mh, INK);
  for (let gy = my + 4; gy < my + mh - 4; gy += 6) for (let gx = mx + 4; gx < mx + mw - 4; gx += 6) {
    const lon = -180 + ((gx - mx) / mw) * 360, lat = 84 - ((gy - my) / mh) * 168;
    if (inLand(lon, lat)) CIRC(gx, gy, 1.4, [90, 110, 130]);
  }
  for (const p of PINS) { const px = mx + ((p[1] + 180) / 360) * mw, py = my + ((84 - p[2]) / 168) * mh; CIRC(px, py, 7, RED); text(px - 3, py - 5, String(p[0]), 9, [255, 255, 255], true); }
  for (let i = 0; i < 6; i++) { const lx = 700 + (i % 3) * 104, ly = 674 + Math.floor(i / 3) * 11; CIRC(lx + 5, ly + 4, 5, RED); text(lx + 2.5, ly, String(PINS[i][0]), 7.5, [255, 255, 255], true); text(lx + 14, ly, PINS[i][3], 7.5, INK, false); }
}
function inLand(lon: number, lat: number): boolean {
  for (const poly of LAND) { let inside = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1]; if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside; } if (inside) return true; }
  return false;
}
function drawNumbers(): void {
  text(700, 700, "THE DAY IN NUMBERS", 11, RED, true);
  R(700, 714, 310, 1, INK);
  for (let i = 0; i < 8; i++) {
    const nx = 700 + (i % 2) * 158, ny = 720 + Math.floor(i / 2) * 36;
    text(nx, ny, NUMS[i][0], 16, RED, true);
    const nl = wrapText(NUMS[i][1], 150, 7.5);
    for (let j = 0; j < nl.length && j < 2; j++) text(nx, ny + 19 + j * 9, nl[j], 7.5, INK, false);
  }
}
function drawDateCheck(): void {
  text(700, 870, "DATE CHECK - LEFT OUT ON PURPOSE", 10, RED, true);
  R(700, 884, 310, 1, INK);
  for (let i = 0; i < DC.length; i++) text(700, 888 + i * 10.5, (i < 8 ? "X  " : "*  ") + DC[i], 8, INK, false);
}
function drawFooter(): void {
  textC(512, 992, "Every story here happened or was first reported on Friday 27 November 2026.", 8.5, INK, false);
  textC(512, 1003, "HOW SURE: CONFIRMED 2+ outlets - OFFICIAL the body itself - REPORTED one outlet - CLAIM one side.", 8, GREY, false);
  textC(512, 1014, "Sources: Reuters, AP, AFP, BBC, Al Jazeera, Euronews. Original drawings by code.", 8, GREY, false);
}
const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";
drawHeader();
drawTimeline();
drawPanels();
drawAlso();
drawRail();
drawNumbers();
drawDateCheck();
drawFooter();
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(OUT + "/entry.png", encodePNG());
// @@MAIN@@
