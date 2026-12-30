/* 📖 giang.js – khung bài giảng dễ hiểu, dùng chung cho Toán nâng cao, lớp 2, lớp 6 (22/12/2026, anh yêu cầu).
   Cách giảng: chuyện đời thường → hình vẽ → làm từng bước (bấm mới hiện) → con thử một câu → nhớ một câu.
   Hình vẽ (GI.que, GI.tia, GI.doan…) trả về chuỗi SVG hoặc HTML. Bấm trong bài giảng xử lý bằng data-gi, không dính data-act của ứng dụng. */
(function(){
"use strict";
if(window.GI)return;
const CSS=`
.gi{line-height:1.6}
.gi p{margin:8px 0}
.gi-hinh{margin:12px 0;text-align:center;overflow-x:auto;-webkit-overflow-scrolling:touch}
.gi-hinh svg{display:inline-block;max-width:100%;height:auto;vertical-align:middle;overflow:visible}
.gi-hinh small,.gi-chu{display:block;font-weight:700;font-size:.86em;color:#5d6390;margin-top:4px;text-align:center}
.gi-hinh svg text{font-family:Nunito,"Be Vietnam Pro",system-ui,sans-serif;font-weight:800}
.gi-vd{background:#fff;border:2px solid #c7d7fb;border-radius:18px;padding:12px 14px;margin:14px 0;text-align:left}
.gi-vd>.t{font-weight:800;color:#2f6fe4;font-size:.9em;margin-bottom:2px}
.gi-de{font-weight:800}
.gi-b{display:flex;gap:10px;align-items:flex-start;padding:7px 0;font-weight:600}
.gi-b>i{flex:0 0 28px;height:28px;border-radius:50%;background:#e7f0ff;color:#2f6fe4;display:grid;place-items:center;font:800 15px Nunito,system-ui,sans-serif;font-style:normal;margin-top:1px}
.gi-b>span{flex:1;min-width:0}
.gi-b.an{display:none}
.gi-nut{display:flex;align-items:center;justify-content:center;width:100%;min-height:50px;margin-top:8px;border:0;border-radius:14px;background:#2f6fe4;color:#fff;font:800 17px Nunito,"Be Vietnam Pro",system-ui,sans-serif;box-shadow:0 3px 0 #1d4fae;cursor:pointer;touch-action:manipulation;padding:8px 12px}
.gi-nut:active{transform:translateY(2px);box-shadow:0 1px 0 #1d4fae}
.gi-thu{background:#fff9db;border:2px solid #ffe066;border-radius:18px;padding:12px 14px;margin:14px 0;text-align:left}
.gi-thu>.t{font-weight:800;color:#a15c00;font-size:.9em;margin-bottom:2px}
.gi-thu>.h{font-weight:800}
.gi-lc{display:grid;grid-template-columns:repeat(auto-fit,minmax(74px,1fr));gap:8px;margin-top:10px}
.gi-lc.dai{grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}
.gi-lc>button{min-height:52px;border:3px solid #f1dc8a;border-radius:14px;background:#fff;color:inherit;font:800 18px Nunito,"Be Vietnam Pro",system-ui,sans-serif;cursor:pointer;touch-action:manipulation;padding:6px 8px}
.gi-lc>button.d{border-color:#2b8a3e;background:#e6fcf5;color:#2b8a3e}
.gi-lc>button.s{border-color:#e8a3a3;background:#fff0f0;color:#b02a2a}
.gi-kq{margin-top:10px;font-weight:700;border-radius:12px;padding:8px 12px;background:#fff}
.gi-kq.d{background:#e6fcf5;color:#1f6b30}.gi-kq.s{background:#fff0f0;color:#a12626}
.gi-an{display:none}
.gi-choi{background:#f3f0ff;border:2px solid #d0bfff;border-radius:18px;padding:12px 14px;margin:14px 0;text-align:left}
.gi-choi>.t{font-weight:800;color:#6741d9;font-size:.9em;margin-bottom:2px}
.gi-choi>.h{font-weight:800}
.gi-chv{margin-top:8px}.gi-chv .r{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}
.gi-chv .ro{border:2px dashed #b197fc;border-radius:14px;background:#fff;padding:6px;min-height:66px}
.gi-chv .ro>small{display:block;font-weight:800;color:#5d6390;text-align:center}
.gi-chv button{min-width:48px;min-height:48px;border:3px solid #d0bfff;border-radius:14px;background:#fff;color:inherit;font:800 18px Nunito,"Be Vietnam Pro",system-ui,sans-serif;cursor:pointer;touch-action:manipulation;padding:4px 10px}
.gi-chv button.on{background:#fff3bf;border-color:#fab005}
.gi-chv .lu{display:grid;gap:4px;justify-content:center;margin:8px 0}.gi-chv .lu>button{padding:0;border-radius:8px}
.gi-chx{text-align:center;font-weight:800;color:#5f3dc4;min-height:1.6em;margin-top:6px}
.gi-choi input[type=range]{width:100%;height:44px;margin:4px 0 0;accent-color:#6741d9;touch-action:pan-y}
.gi-chl{display:block;margin:6px auto 0;min-height:44px;padding:0 16px;border:0;border-radius:12px;background:#e5dbff;color:#5f3dc4;font:800 16px Nunito,"Be Vietnam Pro",system-ui,sans-serif;cursor:pointer;touch-action:manipulation}
.gi-nho{background:#e6fcf5;border-left:6px solid #2b8a3e;border-radius:0 14px 14px 0;padding:10px 14px;font-weight:800;margin:14px 0}
.gi-loi{background:#fff1f2;border-left:6px solid #e03131;border-radius:0 14px 14px 0;padding:10px 14px;margin:14px 0;font-weight:600}
.gi-khi{background:#eef4ff;border-radius:14px;padding:9px 13px;margin:8px 0;font-weight:700}
.gi-meo{background:linear-gradient(135deg,#f3f0ff,#fff0f6);border:2px solid #d0bfff;border-radius:18px;padding:12px 14px;margin:12px 0;text-align:left}
.gi-meo>b:first-child{display:block;color:#6741d9;margin-bottom:2px}
.gi-khoa{border:2px dashed #ced4da;border-radius:16px;padding:12px 14px;margin:14px 0;color:#5d6390;font-weight:700;text-align:center}
.gi-dat{display:inline-block;background:#fff;border:2px solid #e3e8f5;border-radius:14px;padding:8px 18px 8px 14px;margin:4px 6px;font:800 26px/1.25 "Baloo 2",Nunito,system-ui,sans-serif;text-align:right;vertical-align:top}
.gi-dat td{padding:0 6px;border:0;text-align:center;min-width:22px}
.gi-dat .n td{font-size:16px;color:#e8590c;line-height:1.1}
.gi-dat .k td{border-bottom:3px solid #1c2147}
.gi-dat .r td{color:#2b8a3e}
.gi-bang{border-collapse:collapse;margin:0 auto;font-weight:800}
.gi-bang td,.gi-bang th{border:2px solid #cfd9f2;padding:6px 10px;text-align:center;background:#fff;font-size:.95em}
.gi-bang th{background:#e7f0ff;color:#1c4fae}
.gi-hinh .gi-bang{margin:0 auto;font-size:1em}.gi-hinh .gi-bang td,.gi-hinh .gi-bang th{text-align:center}
.gi-bang .o{background:#fff3bf}
.gi-chuoi{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:8px;margin:12px 0}
@media(max-width:560px){.gi-chuoi.bon{grid-template-columns:1fr 1fr}}
.gi-chuoi>div{position:relative;background:#f4f8ff;border:2px solid #c7d7fb;border-radius:16px;padding:8px 6px 9px;text-align:center;font-weight:700;font-size:.92em;line-height:1.35}
.gi-chuoi>div>i{position:absolute;left:5px;top:5px;width:20px;height:20px;border-radius:50%;background:#2f6fe4;color:#fff;font:800 12px/20px Nunito,system-ui,sans-serif;font-style:normal}
.gi-chuoi>div>span{display:block;font-size:30px;line-height:1.25}
.gi-tho{background:#fffaf0;border-left:5px solid #ffc078;border-radius:0 14px 14px 0;padding:9px 14px;margin:12px 0;font-weight:700;line-height:1.8}
.gi-tho u{text-decoration:none;background:#ffe066;border-radius:6px;padding:0 4px}
.gi-ps{display:inline-flex;flex-direction:column;text-align:center;vertical-align:middle;line-height:1.1;margin:0 3px;font-weight:800;white-space:normal}
.gi-ps>span:first-child{border-bottom:2px solid currentColor;padding:0 4px}.gi-ps>span:last-child{padding:1px 4px 0}
.gi-ps sup{font-size:.68em;line-height:0}
.gi-the{display:inline-block;background:#e7f0ff;border:2px solid #a5c8ff;border-radius:10px;padding:1px 10px;margin:3px;font-weight:800}
.gi-the.v{background:#fff3bf;border-color:#ffd43b}.gi-the.x{background:#ebfbee;border-color:#8ce99a}.gi-the.d{background:#ffe3e3;border-color:#ffa8a8}
.g-sec .gi-vd>.t,.g-sec .gi-thu>.t,.gsec .gi-vd>.t,.gsec .gi-thu>.t{display:none}
.g-sec .gi-vd:first-child,.g-sec .gi-thu:first-child,.gsec .gi-vd:first-child,.gsec .gi-thu:first-child{margin-top:4px}
@media(max-width:480px){.g-sec{padding:13px 13px}.gsec{padding:12px 11px}.gi-bang td,.gi-bang th{padding:5px 6px;font-size:.88em}.gi-vd,.gi-thu,.gi-meo{padding:10px 11px}.gi-lc>button{font-size:17px}}
`;
function css(){if(document.getElementById("giCss"))return;const s=document.createElement("style");s.id="giCss";s.textContent=CSS;document.head.appendChild(s)}

const MAU={x:"#4c8dff",c:"#ff922b",l:"#40c057",t:"#9775fa",v:"#ffd43b",d:"#ff6b6b",g:"#ced4da"},INK="#1c2147";
const col=m=>MAU[m]||m||MAU.x;
const svg=(w,h,s,max)=>`<svg viewBox="0 0 ${w} ${h}" width="${max||w}" role="img" aria-hidden="true">${s}</svg>`;
const txt=(x,y,s,o)=>{o=o||{};return `<text x="${x}" y="${y}" text-anchor="${o.a||"middle"}" font-size="${o.s||15}" fill="${o.c||INK}">${s}</text>`};
const hinh=(s,chu)=>`<div class="gi-hinh">${s}${chu?`<small>${chu}</small>`:""}</div>`;

/* Que tính: que([[trăm,chục,đơn vị,"nhãn"],…]) – tấm 100, thanh 10, ô 1 */
function que(L,chu){let x=8,s="",H=112;L.forEach((g,gi)=>{const x0=x;
 if(typeof g==="string"){s+=txt(x+10,64,g,{s:26});x+=30;return}
 for(let i=0;i<g[0];i++){s+=`<rect x="${x}" y="14" width="60" height="60" rx="4" fill="#a5c8ff" stroke="#2f6fe4" stroke-width="1.5"/>`;for(let k=1;k<10;k++)s+=`<path d="M${x+k*6} 14v60M${x} ${14+k*6}h60" stroke="#2f6fe4" stroke-width=".5"/>`;x+=66}
 for(let i=0;i<g[1];i++){s+=`<rect x="${x}" y="14" width="9" height="60" rx="2" fill="#ffc078" stroke="#e8590c" stroke-width="1.3"/>`;for(let k=1;k<10;k++)s+=`<path d="M${x} ${14+k*6}h9" stroke="#e8590c" stroke-width=".7"/>`;x+=13+(i===4?5:0)}
 if(g[2]){if(g[1])x+=4;for(let i=0;i<g[2];i++)s+=`<rect x="${x+Math.floor(i/5)*13}" y="${62-(i%5)*12}" width="10" height="10" rx="2" fill="#8ce99a" stroke="#2b8a3e" stroke-width="1.3"/>`;x+=Math.ceil(g[2]/5)*13}
 if(x===x0)x+=30;
 if(g[3]){const m=g[3].length*9.5;if(x-x0<m)x=x0+m;s+=txt((x0+x-4)/2,98,g[3],{s:17})}x+=18});
 return hinh(svg(x,H,s,Math.min(620,Math.round(x*1.25))),chu)}
/* Tia số: tia(từ, đến, bước, [[a,b,"+3","mầu"],…], [số tô đậm]) */
function tia(a,b,st,nhay,dam,chu){const n=Math.round((b-a)/st),w=Math.max(320,Math.min(640,n*40+50)),X=v=>25+(v-a)/(b-a)*(w-50),y=nhay&&nhay.length?74:16;let s=`<path d="M10 ${y}H${w-6}" stroke="${INK}" stroke-width="2.5"/><path d="M${w-14} ${y-6}l9 6-9 6" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
 for(let i=0;i<=n;i++){const v=+(a+i*st).toFixed(4),on=dam&&dam.includes(v);s+=`<path d="M${X(v)} ${y-6}v12" stroke="${INK}" stroke-width="2"/>`+(on?`<circle cx="${X(v)}" cy="${y}" r="6" fill="${MAU.d}"/>`:"")+txt(X(v),y+26,String(v).replace(".",",").replace("-","−"),{s:on?18:14,c:on?"#e03131":INK})}
 (nhay||[]).forEach(j=>{const p=X(j[0]),q=X(j[1]),h=Math.min(46,16+Math.abs(q-p)*.28),c=col(j[3]||"c"),dir=q>p?-1:1;s+=`<path d="M${p} ${y-8}Q${(p+q)/2} ${y-8-h*1.5} ${q} ${y-9}" fill="none" stroke="${c}" stroke-width="3"/><path d="M${q+dir*9} ${y-14}l${-dir*8} 6 ${dir*2} -10" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`+txt((p+q)/2,y-12-h*.75-5,j[2]||"",{s:16,c:c==="#ffd43b"?"#a15c00":c})});
 return hinh(svg(w,y+36,s),chu)}
/* Sơ đồ đoạn thẳng: doan([["An",[[độ dài,"chữ","mầu"],…],"chữ cuối"],…],{tong:"…"}) */
function doan(R,o){o=o||{};if(typeof o==="string")o={chu:o};const lw=Math.max(50,Math.max(...R.map(r=>r[0].length))*9.5+16),mx=Math.max(...R.map(r=>r[1].reduce((s,p)=>s+p[0],0))),W=235,ex=o.tong?70:0,ew=Math.max(0,...R.map(r=>(r[2]||"").length*9)),w=lw+W+Math.max(ex,ew)+14;let s="",y=14;
 R.forEach(r=>{s+=txt(lw-10,y+22,r[0],{a:"end",s:16});let x=lw;r[1].forEach(p=>{const d=p[0]/mx*W;const ao=p[2]==="-";s+=`<rect x="${x}" y="${y}" width="${d}" height="32" rx="5" fill="${ao?"none":col(p[2]||"x")}" fill-opacity="${ao?1:.55}" stroke="${ao?"#868e96":INK}" stroke-width="2" ${ao?'stroke-dasharray="6 5"':""}/>`+(p[1]!==""&&p[1]!=null?txt(x+d/2,y+22,p[1],{s:16}):"");x+=d});if(r[2])s+=txt(x+9,y+22,r[2],{a:"start",s:15,c:"#e8590c"});y+=48});
 if(o.tong){const x=lw+W+8,y1=14,y2=y-16;s+=`<path d="M${x} ${y1}q9 0 9 9V${(y1+y2)/2-7}l7 7-7 7V${y2-9}q0 9-9 9" fill="none" stroke="#e8590c" stroke-width="2.5"/>`+txt(x+22,(y1+y2)/2+6,o.tong,{a:"start",s:16,c:"#e8590c"})}
 return hinh(svg(w,y,s,Math.min(600,Math.round(w*1.15))),o.chu)}
/* Chấm hàng cột: cham(số hàng, số cột, "chữ") ; mỗi hàng một màu */
function cham(r,c,chu,ic){let s="";const k=["x","c","l","t","d"];for(let i=0;i<r;i++)for(let j=0;j<c;j++)s+=ic?`<text x="${18+j*32}" y="${28+i*32}" text-anchor="middle" font-size="24">${ic}</text>`:`<circle cx="${18+j*32}" cy="${18+i*32}" r="11" fill="${col(k[i%5])}"/>`;return hinh(svg(c*32+4,r*32+4,s),chu)}
/* Nhóm: nhom([3,3,3],"🍎") – mỗi nhóm một vòng */
function nhom(L,ic,chu){return hinh(L.map(n=>{const cc=n>4?Math.ceil(n/2):Math.min(n,n>3?2:n),rr=Math.ceil(n/cc),w=cc*30+14;let s=`<rect x="3" y="3" width="${w}" height="74" rx="16" fill="#eef4ff" stroke="#4c8dff" stroke-width="2"/>`;for(let i=0;i<n;i++)s+=`<text x="${25+(i%cc)*30-3}" y="${(rr>1?31:47)+Math.floor(i/cc)*30}" text-anchor="middle" font-size="23">${ic||"🔵"}</text>`;return svg(w+6,80,s)}).join(" "),chu)}
/* Đồng hồ: gio([[3,0,"chữ"],[4,30],…]) */
function gio(L,chu){let s="";L.forEach((g,i)=>{const cx=70+i*150,cy=66,r=58;s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="4"/>`;for(let k=1;k<=12;k++){const a=k*Math.PI/6;s+=txt((cx+Math.sin(a)*46).toFixed(1),(cy-Math.cos(a)*46+5).toFixed(1),k,{s:13})}
 const p=(deg,l,w,c)=>{const a=deg*Math.PI/180;return `<path d="M${cx} ${cy}L${(cx+Math.sin(a)*l).toFixed(1)} ${(cy-Math.cos(a)*l).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`};
 s+=p((g[0]%12)*30+g[1]*.5,25,6,INK)+p(g[1]*6,38,3.5,"#e8590c")+`<circle cx="${cx}" cy="${cy}" r="4" fill="${INK}"/>`;if(g[2])s+=txt(cx,144,g[2],{s:15});if(i<L.length-1)s+=txt(cx+75,cy+8,"→",{s:26,c:"#e8590c"})});return hinh(svg(L.length*150-10,L.some(g=>g[2])?152:130,s),chu)}
/* Thanh phân số: thanh([[số phần, số phần tô, "chữ","mầu"],…]) */
function thanh(L,chu){const W=250;let s="",y=6;const lw=Math.max(0,...L.map(r=>(r[2]||"").length))*10+12;L.forEach(r=>{for(let i=0;i<r[0];i++)s+=`<rect x="${lw+i*W/r[0]}" y="${y}" width="${W/r[0]}" height="34" fill="${i<r[1]?col(r[3]||"x"):"#fff"}" fill-opacity="${i<r[1]?.6:1}" stroke="${INK}" stroke-width="2"/>`;if(r[2])s+=txt(lw-10,y+23,r[2],{a:"end",s:17});y+=44});return hinh(svg(lw+W+6,y,s),chu)}
/* Đặt tính: dat("+",[các số],"kết quả","hàng nhớ") ; hàng nhớ là chuỗi cùng số cột, dấu cách là ô trống */
function dat(op,L,kq,nho){const n=Math.max(...L.map(x=>String(x).length),String(kq).length),pad=x=>String(x).padStart(n," ").split("").map(c=>`<td>${c===" "?"":c}</td>`).join("");
 return `<table class="gi-dat"><tbody>${nho?`<tr class="n"><td></td>${pad(nho)}</tr>`:""}${L.map((x,i)=>`<tr class="${i===L.length-1?"k":""}"><td>${i===L.length-1?op:""}</td>${pad(x)}</tr>`).join("")}<tr class="r"><td></td>${pad(kq)}</tr></tbody></table>`}
/* Bảng: bang([["a","b"],…],{hd:1}) ; ô bắt đầu bằng * thì tô vàng */
function bang(R,o){o=o||{};return `<div class="gi-hinh"><table class="gi-bang">${R.map((r,i)=>`<tr>${r.map((c,j)=>{c=String(c);const hd=(o.hd!==0&&i===0)||(o.cot&&j===0),v=c[0]==="*";return `<${hd?"th":"td"}${v?' class="o"':""}>${v?c.slice(1):c}</${hd?"th":"td"}>`}).join("")}</tr>`).join("")}</table>${o.chu?`<small>${o.chu}</small>`:""}</div>`}
/* Trồng cây trên đường: cay(số khoảng,{dau:1,cuoi:1,d:"5 m",ic:"🌳"}) */
function cay(n,o){o=Object.assign({dau:1,cuoi:1,ic:"🌳"},o||{});const g=Math.min(70,460/n),w=n*g+50;let s=`<path d="M25 62H${25+n*g}" stroke="#b08968" stroke-width="7" stroke-linecap="round"/>`;for(let i=0;i<=n;i++){const c=(i>0||o.dau)&&(i<n||o.cuoi);s+=c?`<text x="${25+i*g}" y="52" text-anchor="middle" font-size="34">${o.ic}</text>`:`<circle cx="${25+i*g}" cy="62" r="5" fill="#adb5bd"/>`;if(i<n)s+=`<path d="M${29+i*g} 78H${21+(i+1)*g}" stroke="#e8590c" stroke-width="2"/>`+txt(25+(i+.5)*g,97,o.d||(i+1),{s:14,c:"#e8590c"})}return hinh(svg(w,104,s),o.chu)}
/* Lưới ô: luoi(["xx.","x.."],{o:34,so:1}) – chữ cái là màu, dấu chấm là ô trắng, gạch dưới là không có ô */
function luoi(R,o){o=o||{};const k=o.o||34,mc={x:"#4c8dff",c:"#ff922b",l:"#40c057",t:"#9775fa",v:"#ffd43b",d:"#ff6b6b"};let s="";R.forEach((r,i)=>r.split("").forEach((c,j)=>{if(c==="_")return;s+=`<rect x="${4+j*k}" y="${4+i*k}" width="${k}" height="${k}" fill="${mc[c]||"#fff"}" fill-opacity="${mc[c]?.55:1}" stroke="${INK}" stroke-width="2"/>`}));return hinh(svg(Math.max(...R.map(r=>r.length))*k+8,R.length*k+8,s),o.chu)}
/* Hàng hình: hang("🔴🔵🟡") xếp cách đều, có đánh số */
function hang(L,o){o=o||{};let s="";const g=o.g||40;L.forEach((c,i)=>{s+=`<text x="${24+i*g}" y="34" text-anchor="middle" font-size="${o.s||28}" ${/^[\w\d?□]+$/.test(c)?`fill="${INK}" font-weight="800"`:""}>${c}</text>`;if(o.so!==0)s+=txt(24+i*g,56,i+1,{s:13,c:"#5d6390"})});(o.nhom||[]).forEach((n,i)=>{const a=n[0]-1,b=n[1]-1;s+=`<rect x="${24+a*g-g/2+2}" y="3" width="${(b-a+1)*g-4}" height="42" rx="12" fill="none" stroke="${col(["x","c","l","t"][i%4])}" stroke-width="2.5"/>`});return hinh(svg(L.length*g+8,o.so!==0?62:46,s),o.chu)}
/* Chuỗi sự việc: chuoi([["🦗","Mèn khoẻ mà kiêu"],…],{so:0}) – mỗi việc một ô, có số thứ tự */
const chuoi=(L,o)=>`<div class="gi-chuoi${L.length===4?" bon":""}">${L.map((x,i)=>`<div>${o&&o.so===0?"":`<i>${i+1}</i>`}<span aria-hidden="true">${x[0]}</span>${x[1]}</div>`).join("")}</div>`;
/* Câu thơ, câu văn mẫu: tho("dòng 1","dòng 2") – chữ trong <u> được tô vàng */
const tho=(...L)=>`<div class="gi-tho">${L.join("<br>")}</div>`;
const ps=(a,b)=>`<span class="gi-ps"><span>${a}</span><span>${b}</span></span>`;
/* Toán lớp 5, 7: toan("2^{10} · {x + 1|3} − √{49} + 3/4 m") đổi số mũ, phân số, căn thành chữ viết chồng; ∣ là dấu giá trị tuyệt đối viết trong {tử|mẫu} */
const toan=s=>{s=s.replace(/([Gg]óc) (?=[A-Zxyz]{1,3}['₁-₄]*(?![A-Za-zÀ-ỹ]))/g,"$1\u00a0").replace(/(\d)((?:<\/b>)?) (?=\d{3}(?!\d)|(?:km\/h|m\/s|mm|cm|dm|km|kg|ha|giờ|phút|giây|[mgl%])(?![A-Za-zÀ-ỹ]))/g,"$1$2\u00a0").replace(/(^|[^\d.,\/])(\d+)\/(\d+)(?![\d\/])/g,(m,p,a,b)=>p+ps(a,b));
 for(let t;t!==s;){t=s;s=s.replace(/\^\{([^{}|]*)\}/g,"<sup>$1</sup>").replace(/√\{([^{}|]*)\}/g,'√<span class="can">$1</span>').replace(/\{([^{}|]*)\|([^{}|]*)\}/g,(m,a,b)=>ps(a.trim(),b.trim()))}
 return lien(s).replace(/(?:[^\s<>()|]{0,6}\((?:[^()<>]|<sup>[^<]*<\/sup>){1,14}\)°?|\|[^ |<>=≤≥,;](?:[^|<>=≤≥]{0,12}[^ |<>=≤≥])?\|)(?![^<>]*>)/g,'<span style="white-space:nowrap">$&</span>').replace(/∣/g,"|")};
/* phân số, căn không bị tách sang dòng khác với dấu ngoặc, dấu trừ, số mũ, dấu câu, đơn vị đứng liền bên cạnh; cụm ngắn trong ngoặc như 2(x + 1), |x − 4| cũng nằm trọn một dòng */
const PSM='<span class="gi-ps">',CANM='√<span class="can">';
const lien=s=>{const het=i=>{let n=0;const r=/<\/?span/g;r.lastIndex=i;for(let m;m=r.exec(s);){n+=m[0]==="<span"?1:-1;if(!n)return s.indexOf(">",m.index)+1}return s.length};
 for(let o="",i=0;;){const a=s.indexOf(PSM,i),c=s.indexOf(CANM,i);let l=a<0?c:c<0?a:Math.min(a,c),r=l,m;if(l<0)return o+s.slice(i);
  const trai=()=>{for(;;)if(l>i&&!/[ \t\n<>]/.test(s[l-1]))l--;else if(s.slice(i,l).endsWith("</sup>"))l=s.lastIndexOf("<sup>",l);else return},
   phai=()=>{for(;;)if(s.startsWith(PSM,r)||s.startsWith(CANM,r))r=het(r);else if(s.startsWith("<sup>",r))r=s.indexOf("</sup>",r)+6;else if(r<s.length&&!/[ \t\n<>]/.test(s[r]))r++;else return};
  trai();phai();if(s.slice(i,l).endsWith("<b>")&&s.startsWith("</b>",r)){l-=3;r+=4;trai();phai()}
  const t=s.slice(l,r).replace(/<[^>]*>/g,""),n=t.split("(").length-t.split(")").length;
  if(n>0&&(m=/^[^()<>]{0,10}\)/.exec(s.slice(r)))){r+=m[0].length;phai()}else if(n<0&&(m=/\([^()<>]{0,10}$/.exec(s.slice(i,l)))){l-=m[0].length;trai()}
  o+=s.slice(i,l)+'<span style="white-space:nowrap">'+s.slice(l,r)+"</span>";i=r}};

/* ---------- Khối bài giảng ---------- */
/* đơn vị viết tắt sau số đọc thành lời: giọng máy đọc "16 m" thành "mười sáu mờ" */
const DV={"km/h":"ki-lô-mét trên giờ","m/s":"mét trên giây",km:"ki-lô-mét",hm:"héc-tô-mét",dam:"đề-ca-mét",dm:"đề-xi-mét",cm:"xăng-ti-mét",mm:"mi-li-mét",m:"mét",ml:"mi-li-lít",l:"lít",kg:"ki-lô-gam",g:"gam",ha:"héc-ta"},
 dv=s=>s.replace(/(\d|mấy|\?|…)\s+(km\/h|m\/s|km|hm|dam|dm|cm|mm|ml|kg|ha|m|l|g)([²³]?)(?![\p{L}\p{N}\/])/gu,(m,n,u,k)=>n+" "+DV[u]+(k==="²"?" vuông":k?" khối":"")).replace(/(^|[^\p{L}])(km|dm|cm|mm|m)([²³])/gu,(m,a,u,k)=>a+DV[u]+(k==="²"?" vuông":" khối"));
const vd=(de,buoc,h)=>`<div class="gi-vd"><div class="t">✍️ Cùng làm từng bước</div><div class="gi-de">${de}</div>${h||""}${buoc.map((b,i)=>`<div class="gi-b an"><i>${i+1}</i><span>${b}</span></div>`).join("")}<button type="button" class="gi-nut" data-gi="buoc">Nghĩ thử rồi xem bước 1 ▶</button></div>`;
/* thu(câu hỏi, [đáp án đúng, sai, sai…], lời giải) – vị trí đáp án đúng đổi theo độ dài câu để không luôn ở đầu */
const thu=(q,L,g,h)=>{const n=L.length,k=q.length%n,o=L.map((x,i)=>L[(i+n-k)%n]);return `<div class="gi-thu"><div class="t">🙋 Thử một câu</div><div class="h">${q}</div>${h||""}<div class="gi-lc${L.some(x=>x.replace(/<[^>]*>/g,"").length>11)?" dai":""}">${o.map(x=>`<button type="button" data-gi="${x===L[0]?"dung":"sai"}">${x}</button>`).join("")}</div><div class="gi-kq d gi-an">🎉 Đúng rồi! ${g}</div><div class="gi-kq s gi-an">Chưa đúng. Xem lại hình và các bước ở trên rồi chọn lại nhé!</div></div>`};
const nho=s=>`<div class="gi-nho">💡 ${s}</div>`,loi=s=>`<div class="gi-loi">⚠️ ${s}</div>`,khi=s=>`<div class="gi-khi">🔎 <b>Gặp khi:</b> ${s}</div>`,meo=(t,s)=>`<div class="gi-meo"><b>⚡ ${t}</b>${s}</div>`;

document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-gi]");if(!b)return;const a=b.dataset.gi;
 if(a==="buoc"){const v=b.closest(".gi-vd"),L=[...v.querySelectorAll(".gi-b.an")];if(!L.length)return;L[0].classList.remove("an");const con=L.length-1;if(con)b.textContent="Bước tiếp ▶";else b.remove();v.dispatchEvent(new CustomEvent("gi-mo",{bubbles:true}));return}
 if(a==="dung"||a==="sai"){const t=b.closest(".gi-thu"),K=t.querySelectorAll(".gi-kq");if(t.dataset.x)return;b.classList.add(a==="dung"?"d":"s");K[0].classList.toggle("gi-an",a!=="dung");K[1].classList.toggle("gi-an",a==="dung");if(a==="dung"){t.dataset.x=1}else b.disabled=true}});

/* ---------- Tự tay làm (31/12/2026) ----------
   choi(câu mời, {s:()=>trạng thái đầu, ve:s=>HTML có nút data-ch="…", bam:(s,x)=>{đổi s}, dung:s=>đúng chưa, xem:s=>dòng chữ báo, truot:{min,max,buoc,dau}}, lời khen)
   Có truot thì s.v là số của thanh trượt. Không chấm, không thưởng, không bắt buộc. Bốn kiểu làm sẵn: xepThu, truot, haiRo, oBam. */
const CH=[];
const choi=(q,o,g)=>{const i=CH.push({o,s:null})-1,s=o.s?o.s():{};if(o.truot)s.v=o.truot.dau;
 return `<div class="gi-choi" data-chi="${i}"><div class="t">🖐️ Tự tay làm thử</div><div class="h">${q}</div>${o.truot?`<input type="range" min="${o.truot.min}" max="${o.truot.max}" step="${o.truot.buoc||1}" value="${o.truot.dau}" aria-label="Kéo thanh trượt">`:""}<div class="gi-chv">${o.ve(s)}</div><div class="gi-chx" aria-live="polite">${o.xem?o.xem(s):""}</div><div class="gi-kq d gi-an">🎉 ${g}</div><button type="button" class="gi-chl" data-gi="chl">↺ Làm lại từ đầu</button></div>`};
const chMo=(e,moi)=>{const c=CH[+e.dataset.chi];if(!c)return null;if(moi||!e.dataset.k){c.s=c.o.s?c.o.s():{};if(c.o.truot)c.s.v=c.o.truot.dau;e.dataset.k=1}return c};
const chVe=(e,c,xet)=>{e.querySelector(".gi-chv").innerHTML=c.o.ve(c.s);e.querySelector(".gi-chx").innerHTML=c.o.xem?c.o.xem(c.s):"";const d=xet&&c.o.dung(c.s);e.querySelector(".gi-kq").classList.toggle("gi-an",!d);if(d)e.dataset.x=1;else delete e.dataset.x};
/* bấm lần lượt để xếp theo thứ tự: L là các mục theo thứ tự ĐÚNG, dau là thứ tự bày ra */
const xepThu=(q,L,g,o)=>{o=o||{};const n=L.length,D=o.dau||L.map((x,i)=>(i*2+1)%(n%2?n:n+1)).filter(i=>i<n);return choi(q,{s:()=>({x:[]}),
 ve:s=>`<div class="r ro">${s.x.length?s.x.map(i=>`<button type="button" class="on" data-ch="${i}">${L[i]}</button>`).join(o.noi?`<b style="align-self:center">${o.noi}</b>`:""):`<small>${o.moi||"Bấm từng ô bên dưới để xếp vào đây"}</small>`}</div><div class="r">${D.filter(i=>!s.x.includes(i)).map(i=>`<button type="button" data-ch="${i}">${L[i]}</button>`).join("")}</div>`,
 bam:(s,x)=>{x=+x;s.x.includes(x)?s.x.splice(s.x.indexOf(x),1):s.x.push(x)},dung:s=>s.x.length===n&&s.x.every((x,i)=>L[x]===L[i]),xem:s=>s.x.length<n?"":s.x.every((x,i)=>L[x]===L[i])?"":"Chưa đúng thứ tự. Bấm vào ô để lấy ra rồi xếp lại nhé!"},g)};
/* kéo thanh trượt, hình đổi theo: ve(v), xem(v), dung(v) */
const truot=(q,o,g)=>choi(q,{truot:{min:o.min,max:o.max,buoc:o.buoc,dau:o.dau},ve:s=>o.ve(s.v),xem:s=>o.xem?o.xem(s.v):"",dung:s=>o.dung(s.v)},g);
/* chia hai nhóm: I là [chữ, giá trị]; bấm để chuyển nhóm; xem(A,B), dung(A,B) nhận hai mảng giá trị */
const haiRo=(q,I,o,g)=>choi(q,{s:()=>({n:I.map(()=>0)}),
 ve:s=>[0,1].map(k=>`<div class="ro" style="margin:8px 0"><small>${k?o.b||"Nhóm 2":o.a||"Nhóm 1"}</small><div class="r" style="margin:4px 0">${I.map((x,i)=>s.n[i]===k?`<button type="button" class="${k?"on":""}" data-ch="${i}">${x[0]}</button>`:"").join("")}</div></div>`).join(""),
 bam:(s,x)=>{s.n[x]^=1},xem:s=>o.xem?o.xem(...[0,1].map(k=>I.filter((x,i)=>s.n[i]===k).map(x=>x[1]))):"",dung:s=>o.dung(...[0,1].map(k=>I.filter((x,i)=>s.n[i]===k).map(x=>x[1])))},g);
/* lưới ô bấm để tô: R là các hàng, "x" tô sẵn, "#" ô khoá đã tô, "_" không có ô; xem(số ô tô, T), dung(số ô tô, T) với T[hàng][cột] là đúng/sai */
const oBam=(q,R,o,g)=>{const T0=()=>R.map(r=>r.split("").map(c=>c==="x"||c==="#")),dem=T=>T.reduce((a,r)=>a+r.filter(Boolean).length,0),w=Math.max(...R.map(r=>r.length));return choi(q,{s:()=>({T:T0()}),
 ve:s=>`<div class="lu" style="grid-template-columns:repeat(${w},minmax(0,48px))">${R.map((r,i)=>r.split("").map((c,j)=>c==="_"?"<span></span>":`<button type="button" aria-label="Ô hàng ${i+1} cột ${j+1}" style="min-width:0${s.T[i][j]?";background:"+(c==="#"?"#4c8dff":"#ffd43b"):""}" ${c==="#"?"disabled":`data-ch="${i},${j}"`}>${o.chu?o.chu(i,j,s.T[i][j]):""}</button>`).join("")).join("")}</div>`,
 bam:(s,x)=>{const[i,j]=x.split(",");s.T[i][j]=!s.T[i][j]},xem:s=>o.xem?o.xem(dem(s.T),s.T):"",dung:s=>o.dung(dem(s.T),s.T)},g)};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-ch],[data-gi=chl]"),k=b&&b.closest(".gi-choi");if(!k)return;
 if(b.dataset.gi){const c=chMo(k,1),r=k.querySelector("input[type=range]");if(r)r.value=c.o.truot.dau;return chVe(k,c)}
 if(k.dataset.x)return;const c=chMo(k);c.o.bam(c.s,b.dataset.ch);chVe(k,c,1)});
