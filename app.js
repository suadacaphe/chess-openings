{
const $=id=>document.getElementById(id), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const key=fen=>fen.split(' ').slice(0,3).join(' ');           // bỏ ô bắt tốt qua đường và số nước
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.500l-5.700 3 1.100-6.300L2.800 9.700l6.400-.9z"/></svg>';
const NAMES={w:'Trắng',b:'Đen'}, STEPS=[0,1,3,7,14,30,60];
const day=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};

// ---------- Dựng bài học và "sách" của từng khai cuộc ----------
const LINES={};
for(const c of COURSES){
  c.book={}; const notes={};
  for(const l of c.lines){
    const g=new Chess(); l.course=c; l.moves=[]; LINES[l.id]=l;
    for(const t of l.pgn.match(/\{[^}]*\}|[^\s{}]+/g)){
      if(t[0]==='{'){const m=l.moves.at(-1);notes[m.k+m.san]=m.note=t.slice(1,-1);continue}
      const fen=g.fen(),k=key(fen),m=g.move(t);
      l.moves.push({san:m.san,from:m.from,to:m.to,color:m.color,fen,k,note:notes[k+m.san]||''});
      (c.book[k]??={})[m.san]??=[]; c.book[k][m.san].push(l.id);
    }
  }
}
// Thứ tự học: xen kẽ Trắng và Đen để sớm dùng được trong ván thật
const first=['it-main','it-two','be-qh5','be-italian','bd-london','wo-scandi','it-nd4','it-h6','be-bc4','bd-qgd'];
const PATH=[...first,...COURSES.filter(c=>!c.opt).flatMap(c=>c.lines.map(l=>l.id)).filter(i=>!first.includes(i))];

// ---------- Tiến độ: localStorage + kho riêng theo tài khoản ----------
let prog={lines:{},news:{},pz:{},star:{}};
const PZ={}; for(const z of PUZZLES)PZ[z.id]=z;
const merge=o=>{if(!o||!o.lines)return;for(const i in o.lines)if(LINES[i]&&!(prog.lines[i]?.t>=o.lines[i].t))prog.lines[i]=o.lines[i];
  for(const i in o.pz||{})if(PZ[i]&&!(prog.pz[i]?.t>=o.pz[i].t))prog.pz[i]=o.pz[i];
  for(const i in o.star||{})if((LINES[i]||PZ[i])&&!(prog.star[i]?.t>=o.star[i].t))prog.star[i]=o.star[i];
  for(const d in o.news||{})prog.news[d]=Math.max(prog.news[d]||0,o.news[d])};
try{merge(JSON.parse(localStorage.getItem('openings-v1')))}catch{}
let ref=null,ready=false,writing=false,again=false;
async function push(){
  if(!ref||!ready)return; if(writing){again=true;return}
  writing=true;
  try{await ref.set({v:1,json:JSON.stringify(prog)});$('sync').textContent='Tiến độ đã lưu vào tài khoản Claude của bạn, dùng chung cho điện thoại và máy tính.'}
  catch{$('sync').textContent='Chưa lưu được vào tài khoản. Tiến độ vẫn còn trên máy này.'}
  writing=false; if(again){again=false;push()}
}
const save=()=>{try{localStorage.setItem('openings-v1',JSON.stringify(prog))}catch{} push()};
(async()=>{try{
  const [db,user]=await Promise.all([window.claude?.use?.('db'),window.claude?.use?.('user')]);
  const id=db&&user&&await user.id(); if(!id)return;
  ref=db.doc('data/users/'+id+'/progress');
  ref.onSnapshot(s=>{
    let old=null; try{old=s.exists?s.data().json:null;merge(JSON.parse(old))}catch{}
    try{localStorage.setItem('openings-v1',JSON.stringify(prog))}catch{}
    if(!s.metadata?.fromCache){const f=!ready;ready=true;
      if(f){if(Object.keys(prog.lines).length&&old!==JSON.stringify(prog))push();else $('sync').textContent='Tiến độ lưu vào tài khoản Claude của bạn, dùng chung cho điện thoại và máy tính.'}}
    lists(); if(!S.touched)load(next()||PATH[0]);
  },()=>{});
}catch{}})();
// Dấu sao "hay gặp": id của bài hoặc của câu phạt lỗi. Mục có sao được ôn trước, cách nhau tối đa 7 ngày.
const starred=id=>!!prog.star[id]?.on, gap=(id,b)=>starred(id)?Math.min(7,STEPS[b]):STEPS[b];
function toggleStar(id){
  prog.star[id]={on:!starred(id),t:Date.now()};
  const p=prog.lines[id]||prog.pz[id];if(starred(id)&&p&&p.due>day(7)){p.due=day(7);p.t=Date.now()}
  save();lists();draw();
}
const P=id=>prog.lines[id], due=id=>P(id)&&P(id).due<=day();
const dues=()=>Object.keys(LINES).filter(due).sort((a,b)=>starred(b)-starred(a)||(P(a).due<P(b).due?-1:1));
const next=()=>dues().find(i=>i!==S.line?.id)||dues()[0]||PATH.find(i=>!P(i)&&i!==S.line?.id)||PATH.find(i=>!P(i));
// Câu "Phạt lỗi": chỉ mở khi đã thuộc bài liên quan. Ưu tiên câu đến hạn, rồi câu mới, rồi câu lâu chưa gặp.
let withEasy=false;try{withEasy=localStorage.getItem('openings-easy')==='1'}catch{}
const ORDER=[...PUZZLES].sort((a,b)=>b.id.startsWith('h-')-a.id.startsWith('h-'));  // câu nhiều nước trước
// Chỉ lấy câu của khai cuộc đang học; trong đó ưu tiên đúng bài đang mở
const opened=()=>{const l=S.line;return ORDER.filter(z=>P(z.need)&&(withEasy||!z.easy)&&LINES[z.need].course===l.course).sort((a,b)=>starred(b.id)-starred(a.id)||(b.need===l.id)-(a.need===l.id))};
const pzTodo=()=>[...opened().filter(z=>prog.pz[z.id]?.due<=day()),...opened().filter(z=>!prog.pz[z.id])];
const pzNext=()=>{const not=z=>z!==S.pz,old=opened().sort((a,b)=>(prog.pz[a.id]?.t||0)-(prog.pz[b.id]?.t||0));return pzTodo().find(not)||old.find(not)||old[0]};
function pzRecord(z,clean){
  const o=prog.pz[z.id],n={...(o||{b:0}),t:Date.now()};
  if(clean){if(!o||o.due<=day()){n.b=Math.min(6,n.b+1);n.due=day(gap(z.id,n.b))}}else{n.b=Math.max(1,n.b-2);n.due=day(1)}
  prog.pz[z.id]=n;save();lists();
}
function record(l,clean){
  const o=P(l.id),n={...(o||{b:0}),t:Date.now()};
  if(clean){ if(!o){prog.news[day()]=(prog.news[day()]||0)+1} if(!o||due(l.id)){n.b=Math.min(6,n.b+1);n.due=day(gap(l.id,n.b))} }
  else if(o){n.b=Math.max(1,n.b-2);n.due=day(1)} else return;
  prog.lines[l.id]=n; save(); lists();
}

