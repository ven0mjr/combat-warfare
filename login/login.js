// Màn hình đăng nhập: chạy trước game, tải sẵn game trong lúc người chơi gõ tên.
(()=>{
const $=i=>document.getElementById(i),C=window.CWACC||{},GAME='game.html';
let noLS=0;const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){noLS=1;return null}};
let A=null;try{A=JSON.parse(LS('acc')||'null')}catch(e){}const GUEST=LS('accg')==='1',want=/[?&]doi/.test(location.search);
// ---- tải sẵn ----
let pc=0,done=false,err=0;const paint=()=>{$('br').firstChild.style.transform='scaleX('+Math.max(.04,pc)+')'};
const FL=[[GAME,16.1e6],['three.min.js',6.1e5]],got=[0,0];
async function pre(i){const [u,z]=FL[i];try{const r=await fetch(u);if(!r.ok)throw 0;const rd=r.body&&r.body.getReader?r.body.getReader():null;if(rd)for(;;){const x=await rd.read();if(x.done)break;got[i]+=x.value.length;pc=Math.min(.99,(got[0]+got[1])/(FL[0][1]+FL[1][1]));paint()}else await r.arrayBuffer()}catch(e){err=1}}
const P=Promise.all([pre(1),pre(0)]).then(()=>{done=true;pc=1;paint()});
for(const u of['acc.js?v=1798591330']){const l=document.createElement('link');l.rel='prefetch';l.href=u;document.head.append(l)}
// ---- tài khoản ----
const BASE=(C.base||'https://firestore.googleapis.com')+'/v1/projects/'+C.project+'/databases/(default)/documents/players/';
const url=(id,q)=>BASE+encodeURIComponent(id)+'?key='+encodeURIComponent(C.key)+(q||'');
async function call(u,o){const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);try{const r=await fetch(u,Object.assign({signal:c.signal,cache:'no-store'},o||{}));let j=null;try{j=await r.json()}catch(e){}return{s:r.status,j}}catch(e){return{s:0,j:null}}finally{clearTimeout(t)}}
const ok=s=>/^[A-Za-z0-9]{3,12}$/.test(s),hint=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').replace(/[^A-Za-z0-9]/g,'').slice(0,12);
const why=s=>{if(ok(s))return'';if(!s)return'Gõ tên tài khoản trước đã.';const h=hint(s);return 'Tên dài 3 đến 12 ký tự, chỉ gồm chữ không dấu và số, viết liền nhau.'+(h!==s&&ok(h)?' Ví dụ: '+h:'')};
const net=s=>s==429?'Máy chủ đang quá tải. Thử lại sau ít phút.':s==0?'Không có mạng hoặc máy chủ không trả lời. Bạn vẫn có thể chơi không cần tài khoản.':'Máy chủ từ chối yêu cầu (mã '+s+'). Báo cho chủ game giúp nhé.';
const parse=j=>{try{const o=JSON.parse(j);return o&&typeof o=='object'&&o.v?o:null}catch(e){return null}};
const local=()=>{const o=parse(LS('pf23')||'');return o&&((o.w|0)+(o.l|0)>0||Object.keys(o.base||{}).length>2||Object.keys(o.tc||{}).length>0)?o:null};
const show=k=>{for(const i of[1,2,3])$('p'+i).hidden=i!=k};
let going=0;async function enter(){if(going)return;going=1;try{sessionStorage.setItem('den','1')}catch(e){}const w=$('wait');w.hidden=false;paint();requestAnimationFrame(()=>w.classList.add('on'));const t=Date.now();await Promise.race([P,new Promise(r=>setTimeout(r,90000))]);await new Promise(r=>setTimeout(r,Math.max(0,700-(Date.now()-t))));location.href=GAME+(noLS?'?tam':'')}
function save(id,n,u,o){LS('accg',null);LS('pf23',JSON.stringify(o));LS('acc',JSON.stringify({id,n,u:u||'',p:0,d:0}))}
// đổi sang tài khoản khác: gửi nốt phần chưa lưu của tài khoản cũ trước
async function flush(){if(!A||!A.d)return true;const o=parse(LS('pf23')||'');if(!o)return true;const r=await call(url(A.id,A.u?'&currentDocument.updateTime='+encodeURIComponent(A.u):''),{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:{n:{stringValue:A.n},j:{stringValue:JSON.stringify(o)},ts:{integerValue:String(Math.round(o.ts||Date.now()))}}})});if(r.s!=200)return false;A.d=0;A.u=r.j&&r.j.updateTime||A.u;LS('acc',JSON.stringify(A));return true}
let nw=null;
async function login(){const n=$('n').value.trim(),id=n.toLowerCase();if(!ok(n)){$('er').textContent=why(n);$('n').focus();return}
  const b=$('go');$('er').textContent='';b.disabled=true;b.textContent='Đang tìm tài khoản';const r=await call(url(id));b.disabled=false;b.textContent='Vào chơi';
  if((r.s==200||r.s==404)&&A&&A.id!==id&&!await flush()){$('er').textContent='Tài khoản '+A.n+' còn phần vừa chơi chưa gửi lên được. Bấm Quay lại, vào chơi khi có mạng để lưu xong rồi hãy đổi.';return}
  if(r.s==200&&r.j&&r.j.fields){const f=r.j.fields,o=parse(f.j&&f.j.stringValue||'');if(!o){$('er').textContent='Hồ sơ của tài khoản này bị hỏng, chưa mở được.';return}
    if(!A&&GUEST&&local())LS('pf23_khach',LS('pf23'));try{const c=JSON.parse(LS('cfg')||'{}');c.tut=1;LS('cfg',JSON.stringify(c))}catch(e){}
    save(id,f.n&&f.n.stringValue||id,r.j.updateTime,o);return enter()}
  if(r.s!=404){$('er').textContent=net(r.s);return}
  nw={n,id};const t=$('t2'),q=document.createElement('b');q.textContent=n;t.textContent='Chưa có ai tên ';t.append(q,'. Tạo tài khoản mới với tên này?'+(!A&&local()?' Tiến trình đang có trên máy này sẽ được chuyển vào tài khoản.':''));$('er2').textContent='';show(2);$('g2').focus()}