["input","change"].forEach(t=>document.addEventListener(t,e=>{const k=e.target.type==="range"&&e.target.closest(".gi-choi");if(!k)return;const c=chMo(k);c.s.v=+e.target.value;chVe(k,c,t==="change")}));

window.GI={choi,xepThu,truot,haiRo,oBam,css,svg,txt,hinh,que,tia,doan,cham,nhom,gio,thanh,dat,bang,cay,luoi,hang,chuoi,tho,ps,toan,vd,thu,nho,loi,khi,meo,MAU,
 /* còn bước nào chưa mở trong khung không */
 conBuoc:r=>(r||document).querySelectorAll(".gi-vd .gi-b.an").length,
 dv,
 /* chữ để đọc to: bỏ hình, nút, các câu báo đúng sai; o = 1: đọc cả các lựa chọn của câu thử (lớp 1) */
 chu:(h,o)=>{const d=document.createElement("div");d.innerHTML=h;d.querySelectorAll("svg").forEach(e=>e.remove());
  if(o)d.querySelectorAll(".gi-lc").forEach(e=>{const p=document.createElement("p");p.textContent=[...e.children].map(b=>b.textContent.trim()).filter(Boolean).map(t=>/[.!?…]$/.test(t)?t:t+" .").join(" ");e.replaceWith(p)});
  d.querySelectorAll(".gi-ps").forEach(e=>{const t=e.previousSibling;e.replaceWith((t&&/\d$/.test(t.textContent)?" và ":"")+[...e.children].map(x=>x.textContent.trim()).join(" phần "))});   /* phân số, hỗn số */
  d.querySelectorAll("[data-doc]").forEach(e=>{const p=document.createElement("p");p.textContent=e.dataset.doc;e.replaceWith(p)});   /* ô chạm để nghe (lớp 1) */
  d.querySelectorAll("button,.gi-chv,.gi-chx,.gi-kq,.gi-dat,.gi-khoa,.gi-chuoi i,.gi-chuoi span,.gi-b>i,.gi-vd>.t,.gi-thu>.t,.gi-choi>.t,.l1-gh,.l1-k").forEach(e=>e.remove());
  /* 23/12/2026: ngắt giữa các đoạn, bỏ số thứ tự bước (trước đây đọc dính "nhớ 1.2Chục") và đọc dấu phép tính thành chữ */
  d.querySelectorAll("p,small,li,td,th,.g-sp>b:first-child,.gi-tho,.gi-de,.gi-b,.h,.gi-nho,.gi-loi,.gi-khi,.gi-meo>b:first-child,.gi-chuoi>div,.l1-o>b,.l1-thu>span,.l1-ngh>div").forEach(e=>{if(e.textContent.trim())e.append(/[.!?:;,…]\s*$/.test(e.textContent)?" ":". ")});
  return dv(d.textContent).replace(/(dấu|phép)\s([+=:×])/gi,(m,a,k)=>a+{"+":" cộng","=":" bằng",":":" chia","×":" nhân"}[k]).replace(/([\p{N})?°])\s:\s(?=[\d(?−])/gu,"$1 chia ").replace(/([\p{N})?])\s·\s(?=[\d(?−])/gu,"$1 nhân ").replace(/(^|[\s(,:;=])−(?=\d)/g,"$1âm ").replace(/−/g," trừ ").replace(/\s\+\s/g," cộng ").replace(/×/g," nhân ").replace(/([^m])([⁰¹²³⁴-⁹]+)/g,(m,a,k)=>a+" mũ "+[...k].map(c=>"⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join("")).replace(/(ngày\s)?(\d{1,3})\/(\d{1,3})(?![\d/])/g,(m,a,b,c)=>a?m:b+" phần "+c).replace(/\s=\s/g," bằng ").replace(/≤/g," bé hơn hoặc bằng ").replace(/≥/g," lớn hơn hoặc bằng ").replace(/</g," bé hơn ").replace(/>/g," lớn hơn ").replace(/[ \u00a0]+/g," ")}};
css();
})();
