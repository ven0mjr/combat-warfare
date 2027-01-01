// Màn hình đăng nhập: chạy trước game, tải sẵn game trong lúc người chơi gõ tên.
(()=>{
const $=i=>document.getElementById(i),C=window.CWACC||{},GAME='game.html';
let noLS=0;const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){noLS=1;return null}};
const VI=LS('lang')!=='en',L=(e,v)=>VI?v:e;document.documentElement.lang=VI?'vi':'en';
if(VI)for(const [q,t] of[['label','Tên tài khoản'],['#go','Vào chơi'],['#gs','Chơi không cần tài khoản'],['#p1 .sm','Chưa có tài khoản thì gõ tên muốn đặt: 3 đến 12 chữ không dấu hoặc số, viết liền. Tài khoản chưa có mật khẩu, nên chọn tên khó đoán.'],['#g2','Tạo tài khoản'],['#b2','Gõ lại tên'],['#t3','Chỉ huy'],['#g3','Vào chơi'],['#b3','Đổi tài khoản'],['#wt','Đang tới doanh trại']])document.querySelector(q).textContent=t;
if(window.CWN){$('vr').textContent=CWN.name(VI?'vi':'en');$('vr').onclick=()=>CWN.open(VI?'vi':'en')}else $('vr').hidden=true;
$('lg').textContent=L('Tiếng Việt','English');$('lg').onclick=()=>{LS('lang',VI?'en':'vi');location.reload()};
let A=null;try{A=JSON.parse(LS('acc')||'null')}catch(e){}const GUEST=LS('accg')==='1',want=/[?&]doi/.test(location.search);
// ---- tải sẵn ----
let pc=0,done=false,err=0;const paint=()=>{$('br').firstChild.style.transform='scaleX('+Math.max(.04,pc)+')'};
const FL=[[GAME,16.1e6],['three.min.js',6.1e5]],got=[0,0];
async function pre(i){const [u,z]=FL[i];try{const r=await fetch(u);if(!r.ok)throw 0;const rd=r.body&&r.body.getReader?r.body.getReader():null;if(rd)for(;;){const x=await rd.read();if(x.done)break;got[i]+=x.value.length;pc=Math.min(.99,(got[0]+got[1])/(FL[0][1]+FL[1][1]));paint()}else await r.arrayBuffer()}catch(e){err=1}}
const P=Promise.all([pre(1),pre(0)]).then(()=>{done=true;pc=1;paint()});
for(const u of['acc.js?v=1798830678']){const l=document.createElement('link');l.rel='prefetch';l.href=u;document.head.append(l)}
// ---- tài khoản ----
const BASE=(C.base||'https://firestore.googleapis.com')+'/v1/projects/'+C.project+'/databases/(default)/documents/players/';
const url=(id,q)=>BASE+encodeURIComponent(id)+'?key='+encodeURIComponent(C.key)+(q||'');
async function call(u,o){const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);try{const r=await fetch(u,Object.assign({signal:c.signal,cache:'no-store'},o||{}));let j=null;try{j=await r.json()}catch(e){}return{s:r.status,j}}catch(e){return{s:0,j:null}}finally{clearTimeout(t)}}
const ok=s=>/^[A-Za-z0-9]{3,12}$/.test(s),hint=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').replace(/[^A-Za-z0-9]/g,'').slice(0,12);
const why=s=>{if(ok(s))return'';if(!s)return L('Type an account name first.','Gõ tên tài khoản trước đã.');const h=hint(s);return L('Names are 3 to 12 letters or digits, with no spaces.','Tên dài 3 đến 12 ký tự, chỉ gồm chữ không dấu và số, viết liền nhau.')+(h!==s&&ok(h)?L(' For example: ',' Ví dụ: ')+h:'')};
const net=s=>s==429?L('The server is overloaded. Try again in a few minutes.','Máy chủ đang quá tải. Thử lại sau ít phút.'):s==0?L('No network, or the server is not answering. You can still play without an account.','Không có mạng hoặc máy chủ không trả lời. Bạn vẫn có thể chơi không cần tài khoản.'):L('The server refused the request (code '+s+'). Please tell the game owner.','Máy chủ từ chối yêu cầu (mã '+s+'). Báo cho chủ game giúp nhé.');
const parse=j=>{try{const o=JSON.parse(j);return o&&typeof o=='object'&&o.v?o:null}catch(e){return null}};
const local=()=>{const o=parse(LS('pf23')||'');return o&&((o.w|0)+(o.l|0)>0||Object.keys(o.base||{}).length>2||Object.keys(o.tc||{}).length>0)?o:null};
const show=k=>{for(const i of[1,2,3])$('p'+i).hidden=i!=k};
// ---- nhạc nền: trình duyệt chỉ cho phát sau lần bấm hoặc gõ phím đầu tiên ----
const MU={a:null,off:0,v:0,to:0,ti:0,go(){if(MU.off||going||!MU.rdy)return;if(!MU.a){const a=MU.a=new Audio(MU.my||'login/theme.mp3?v=1798830678');a.loop=true;a.volume=0;a.preload='auto'}MU.a.play().then(()=>MU.fade(MU.lv)).catch(()=>{})},lv:.6,fade(to,ms){clearInterval(MU.ti);const a=MU.a;if(!a)return;const f=a.volume,t=Date.now(),d=ms||1800;MU.ti=setInterval(()=>{const k=Math.min(1,(Date.now()-t)/d);try{a.volume=Math.max(0,Math.min(1,f+(to-f)*k))}catch(e){}if(k>=1){clearInterval(MU.ti);if(!to)a.pause()}},40)},lab(){const b=$('mu');b.classList.toggle('off',!!MU.off);b.setAttribute('aria-pressed',MU.off?'false':'true');b.title=MU.off?L('Turn music on','Bật nhạc'):L('Turn music off','Tắt nhạc');b.setAttribute('aria-label',b.title)}};
try{const c=JSON.parse(LS('cfg')||'{}');MU.off=c.mu===false||c.mu===0?1:0;if(c.vmu>=0&&c.vmu<=100)MU.lv=.85*c.vmu/100}catch(e){}if(LS('mul')==='0')MU.off=1;if(LS('mul')==='1')MU.off=0;MU.lab();
$('mu').onclick=e=>{MU.off=MU.off?0:1;LS('mul',MU.off?'0':'1');MU.lab();if(MU.off)MU.fade(0,350);else MU.go()};
// nhạc riêng: người chơi chọn một file trên máy mình, file nằm lại trong trình duyệt này, không gửi đi đâu
const DB=(m,f)=>new Promise((y,n)=>{let r;try{r=indexedDB.open('cwmus',1)}catch(e){return n(e)}r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onerror=()=>n(r.error);r.onsuccess=()=>{const t=r.result.transaction('f',m),q=f(t.objectStore('f'));t.oncomplete=()=>{r.result.close();y(q.result)};t.onerror=t.onabort=()=>n(t.error)}});
const swap=b=>{if(MU.a){clearInterval(MU.ti);MU.a.pause();MU.a=null}if(MU.my)URL.revokeObjectURL(MU.my);MU.my=b?URL.createObjectURL(b):'';$('mf').hidden=!!b;$('mf').textContent=L('Set login music','Gắn nhạc đăng nhập');$('mf').title=L('Pick a music file once. This device will always play it here','Chọn file nhạc một lần, máy này sẽ luôn phát bài đó ở đây')};
MU.rdy=0;swap(null);Promise.race([DB('readonly',s=>s.get('m')).catch(()=>null),new Promise(r=>setTimeout(r,1500))]).then(b=>{if(b)swap(b);MU.rdy=1;MU.go()});
if(/[?&]nhac/.test(location.search))DB('readwrite',s=>s.delete('m')).then(()=>location.replace(location.pathname)).catch(()=>{});$('mf').onclick=()=>{if(MU.my){DB('readwrite',s=>s.delete('m')).catch(()=>{});swap(null);MU.go()}else $('mi').click()};
$('mi').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const t=new Audio(),u=URL.createObjectURL(f);t.onloadedmetadata=()=>{URL.revokeObjectURL(u);swap(f);MU.off=0;LS('mul','1');MU.lab();MU.go();DB('readwrite',s=>s.put(f,'m')).catch(()=>{$('mf').title=L('This browser cannot keep the file, so you will have to pick it again next time','Trình duyệt này không giữ được file, lần sau phải chọn lại')})};t.onerror=()=>{URL.revokeObjectURL(u);$('er').textContent=L('That file cannot be played. Pick an mp3, m4a, ogg or wav file.','File này không phát được. Hãy chọn file mp3, m4a, ogg hoặc wav.')};t.src=u};
let going=0;async function enter(){if(going)return;going=1;MU.fade(0,900);try{sessionStorage.setItem('den','1')}catch(e){}const w=$('wait');w.hidden=false;paint();requestAnimationFrame(()=>w.classList.add('on'));const t=Date.now();await Promise.race([P,new Promise(r=>setTimeout(r,90000))]);await new Promise(r=>setTimeout(r,Math.max(0,700-(Date.now()-t))));location.href=GAME+(noLS?'?tam':'')}
function save(id,n,u,o){LS('accg',null);LS('pf23',JSON.stringify(o));LS('acc',JSON.stringify({id,n,u:u||'',p:0,d:0}))}
// đổi sang tài khoản khác: gửi nốt phần chưa lưu của tài khoản cũ trước
async function flush(){if(!A||!A.d)return true;const o=parse(LS('pf23')||'');if(!o)return true;const r=await call(url(A.id,A.u?'&currentDocument.updateTime='+encodeURIComponent(A.u):''),{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:{n:{stringValue:A.n},j:{stringValue:JSON.stringify(o)},ts:{integerValue:String(Math.round(o.ts||Date.now()))}}})});if(r.s!=200)return false;A.d=0;A.u=r.j&&r.j.updateTime||A.u;LS('acc',JSON.stringify(A));return true}
let nw=null;
async function login(){const n=$('n').value.trim(),id=n.toLowerCase();if(!ok(n)){$('er').textContent=why(n);$('n').focus();return}
  const b=$('go');$('er').textContent='';b.disabled=true;b.textContent=L('Looking up account','Đang tìm tài khoản');const r=await call(url(id));b.disabled=false;b.textContent=L('Play','Vào chơi');
  if((r.s==200||r.s==404)&&A&&A.id!==id&&!await flush()){$('er').textContent=L('Account '+A.n+' still has recent progress that was not uploaded. Press Back, play while online so it saves, then switch.','Tài khoản '+A.n+' còn phần vừa chơi chưa gửi lên được. Bấm Quay lại, vào chơi khi có mạng để lưu xong rồi hãy đổi.');return}
  if(r.s==200&&r.j&&r.j.fields){const f=r.j.fields,o=parse(f.j&&f.j.stringValue||'');if(!o){$('er').textContent=L('This account’s profile is damaged and cannot be opened.','Hồ sơ của tài khoản này bị hỏng, chưa mở được.');return}
    if(!A&&GUEST&&local())LS('pf23_khach',LS('pf23'));try{const c=JSON.parse(LS('cfg')||'{}');c.tut=1;LS('cfg',JSON.stringify(c))}catch(e){}
    save(id,f.n&&f.n.stringValue||id,r.j.updateTime,o);return enter()}
  if(r.s!=404){$('er').textContent=net(r.s);return}
  nw={n,id};const t=$('t2'),q=document.createElement('b');q.textContent=n;t.textContent=L('Nobody is using the name ','Chưa có ai tên ');t.append(q,L('. Create a new account with it?','. Tạo tài khoản mới với tên này?')+(!A&&local()?L(' Your progress on this device will move into the account.',' Tiến trình đang có trên máy này sẽ được chuyển vào tài khoản.'):''));$('er2').textContent='';show(2);$('g2').focus()}
