// Tài khoản theo tên (chưa có mật khẩu). Đăng nhập nằm ở trang index.html, tệp này lo đồng bộ khi đang chơi. Hồ sơ lưu ở Cloud Firestore, bản sao luôn có trên máy.
(()=>{
const _L=(e,v)=>typeof LANG!='undefined'&&LANG=='vi'?v:e;
const C=window.CWACC||{};if(!C.project||!C.key||typeof pfSave!='function')return;
const BASE=(C.base||'https://firestore.googleapis.com')+'/v1/projects/'+C.project+'/databases/(default)/documents/players/';
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}};
// A: {id tên thường, n tên hiện, u dấu phiên bản trên máy chủ, p mốc bản đang gửi, d có gì chưa gửi}
let A=null,GUEST=LS('accg')==='1';try{A=JSON.parse(LS('acc')||'null')}catch(e){}
const keep=()=>LS('acc',A?JSON.stringify(A):null);
let ready=false,busy=false,again=false,tm=0,last=0,state='',lastOk=0,gen=0;
const wasDirty=!!(A&&A.d);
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
function use(o){PF=pfMig(Object.assign(PF0(),{m40:0},o));LS('pf23',JSON.stringify(PF));pfMig4(PF);ptMig(PF);plMig(PF);plUse(0);icSync();if(HOMEON){SHT.style.display='none';homeDraw();refundMsg()}}
const chip=()=>{for(const e of document.querySelectorAll('.acst'))e.textContent=stTxt()};
const hm=t=>new Date(t).toLocaleTimeString(_L('en-GB','vi-VN'),{hour:'2-digit',minute:'2-digit'});
const stTxt=()=>state=='off'?_L('Cannot reach the server. Progress is kept on this device and will upload when you are online.','Không gọi được máy chủ. Tiến trình đang lưu tạm trên máy này và sẽ tự gửi lên khi có mạng.'):busy||A&&A.d?_L('Saving to account','Đang lưu lên tài khoản'):lastOk?_L('Saved to account at ','Đã lưu lên tài khoản lúc ')+hm(lastOk):_L('Connecting','Đang kết nối');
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
let dead=false;const orig=pfSave;pfSave=function(){if(dead)return;orig();if(!A)return;A.d=1;keep();plan()};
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
const line=(o,ts)=>{const s=rkName(o.rk||1);return s+', '+(o.w||0)+_L(' wins',' trận thắng')+(ts?_L('. Last played ','. Chơi lần cuối ')+new Date(ts).toLocaleString(_L('en-GB','vi-VN'),{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'')};
function pick(o,ts,take,mine){const x=box(_L('This account was played on another device','Tài khoản vừa chơi ở máy khác'));const c=El('div','cmp');for(const [t,q,w]of[[_L('On the account','Trên tài khoản'),o,ts],[_L('On this device','Trên máy này'),PF,PF.ts]]){const d=El('div','');d.append(El('b','',t));d.append(document.createTextNode(line(q,w)));c.append(d)}x.m.append(El('p','',_L('The two copies differ. Choose which one to keep, the other will be replaced.','Hai nơi có tiến trình khác nhau. Chọn bản muốn giữ, bản kia sẽ bị thay.')),c);x.b(_L('Keep the account copy','Giữ bản trên tài khoản'),()=>{x.x();take()},1);x.b(_L('Keep this device’s copy','Giữ bản trên máy này'),()=>{x.x();mine()})}
async function leave(b){b.disabled=true;b.textContent=_L('Saving','Đang lưu');if(A.d||busy){for(let i=0;i<40&&busy;i++)await new Promise(r=>setTimeout(r,150));if(A.d)await push()}
  if(A.d){b.disabled=false;b.textContent=_L('Switch account','Đổi tài khoản');const x=box(_L('Not saved to the account yet','Chưa lưu được lên tài khoản'));x.m.append(El('p','',_L('You are offline. Switching now loses the recent progress that was not uploaded.','Đang mất kết nối. Đổi tài khoản lúc này sẽ mất phần vừa chơi mà chưa gửi lên.')));x.b(_L('Stay','Ở lại'),()=>x.x(),1);x.b(_L('Switch anyway','Vẫn đổi'),()=>{x.x();out()});return}out()}
function out(){gen++;clearTimeout(tm);tm=0;A=null;ready=false;keep();let g=null;try{g=JSON.parse(LS('pf23_khach')||'null')}catch(e){}LS('pf23_khach',null);LS('pf23',g&&g.v?JSON.stringify(g):null);dead=true;location.href='./?doi'}
const oldProf=profPage;profPage=function(){oldProf();const h=SHT.querySelector('.pf');if(!h)return;const d=El('div','acb'),b=El('b',''),p=El('p','acst');
  if(A){b.textContent=_L('Account: ','Tài khoản: ')+A.n;p.textContent=stTxt();const q=El('button','gh',_L('Switch account','Đổi tài khoản'));q.onclick=()=>{uiSnd('sel');leave(q)};d.append(b,p,q)}
  else{b.textContent=_L('No account','Chưa có tài khoản');p.className='';p.textContent=_L('Your progress lives only in this browser. With an account you can continue on any device.','Tiến trình chỉ nằm trong trình duyệt này. Có tài khoản thì máy nào cũng chơi tiếp được.');const q=El('button','gh',_L('Log in or create an account','Đăng nhập hoặc tạo tài khoản'));q.onclick=()=>{uiSnd('sel');location.href='./?doi'};d.append(b,p,q)}
  h.insertBefore(d,[...h.children].find(e=>e.tagName=='SMALL')||h.querySelector('.cl'))};
window.__acc={get A(){return A},get ready(){return ready},push};
if(A)sync();
})();