// ---------- Máy cờ ----------
const E={w:null,q:Promise.resolve(),
  run(fen,depth=10,multi=1,ms=700){
    const job=()=>new Promise(res=>{
      if(new Chess(fen).game_over())return res(null);
      let to,out=[];
      const end=v=>{clearTimeout(to);if(v===null){try{this.w.terminate()}catch{}this.w=null}res(v)};
      try{ if(!this.w){this.w=new Worker('stockfish.js');this.w.postMessage('setoption name Contempt value 0')} }catch{return res(null)}
      to=setTimeout(()=>end(null),20000);
      this.w.onerror=()=>end(null);
      this.w.onmessage=e=>{const l=String(e.data);
        const m=l.match(/multipv (\d+).*score (cp|mate) (-?\d+).* pv (.+)/)
        if(m&&!/bound/.test(l))out[m[1]-1]={s:m[2]==='cp'?+m[3]:(+m[3]>0?10000-m[3]:-10000-m[3]),mate:m[2]==='mate',pv:m[4].trim().split(' ')};
        if(l.startsWith('bestmove'))end(out.filter(Boolean).length?out.filter(Boolean):null)};
      this.w.postMessage('setoption name MultiPV value '+multi);
      this.w.postMessage('position fen '+fen);
      this.w.postMessage(`go depth ${depth} movetime ${ms}`);
    });
    return this.q=this.q.then(job,job);
  }};
const uci=u=>({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]||'q'});
const sanOf=(fen,u)=>new Chess(fen).move(uci(u))?.san||'';

// ---------- Trạng thái ----------
const S={mode:'learn',line:null,side:'w',g:new Chess(),ply:0,errs:0,tries:0,sel:null,hint:null,arrow:null,bad:null,msg:'',tok:0,free:false,best:null,busy:false,done:false,cur:null,touched:false};
let timer; const later=(f,ms)=>{clearTimeout(timer);timer=setTimeout(f,ms)};
const reset=()=>{clearTimeout(timer);S.tok++;Object.assign(S,{sel:null,hint:null,arrow:null,bad:null,busy:false,done:false,msg:''})};
function load(id,mode){
  S.line=LINES[id];S.side=S.line.course.side; if(!mode)mode=P(id)?'test':'learn'; start(mode);
}
function start(mode){reset();S.side=S.line.course.side;S.custom=S.pause=false;S.mode=mode;if(mode==='pun'){pun();return}S.g=new Chess();S.ply=0;S.errs=0;S.tries=0;S.free=false;S.best=null;lists();mode==='play'?turn():step()}
const mine=()=>S.g.turn()===S.side&&!S.busy&&!S.done&&!S.g.game_over();