async function make(){const b=$('g2');b.disabled=true;b.textContent=L('Creating','Đang tạo');const o=Object.assign({v:4},!A&&local()||{},{name:nw.n,ts:Date.now()});
  const r=await call(url(nw.id,'&currentDocument.exists=false'),{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:{n:{stringValue:nw.n},j:{stringValue:JSON.stringify(o)},ts:{integerValue:String(o.ts)}}})});b.disabled=false;b.textContent=L('Create account','Tạo tài khoản');
  if(r.s==200){// tài khoản mới tinh thì chạy lại phần hướng dẫn, kể cả khi máy này đã từng chơi
    if(!((o.w|0)+(o.l|0)>0))try{const c=JSON.parse(LS('cfg')||'{}');c.tut=0;LS('cfg',JSON.stringify(c))}catch(e){}
    save(nw.id,nw.n,r.j.updateTime,o);return enter()}
  $('er2').textContent=r.s==409||r.s==412||r.s==400&&r.j&&r.j.error&&r.j.error.status=='FAILED_PRECONDITION'?L('Someone just took that name. Pick another one.','Tên này vừa có người lấy mất. Chọn tên khác nhé.'):net(r.s)}
$('f').onsubmit=e=>{e.preventDefault();if(!$('p1').hidden)login()};
$('n').oninput=()=>{const v=$('n').value.trim();$('er').textContent=v&&(/[^A-Za-z0-9]/.test(v)||v.length>12)?why(v):''};
$('g2').onclick=make;$('b2').onclick=()=>{show(1);$('n').focus()};
$('gs').onclick=()=>{if(A){show(3);return}LS('accg','1');enter()};
const ask=()=>{show(1);if(A){$('gs').textContent=L('Back','Quay lại')}setTimeout(()=>$('n').focus(),50)};
$('g3').onclick=enter;$('b3').onclick=ask;
if(!C.project||!C.key){LS('accg','1');show(3);$('t3').hidden=true;$('b3').hidden=true}
else if(A){$('nm').textContent=A.n;show(3)}
else if(GUEST&&!want){$('t3').textContent=L('Playing without an account on this device.','Đang chơi không tài khoản trên máy này.');$('nm').hidden=true;$('b3').textContent=L('Log in or create an account','Đăng nhập hoặc tạo tài khoản');$('g3').textContent=L('Continue','Chơi tiếp');show(3)}
else ask();
const v=$('bg');v.muted=true;const go=()=>{if(v.paused)v.play().catch(()=>{})};go();v.addEventListener('canplay',go);for(const e of['pointerdown','keydown','visibilitychange'])document.addEventListener(e,go);MU.go();for(const e of['pointerup','keydown','click'])document.addEventListener(e,ev=>{if(!(ev.target.closest&&ev.target.closest('#mu,#mf'))&&(!MU.a||MU.a.paused))MU.go()});document.addEventListener('visibilitychange',()=>{if(!MU.a||MU.off||going)return;if(document.hidden)MU.a.pause();else MU.go()});window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
})();
