'use strict'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const icons={
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4M17 3v4M3 10h18M8 14h2m4 0h2m-8 3h2"/>',
 clock:'<circle cx="12" cy="12" r="9.4"/><path d="M12 6.8V12l3.2 2"/>',
 booking:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4M17 3v4M3 10h18M9 15.5l2 2 4-4"/>',
 home:'<path d="M3.5 10.5 12 3l8.5 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-4.4v-7H9.4v7H5a1.5 1.5 0 0 1-1.5-1.5z"/>',
 help:'<circle cx="12" cy="12" r="9.5"/><path d="M9.3 9a2.7 2.7 0 1 1 4.1 2.4c-1.2.7-1.4 1.2-1.4 2.1m0 3h.02"/>',
 pause:'<path stroke-width="3.8" d="M7.5 5V19M16.5 5V19"/>',
 play:'<path d="m6 4 13 8-13 8Z" fill="currentColor"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v1.5"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5"/><path d="M2.5 12h19"/>',
 up:'<path d="M2 17h20M5 20h14M6.5 17a5.5 5.5 0 0 1 11 0M12 8V3m-2.5 2.5L12 3l2.5 2.5M5 10 3.5 8.5M19 10l1.5-1.5M2 13.5l1.5.6m17 0 1.5-.6"/>',
 sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.5 1.5M17.6 17.6l1.5 1.5M19.1 4.9l-1.5 1.5M6.4 17.6l-1.5 1.5"/>',
 set:'<path d="M2 17h20M5 20h14M6.5 17a5.5 5.5 0 0 1 11 0M12 3v5m-2.5-2.5L12 8l2.5-2.5M5 10 3.5 8.5M19 10l1.5-1.5M2 13.5l1.5.6m17 0 1.5-.6"/>',
 coffee:'<path d="M4 9h13v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM17 9h1.5a3 3 0 0 1 0 6H17M6 3v2M10 3v2M14 3v2"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M5 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1"/>',
 group:'<circle cx="9" cy="8" r="3.6"/><path d="M2 20v-.6a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v.6M16 4.5a3.6 3.6 0 0 1 0 7M18 14.5c2.7.4 4 2.2 4 5.5"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 chev:'<path d="m9 6 6 6-6 6"/>',
 x:'<path d="m6 6 12 12M18 6 6 18"/>',
 check:'<path d="m5 12 5 5 9-10"/>',
 done:'<circle cx="12" cy="12" r="9.3"/><path d="m8 12 2.7 2.7L16 9"/>',
 flask:'<path d="M9 3h6M10 3v6l-6 10q-1 2 1.5 2h13Q21 21 20 19L14 9V3M8 13h8"/>',
 undo:'<path d="M4 5v6h6M4 11a8.5 8.5 0 1 1 1 6"/>'
}
const svg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${icons[n]}</svg>`
$$('[data-i]').forEach(el=>el.innerHTML=svg(el.dataset.i))
const safe=s=>String(s).replace(/[<>"&']/g,c=>'&#'+c.charCodeAt(0)+';')

Object.assign(icons,{
 idea:'<path d="M9 18v-1c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8v1zm1 3h4M12 17v-6m-2-2 2 2 2-2"/>',
 chat:'<path d="M6 18l-3 3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H6ZM8 9h8m-8 4h5"/>',
 chart:'<path d="M4 20V10h4v10m2 0V4h4v16m2 0V8h4v12M2 20h20"/>',
 goal:'<circle cx="11" cy="13" r="9"/><circle cx="11" cy="13" r="5"/><path d="M11 13 21 3m0 0v5m0-5h-5"/>',
 spark:'<path d="m10 4 2.4 7 6.6 2-6.6 2.2L10 22l-2.3-6.8L1 13l6.7-2zM19 1v6m-3-3h6"/>',
 tiles:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 wa:'<path d="M3.5 16a9.5 9.5 0 1 1 4.2 4.3L2 22Z"/><path d="M9 7c-.6-.6-2 .6-2 1.8 0 3.4 5.5 8.6 8.2 8.2 1 0 2.4-1.3 2-2l-2.8-1.6-1.3 1.2a11 11 0 0 1-3.8-3.8l1.1-1.2Z" stroke-width="1.3"/>',
 back:'<path d="m15 6-6 6 6 6"/>',adjust:'<path d="M3 6h5m4 0h9M3 17h10m4 0h4"/><circle cx="10" cy="6" r="2.4"/><circle cx="15" cy="17" r="2.4"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
 bell:'<path d="M5 10a7 7 0 0 1 14 0v4l2 4H3l2-4ZM10 21h4"/>'
})
const admin=document.body.classList.contains('admin')
const $main=$('#surface'),dialog=$('#dialog'),inside=$('#inside')
const durations=[30,30,60,90,120,115], art=['clock','clock','clock','clock','clock','spark']
const types=durations.map((m,i)=>i===5?'Diskusi OKR & Target 2027':'Meeting '+m+' menit')
const teams=['Shopee & Live','TikTok','Akuisisi','CRM','Operasional','Content Creator','HC','Product Officer','CEO']
const colors=['#b29bff','#ffc16e','#79bdff','#4ee2ca','#fc9fbb','#ffd48e']
const badge=i=>`<span class="tile" style="--t:${colors[i]}">${svg(art[i])}</span>`
const pad=n=>String(n).padStart(2,'0'),date=d=>new Date(d+'T00:00:00Z'),iso=d=>d.toISOString().slice(0,10)
const wib=()=>new Date(Date.now()+25200000),today=iso(wib())
const add=(d,n)=>iso(new Date(+date(d)+n*86400000))
const weekday=d=>(date(d).getUTCDay()+6)%7, start=d=>d.slice(0,7)+'-01'
function shift(d,n){let u=date(start(d));u.setUTCMonth(u.getUTCMonth()+n);return iso(u)}
const days=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'],months=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember']
const month=d=>months[Number(d.slice(5,7))-1]+' '+d.slice(0,4)
const fmt=(d,short=false)=>days[weekday(d)]+', '+Number(d.slice(8))+' '+(short?month(d).split(' ')[0]:month(d))
const tick=t=>pad(Math.floor(t/60))+'.'+pad(t%60)
const toMin=s=>+s.split(':')[0]*60+Number(s.split(':')[1])
const dates=['2026-12-29','2026-12-30','2026-12-31'],special=[[540,655],[655,820],[820,960]],blocked={'2026-12-30':[655]}
const ends=(kind,t)=>kind===5?special.find(x=>x[0]===t)[1]:t+durations[kind]
const range=b=>tick(b.time)+' – '+tick(ends(b.kind,b.time))
const statusText={draft:'Belum dikirim',wait:'Menunggu',yes:'Disetujui',no:'Ditolak',change:'Usulan baru',cancel:'Dibatalkan',done:'Selesai'}
const flag=b=>`<span class="flag ${b.status}">${statusText[b.status]}</span>`
const active=b=>['yes','change','wait','done'].includes(b.status)
const evOpen=d=>d>='2026-12-29'&&d<='2026-12-31'
let db={entries:[],days:{},hours:[],messages:[],alerts:{}}
const get=id=>db.entries.find(r=>r.id===id)
const order=(a,b)=>a.day.localeCompare(b.day)||a.time-b.time
const mine=()=>db.entries.filter(b=>b.mine)
const hours=d=>d in db.days?db.days[d]:db.hours[weekday(d)]
function times(d,k,ignore=''){
 if(!d||d<today)return []
 const span=hours(d), options=[]
 if(k===5){if(!evOpen(d))return [];[540,655,820].forEach(t=>{if(!(blocked[d]||[]).includes(t))options.push(t)})}
 else if(span&&!evOpen(d)){
  for(let t=span[0];t+durations[k]<=span[1];t+=30){
   if(t<750&&t+durations[k]>700)continue
   if(d===today&&t<=wib().getUTCHours()*60+wib().getUTCMinutes())continue
   options.push(t)
  }
 }
 return options.filter(t=>!(d===today&&t<=wib().getUTCHours()*60+wib().getUTCMinutes())&&!db.entries.some(b=>active(b)&&b.id!==ignore&&b.day===d&&b.time<ends(k,t)&&ends(b.kind,b.time)>t))
}
function first(d,k,ignore='',max=95){
 for(let i=0;i<max;i++){let x=add(d,i);if(times(x,k,ignore).length)return x}return ''
}
const civil=(d)=>Array.from({length:date(add(shift(d,1),-1)).getUTCDate()},(_,i)=>add(start(d),i))

// Pertahankan panel dan tombol yang sama agar animasi masuk dan fokus tidak diulang.
// Hanya untuk kalender, judul dan navigasi tanpa input formulir.
function updateCalendarView(root,html){
 const template=document.createElement('template')
 template.innerHTML=html
 function sync(parent,source){
  const children=Array.from(source.childNodes)
  children.forEach((next,i)=>{
   const node=parent.childNodes[i]
   if(!node){parent.append(next);return}
   if(node.isEqualNode(next))return
   if(node.nodeName!==next.nodeName||node.namespaceURI!==next.namespaceURI){node.replaceWith(next);return}
   if(node.nodeType!==1){node.nodeValue=next.nodeValue;return}
   for(const attr of node.getAttributeNames())if(!next.hasAttribute(attr))node.removeAttribute(attr)
   for(const attr of next.getAttributeNames()){
    const value=next.getAttribute(attr)
    if(node.getAttribute(attr)!==value)node.setAttribute(attr,value)
   }
   sync(node,next)
  })
  while(parent.childNodes.length>children.length)parent.lastChild.remove()
 }
 sync(root,template.content)
}
function calendar(m,chosen,available,limit=true){
 const cells=civil(m)
 return `<div class="calTop"><h3>${month(m)}</h3><div class="stepper"><button aria-label="Bulan sebelumnya" data-act="prev" ${limit&&m<=start(today)?'disabled':''}>${svg('back')}</button><button aria-label="Bulan berikutnya" data-act="next">${svg('chev')}</button></div></div>
 <div class="cal">${['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(x=>`<b>${x}</b>`).join('')}${'<span></span>'.repeat(weekday(m))}${cells.map(d=>{
 const isFree=available(d)
 return `<button class="${isFree?'free':''} ${d===chosen?'on':''} ${d===today?'now':''}" data-date="${d}" aria-pressed="${chosen===d}" aria-label="${fmt(d)}" ${limit&&!isFree?'disabled':''}>${Number(d.slice(8))}</button>`
 }).join('')}</div>`
}
const titleBar=(label,ic)=>`<h2 id="title">${svg(ic)}${label}</h2><button class="close" aria-label="Tutup" data-act="close">${svg('x')}</button>`
function show(label,html,ic='booking'){
 inside.innerHTML=titleBar(label,ic)+html
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 $('.close').focus({preventScroll:true})
}
function closeBox(){dialog.close()}
let tm
function toast(s){const x=$('#toast');x.hidden=false;x.textContent=s;clearTimeout(tm);tm=setTimeout(()=>x.hidden=true,3100)}
const line=(s,v)=>`<div><dt>${s}</dt><dd>${safe(v)}</dd></div>`
function askDelete(b){
 if(!b)return
 show('Hapus booking?',`<p><strong>${safe(b.name)} · ${safe(b.team)}</strong><br>${fmt(b.day)} · ${range(b)} WIB</p><p>Booking dan riwayat notifikasinya di aplikasi akan dihapus permanen. Slot yang masih berlaku bisa dipesan lagi. Pesan WhatsApp yang sudah terkirim tetap ada.</p>
 <div class="buttons"><button type="button" data-view="${b.id}" class="ghost">Kembali</button><button type="button" class="danger" id="eraseOne">Ya, hapus</button></div>`,'undo')
 $('#eraseOne').onclick=async e=>{
  e.preventDefault()
  if(e.currentTarget.disabled)return
  e.currentTarget.disabled=true
  if(busy)return
  const ok=await write('delete_booking',{id:b.id,version:b.version,confirm:'delete'})
  if(!ok)return
  show('Booking dihapus','<p>Booking ini sudah dihapus dari kalender dan riwayat.</p><button class="primary wide" data-act="close">Selesai</button>','done')
 }
}
function info(b){
 return `<div class="who">${badge(b.kind)}<div><strong>${safe(b.name)} · ${safe(b.team)}</strong><small>${b.kind===5?types[b.kind]:'Meet with CEO'}</small></div>${flag(b)}</div><dl>${line('Tanggal',fmt(b.day))}${line('Waktu',range(b)+' WIB')+line('Durasi',durations[b.kind]+' menit')+line('WhatsApp',b.phone)+(b.kind===5&&b.topic===types[5]?'':line('Topik',b.topic))}${b.reason?line('Pesan admin',b.reason):''}</dl>`
}
function message(b,event){
 const pending=event==='new',rem=event==='reminder'
 const auto=b.kind===5&&b.status==='yes'&&!rem
 const open=auto?'Jadwal Diskusi OKR 2027 untuk '+b.team+(pending?' sudah dikonfirmasi otomatis.':' sudah dikonfirmasi.'):pending?'Ada pengajuan meeting baru dari '+b.name+' ('+b.team+').':rem?'Pengingat meeting besok, '+b.name+'.':'Halo '+b.name+', '+({wait:'pengajuanmu sedang ditinjau.',yes:'meeting dengan CEO sudah dikonfirmasi.',change:'CEO mengusulkan waktu baru. Buka Jadwal saya untuk menanggapi.',no:'pengajuanmu belum disetujui.',cancel:'meeting dibatalkan.',done:'terima kasih sudah mengikuti meeting.'})[b.status]
 return {to:pending?'Admin CEO':b.name,phone:pending?'Nomor admin':b.phone,text:`Adsy · Meet with CEO\n\n${open}\n${fmt(b.day)}\n${range(b)} WIB\n\n${pending?(auto?'Lihat Agenda CEO.':'Buka Agenda CEO untuk meninjau.'):'Lihat detail di menu Jadwal saya.'}`,event}
}

let ready=false, busy=false,loading=false, seq=0

const errors={
 profile:'Lengkapi nama, divisi, dan nomor WhatsApp di profilmu.',
 phone:'Gunakan nomor WhatsApp Indonesia, misalnya 081234567890.',
 profile_stale:'Profil sudah berubah. Periksa datanya dan coba lagi.',
 division_locked:'Divisi belum bisa diganti selama sesi OKR masih aktif.',
 username:'Pilih username 3–30 karakter. Awali dengan huruf atau angka. Nama admin tidak tersedia.',
 password:'Gunakan password 10–256 karakter yang berbeda dari username.',
 credentials:'Username atau password salah. Coba lagi.',
 taken:'Username sudah digunakan. Silakan masuk atau pilih username lain.',
 slow:'Terlalu banyak percobaan. Coba lagi dalam 15 menit.',
 sending:'WhatsApp sedang dikirim. Coba hapus lagi setelah proses selesai.',
 login:'Masuk kembali dengan kata sandi admin.',
 closed:'Jam tersebut tidak tersedia. Periksa durasi dan tanggal pilihanmu.',
 invalid:'Periksa kembali data yang kamu isi. Nomor WhatsApp harus berupa nomor Indonesia yang valid.',
 stale:'Jadwal sudah berubah. Buka lagi detail terbarunya.',cookie:'Aktifkan cookie situs lalu muat ulang halaman.',
 conflict:'Jadwal bentrok atau divisi sudah memilih sesi OKR. Pilih kembali.',
 config:'Konfigurasi server belum lengkap. Admin perlu memeriksa ENV Vercel dan SQL.',
 past:'Waktu ini sudah lewat. Pilih waktu lain.',early:'Meeting belum dimulai. Tandai selesai setelah pertemuan.',
 limit:'Batas pengajuan tercapai. Coba lagi dalam satu jam.',forbidden:'Akses ditolak. Cek akun atau konfigurasi server.',
 db:'Belum bisa terhubung ke database. Silakan muat ulang dan periksa status jadwal.',
 network:'Koneksi terputus. Periksa jadwal sebelum mengulangi tindakan.'
}
const msgFor=e=>errors[e.message]||errors.network
const deliveryLabel={accepted:'Diterima Fonnte',failed:'Ditolak Fonnte',unknown:'Belum terkonfirmasi',unconfigured:'ENV Fonnte belum lengkap',skipped:'Dilewati',pending:'Dalam antrean',sending:'Sedang diproses'}
function delivery(r){
 return r.delivery?.length?[...new Set(r.delivery.map(i=>deliveryLabel[i]))].join(' · '):'Tidak ada notifikasi baru.'
}
async function call(action,data={},extra={}){
 const signal=new AbortController(),timer=setTimeout(()=>signal.abort(),35000)
 try{
  const response=await fetch('/api/jadwal',{method:'POST',headers:{'Content-Type':'application/json'},referrerPolicy:'no-referrer',
   cache:'no-store',credentials:'same-origin',redirect:'error',signal:signal.signal,body:JSON.stringify({action,admin,data,...extra})})
  const r=await response.json()
  if(!response.ok||r.error)throw Error(r.error||'network')
  return r
 }finally{clearTimeout(timer)}
}
function clearAccess(){
 ready=false;seq++;db={entries:[],days:{},hours:[],messages:[],alerts:{}}
 closeBox();$('#switch').innerHTML='';$('.intro').innerHTML=''
 $main.innerHTML='';$('#nav').hidden=true
}
const accountEvents=typeof BroadcastChannel==='function'?new BroadcastChannel(admin?'adsy-admin':'adsy-members'):null
if(accountEvents)accountEvents.onmessage=()=>location.reload()
function profileFields(p={}){
 const phone=(p.phone||'').replace(/^62/,'0')
 return `<div class="profileFields">
 <label>Nama lengkap<input name="name" autocomplete="name" maxlength="55" placeholder="Nama lengkap kamu" required value="${safe(p.name||'')}"></label>
 <label>Divisi<select name="team" required><option value="">Pilih divisi</option>${teams.map(t=>`<option ${t===p.team?'selected':''} value="${safe(t)}">${safe(t)}</option>`).join('')}</select></label>
 <label>WhatsApp<input type="tel" name="phone" autocomplete="tel" maxlength="22" placeholder="08xxxxxxxxxx" required value="${safe(phone)}"></label>
 </div>`
}
function readMemberProfile(form){
 const fields=form.elements
 const name=fields.namedItem('name').value.trim(),team=fields.team.value
 const phone=fields.phone.value.replace(/[ ().-]/g,'').replace(/^(?:0|\+62)/,'62')
 if(!name){fields.namedItem('name').focus();throw Error('profile')}
 if(!/^628\d{7,11}$/.test(phone)){fields.phone.focus();throw Error('phone')}
 return {name,team,phone}
}
function memberForm(register=false,keepName=''){
 const heading=register?'Buat akun':'Masuk ke jadwal'
 $main.innerHTML=`<section class="panel memberGate${register?' signup':''}">
 <div class="kicker"><span></span> MEET WITH CEO</div>
 <h2>${heading}</h2>
 <p class="hint">${register?'Isi data sekali untuk semua booking. Setelah daftar, kamu langsung masuk.':'Masuk untuk melihat kalender dan mengelola jadwalmu.'}</p>
 <form id="memberLogin">
 ${register?profileFields():''}
 <label>Username<input name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required maxlength="30" minlength="3" placeholder="${register?'Contoh: nisa.adsy':'Username kamu'}" value="${safe(keepName)}"></label>
 ${register?'<small>3–30 karakter. Gunakan huruf, angka, titik, garis bawah, atau tanda hubung.</small>':''}
 <label>Password<span class="pwField"><input name="password" type="password" required maxlength="256" autocomplete="${register?'new-password':'current-password'}" placeholder="${register?'Minimal 10 karakter':'Password kamu'}"><button type="button" id="reveal" aria-label="Tampilkan password">Lihat</button></span></label>
 <p class="error" role="alert" aria-live="polite"></p>
 <button class="primary wide" type="submit">${register?'Daftar dan masuk':'Masuk'} ${svg('arrow')}</button></form>
 <p class="memberSwitch">${register?'Sudah punya akun?':'Belum punya akun?'} <button class="link" id="toggleLogin">${register?'Masuk':'Daftar'}</button></p>
 </section>`
 const form=$('#memberLogin'),name=form.elements.username,pw=form.elements.password
 $('#reveal').onclick=e=>{
  pw.type=pw.type==='text'?'password':'text'
  e.currentTarget.textContent=pw.type==='text'?'Tutup':'Lihat'
  e.currentTarget.setAttribute('aria-label',pw.type==='text'?'Sembunyikan password':'Tampilkan password')
 }
 $('#toggleLogin').onclick=()=>memberForm(!register,name.value)
 form.onsubmit=async e=>{
  e.preventDefault()
  const btn=form.querySelector('[type=submit]'),error=form.querySelector('.error')
  if(btn.disabled)return
  error.textContent=''
  btn.disabled=true;$('#toggleLogin').disabled=true
  try{
   await call(register?'register':'login',{}, {username:name.value,password:pw.value,profile:register?readMemberProfile(form):undefined})
   pw.value=''
   accountEvents?.postMessage('signed-in')
   await boot()
  }catch(err){
   error.textContent=msgFor(err)
   btn.disabled=false;$('#toggleLogin').disabled=false
  }
 }
}
function gate(err){
 clearAccess()
 if(!admin&&err.message==='login')return memberForm()
 const login=admin&&err.message==='login'
 $main.innerHTML=`<section class="panel gate"><div class="kicker"><span></span>${admin?'RUANG ADMIN':'MEET WITH CEO'}</div>
 <h2>${login?'Masuk ke Agenda CEO':'Jadwal belum tersedia'}</h2>
 ${login?'<form id="signin"><label>Kata sandi admin<input type="password" id="pw" required autocomplete="current-password"></label><p class="error"></p><button class="primary wide">Masuk</button></form>':`<p>${msgFor(err)}</p><button class="ghost wide" data-act="reload">Muat ulang</button>`}</section>`
 if(login)$('#signin').onsubmit=async e=>{
  e.preventDefault()
  $('#signin button').disabled=true
  try{await call('login',{}, {password:$('#pw').value});await boot()}
  catch(err){if($('#signin')){$('#signin .error').textContent=err.message==='login'?'Kata sandi salah.':msgFor(err);$('#signin button').disabled=false}}
 }
}
function reshape(){
 if(!ready)return
 if(!admin&&!normal()&&(!day||!times(day,kind).length)){
  day=dates.find(v=>times(v,kind).length)||dates[0];slot=times(day,kind)[0]
 }
 render()
}
async function boot(){
 if(/^#(tim|kelola)=/.test(location.hash))history.replaceState(null,'',location.pathname+location.search)
 try{
  db=await call('list')
  ready=true;$('#nav').hidden=false
  if(!admin){
   kind=location.hash==='#okr'?5:0
   day=kind===5?dates.find(v=>times(v,kind).length)||dates[0]:first(today,kind)
   slot=times(day,kind)[0];cursor=start(day||today)
  }
  reshape()
  if(!admin&&!hasProfile())editProfile('welcome')
 }catch(e){gate(e)}
}
async function refresh(){
 if(!ready||busy||loading||dialog.open||document.hidden||(admin&&page==='hours'))return
 if(today!==iso(wib()))return location.reload()
 const id=++seq;loading=true
 try{
  const fresh=await call('list')
  if(id!==seq||busy||dialog.open||admin&&page==='hours')return
  if(JSON.stringify(db)!==JSON.stringify(fresh)){db=fresh;reshape()}
 }catch(e){if(e.message==='login')gate(e)}
 finally{loading=false}
}
async function write(action,data){
 if(!ready||busy)return
 busy=true;seq++
 const container=dialog.open?inside:$main
 document.body.classList.add('saving')
 const button=container.querySelector('.primary:not(:disabled)')
 const old=button?.innerHTML
 if(button)button.textContent='Menyimpan…'
 let stored=false
 try{
  const result=await call(action,data)
  stored=true
  db=await call('list')
  reshape()
  return result
 }catch(e){
  if(e.message==='login'){gate(e);return}
  closeBox()
  try{db=await call('list');reshape()}catch{}
  show('Periksa jadwal',`<p>${stored?'Data sudah tersimpan. Muat ulang untuk melihat status terbaru.':msgFor(e)}</p><button class="primary wide" data-act="close">Mengerti</button>`,'help')
 }finally{busy=false;document.body.classList.remove('saving');if(button?.isConnected)button.innerHTML=old}
}
async function decide(b,state,reason='',newTime={}){
 return write('decision',{id:b.id,version:b.version,state,reason,...newTime})
}
function preview(msg){
 return `<div class="wa"><strong>${svg('wa')}WhatsApp · Fonnte</strong><small>Untuk ${safe(msg.to)} · ${safe(msg.phone)}</small><p>${safe(msg.text)}</p><small>${deliveryLabel[msg.state]||'Contoh pesan'}</small></div>`
}
function action(e){
 const el=e.target.closest('button'),a=el?.dataset.act
 if(a==='reload')return location.reload()
 if(!ready||busy)return
 if(a==='close'||e.target===dialog)return closeBox()
 if(a==='logout'){call('logout').then(()=>{clearAccess();accountEvents?.postMessage('signed-out');location.reload()}).catch(()=>toast('Gagal keluar. Coba lagi.'));return}
 if(el)interact(el,a)
}
dialog.oncancel=e=>{if(busy)e.preventDefault()}
document.addEventListener('click',action)

window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
window.addEventListener('focus',refresh)
document.addEventListener('visibilitychange',refresh)
setInterval(refresh,20000)
$('#nav').hidden=true
$('#nav').innerHTML=`<button id="motion" class="motion"></button>${admin?`<a href="/jadwal/" class="home">${svg('calendar')}Booking</a><button class="home" data-act="logout">Keluar</button>`:`<button class="home" data-act="mine">${svg('booking')}Jadwal saya<span id="myCount"></span></button><button class="home" data-act="logout">Keluar</button>`}`


function motion(off){
 document.documentElement.classList.toggle('paused',off)
 let u=$('#motion')
 u.title=off?'Putar animasi':'Jeda animasi'
 u.setAttribute('aria-label',u.title);u.innerHTML=svg(off?'play':'pause')
}
motion(matchMedia('(prefers-reduced-motion:reduce)').matches)
$('#motion').onclick=()=>motion(!document.documentElement.classList.contains('paused'))
const rand=(a,b)=>a+(b-a)*Math.random()
for(let i=0;i<92;i++){
 const el=document.createElement('i'),f=i>55
 if(f)el.classList.add('floating')
 el.style.cssText=`top:${f?rand(62,90):rand(2,48)}%;left:${rand(1,99)}%;--sz:${rand(1,3)}px;--glow:${f?['#ffb879','#f9da85','#c198ff'][i%3]:'#e0defe'};--delay:${-rand(0,10)}s;--dur:${f?rand(5,11):rand(2,6)}s;--dx:${rand(-50,50)}px`
 $('.stars').append(el)
}
