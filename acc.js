// Tài khoản theo tên (chưa có mật khẩu). Hồ sơ lưu ở Cloud Firestore, bản sao luôn có trên máy.
(()=>{
const C=window.CWACC||{};if(!C.project||!C.key||typeof pfSave!='function')return;
const BASE=(C.base||'https://firestore.googleapis.com')+'/v1/projects/'+C.project+'/databases/(default)/documents/players/';
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}};
// A: {id tên thường, n tên hiện, u dấu phiên bản trên máy chủ, p mốc bản đang gửi, d có gì chưa gửi}
let A=null,GUEST=LS('accg')==='1';try{A=JSON.parse(LS('acc')||'null')}catch(e){}
const keep=()=>LS('acc',A?JSON.stringify(A):null);
let ready=false,busy=false,again=false,tm=0,last=0,state='',lastOk=0,gen=0;
const wasDirty=!!(A&&A.d);
const norm=s=>s.trim(),RULE='Tên tài khoản dài 3 đến 12 ký tự, chỉ gồm chữ không dấu và số, viết liền nhau.';
const idOf=s=>norm(s).toLowerCase();
const okName=s=>/^[A-Za-z0-9]{3,12}$/.test(s);
// gợi ý tên hợp lệ từ chữ vừa gõ: bỏ dấu, bỏ khoảng trắng và ký tự lạ
const hint=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').replace(/[^A-Za-z0-9]/g,'').slice(0,12);
const why=s=>{if(okName(s))return'';const h=hint(s);return RULE+(h!==s&&okName(h)?' Ví dụ: '+h:'')};
const url=(id,q)=>BASE+encodeURIComponent(id)+'?key='+encodeURIComponent(C.key)+(q||'');
async function call(u,o){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);
  try{const r=await fetch(u,Object.assign({signal:c.signal,cache:'no-store'},o||{}));let j=null;try{j=await r.json()}catch(e){}return{s:r.status,j}}
  catch(e){return{s:0,j:null}}finally{clearTimeout(t)}
}
const read=async id=>{const r=await call(url(id));if(r.s==200&&r.j&&r.j.fields){const f=r.j.fields;return{ok:1,has:1,n:f.n&&f.n.stringValue||id,j:f.j&&f.j.stringValue||'',ts:+(f.ts&&f.ts.integerValue||0),u:r.j.updateTime}}if(r.s==404)return{ok:1,has:0};return{ok:0,s:r.s}};
const body=()=>JSON.stringify({fields:{n:{stringValue:A.n},j:{stringValue:JSON.stringify(PF)},ts:{integerValue:String(Math.round(PF.ts||Date.now()))}}});
const write=(a,b,x)=>call(url(a.id,a.u?'&currentDocument.updateTime='+encodeURIComponent(a.u):'&currentDocument.exists=false'),Object.assign({method:'PATCH',headers:{'Content-Type':'application/json'},body:b},x||{}));
const clash=r=>r.s==409||r.s==412||r.s==400&&r.j&&r.j.error&&r.j.error.status=='FAILED_PRECONDITION';
const parse=j=>{try{const o=JSON.parse(j);return o&&typeof o=='object'&&o.v?o:null}catch(e){return null}};
function use(o){PF=pfMig(Object.assign(PF0(),o));LS('pf23',JSON.stringify(PF));pfMig4(PF);ptMig(PF);plMig(PF);plUse(0);icSync();if(HOMEON){SHT.style.display='none';homeDraw();refundMsg()}}
const chip=()=>{for(const e of document.querySelectorAll('.acst'))e.textContent=stTxt()};
const hm=t=>new Date(t).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'});
const stTxt=()=>state=='off'?'Không gọi được máy chủ. Tiến trình đang lưu tạm trên máy này và sẽ tự gửi lên khi có mạng.':busy||A&&A.d?'Đang lưu lên tài khoản':lastOk?'Đã lưu lên tài khoản lúc '+hm(lastOk):'Đang kết nối';
async function push(){
  if(!A||!ready)return;if(busy){again=true;return}
  clearTimeout(tm);tm=0;busy=true;const a=A,g=gen,b=body(),t=PF.ts;a.p=t;keep();
  const r=await write(a,b);busy=false;if(g!==gen)return;last=Date.now();
  if(r.s==200){a.u=r.j&&r.j.updateTime;state='';lastOk=Date.now();if(PF.ts===t)a.d=0;keep();if(PF.ts!==t||again){again=false;plan()}}
  else if(clash(r)){ready=false;sync(true)}
  else{state='off';again=false;tm=setTimeout(push,30000)}
  chip()
}
const plan=()=>{if(!A||!ready||tm)return;tm=setTimeout(()=>{tm=0;push()},Math.max(1200,10000-(Date.now()-last)))};
const orig=pfSave;pfSave=function(){orig();if(!A)return;A.d=1;keep();plan()};
// rời trang: gửi nốt phần chưa lưu
const flush=()=>{if(!A||!ready||!A.d||busy)return;const b=body();A.p=PF.ts;keep();if(new Blob([b]).size<60000)write(A,b,{keepalive:true,signal:undefined}).then(r=>{if(r.s==200&&A&&r.j){A.u=r.j.updateTime;if(A.p===PF.ts)A.d=0;keep();lastOk=Date.now()}})};
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
const home=()=>new Promise(ok=>{const f=()=>HOMEON&&!started&&typeof refundMsg=='function'?ok():setTimeout(f,700);f()});
async function sync(mid){
  if(!A)return;const a=A,g=gen,dirty=mid||wasDirty,r=await read(a.id);if(g!==gen)return;
  if(!r.ok){state='off';chip();setTimeout(()=>{if(g===gen&&!ready)sync(mid)},20000);return}
  if(!r.has){a.u='';a.d=1;ready=true;push();return}
  if(r.u===a.u||r.ts&&r.ts===a.p){a.u=r.u;ready=true;state='';lastOk=Date.now();keep();chip();if(a.d||PF.ts>r.ts&&dirty)push();return}
  const o=parse(r.j);if(!o){a.u=r.u;a.d=1;ready=true;push();return}
  await home();if(g!==gen)return;
  const take=()=>{a.u=r.u;a.d=0;use(o);ready=true;state='';lastOk=Date.now();keep();chip()};
  if(!dirty)return take();
  pick(o,r.ts,take,()=>{a.u=r.u;a.d=1;ready=true;keep();push()})
}
// ---------- giao diện ----------
const css=document.createElement('style');css.textContent=`body:has(.acg) .wl9{visibility:hidden}.acg{z-index:95;background:rgba(6,7,6,.86)}.acg .ob8{width:min(460px,100%);height:auto;max-height:100%}.acg .om8{padding:18px}.acg p{margin:0 0 14px;font-size:15px;line-height:1.5}.acg p.dm{color:#b9b8ab;font-size:14px;margin:12px 0 0}.acg label{display:block;font:600 14px var(--ui);margin-bottom:6px}.acg input{width:100%;box-sizing:border-box;min-height:48px;background:#0f110e;border:1px solid rgba(255,255,255,.22);border-radius:4px;color:#eceadf;font:600 17px var(--ui);padding:10px 12px}.acg input:focus{outline:2px solid #d9a03a;outline-offset:1px}.acg .er{color:#ff9a7d;font-size:14px;line-height:1.45;min-height:20px;margin:9px 0 0}.acg button:disabled{opacity:.55}.acg .cmp{display:grid;grid-template-columns:1fr 1fr;gap:10px}.acg .cmp div{border:1px solid var(--ln);border-radius:4px;padding:11px;font-size:14px;line-height:1.5}.acg .cmp b{display:block;font-size:15px}.acb{border:1px solid var(--ln);border-radius:4px;margin:12px 0;padding:12px;text-align:left}.acb b{font-size:15px}.acb p{margin:4px 0 10px;font-size:13.5px;line-height:1.45;color:#b9b8ab}@media(max-width:520px){.acg{align-items:center!important;padding:12px!important}.acg .ob8{height:auto;border:1px solid var(--ln);border-radius:5px}.acg .of8{flex-direction:column}}`;document.head.append(css);
function box(t,cls){const o=ov38(t,'acg '+(cls||''));o.e.onclick=null;o.f.innerHTML='';o.b=(x,f,g)=>{const b=El('button',g?'g8':'');b.textContent=x;b.onclick=()=>{uiSnd('sel');f(b)};o.f.append(b);return b};return o}
const line=(o,ts)=>{const s=rkName(o.rk||1);return s+', '+(o.w||0)+' trận thắng'+(ts?'. Chơi lần cuối '+new Date(ts).toLocaleString('vi-VN',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'')};
const played=()=>(PF.w|0)+(PF.l|0)>0||Object.keys(PF.base||{}).length>2||Object.keys(PF.tc||{}).length>0;
function pick(o,ts,take,mine){const x=box('Tài khoản vừa chơi ở máy khác');const c=El('div','cmp');for(const [t,q,w]of[['Trên tài khoản',o,ts],['Trên máy này',PF,PF.ts]]){const d=El('div','');d.append(El('b','',t));d.append(document.createTextNode(line(q,w)));c.append(d)}x.m.append(El('p','','Hai nơi có tiến trình khác nhau. Chọn bản muốn giữ, bản kia sẽ bị thay.'),c);x.b('Giữ bản trên tài khoản',()=>{x.x();take()},1);x.b('Giữ bản trên máy này',()=>{x.x();mine()})}
function enter(id,n,r,o){gen++;clearTimeout(tm);tm=0;busy=again=false;GUEST=false;LS('accg',null);A={id,n,u:r?r.u:'',p:0,d:0};state='';
  if(o){use(o);ready=true;lastOk=Date.now();keep();toast2('Chào mừng trở lại, '+n)}}
function gate(back){
  const x=box('Đăng nhập'),f=El('div',''),lb=El('label','','Tên tài khoản'),ip=El('input',''),er=El('div','er');er.setAttribute('role','alert');
  ip.id='accn';lb.htmlFor='accn';ip.maxLength=24;ip.oninput=()=>{const v=norm(ip.value);er.textContent=/[^A-Za-z0-9]/.test(v)||v.length>12?why(v):''};ip.spellcheck=false;ip.autocomplete='username';ip.setAttribute('autocapitalize','off');ip.onkeyup=e=>e.stopPropagation();ip.onkeydown=e=>{e.stopPropagation();if(e.key=='Enter')go.click()};
  f.append(lb,ip,er);x.m.append(El('p','','Gõ đúng tên tài khoản là vào lại căn cứ của bạn, trên máy nào cũng được. Chưa có thì gõ tên muốn đặt: 3 đến 12 ký tự, chữ không dấu và số, viết liền.'),f,El('p','dm','Tài khoản chưa có mật khẩu: ai biết tên cũng vào được. Hãy chọn tên khó đoán.'));
  const go=x.b('Vào chơi',async()=>{
    const n=norm(ip.value),id=idOf(n);if(!okName(n)){er.textContent=why(n);ip.focus();return}
    er.textContent='';go.disabled=true;go.textContent='Đang tìm';const r=await read(id);go.disabled=false;go.textContent='Vào chơi';
    if(!r.ok){er.textContent=r.s==429?'Máy chủ đang quá tải. Thử lại sau ít phút.':r.s==0?'Không có mạng hoặc máy chủ không trả lời. Bạn vẫn có thể chơi không cần tài khoản.':'Máy chủ từ chối yêu cầu (mã '+r.s+'). Báo cho chủ game giúp nhé.';return}
    if(r.has){const o=parse(r.j);if(!o){er.textContent='Hồ sơ của tài khoản này bị hỏng, chưa mở được.';return}
      const inn=()=>{x.x();enter(id,r.n,r,o);CFG.tut=1;cfgSave();for(const e of document.querySelectorAll('.wl9'))e.remove()};
      if(!A&&played()){x.m.innerHTML='';x.f.innerHTML='';x.h.querySelector('h3').textContent='Vào tài khoản '+r.n;x.m.append(El('p','','Máy này đang có tiến trình chơi không tài khoản. Vào tài khoản sẽ thay bằng tiến trình của tài khoản đó.'));const c=El('div','cmp');for(const [t,q,w]of[['Tài khoản',o,r.ts],['Trên máy này',PF,PF.ts]]){const d=El('div','');d.append(El('b','',t));d.append(document.createTextNode(line(q,w)));c.append(d)}x.m.append(c);x.b('Vào tài khoản',()=>{LS('pf23_khach',JSON.stringify(PF));inn()},1);x.b('Quay lại',()=>{x.x();gate(back)});return}
      inn();return}
    make(x,n,id,back)
  },1);
  x.b(back?'Quay lại':'Chơi không cần tài khoản',()=>{x.x();if(!back){GUEST=true;LS('accg','1')}});
  setTimeout(()=>ip.focus(),60);return x
}
function make(x,n,id,back){
  x.m.innerHTML='';x.f.innerHTML='';x.h.querySelector('h3').textContent='Tạo tài khoản mới';const p=El('p','');p.append('Chưa có tài khoản nào tên ');const b=El('b','');b.textContent=n;p.append(b,'. Tạo mới với tên này?');const er=El('div','er');er.setAttribute('role','alert');
  x.m.append(p);if(!A&&played())x.m.append(El('p','dm','Tiến trình đang có trên máy này ('+line(PF)+') sẽ được chuyển vào tài khoản.'));x.m.append(er);
  const go=x.b('Tạo tài khoản',async()=>{
    go.disabled=true;const old=A,oldPF=PF;if(old)PF=PF0();PF.name=n;PF.ts=Date.now();const na={id,n,u:''};const q=A;A=na;const bd=body();A=q;PF=oldPF;
    const r=await write(na,bd);go.disabled=false;
    if(r.s==200){const o=parse(JSON.parse(bd).fields.j.stringValue);x.x();enter(id,n,{u:r.j.updateTime},o);return}
    er.textContent=clash(r)?'Tên này vừa có người lấy mất. Chọn tên khác nhé.':r.s==0?'Không có mạng hoặc máy chủ không trả lời. Thử lại nhé.':'Chưa tạo được (mã '+r.s+'). Thử lại sau.'
  },1);
  x.b('Gõ lại tên',()=>{x.x();gate(back)})
}
async function leave(b){b.disabled=true;b.textContent='Đang lưu';if(A.d||busy){for(let i=0;i<40&&busy;i++)await new Promise(r=>setTimeout(r,150));if(A.d)await push()}
  if(A.d){b.disabled=false;b.textContent='Đổi tài khoản';const x=box('Chưa lưu được lên tài khoản');x.m.append(El('p','','Đang mất kết nối. Đổi tài khoản lúc này sẽ mất phần vừa chơi mà chưa gửi lên.'));x.b('Ở lại',()=>x.x(),1);x.b('Vẫn đổi',()=>{x.x();out()});return}out()}
function out(){gen++;clearTimeout(tm);tm=0;A=null;ready=false;keep();let g=null;try{g=JSON.parse(LS('pf23_khach')||'null')}catch(e){}LS('pf23_khach',null);use(g&&g.v?g:PF0());SHT.style.display='none';gate()}
const oldProf=profPage;profPage=function(){oldProf();const h=SHT.querySelector('.pf');if(!h)return;const d=El('div','acb'),b=El('b',''),p=El('p','acst');
  if(A){b.textContent='Tài khoản: '+A.n;p.textContent=stTxt();const q=El('button','gh','Đổi tài khoản');q.onclick=()=>{uiSnd('sel');leave(q)};d.append(b,p,q)}
  else{b.textContent='Chưa có tài khoản';p.className='';p.textContent='Tiến trình chỉ nằm trong trình duyệt này. Có tài khoản thì máy nào cũng chơi tiếp được.';const q=El('button','gh','Đăng nhập hoặc tạo tài khoản');q.onclick=()=>{uiSnd('sel');SHT.style.display='none';homeDraw();gate(true)};d.append(b,p,q)}
  h.insertBefore(d,[...h.children].find(e=>e.tagName=='SMALL')||h.querySelector('.cl'))};
window.__acc={get A(){return A},get ready(){return ready},push};
if(A)sync();else if(!GUEST)home().then(()=>{if(!A)gate()});
})();