async function make(){const b=$('g2');b.disabled=true;b.textContent='Đang tạo';const o=Object.assign({v:4},!A&&local()||{},{name:nw.n,ts:Date.now()});
  const r=await call(url(nw.id,'&currentDocument.exists=false'),{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:{n:{stringValue:nw.n},j:{stringValue:JSON.stringify(o)},ts:{integerValue:String(o.ts)}}})});b.disabled=false;b.textContent='Tạo tài khoản';
  if(r.s==200){save(nw.id,nw.n,r.j.updateTime,o);return enter()}
  $('er2').textContent=r.s==409||r.s==412||r.s==400&&r.j&&r.j.error&&r.j.error.status=='FAILED_PRECONDITION'?'Tên này vừa có người lấy mất. Chọn tên khác nhé.':net(r.s)}
$('f').onsubmit=e=>{e.preventDefault();if(!$('p1').hidden)login()};
$('n').oninput=()=>{const v=$('n').value.trim();$('er').textContent=v&&(/[^A-Za-z0-9]/.test(v)||v.length>12)?why(v):''};
$('g2').onclick=make;$('b2').onclick=()=>{show(1);$('n').focus()};
$('gs').onclick=()=>{if(A){show(3);return}LS('accg','1');enter()};
const ask=()=>{show(1);if(A){$('gs').textContent='Quay lại'}setTimeout(()=>$('n').focus(),50)};
$('g3').onclick=enter;$('b3').onclick=ask;
if(!C.project||!C.key){LS('accg','1');show(3);$('t3').hidden=true;$('b3').hidden=true}
else if(A){$('nm').textContent=A.n;show(3)}
else if(GUEST&&!want){$('t3').textContent='Đang chơi không tài khoản trên máy này.';$('nm').hidden=true;$('b3').textContent='Đăng nhập hoặc tạo tài khoản';$('g3').textContent='Chơi tiếp';show(3)}
else ask();
const v=$('bg');v.play&&v.play().catch(()=>{});window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
})();