// Học và Kiểm tra: đi theo bài
function step(){
  const l=S.line,m=l.moves[S.ply]; S.sel=S.hint=S.arrow=null; S.tries=0;
  if(!m){finish();return}
  const prev=l.moves[S.ply-1], them=prev&&prev.color!==S.side?`<p class="them">Đối phương đi <strong>${prev.san}</strong>. ${prev.note}</p>`:'';
  if(m.color!==S.side){
    S.msg=prev&&prev.color===S.side?`<b class="mv">${prev.san}</b><p>${prev.note}</p>`:'<p>Đối phương đi trước.</p>'; draw();
    later(()=>{S.g.move(m.san);S.ply++;step()},S.mode==='learn'&&prev?900:550);return}
  if(S.mode==='learn'){S.arrow=m;S.msg=them+`<b class="mv">${m.san}</b><p>${m.note}</p>`}
  else S.msg=them.replace(/<\/strong>.*/,'</strong>.</p>')+'<p>Đến lượt bạn. Nước trong bài là gì?</p>';
  draw();
}
function finish(){
  S.done=true; const l=S.line;
  if(S.mode==='learn')S.msg=`<b class="mv">Đã học xong</b><p>${l.plan}</p><p>Giờ thử tự đi lại, không có mũi tên.</p>`;
  else{
    const clean=!S.errs; record(l,clean);
    S.msg=clean?`<b class="mv">Đúng hết</b><p>${l.plan}</p><p class="them">Ôn lại vào ${P(l.id).due.split('-').reverse().slice(0,2).join('/')}.</p>`
      :`<b class="mv">Còn ${S.errs} chỗ chưa nhớ</b><p>Đi lại một lần nữa ngay lúc này sẽ nhớ lâu hơn. Cần đúng hết mới tính là thuộc.</p>`;
  }
  draw();
}
async function lessonMove(from,to){
  const m=S.line.moves[S.ply], r=S.g.move({from,to,promotion:'q'}); if(!r)return false;
  if(r.san===m.san){S.ply++;S.bad=null;step();return true}
  const after=S.g.fen();S.g.undo();S.tries++;if(S.mode==='test'&&S.tries===1)S.errs++;
  S.bad=[from,to];S.sel=null;
  const show=S.tries>1||S.mode==='learn'; if(show)S.arrow=m;
  const base=`<p class="bad">${r.san} không phải nước trong bài.</p>`;
  const tail=show?`<b class="mv">${m.san}</b><p>${m.note}</p>`:'<p>Thử lại nhé.</p>';
  S.msg=base+tail; draw();
  const tok=++S.tok, g=new Chess(m.fen);g.move(m.san);
  const a=await E.run(after,10), b=await E.run(g.fen(),10);
  if(tok!==S.tok||!a||!b)return true;
  const loss=a[0].s-b[0].s, rep=sanOf(after,a[0].pv[0]);
  S.msg=base+(a[0].mate&&a[0].s>0?`<p>Nguy hiểm: đối phương đáp ${rep} và có đường chiếu hết.</p>`:loss>=70?`<p>Nước này kém đi khoảng ${(loss/100).toFixed(1).replace('.',',')} tốt. Đối phương sẽ đáp ${rep}.</p>`:'<p>Nước này vẫn chơi được, chỉ là khác bài đang học.</p>')+tail; draw();
  return true;
}
function hint(){
  const m=S.line.moves[S.ply]; if(!m||!mine())return; if(!S.errs||!S.tries)S.errs++; S.tries++;
  if(S.hint){S.arrow=m;S.msg=`<b class="mv">${m.san}</b><p>${m.note}</p>`}else{S.hint=m.from;S.msg='<p>Quân cần đi đang được khoanh. Bấm gợi ý lần nữa để xem nước đi.</p>'} draw();
}

// Phạt lỗi: đối phương đi một nước lạ trong thế cờ đã học
function pun(z=pzNext()){
  S.pz=z;S.st=0;S.errs=S.tries=0;S.g=new Chess();
  if(!z){S.done=true;S.msg=`<b class="mv">Chưa có câu nào</b><p>${none()?`Bạn chưa thuộc bài nào của ${S.line.course.name}. Thuộc một bài là mở được câu phạt lỗi của khai cuộc này.`:'Những bài bạn đã thuộc ở khai cuộc này chỉ có câu dễ. Chọn "Thêm câu dễ", hoặc học thêm một bài nữa.'}</p>`;draw();return}
  const l=LINES[z.need];S.line=l;S.side=l.course.side;l.moves.slice(0,z.n).forEach(m=>S.g.move(m.san));
  S.busy=true;S.msg=`<p class="them">Từ bài đã học: ${l.name}</p><p>Đối phương sắp đi một nước lạ...</p>`;draw();
  let i=0; const go=()=>{S.g.move(z.pre[i++]);if(i<z.pre.length){draw();later(go,900);return}
    S.busy=false;S.best=E.run(S.g.fen(),12);
    S.msg=`<p>Đối phương đi <b class="mv">${z.bad}</b></p><p>Nước này không có trong bài. Bạn đáp thế nào? Có thể nó sai và phạt được, cũng có thể nó bình thường.</p>`;draw()};
  later(go,1100);
}
function punDone(z,san,extra=''){
  S.done=true;S.arrow=null;pzRecord(z,!S.errs);
  S.msg=`<b class="mv">${san}</b>${extra}<p>${z.why}</p>`;draw();
}
async function punMove(from,to){
  const z=S.pz,before=S.g.fen(),r=S.g.move({from,to,promotion:'q'});if(!r)return false;
  S.sel=S.bad=S.arrow=null;const ans=z.seq[S.st];
  if(r.san===ans){
    const rep=z.seq[S.st+1]; if(!rep){punDone(z,r.san,'<p>Đúng rồi.</p>');return true}
    S.busy=true;S.st+=2;S.tries=0;S.msg=`<b class="mv">${r.san}</b><p>Đúng. Nhưng chưa xong, xem đối phương đáp gì.</p>`;draw();
    later(()=>{S.g.move(rep);S.busy=false;S.best=E.run(S.g.fen(),12);S.msg=`<p>Đối phương đáp <b class="mv">${rep}</b></p><p>Tính tiếp: nước của bạn là gì?</p>`;draw()},1000);return true}
  S.busy=true;S.msg='<p>Đang xem nước của bạn...</p>';draw();const tok=++S.tok,after=S.g.fen();
  const [x,y]=[await S.best,await E.run(after,12)];if(tok!==S.tok)return true;
  S.busy=false;
  const mate=S.g.in_checkmate(),loss=x&&y?Math.min(1000,x[0].s)+Math.min(1000,y[0].s):null;
  if(mate||(loss!==null&&loss<60)){punDone(z,r.san,ans?`<p>Cũng tốt. Cách mẫu là <strong>${z.seq.slice(S.st).join(' ')}</strong>.</p>`:'<p>Đúng rồi, một nước tốt.</p>');return true}
  if(loss===null&&!ans){punDone(z,r.san,'<p>Máy cờ không chạy được nên chưa chấm nước này.</p>');return true}
  S.g.undo();S.errs++;S.tries++;S.bad=[from,to];
  const best=ans||(x?sanOf(before,x[0].pv[0]):'');
  if(S.tries>1&&best){const g=new Chess(before);S.arrow=g.move(best)}
  S.msg=`<p class="bad">${r.san} chưa phải nước tốt.</p>`+(y&&loss>=150?`<p>Đối phương có thể đáp ${sanOf(after,y[0].pv[0])}.</p>`:ans?'<p>Bạn đang bỏ lỡ một cơ hội lớn hơn.</p>':'')+(S.arrow?`<p>Hãy thử <strong>${best}</strong> theo mũi tên.</p>`:`<p>${z.hint}</p>`);
  draw();return true;
}

