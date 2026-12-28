
'use strict'
const pageHashes={users:'#pengguna',wa:'#whatsapp',queue:'',diary:'#kalender',hours:'#ketersediaan'}
const currentPage=()=>Object.keys(pageHashes).find(k=>pageHashes[k]===location.hash)||'queue'
let page=currentPage(),filter='all',dateActive='',monthActive='',editDay=''
const sections=[['queue','Permintaan','tiles'],['diary','Kalender','calendar'],['hours','Ketersediaan','adjust'],['wa','WhatsApp','wa'],['users','Pengguna','group']]
const agenda=()=>db.entries.filter(b=>active(b)&&b.day>=today).sort(order)
const waits=()=>db.entries.filter(b=>b.status==='wait')
function row(b,compact=false){
 const initials=b.name.trim().split(/\s+/).slice(0,2).map(s=>s.charAt(0).toUpperCase()).join('')
 return `<button class="entry ${compact?'mini':''}" data-view="${b.id}">${compact?`<time>${tick(b.time)}<small>${tick(ends(b.kind,b.time))}</small></time>`:`<span class="avatar" style="--t:${colors[b.kind]}">${safe(initials)}</span>`}<span class="name"><b>${safe(b.name)}</b><small>${safe(b.team)} · ${b.kind===5?types[5]:durations[b.kind]+' menit'}</small></span>${compact?'':`<span class="timing"><b>${fmt(b.day,true)}</b><small>${range(b)} WIB</small></span>${flag(b)}`}${svg('chev')}</button>`
}
const blank=s=>`<div class="blank">${s}</div>`
function render(){
 const all=db.entries,upcoming=agenda(),next=upcoming.filter(b=>b.status==='yes'),wait=waits()
 if(!dateActive){dateActive=upcoming[0]?.day||today;monthActive=start(dateActive)}
 updateCalendarView($('.intro'),`<div class="kicker"><span></span>RUANG ADMIN</div><h1>Agenda <em>CEO</em></h1><p>${svg('calendar')}${fmt(today)} <i></i> Yogyakarta · WIB</p>`)
 updateCalendarView($('#switch'),`<div class="tabs">${sections.map(([k,t,i])=>`<button data-page="${k}" class="${page===k?'on':''}">${svg(i)}${t}${k==='queue'?`<span class="bubble">${wait.length}</span>`:''}</button>`).join('')}</div><button class="zone link fon" data-page="wa">${svg('wa')} Fonnte · ${db.waReady?'ENV siap':'Cek ENV'}</button>`)
 if(page==='queue'){
 const list=all.filter(b=>filter==='all'||b.status===filter).sort((a,b)=>+(b.status==='wait')-+(a.status==='wait'))
 const metrics=[['wait','Menunggu','clock','#ffc479'],['yes','Disetujui','done','#59e4c3'],['change','Usulan baru','undo','#bfacff'],['done','Selesai','booking','#80bfff']]
 $main.innerHTML=`<div class="metrics">${metrics.map(([id,label,ic,c])=>`<button data-filter="${id}" class="${filter===id?'selected':''}" style="--t:${c}"><span class="tile">${svg(ic)}</span><div><small>${label}</small><strong>${all.filter(r=>r.status===id).length}</strong></div></button>`).join('')}</div>
 <div class="split"><section class="panel"><div class="timeRow"><h2>Daftar pengajuan</h2><select aria-label="Filter pengajuan" id="filter"><option value="all">Semua status</option>${Object.entries(statusText).filter(([s])=>s!=='draft').map(([s,t])=>`<option value="${s}" ${s===filter?'selected':''}>${t}</option>`).join('')}</select></div>
 <div class="entries">${list.map(b=>row(b)).join('')||blank('Belum ada pengajuan dengan status ini.')}</div></section>
 <section class="panel"><div class="timeRow"><h2>Agenda terdekat</h2><button class="link" data-page="diary" aria-label="Lihat kalender">${svg('calendar')}</button></div>
 ${next.slice(0,4).map((b,i)=>(b.day!==next[i-1]?.day?`<div class="divider">${fmt(b.day,true)}</div>`:'')+row(b,true)).join('')||blank('Belum ada jadwal yang disetujui.')}
 <button class="ghost wide" data-page="hours">${svg('adjust')}Atur jam meeting</button></section></div>`
 $('#filter').onchange=e=>{filter=e.target.value;render()}
 }else if(page==='diary'){
 let list=all.filter(b=>b.day===dateActive).sort(order)
 updateCalendarView($main,`<div class="split rev"><section class="panel">${calendar(monthActive,dateActive,d=>all.some(b=>b.day===d&&active(b)),false)}<div class="legend"><span><i></i>Ada agenda</span><span><i></i>Terpilih</span></div></section><section class="panel"><div class="timeRow"><h2>${fmt(dateActive)}</h2><button class="link" data-act="today">Hari ini</button></div><p class="hint">${evOpen(dateActive)?'Special Meeting · OKR 2027':hours(dateActive)?'Jam buka '+hours(dateActive).map(tick).join(' – ')+' WIB':'Tutup untuk pengajuan baru'}</p>${list.map(b=>row(b)).join('')||blank('Tidak ada agenda pada tanggal ini.')}<button class="ghost wide" data-editday="${dateActive}">Atur tanggal ini</button></section></div>`)
 }else if(page==='hours')renderHours()
 else if(page==='users')renderUsers()
 else renderWa()
}
function renderUsers(){
 if($('#directory'))return
 $main.innerHTML=`<section class="panel" id="directory" aria-labelledby="usersTitle">
 <div class="userHead"><div><h2 id="usersTitle">Pengguna terdaftar</h2><p id="resultCount" role="status">Memuat pengguna…</p></div>
 <div class="userSearch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input id="userQuery" type="search" placeholder="Cari nama, username, atau divisi" aria-label="Cari nama, username, atau divisi" maxlength="80" autocomplete="off"></div></div>
 <div id="userRows"></div>
 <div class="userPages" hidden><button class="ghost" id="userPrev" aria-label="Halaman sebelumnya">${svg('back')}</button><span></span><button class="ghost" id="userNext" aria-label="Halaman berikutnya">${svg('chev')}</button></div>
 </section>`
 const box=$('#directory'),query=$('#userQuery'),rows=$('#userRows'),count=$('#resultCount'),pages=$('.userPages')
 const prev=$('#userPrev'),next=$('#userNext')
 const date=new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Jakarta',day:'numeric',month:'short',year:'numeric'})
 const time=new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
 let from=0,request=0,timer,last=''
 const activeTab=()=>ready&&page==='users'&&box.isConnected
 function rowUser(u){
  const initial=(u.name||u.username).trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase()
  const when=new Date(u.created)
  return `<li><div class="userName"><span class="avatar" aria-hidden="true">${safe(initial)}</span><div><strong>${safe(u.name||'Profil belum lengkap')}</strong><small>@${safe(u.username)}</small></div></div><div class="userTeam">${safe(u.team||'Divisi belum diisi')}</div><time datetime="${safe(u.created)}">${date.format(when)}<small>${time.format(when)} WIB</small></time></li>`
 }
 async function loadUsers(jump=false){
  if(!activeTab())return
  const id=++request,q=query.value.trim().replace(/^@/,'')
  box.setAttribute('aria-busy','true')
  prev.disabled=next.disabled=true
  try{
   const result=await call('directory',{q,offset:from})
   if(!activeTab()||id!==request)return
   const {users,total}=result
   if(!Array.isArray(users))throw Error('db')
   if(!users.length&&from){from=0;return loadUsers()}
   count.textContent=total+(q?' hasil pencarian':' akun · Terbaru lebih dulu')
   const signature=JSON.stringify(users)
   if(last!==signature){
    rows.innerHTML=users.length?`<div class="userLabels" aria-hidden="true"><span>Nama dan username</span><span>Divisi</span><span>Waktu daftar</span></div><ul>${users.map(rowUser).join('')}</ul>`:blank(q?'Pengguna tidak ditemukan.':'Belum ada pengguna yang mendaftar.')
    last=signature
   }
   pages.hidden=total<=10
   pages.querySelector('span').textContent='Halaman '+(from/10+1)+' dari '+Math.ceil(total/10)
   prev.disabled=from===0
   next.disabled=from+users.length>=total
   if(jump&&box.getBoundingClientRect().top<0)box.scrollIntoView({block:'start'})
  }catch(e){
   if(!activeTab()||id!==request)return
   if(e.message==='login')return gate(e)
   last='';pages.hidden=true
   count.textContent='Daftar pengguna gagal dimuat.'
   rows.innerHTML='<button class="ghost" type="button" id="retryUsers">Coba lagi</button>'
   $('#retryUsers').onclick=()=>loadUsers()
  }finally{
   if(id===request&&activeTab()){
    box.removeAttribute('aria-busy')
    clearTimeout(timer)
    timer=setTimeout(function poll(){
     if(!activeTab())return
     if(document.hidden)timer=setTimeout(poll,20000)
     else loadUsers()
    },20000)
   }
  }
 }
 prev.onclick=()=>{from=Math.max(0,from-10);loadUsers(true)}
 next.onclick=()=>{from+=10;loadUsers(true)}
 query.oninput=()=>{
  request++;from=0;clearTimeout(timer);pages.hidden=true
  count.textContent='Mencari pengguna…'
  timer=setTimeout(()=>loadUsers(),230)
 }
 loadUsers()
}
function hourInputs(i,span){
 let [a,z]=span||[540,960]
 return `<label class="toggle"><input type="checkbox" name="on${i}" ${span?'checked':''}><i></i>${i==='d'?'Buka':days[i]}</label><div class="inline"><input type="time" aria-label="Mulai" name="a${i}" value="${tick(a).replace('.',':')}" required><span>–</span><input type="time" aria-label="Selesai" name="z${i}" value="${tick(z).replace('.',':')}" required></div>`
}
function getSpan(f,i){
 if(!f.elements['on'+i].checked)return null
 return ['a','z'].map(k=>toMin(f.elements[k+i].value))
}
function renderHours(){
 editDay=editDay||today
 const datesSet=Object.keys(db.days).sort()
 $main.innerHTML=`<div class="split"><section class="panel"><h2>Jam mingguan</h2><p class="hint">Berulang setiap minggu dalam WIB. Jeda 11.40–12.30 otomatis dikosongkan. Perubahan berlaku untuk pengajuan baru.</p>
 <form id="weekly">${db.hours.map((h,i)=>`<div class="hour">${hourInputs(i,h)}</div>`).join('')}<p class="error"></p><button class="primary wide">Simpan jam mingguan</button></form></section>
 <section class="panel"><h2>Halaman booking</h2><p class="hint">Sesi OKR langsung disetujui. Meeting rutin menunggu persetujuan admin.</p><button type="button" class="ghost wide" data-act="share">Salin tautan jadwal</button><h3 class="subheading">Pengecualian tanggal</h3><p class="hint">Tutup satu hari atau buka pada jam khusus. Agenda OKR memiliki jadwal tersendiri.</p><form id="dates"><label>Tanggal<input type="date" name="date" value="${editDay}" required></label>
 <div class="hour dateHour">${hourInputs('d',hours(editDay))}</div><p class="error"></p><button class="ghost wide">Simpan tanggal</button></form>
 ${datesSet.map(d=>`<div class="entry"><span class="name"><b>${fmt(d)}</b><small>${db.days[d]?.map(tick).join(' – ')||'Tutup'}</small></span><button class="link" aria-label="Hapus pengecualian" data-remove="${d}">${svg('x')}</button></div>`).join('')}</section></div>`
 const week=$('#weekly'),exc=$('#dates')
 week.onsubmit=async e=>{
 e.preventDefault()
 const h=days.map((_,i)=>getSpan(week,i))
 if(h.some(a=>a&&a[0]>=a[1]))return week.querySelector('.error').textContent='Jam selesai harus setelah jam mulai.'
 if(await write('hours',{revision:db.revision,hours:h}))toast('Jam mingguan diperbarui')
 }
 exc.elements.date.onchange=e=>{if(e.target.value){editDay=e.target.value;$('.dateHour').innerHTML=hourInputs('d',hours(editDay))}}
 exc.onsubmit=async e=>{
 e.preventDefault()
 let h=getSpan(exc,'d'),d=exc.elements.date.value
 if(evOpen(d)||h&&h[0]>=h[1])return exc.querySelector('.error').textContent=evOpen(d)?'Tanggal ini khusus agenda OKR.':'Periksa rentang jam.'
 editDay=d;if(await write('exception',{revision:db.revision,day:d,span:h}))toast('Pengecualian disimpan')
 }
}
function renderWa(){
 const options=[['new','Pengajuan baru','Untuk admin saat ada pengajuan rutin atau booking OKR.'],['status','Perubahan status','Untuk peserta saat booking dikonfirmasi atau statusnya berubah.'],['reminder','Pengingat H−1','Untuk peserta yang sudah disetujui saat cron berjalan.']]
 const sample=agenda().find(r=>r.status==='yes')||{name:'Contoh',team:'HC',day:add(today,1),time:540,kind:0,phone:'08••••',status:'yes'}
 $main.innerHTML=`<div class="split"><section class="panel"><h2>WhatsApp via Fonnte</h2><p class="hint">${db.waReady?'Token dan nomor admin terpasang. Periksa hasil permintaan di riwayat.':'Lengkapi FONNTE_TOKEN dan ADMIN_WHATSAPP di Vercel.'} ${db.cronReady?'Pengingat H−1 menggunakan Vercel Cron.':'CRON_SECRET belum diatur.'}</p>
 ${options.map(([key,label,desc])=>`<div class="entry"><span class="name"><b>${label}</b><small>${desc}</small></span><label class="toggle"><input type="checkbox" data-opt="${key}" aria-label="${label}" ${db.alerts[key]?'checked':''}><i></i></label></div>`).join('')}
 <h3 class="subheading">Riwayat notifikasi</h3>${db.messages.slice(0,12).map((m,i)=>`<button class="entry" data-message="${i}">${svg('wa')}<span class="name"><b>${safe(m.to)}</b><small>${options.find(o=>o[0]===m.event)?.[1]||'Pesan'} · ${deliveryLabel[m.state]}</small></span>${svg('chev')}</button>`).join('')||blank('Belum ada notifikasi.')}</section>
 <section class="panel"><h2>Contoh pesan</h2><label>Jenis notifikasi<select id="sample"><option value="reminder">Pengingat H−1</option><option value="new">Pengajuan baru</option><option value="status">Perubahan status</option></select></label><div id="msgPreview"></div><p class="hint">Status diterima berarti Fonnte menerima permintaan. Periksa pengiriman akhir di dashboard Fonnte. Topik dan catatan pribadi tidak dikirim.</p></section></div>`
 $('#sample').onchange=e=>{
 const event=$('#sample').value,b=event==='new'?waits()[0]||sample:sample
 $('#msgPreview').innerHTML=preview(message(b,event))
 }
 $('#sample').onchange()
 $$('[data-opt]').forEach(el=>el.onchange=async()=>{if(await write('alerts',{revision:db.revision,alerts:{...db.alerts,[el.dataset.opt]:el.checked}}))toast('Pengaturan notifikasi disimpan')})
}
function detailAdmin(b){
 const buttons=b.status==='wait'?`<button class="primary" data-yes="${b.id}">${svg('check')}Setujui</button>`:b.status==='yes'&&(b.day<today||(b.day===today&&b.time<=wib().getUTCHours()*60+wib().getUTCMinutes()))?`<button class="primary" data-done="${b.id}">Tandai selesai</button>`:''
 show('Detail pengajuan',info(b)+`<div class="buttons">${active(b)&&b.status!=='done'?`<button class="danger" data-no="${b.id}">${b.status==='wait'?'Tolak':'Batalkan'}</button><button class="ghost" data-move="${b.id}">Ubah waktu</button>`:''}${buttons}</div>
 <details><summary>Catatan &amp; tindak lanjut</summary><label>Catatan pribadi admin<textarea id="memo" maxlength="800" placeholder="Tulis tindak lanjut…">${safe(b.memo||'')}</textarea></label><button class="ghost wide" data-notes="${b.id}">Simpan catatan</button></details>
 <div class="buttons"><button class="danger" data-erase="${b.id}">Hapus booking</button></div>
 `)
}
async function finish(b,s,reason='',newTime={}){
 const r=await decide(b,s,reason,newTime)
 if(!r)return
 show('Status diperbarui',flag(get(b.id))+`<p>${delivery(r)}</p><button class="primary wide" data-act="close">Selesai</button>`,'done')
}
function propose(b){
 const k=b.kind,sp=k===5
 const choices=d=>times(d,k,b.id).filter(t=>b.day!==d||t!==b.time)
 let d0=choices(b.day).length?b.day:sp?dates.find(d=>choices(d).length):first(add(today,1),k,b.id)
 const dateField=sp?`<select id="date2">${dates.map(d=>`<option value="${d}" ${d===d0?'selected':''}>${fmt(d)}</option>`).join('')}</select>`:`<input id="date2" type="date" value="${d0||today}" min="${today}" required>`
 show('Usulkan waktu baru',`<p>${safe(b.name)} · ${fmt(b.day)} · ${range(b)}</p><form id="offer"><label>Tanggal${dateField}</label><label>Waktu<select id="slot2" required></select></label><p class="hint">Jam lama akan dilepas. Waktu baru ditahan sampai pemohon menanggapi.</p><button class="primary wide">Ajukan perubahan</button></form>`,'undo')
 const dayField=$('#date2'),timeField=$('#slot2')
 dayField.onchange=()=>{
 const list=choices(dayField.value)
 timeField.innerHTML=list.map(t=>`<option value="${t}">${tick(t)} – ${tick(ends(k,t))} WIB</option>`).join('')||'<option value="">Tidak ada jam lain</option>'
 $('#offer button').disabled=!list.length
 }
 dayField.onchange()
 $('#offer').onsubmit=e=>{
 e.preventDefault()
 const t=+timeField.value
 if(!choices(dayField.value).includes(t))return dayField.onchange()
 const old=fmt(b.day)+' · '+range(b)
 finish(b,'change','Jadwal sebelumnya '+old+' WIB.',{day:dayField.value,time:t})
 }
}
async function interact(el,a){
 if(a==='share'){
  const url=new URL('/jadwal/',location.origin).href
  try{await navigator.clipboard.writeText(url);toast('Tautan jadwal disalin')}
  catch{show('Tautan jadwal',`<input readonly id="bookingUrl" value="${safe(url)}">`);$('#bookingUrl').select()}
  return
 }
 const d=el.dataset
 if(d.page){page=d.page;filter='all';history.replaceState(null,'',location.pathname+pageHashes[page]);render();return}
 if(d.filter){filter=filter===d.filter?'all':d.filter;render();return}
 if(d.erase)return askDelete(get(d.erase))
 if(d.view)return detailAdmin(get(d.view))
 if(d.yes)return finish(get(d.yes),'yes')
 if(d.done)return finish(get(d.done),'done')
 if(d.notes){if(await write('memo',{id:d.notes,version:get(d.notes).version,memo:$('#memo').value})){closeBox();toast('Catatan tersimpan')}return}
 if(d.move)return propose(get(d.move))
 if(d.no){
 const b=get(d.no),s=b.status==='wait'?'no':'cancel'
 show(s==='no'?'Tolak pengajuan?':'Batalkan meeting?',`<form id="deny"><label>Pesan untuk pemohon<textarea id="reason" maxlength="220" required placeholder="Tulis alasan singkat"></textarea></label><div class="buttons"><button type="button" class="ghost" data-view="${b.id}">Kembali</button><button class="danger">Konfirmasi</button></div></form>`,'x')
 $('#deny').onsubmit=e=>{e.preventDefault();if($('#reason').value.trim())finish(b,s,$('#reason').value.trim())}
 return
 }
 if(d.message!==undefined)return show('Pratinjau pesan',preview(db.messages[d.message]),'wa')
 if(a==='prev'||a==='next'){monthActive=shift(monthActive,a==='next'?1:-1);dateActive=monthActive}
 else if(a==='today'){dateActive=today;monthActive=start(today)}
 else if(d.date)dateActive=d.date
 else if(d.editday){page='hours';history.replaceState(null,'','#ketersediaan');editDay=d.editday}
 else if(d.remove){await write('remove',{revision:db.revision,day:d.remove});return}
 else return
 render()
}
window.addEventListener('hashchange',()=>{if(!ready||busy)return;page=currentPage();filter='all';if(dialog.open)closeBox();render()})
boot()