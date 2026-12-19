// Chạy trong tab gemini.google.com (javascript_tool): soạn Tủ sách. Việc: ["ck01","Cây khế","ghi chú"] (Phong, truyện cổ tích) hoặc ["lc03"] (Nghị, Lá cờ: lấy văn bản từ _tam/lc.json trên nhánh claude).
// tsStep(): xong thì Export to Docs (tệp Docs tên bắt đầu "Bạn là…"/"Đây là…"), tải về máy bằng Drive download. localStorage: tsq, tsCur, tsdone
(()=>{
const sl=ms=>new Promise(r=>setTimeout(r,ms));
const CK=(ten,ghi)=>`Bạn là nhà văn viết truyện thiếu nhi và giáo viên tiểu học Việt Nam giỏi. [MÃ ${localStorage.tsCur||''}]
Hãy kể lại truyện cổ tích Việt Nam "${ten}" cho học sinh LỚP 2 (7–8 tuổi) tự đọc. ${ghi||''}
Yêu cầu bài kể: giữ đúng cốt truyện dân gian quen thuộc (tên nhân vật, chi tiết chính như sách giáo khoa và sách truyện cổ tích phổ biến); dài khoảng 1100 đến 1300 chữ (không ngắn hơn 1000 chữ); câu ngắn, từ ngữ quen thuộc với trẻ lớp 2, có lời thoại nhân vật trong ngoặc kép; giọng kể ấm áp, có hình ảnh sinh động; chi tiết đáng sợ hay bạo lực thì kể nhẹ nhàng, không miêu tả máu me; cuối truyện có 1 câu nói lên bài học.
Sau đó soạn câu hỏi kiểm tra đọc hiểu, CHỈ dựa vào bài kể của bạn.
Trả về DUY NHẤT một khối mã, mỗi dòng một mục theo đúng khuôn dưới đây, không đánh số, không dòng trống, không markdown:
TEN | <tên truyện>
P | <một đoạn văn của bài kể>   (12 đến 18 dòng P, theo thứ tự)
SAI | <một đoạn tóm tắt 4–5 câu về một phần truyện, trong đó có đúng 2 chi tiết sai, mỗi chi tiết sai viết dạng [[chữ sai=>chữ đúng theo truyện]]; chi tiết sai phải sai rõ ràng so với truyện (sai tên, sai đồ vật, sai việc làm, sai số lượng, sai nơi chốn), không sai kiểu mơ hồ>   (4 dòng SAI, mỗi dòng tóm tắt một phần khác nhau của truyện)
XEP | <sự việc 1> ; <sự việc 2> ; <sự việc 3> ; <sự việc 4> ; <sự việc 5>   (4 dòng XEP; mỗi dòng 5 sự việc ngắn, viết ĐÚNG thứ tự xảy ra trong truyện; các dòng dùng sự việc khác nhau)
DS | <một câu nhận định về truyện> | <D nếu đúng với truyện, S nếu sai với truyện, K nếu truyện không nói tới> | <giải thích ngắn cho trẻ>   (18 dòng DS: 6 dòng D, 6 dòng S, 6 dòng K; câu K phải là điều truyện thật sự không nhắc tới, nghe hợp lý nhưng không suy ra được từ truyện)
Mọi chữ viết tiếng Việt có dấu đầy đủ, chính tả chuẩn.`;
const LC=(u)=>{const n=Math.ceil(u.w/250),k1=Math.max(1,Math.round(n/3)),k2=Math.max(2,Math.round(n/2)),k3=Math.max(4,3*n-3*k1-k2);
return `Bạn là giáo viên Ngữ văn THCS giỏi. [MÃ ${u.id}] Dưới đây là nguyên văn ${u.ten} trong tiểu thuyết lịch sử "Lá cờ thêu sáu chữ vàng" của Nguyễn Huy Tưởng (về Trần Quốc Toản thời Trần đánh giặc Nguyên). Học sinh LỚP 6 vừa đọc xong phần này.
Hãy soạn câu hỏi kiểm tra đọc hiểu, CHỈ dựa vào đúng văn bản dưới đây (không dùng chi tiết của chương khác).
Trả về DUY NHẤT một khối mã, mỗi dòng một mục theo đúng khuôn, không đánh số, không dòng trống, không markdown:
NHAC | <2 câu ngắn nhắc lại nội dung chính của phần này, để đầu buổi sau nhắc lại cho học sinh>
SAI | <một đoạn tóm tắt 6–8 câu về phần này, trong đó có đúng 3 chi tiết sai, mỗi chi tiết sai viết dạng [[chữ sai=>chữ đúng theo văn bản]]; có thể sai tên người, sai việc làm, sai nơi chốn, sai lí do hoặc sai thứ tự; sai phải rõ ràng khi đối chiếu văn bản>   (${k1} dòng SAI, mỗi dòng tóm tắt một đoạn khác nhau)
XEP | <sự việc 1> ; <sự việc 2> ; ... ; <sự việc 6>   (${k2} dòng XEP; mỗi dòng 6 sự việc ngắn viết ĐÚNG thứ tự xảy ra trong văn bản; các dòng dùng sự việc khác nhau nhiều nhất có thể)
VS | <câu hỏi "Vì sao..." về động cơ, suy nghĩ, cảm xúc của nhân vật hoặc nguyên nhân sự việc> | <đáp án 1> ; <đáp án 2> ; <đáp án 3> ; <đáp án 4> | <số thứ tự đáp án đúng 1-4> | <giải thích ngắn, dẫn chi tiết trong văn bản>   (${k3} dòng VS; cả 4 đáp án đều nghe có lý, chỉ một đáp án được văn bản ủng hộ rõ nhất; vị trí đáp án đúng rải đều 1–4)
Mọi chữ viết tiếng Việt có dấu đầy đủ, chính tả chuẩn.
VĂN BẢN:
${u.p.join('\n')}`};
window.tsPut=async txt=>{const ed=document.querySelector('.ql-editor');if(!ed)return 'noeditor';ed.focus();ed.replaceChildren(...txt.split('\n').map(l=>{const p=document.createElement('p');if(l)p.textContent=l;else p.appendChild(document.createElement('br'));return p}));ed.dispatchEvent(new Event('input',{bubbles:true}));await sl(1000);
  for(let i=0;i<20;i++){const b=document.querySelector('button[aria-label*="Send"],button[aria-label*="Gửi"]');if(b&&!b.disabled&&b.getAttribute('aria-disabled')!=='true'){b.click();return 'sent'}await sl(300)}return 'nosend'};
window.tsStat=()=>{const rs=[...document.querySelectorAll('model-response')];const t=rs.length?[...rs[rs.length-1].querySelectorAll('code')].map(c=>c.innerText).join('\n'):'';const k={};t.split('\n').forEach(l=>{const m=l.match(/^\s*(TEN|P|SAI|XEP|DS|NHAC|VS)\s*\|/);if(m)k[m[1]]=(k[m[1]]||0)+1});return {stop:!!document.querySelector('button[aria-label*="Stop"],button[aria-label*="Dừng"]'),k,t}};
window.tsExport=async()=>{const r=[...document.querySelectorAll('model-response')].pop();const b=[...r.querySelectorAll('button')].find(b=>b.getAttribute('aria-label')==='Show more options');if(!b)return 'nomore';b.click();await sl(900);const it=[...document.querySelectorAll('[role=menuitem],.mat-mdc-menu-item')].find(x=>x.innerText.trim()==='Export to Docs');if(!it)return 'noexport';it.click();await sl(5000);return 'exported'};
window.tsStep=async()=>{const s=tsStat();if(s.stop)return 'busy '+(localStorage.tsCur||'')+' '+JSON.stringify(s.k);
  const cur=localStorage.tsCur;let msg='';
  if(cur&&s.t){const ok=cur.startsWith('ck')?((s.k.P||0)>=8&&(s.k.DS||0)>=12):((s.k.SAI||0)>=1&&(s.k.VS||0)>=4);if(!ok)return 'BAD '+cur+' '+JSON.stringify(s.k);
    const ex=await tsExport();const dn=JSON.parse(localStorage.tsdone||'[]');if(!dn.includes(cur))dn.push(cur);localStorage.tsdone=JSON.stringify(dn);msg='GOT '+cur+' '+ex+' '+JSON.stringify(s.k)+' ';delete localStorage.tsCur}
  if(location.pathname!=='/app'){const a=document.querySelector('a[href="/app"],[aria-label*="New chat"]');if(a)a.click();await sl(3000);if(location.pathname!=='/app')return msg+'NONEW'}
  const qu=JSON.parse(localStorage.tsq||'[]');const nx=qu.shift();if(!nx)return msg+'QUEUE EMPTY';
  let p;if(nx[0].startsWith('lc')){if(!window.LCU)window.LCU=await fetch('https://raw.githubusercontent.com/nhaminh-hoctap/hoc-tap/claude/project-thread-qhsv7a/_tam/lc.json').then(r=>r.json());const u=LCU.find(x=>x.id===nx[0]);if(!u)return msg+'NOUNIT '+nx[0];p=LC(u)}else{localStorage.tsCur=nx[0];p=CK(nx[1],nx[2])}
  const r=await tsPut(p);if(r!=='sent'){delete localStorage.tsCur;return msg+'FAIL '+r}
  localStorage.tsq=JSON.stringify(qu);localStorage.tsCur=nx[0];return msg+'SENT '+nx[0]+' left '+qu.length};
window.tsAuto=()=>{clearInterval(window.tsT);window.tsT=setInterval(async()=>{if(window.tsBusy)return;window.tsBusy=1;try{const r=await tsStep();localStorage.tsLog=(localStorage.tsLog||'')+new Date().toTimeString().slice(0,8)+' '+r+'\n'}catch(e){localStorage.tsLog+=String(e)+'\n'}window.tsBusy=0},20000);return 'auto'};
return 'ok';
})()