// Đấu máy: chỉ theo những bài đã thuộc, rồi tới Stockfish
const known=(c,k)=>{const o={};for(const m in c.book[k]||{}){const ids=c.book[k][m].filter(P);if(ids.length)o[m]=ids}return Object.keys(o).length?o:null};
const book=()=>S.free?null:known(S.line.course,key(S.g.fen()));
const none=()=>!S.line.course.lines.some(l=>P(l.id));
function turn(){
  S.sel=null;S.arrow=null;S.bad=null;S.busy=false;
  if(S.g.game_over()){S.done=true;S.msg=`<b class="mv">${S.g.in_checkmate()?(S.g.turn()===S.side?'Bạn bị chiếu hết':'Bạn thắng, chiếu hết'):'Ván hòa'}</b>`;draw();return}
  if(S.g.turn()!==S.side){reply();return}
  const last=S.g.history().at(-1),b=book(); S.best=null;
  S.msg=(last?`<p>Đối phương đi <strong>${last}</strong>.</p>`:'')+(b?'<p>Thế này bạn đã học. Bạn nhớ nước tiếp theo chứ?</p>':!S.free&&none()?'<p>Bạn chưa thuộc bài nào của khai cuộc này, nên app sẽ không nhắc sách. Cứ ra quân, chiếm trung tâm và nhập thành.</p>':'<p>Đã hết phần bạn đã học. Tìm nước tốt nhất: có quân nào bị đánh không, còn quân nào chưa ra không?</p>');
  if(!b)S.best=E.run(S.g.fen(),10);
  draw();
}
async function reply(){
  S.busy=true; const b=book()||(!S.free&&none()?S.line.course.book[key(S.g.fen())]:null), tok=S.tok;
  if(b){const ms=Object.keys(b),pool=ms.flatMap(m=>b[m].map(()=>m));S.msg='<p>Đối phương đang nghĩ...</p>';draw();
    later(()=>{S.g.move(pool[Math.random()*pool.length|0]);turn()},600);return}
  S.msg='<p>Máy đang nghĩ...</p>';draw();
  const lv=$('lvl')?.value||level, r=await E.run(S.g.fen(),lv==='hard'?13:7,lv==='hard'?1:5,1200);
  if(tok!==S.tok)return;
  let u; if(r){const room={easy:140,mid:50,hard:0}[lv];const ok=r.filter(x=>r[0].s-x.s<=room);const p=lv==='easy'&&Math.random()<.2?r:ok;u=p[Math.random()*p.length|0].pv[0]}
  if(u)S.g.move(uci(u)); else{const a=S.g.moves();S.g.move(a[Math.random()*a.length|0])}
  turn();
}
let level='easy';
async function playMove(from,to){
  const b=book(),before=S.g.fen(),r=S.g.move({from,to,promotion:'q'}); if(!r)return false;
  S.sel=null;S.busy=true;const tok=++S.tok;
  if(b&&!b[r.san]){S.bad=[from,to];S.pause=true;S.msg=`<p class="bad">${r.san} khác bài đã học.</p><p>Nước trong sách: <strong>${Object.keys(b).join(' hoặc ')}</strong>.</p>`;draw();return true}
  if(b||S.g.game_over()){turn();return true}
  S.msg='<p>Đang xem nước của bạn...</p>';draw();
  const [x,y]=[await S.best,await E.run(S.g.fen(),10)]; if(tok!==S.tok)return true;
  if(x&&y){const loss=x[0].s+y[0].s;
    if(loss>=150&&-y[0].s<600){S.bad=[from,to];S.pause=true;
      S.msg=`<p class="bad">Khoan đã, ${r.san} mất khoảng ${loss>2000?'cả ván':(loss/100).toFixed(1).replace('.',',')+' tốt'}.</p><p>Đối phương có thể đáp ${sanOf(S.g.fen(),y[0].pv[0])}. Nước tốt hơn: <strong>${sanOf(before,x[0].pv[0])}</strong>.</p>`;draw();return true}}
  turn();return true;
}
function undo(){S.tok++;clearTimeout(timer);S.done=S.pause=false;S.g.undo();if(S.g.turn()!==S.side)S.g.undo();S.free=!!S.custom;turn()}
const tryMove=(a,b)=>{S.touched=true;return S.mode==='pun'?punMove(a,b):S.mode==='play'?playMove(a,b):lessonMove(a,b)};

// ---------- Vẽ bàn cờ ----------
const B=$('board'), els=new Map(); let drag=null;
const xy=s=>{let x=s.charCodeAt(0)-97,y=8-s[1];return S.side==='b'?[7-x,7-y]:[x,y]};
const sqAt=(x,y)=>{if(S.side==='b'){x=7-x;y=7-y}return x<0||y<0||x>7||y>7?null:'abcdefgh'[x]+(8-y)};
const place=(e,s)=>{const [x,y]=xy(s);e.style.transform=`translate(${x*100}%,${y*100}%)`};
let flipped=null;
function board(){
  const now={}; S.g.board().forEach((r,y)=>r.forEach((p,x)=>{if(p)now['abcdefgh'[x]+(8-y)]=p.color+p.type}));
  const spare=[]; for(const [s,e] of els)if(now[s]!==e.dataset.p){spare.push(e);els.delete(s)}
  for(const s in now)if(!els.has(s)){
    let i=spare.findIndex(e=>e.dataset.p===now[s]),e;
    if(i>=0)e=spare.splice(i,1)[0];
    else{e=document.createElement('div');e.className='p';e.dataset.p=now[s];e.innerHTML=`<svg viewBox="0 0 45 45">${PIECES[now[s]]}</svg>`;B.append(e)}
    els.set(s,e)}
  spare.forEach(e=>e.remove()); for(const [s,e] of els)place(e,s);
  B.querySelectorAll('.m').forEach(e=>e.remove());
  const mark=(s,c)=>{const e=document.createElement('div');e.className='m '+c;const [x,y]=xy(s);e.style.left=x*12.5+'%';e.style.top=y*12.5+'%';B.prepend(e)};
  const h=S.g.history({verbose:true}).at(-1);
  if(S.sel){for(const m of S.g.moves({square:S.sel,verbose:true}))mark(m.to,m.captured?'cap':'dot');mark(S.sel,'sel')}
  if(S.hint)mark(S.hint,'hint'); if(S.cur&&document.activeElement===B)mark(S.cur,'cur');
  if(S.bad)S.bad.forEach(s=>mark(s,'err')); else if(h){mark(h.from,'last');mark(h.to,'last')}
  if(flipped!==S.side){flipped=S.side;B.querySelectorAll('.c').forEach(e=>e.remove());
    for(let i=0;i<8;i++)for(const f of [0,1]){const e=document.createElement('span'),s=f?sqAt(i,7):sqAt(0,i);e.className='c';e.textContent=f?s[0]:s[1];
      e.style.cssText=f?`right:${(7-i)*12.5+.7}%;bottom:.7%`:`left:.7%;top:${i*12.5+.7}%`; e.style.color=(f?i+7:i)%2?'#e9f2ea':'#1f5f62';B.prepend(e)}}
  $('arrow')?.remove();
  if(S.arrow){const [a,b]=xy(S.arrow.from),[c,d]=xy(S.arrow.to),L=Math.hypot(c-a,d-b),ux=(c-a)/L,uy=(d-b)/L,X=c+.5-ux*.12,Y=d+.5-uy*.12,q=.42;
    B.insertAdjacentHTML('beforeend',`<svg id="arrow" viewBox="0 0 8 8"><g opacity=".85"><path d="M${a+.5+ux*.3} ${b+.5+uy*.3}L${X-ux*q} ${Y-uy*q}" stroke="#ff6b47" stroke-width=".17"/><path fill="#ff6b47" d="M${X} ${Y}L${X-ux*q-uy*.24} ${Y-uy*q+ux*.24}L${X-ux*q+uy*.24} ${Y-uy*q-ux*.24}z"/></g></svg>`)}
}
const own=s=>{const p=s&&S.g.get(s);return p&&p.color===S.side};
const evSq=e=>{const r=B.getBoundingClientRect();return sqAt(Math.floor((e.clientX-r.left)/r.width*8),Math.floor((e.clientY-r.top)/r.height*8))};
function pick(s){ if(!mine())return; if(S.sel&&s!==S.sel&&!own(s)){const a=S.sel;S.sel=null;if(!tryMove(a,s))board();else return} else S.sel=own(s)&&S.sel!==s?s:null; board()}
B.addEventListener('pointerdown',e=>{ if(e.button)return; const s=evSq(e); S.cur=null; if(!mine()||!s)return;
  if(own(s)){drag={s,was:S.sel===s,x:e.clientX,y:e.clientY,el:els.get(s),moved:false};S.sel=s;S.bad=null;board();try{B.setPointerCapture(e.pointerId)}catch{}} else pick(s)});
B.addEventListener('pointermove',e=>{ if(!drag)return; const dx=e.clientX-drag.x,dy=e.clientY-drag.y; if(!drag.moved&&Math.hypot(dx,dy)<6)return;
  drag.moved=true;drag.el.classList.add('drag');const r=B.getBoundingClientRect(),w=r.width/8;drag.el.style.transform=`translate(${e.clientX-r.left-w/2}px,${e.clientY-r.top-w/2}px)`});
const drop=(e,ok)=>{ if(!drag)return; const d=drag;drag=null;d.el.classList.remove('drag');
  if(!d.moved){if(d.was)S.sel=null;board();return} const t=ok&&evSq(e); S.sel=null;
  if(t&&t!==d.s&&mine()&&S.g.moves({square:d.s,verbose:true}).some(m=>m.to===t))tryMove(d.s,t); board()};
B.addEventListener('pointerup',e=>drop(e,true));B.addEventListener('pointercancel',e=>drop(e,false));
B.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(d){const [x,y]=S.cur?xy(S.cur):[4,6];S.cur=sqAt(x+d[0],y+d[1])||S.cur;board();e.preventDefault()}
  else if((e.key==='Enter'||e.key===' ')&&S.cur){pick(S.cur);e.preventDefault()}});

// ---------- Bảng bên phải ----------
const btn=(a,t,go,dis)=>`<button data-a="${a}"${go?' class="go"':''}${dis?' disabled':''}>${t}</button>`;
function draw(){
  board(); const l=S.line,c=l.course;
  $('cname').textContent=`${c.name}, bạn cầm ${NAMES[S.side]}`; $('lname').textContent=S.mode==='pun'?'Phạt lỗi đối thủ':S.mode==='play'?(S.custom?'Chơi tiếp từ thế cờ này':'Đấu tập với máy'):l.name;
  const sid=S.mode==='pun'?S.pz?.id:S.mode==='play'?null:l.id;$('star').hidden=!sid;if(sid){$('star').dataset.star=sid;$('star').setAttribute('aria-pressed',starred(sid));$('star').setAttribute('aria-label','Đánh dấu hay gặp')}
  $('modes').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.mode));
  $('say').innerHTML=S.msg;
  $('acts').innerHTML=(S.drill&&S.done&&S.mode!=='learn'?btn('drill',dq.length?`Mục có sao tiếp theo (còn ${dq.length})`:'Hết lượt, luyện lại',1):'')+(S.pause?btn('undo','Đi lại',1)+btn('keep','Cứ chơi tiếp')
   :S.mode==='pun'?(!S.pz?btn('learn','Học bài này',1):S.done?btn('pun','Câu tiếp theo',1)+btn('from','Chơi tiếp với máy')+btn('redo','Làm lại'):btn('tip','Gợi ý')+btn('pun','Câu khác'))+`<select id="pzl" aria-label="Độ khó"><option value="">Vừa sức</option><option value="1">Thêm câu dễ</option></select>`
   :S.mode==='play'?btn('undo','Đi lại',0,S.g.history().length<2)+btn('again','Ván mới',S.done)+`<select id="lvl" aria-label="Sức cờ của máy"><option value="easy">Máy dễ</option><option value="mid">Máy vừa</option><option value="hard">Máy khó</option></select>`
   :S.done?(S.mode==='learn'?btn('test','Tự đi lại',1)+btn('again','Học lại'):S.errs?btn('again','Đi lại lần nữa',1)+btn('learn','Xem lại bài'):(pzTodo().some(z=>z.need===l.id)?btn('punl','Luyện phạt lỗi',1)+btn('next','Bài tiếp theo'):btn('next','Bài tiếp theo',1))+btn('go','Chơi tiếp với máy')+btn('again','Đi lại'))
   :S.mode==='learn'?btn('back','Lùi',0,S.ply<2)+btn('test','Bỏ qua, kiểm tra luôn'):btn('hint','Gợi ý')+btn('again','Từ đầu'));
  if($('lvl'))$('lvl').value=level; if($('pzl'))$('pzl').value=withEasy?'1':'';
  const show=S.mode==='learn'?l.moves.map(m=>m.san):S.g.history(),n=S.g.history().length;
  $('moves').innerHTML=show.map((m,i)=>(i%2?'':`<span>${i/2+1}.</span>`)+`<button data-i="${i}"${S.mode==='learn'?'':' disabled style="opacity:1"'}${i===n-1?' aria-current="true"':''}>${m}</button>`).join('');
  if(S.mode!=='learn')$('moves').scrollTop=1e4;
}
function jump(n){S.touched=true;reset();S.g=new Chess();S.line.moves.slice(0,n).forEach(m=>S.g.move(m.san));S.ply=n;step()}
$('moves').onclick=e=>{const i=e.target.dataset?.i;if(i!=null&&S.mode==='learn')jump(+i+1)};
$('modes').onclick=e=>{const m=e.target.dataset?.m;if(m){S.touched=true;S.drill=S.drill&&(m==='learn'||m==='test');S.pause=S.custom=false;start(m)}};
$('acts').addEventListener('change',e=>{if(e.target.id==='lvl')level=e.target.value;if(e.target.id==='pzl'){withEasy=!!e.target.value;try{localStorage.setItem('openings-easy',withEasy?'1':'')}catch{}start('pun')}});
const top_=()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
// Luyện liền các mục có sao: mục lâu chưa luyện nhất ra trước
let dq=[]; const allStars=()=>Object.keys(prog.star).filter(i=>starred(i)&&(LINES[i]||PZ[i]));
function drill(){
  if(!dq.length)dq=allStars().sort((a,b)=>((prog.lines[a]||prog.pz[a])?.t||0)-((prog.lines[b]||prog.pz[b])?.t||0));
  let id=dq.shift();while(id&&!starred(id))id=dq.shift();if(!id){S.drill=false;draw();return}
  openStar(id);S.drill=true;draw();
}
function openStar(id){
  if(LINES[id])open_(id);
  else{S.touched=true;S.drill=S.pause=S.custom=false;reset();S.line=LINES[PZ[id].need];S.mode='pun';pun(PZ[id]);lists();top_()}
}
const open_=(id,m)=>{S.touched=true;S.drill=false;S.pause=S.custom=false;load(id,m);top_()};
const A={undo,drill,pun(){start('pun')},punl(){const z=pzTodo().find(z=>z.need===S.line.id);reset();S.mode='pun';pun(z)},redo(){const z=S.pz;reset();pun(z)},
  tip(){if(!mine())return;if(!S.errs)S.errs++;S.msg=`<p>Đối phương đi <b class="mv">${S.g.history().at(-1)}</b></p><p>${S.pz.hint}</p>`;draw()},
  from(){reset();S.mode='play';S.free=S.custom=true;turn()},keep(){S.pause=false;S.free=true;turn()},again(){S.pause=S.custom=false;start(S.mode)},test(){start('test')},learn(){start('learn')},hint,
  next(){open_(next()||PATH[0])},go(){reset();S.mode='play';S.free=true;turn()},back(){const me=S.line.moves.slice(0,S.ply).findLastIndex(m=>m.color===S.side);jump(Math.max(0,me))}};
$('acts').onclick=e=>{const a=e.target.dataset?.a;if(a){S.touched=true;A[a]()}};
$('next').onclick=()=>A.next();
$('star').innerHTML=STAR;$('star').onclick=()=>toggleStar($('star').dataset.star);

// ---------- Lộ trình ----------
const starBtn=(id,name)=>`<button class="star" data-star="${id}" aria-pressed="${starred(id)}" aria-label="Đánh dấu hay gặp: ${name}">${STAR}</button>`;
const status=(id,p)=>{const b=p?Math.min(5,p.b):0;return `<span class="st"><span class="bar">${[1,2,3,4,5].map(i=>`<i${i<=b?' class="on"':''}></i>`).join('')}</span>${!p?(LINES[id]?'Chưa học':'Chưa làm'):p.due<=day()?'Cần ôn':b===5?'Thành thạo':LINES[id]?'Đã thuộc':'Đã làm'}</span>`};
function starList(){
  const ids=allStars(),row=(id,name,sub,p)=>`<div class="li">${starBtn(id,name)}<button data-go="${id}"><span>${name}<small>${sub}</small></span>${status(id,p)}</button></div>`;
  $('stars').innerHTML=ids.length?`<button class="go" data-drill="1">Luyện ${ids.length} mục có sao</button><div class="lines">`
    +ids.filter(i=>LINES[i]).map(i=>row(i,LINES[i].name,LINES[i].course.name,P(i))).join('')
    +ids.filter(i=>PZ[i]).map(i=>row(i,`Phạt lỗi: ${NAMES[LINES[PZ[i].need].course.side==='w'?'b':'w']} đi ${PZ[i].bad}`,`${LINES[PZ[i].need].course.name}, ${LINES[PZ[i].need].name}`,prog.pz[i])).join('')+'</div>'
    :'<p class="sub">Chưa có mục nào. Ngôi sao nằm cạnh tên bài, ở ngay dưới bàn cờ và trong lộ trình bên dưới.</p>';
}
$('stars').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.star)toggleStar(b.dataset.star);else if(b.dataset.drill){dq=[];drill()}else openStar(b.dataset.go)};
function lists(){
  const keep=document.activeElement?.closest?.('#courses')&&document.activeElement.dataset.star; starList();
  const d=dues().length,n=Math.max(0,Math.min(2-(prog.news[day()]||0),PATH.filter(i=>!P(i)).length));
  const f=S.line?Math.min(5,pzTodo().length):0;
  $('today').textContent=d||n||f?'Hôm nay: '+[d&&d+' bài ôn',n&&n+' bài mới',f&&f+' câu phạt lỗi'].filter(Boolean).join(', '):'Hôm nay đã đủ. Học thêm cũng được.';
  $('courses').innerHTML=COURSES.map(c=>`<div class="course"><div><div><h3>${c.name}${c.opt?' (tùy chọn)':''}</h3><p>${c.about}</p></div><button data-play="${c.id}">Đấu tập khai cuộc này</button></div><div class="lines">${c.lines.map(l=>`<div class="li">${starBtn(l.id,l.name)}<button data-l="${l.id}"${S.line===l?' aria-current="true"':''}><span>${l.name}</span>${status(l.id,P(l.id))}</button></div>`).join('')}</div></div>`).join('');
  if(keep)document.querySelector(`#courses [data-star="${keep}"]`)?.focus();
}
$('courses').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.star)toggleStar(b.dataset.star);else if(b.dataset.l)open_(b.dataset.l);else open_(COURSES.find(c=>c.id===b.dataset.play).lines[0].id,'play')};

// ---------- Soi ván ----------
function parse(t){
  t=t.replace(/^\s*\[[^\]]*\]\s*$/gm,' ').replace(/\{[^}]*\}/g,' ').replace(/;.*$/gm,' ');
  while(/\([^()]*\)/.test(t))t=t.replace(/\([^()]*\)/g,' ');
  const g=new Chess();
  for(let m of t.replace(/\$\d+/g,' ').replace(/\d+\.(\.\.)?/g,' ').split(/\s+/)){m=m.replace(/[!?]+$/,'');if(!m)continue;if(/^(1-0|0-1|1\/2-1\/2|\*)$/.test(m))break;if(!g.move(m.replace(/0/g,'O'),{sloppy:true})&&!g.move(m,{sloppy:true}))return{g,err:m}}
  return{g};
}
let scan=0;
$('scan').onclick=async()=>{
  const my=++scan,R=$('rep'),side=$('who-b').checked?'b':'w',{g,err}=parse($('pgn').value),H=g.history();
  if(H.length<2){R.innerHTML=`<p>${err?'Không đọc được nước "'+esc(err)+'". Hãy dán nguyên phần PGN.':'Chưa có nước cờ nào. Hãy dán PGN của ván vào ô bên cạnh.'}</p>`;return}
  const x=new Chess(),fens=[x.fen()];H.forEach(m=>{x.move(m);fens.push(x.fen())});
  const cs=COURSES.filter(c=>c.side===side),no=i=>`nước ${(i>>1)+1}`;
  let out='',found=false;
  for(let i=0;i<H.length;i++){const ks=cs.filter(c=>c.book[key(fens[i])]);
    const known={};ks.forEach(c=>{const b=c.book[key(fens[i])];for(const m in b)(known[m]??=[]).push(...b[m])});
    if(!ks.length||known[H[i]])continue;
    const me=(i%2?'b':'w')===side; found=true;
    if(me){const ids=Object.values(known).flat(),mine_=ids.find(P),id=mine_||ids[0];out=!mine_?`<div class="stack2"><h3>Tới ${no(i)} là phần bạn chưa học</h3><p>Bạn đi <strong>${H[i]}</strong>. Không sao, sau này bạn sẽ học <strong>${Object.keys(known).join(' hoặc ')}</strong> ở đây.</p><div class="row"><button data-open="${id}">Xem trước bài "${LINES[id].name}"</button></div></div>`:`<div class="stack2"><h3>Rời khai cuộc ở ${no(i)}</h3><p>Bạn đi <strong>${H[i]}</strong>. Trong bài học là <strong>${Object.keys(known).join(' hoặc ')}</strong>.</p><div class="row"><button data-open="${id}">Học bài "${LINES[id].name}"</button></div></div>`}
    else out=`<div class="stack2"><h3>Bạn đúng bài tới hết phần đã có</h3><p>Đối thủ đi khác sách trước, ở ${no(i)}: <strong>${H[i]}</strong>. Từ đây hãy giữ nguyên tắc: ra quân, nhập thành, không để quân bị bắt.</p></div>`;
    break}
  if(!found)out='<div class="stack2"><h3>Bạn theo đúng khai cuộc</h3><p>Không có nước nào lệch với các bài trong sổ.</p></div>';
  if(err)out+=`<p class="sub">Dừng đọc ở "${esc(err)}".</p>`;
  R.innerHTML=out+'<p id="prg">Máy cờ đang xem 15 nước đầu...</p>';
  const idx=H.map((_,i)=>i).filter(i=>(i%2?'b':'w')===side).slice(0,15);let worst=null,ok=0;
  for(const [n,i] of idx.entries()){
    const a=await E.run(fens[i],10,1,400),b=await E.run(fens[i+1],10,1,400); if(my!==scan)return;
    if($('prg'))$('prg').textContent=`Máy cờ đang xem ${n+1}/${idx.length} nước...`;
    if(!a||!b)continue; ok++; const loss=Math.min(1000,a[0].s)-Math.max(-1000,Math.min(1000,-b[0].s)); if(!worst||loss>worst.loss)worst={i,loss,best:sanOf(fens[i],a[0].pv[0]),rep:sanOf(fens[i+1],b[0].pv[0])}}
  R.innerHTML=out+(!ok?'<p>Máy cờ không chạy được trên trình duyệt này, nên chỉ có phần so khai cuộc.</p>':worst.loss<100?'<div class="stack2"><h3>Đầu ván không có sai lầm lớn</h3><p>15 nước đầu của bạn đều chấp nhận được.</p></div>'
    :`<div class="stack2"><h3>Sai lầm lớn nhất: ${no(worst.i)}, ${H[worst.i]}</h3><p>Mất khoảng ${(worst.loss/100).toFixed(1).replace('.',',')} tốt. Đối thủ có thể đáp <strong>${worst.rep}</strong>. Nên đi <strong>${worst.best}</strong>.</p><div class="row"><button data-pos="${worst.i}">Chơi lại từ thế này</button></div></div>`);
  R.onclick=e=>{const d=e.target.dataset||{};if(d.open)open_(d.open,'learn');
    if(d.pos){reset();S.touched=true;S.pause=false;S.custom=true;S.line=cs[0].lines[0];S.side=side;S.mode='play';S.free=true;S.g=new Chess();H.slice(0,+d.pos).forEach(m=>S.g.move(m));turn();top_()}};
  };
$('rep').addEventListener('click',e=>{if(e.target.dataset?.open)open_(e.target.dataset.open,'learn')});

// ---------- Sao lưu và cài đặt ----------
$('exp').onclick=async()=>{
  if(!Object.keys(prog.lines).length&&!allStars().length){$('bmsg').textContent='Chưa có bài nào thuộc để sao lưu.';return}
  $('code').value=JSON.stringify(prog);$('code').select();
  try{await navigator.clipboard.writeText($('code').value);$('bmsg').textContent='Đã chép mã. Dán vào app ở máy mới.'}
  catch{$('bmsg').textContent='Mã đã hiện trong ô. Hãy chép toàn bộ.'}
};
$('imp').onclick=()=>{
  try{
    const o=JSON.parse($('code').value),L={},Q={},good=p=>p&&Number.isFinite(p.t)&&p.b>=1&&p.b<=6&&/^\d{4}-\d\d-\d\d$/.test(p.due);
    for(const i in o.pz||{}){const p=o.pz[i];if(PZ[i]&&good(p))Q[i]={b:Math.floor(p.b),t:p.t,due:p.due}}
    for(const i in o.lines){const p=o.lines[i];if(LINES[i]&&good(p))L[i]={b:Math.floor(p.b),t:p.t,due:p.due}}
    const n=Object.keys(L).length; if(!n&&!Object.keys(o.star||{}).length)throw 0;
    const T={};for(const i in o.star||{})if(typeof o.star[i]?.on==='boolean'&&Number.isFinite(o.star[i].t))T[i]={on:o.star[i].on,t:o.star[i].t};
    merge({lines:L,pz:Q,star:T});save();lists();$('code').value='';$('bmsg').textContent=`Đã khôi phục ${n} bài.`;
  }catch{$('bmsg').textContent='Mã không đúng. Hãy chép lại toàn bộ mã.'}
};
if(!window.claude){
  $('inst').hidden=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
  navigator.storage?.persist?.().catch(()=>{});
  navigator.serviceWorker?.register('sw.js').catch(()=>{});
}

// ---------- Khởi động ----------
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({line:S.line.id,mode:S.mode,touched:S.touched,pgn:$('pgn').value,who:$('who-b').checked,level}));
const boot=d=>{d=d||{};if(d.pgn)$('pgn').value=d.pgn;if(d.who)$('who-b').checked=true;if(d.level)level=d.level;S.touched=!!d.touched;LINES[d.line]?load(d.line,d.mode):load(next()||PATH[0]);lists()};
hot?.ready?hot.ready(boot):boot(hot?.data);
}
