
'use strict'
let kind=0,day="",cursor=start(today),slot,draft=null
const normal=()=>kind!==5
function render(){
 const reg=normal()
 $('#myCount').textContent=mine().length||''
 updateCalendarView($('.intro'),`<div class="kicker"><span></span>${reg?'JADWAL PERTEMUAN':'SPECIAL MEETING'}</div><h1>${reg?'Meet with <em>CEO</em>':'Diskusi OKR <em>2027</em>'}</h1><p>${reg?'Pilih tanggal, durasi, dan jam yang cocok untukmu.':'29–31 Desember 2026 · Satu sesi per divisi · 115 menit efektif'}</p>`)
 updateCalendarView($('#switch'),`<div class="tabs"><button data-act="regular" class="${reg?'on':''}">${svg('calendar')}Meeting rutin</button><button data-act="special" class="${reg?'':'on'}">${svg('spark')}Special Meeting</button></div><span class="zone">${svg('globe')} Yogyakarta · WIB</span>`)
 if(reg&&(!day||!times(day,kind).length))day=civil(cursor).find(d=>times(d,kind).length)||''
 let free=times(day,kind)
 if(!free.includes(slot))slot=free[0]
 const durationsRow=`<div class="length"><h2>Durasi</h2><div class="lengthOptions" role="group" aria-label="Durasi meeting">${[0,2,3,4].map(i=>`<button data-kind="${i}" aria-pressed="${kind===i}">${durations[i]} menit</button>`).join('')}</div></div>`
 let cal=calendar(cursor,day,d=>times(d,kind).length>0)
 const chosen=`<div class="timeRow"><h2>Jam tersedia <small class="mobileWib">WIB</small></h2><span class="count">${free.length} slot</span></div><p class="when">${svg('calendar')}${day?fmt(day):month(cursor)}</p>`
 const slots=`<div class="times">${free.map(t=>`<button data-time="${t}" aria-pressed="${t===slot}" class="${t===slot?'selected':''}">${tick(t)}</button>`).join('')}</div>`
 const cta=`<div class="continue">${slot===undefined?'':`<p>${svg('clock')}${range({time:slot,kind})} WIB</p>`}<button class="primary wide" data-act="nextForm" ${slot===undefined?'disabled':''}>Lanjutkan ${svg('arrow')}</button></div>`
 const panel=reg?`<div class="book panel simple">
 <section id="calendar">${cal}<div class="legend"><span><i></i>Tersedia</span><span><i></i>Terpilih</span><span><i></i>Tutup</span></div></section>
 <section id="time">${durationsRow}${chosen}${free.length?slots:'<div class="blank">Tidak ada waktu yang sesuai bulan ini. Coba bulan lain atau durasi lebih pendek.</div>'}${cta}</section></div>`:
 `<div class="panel special"><div class="timeRow"><h2>Diskusi OKR &amp; Target 2027</h2><span class="count">${db.entries.filter(b=>active(b)&&b.kind===5).length} / 8 divisi</span></div>
 <div class="specialGrid">${dates.map(d=>`<div><h3>${fmt(d,true)}</h3>${special.map(([t,e],j)=>{
 const taken=db.entries.find(b=>active(b)&&b.day===d&&b.time===t)
 return `<button class="kind ${day===d&&slot===t?'selected':''}" aria-pressed="${day===d&&slot===t}" data-ev="${d}" data-time="${t}" ${taken||!times(d,5).includes(t)?'disabled':''}>${svg(['up','sun','set'][j])}<span><b>${tick(t)} – ${tick(e)}</b><small>${taken?safe(taken.team):times(d,5).includes(t)?'Tersedia':'Lewat'}</small></span>${taken?svg('lock'):''}</button>`
 }).join('')}</div>`).join('')}</div><div class="specialFoot"><p>Jeda Zuhur 11.40–12.30 · Asar 15.10–15.35 WIB<br>Shopee &amp; Live mengikuti satu sesi gabungan.</p>${cta}</div></div>`
 updateCalendarView($main,panel+`<div class="note">${svg('bell')}<span>${reg?'Pengajuan ditinjau CEO.':'Jadwal OKR langsung disetujui setelah kamu konfirmasi.'} Lihat detail di <button data-act="mine">Jadwal saya</button>.</span></div>`)
}
function form(){
 const b=draft||{}
 const taken=t=>kind===5&&db.entries.some(r=>r.kind===5&&r.team===t&&active(r))
 show(normal()?'Detail pengajuan':'Data peserta OKR',`<div class="who">${badge(kind)}<div><strong>${types[kind]}</strong><small>${fmt(day)} · ${range({time:slot,kind})} WIB</small></div></div>
 <form id="req"><p class="hint">Gunakan nomor WhatsApp aktif milikmu untuk menerima kabar jadwal.</p>
 <label>Nama lengkap<input name="name" maxlength="55" placeholder="Nama kamu" required pattern=".*\\S.*" value="${safe(b.name||'')}"></label>
 <label>Divisi<select name="team" required><option value="">Pilih divisi</option>${teams.map(t=>`<option value="${safe(t)}" ${t===b.team?'selected':''} ${taken(t)?'disabled':''}>${safe(t)}${taken(t)?' · Terisi':''}</option>`).join('')}</select></label>
 <label>WhatsApp<input type="tel" name="phone" maxlength="16" placeholder="08xxxxxxxxxx" pattern="(08|628|\\+628)[0-9]{7,11}" title="Gunakan nomor Indonesia dengan awalan 08 atau 628" value="${safe(b.phone||'')}" required></label>
 ${normal()?`<label>Topik pembahasan<textarea name="topic" maxlength="300" required placeholder="Apa yang ingin kamu diskusikan?">${safe(b.topic||'')}</textarea></label>`:''}
 <button class="primary wide">${normal()?'Tinjau pengajuan':'Periksa jadwal'} ${svg('arrow')}</button></form>`)
 $('#req').onsubmit=e=>{
 e.preventDefault()
 let obj=Object.fromEntries(new FormData(e.target))
 if(!normal())obj.topic=types[kind]
 for(const key of ['name','topic']){
  if(!obj[key].trim()){
   e.target.elements[key].focus()
   toast(key==='name'?'Isi nama lengkapmu.':'Isi topik pembahasan.')
   return
  }
 }
 draft={...obj,day,time:slot,kind,status:normal()?'wait':'draft'}
 show(normal()?'Tinjau pengajuan':'Konfirmasi jadwal OKR',info(draft)+`<p class="hint">${normal()?'':'Pastikan divisi dan waktunya benar. Sesi langsung dikonfirmasi saat kamu memesan. '}Dengan melanjutkan, kamu setuju menerima notifikasi WhatsApp tentang jadwal ini.</p><div class="buttons"><button data-act="edit" class="ghost">Ubah</button><button class="primary" data-act="send">${normal()?'Ajukan meeting':'Pesan sesi OKR'} ${svg('arrow')}</button></div>`)
 }
}
async function confirmBooking(){
 if(!draft)return
 const result=await write('create',draft)
 if(!result)return
 const saved=db.entries.find(b=>b.mine&&b.id===result.id)
 draft=null
 if(saved?.kind===5&&saved.status==='yes'){
  show('Jadwal OKR disetujui',`<p><strong>${safe(saved.team)}</strong><br>${fmt(saved.day)}<br>${range(saved)} WIB</p><p>Sesi sudah tercatat. Buka Jadwal saya di akunmu untuk mengubah atau menghapus sesi.</p><button class="primary wide" data-act="mine">Jadwal saya</button>`,'done')
  return
 }
 if(!saved||saved.status!=='wait'){
  show('Jadwal tersimpan','<p>Lihat status terbaru di Jadwal saya.</p><button class="primary wide" data-act="mine">Jadwal saya</button>','done')
  return
 }
 show('Pengajuan tersimpan',`<p>Menunggu persetujuan CEO. Buka Jadwal saya di akunmu untuk mengelola pengajuan.</p><button class="primary wide" data-act="mine">Jadwal saya</button>`,'done')
}
function mineBox(){
 show('Jadwal saya',`<p class="hint">Masuk sebagai <strong>@${safe(db.username)}</strong></p>`+(mine().length?mine().map(b=>`<button class="entry" data-view="${b.id}">${badge(b.kind)}<span><b>${types[b.kind]}</b><small>${fmt(b.day,true)} · ${tick(b.time)}</small></span>${flag(b)}${svg('chev')}</button>`).join(''):'<p>Belum ada booking di akunmu. Pilih jadwal untuk mulai.</p>'))
}
function canManage(b){
 return b&&['wait','yes','change'].includes(b.status)&&(b.day>today||b.day===today&&b.time>wib().getUTCHours()*60+wib().getUTCMinutes())
}
function changeMyTime(b){
 if(!canManage(b))return
 const special=b.kind===5
 const options=d=>times(d,b.kind,b.id).filter(t=>d!==b.day||t!==b.time)
 const daysFree=special?dates.filter(d=>options(d).length):[]
 const initial=special?daysFree[0]:options(b.day).length?b.day:today
 const datesControl=special?`<select id="newDay" required>${daysFree.map(d=>`<option value="${d}">${fmt(d)}</option>`).join('')}</select>`:`<input id="newDay" type="date" min="${today}" value="${initial}" required>`
 const back=`<button type="button" data-view="${b.id}" class="ghost">Kembali</button>`
 if(special&&!initial)return show('Ubah jadwal','<p>Semua sesi lain sudah terisi. Jadwalmu tetap tersimpan.</p>'+back)
 show('Ubah jadwal',`<p><strong>${safe(b.team)}</strong><br>${fmt(b.day)} · ${range(b)} WIB</p>
 <form id="moveMine"><label>Tanggal baru${datesControl}</label><label>Jam baru (WIB)<select required id="newTime"></select></label>
 <p class="hint">Slot lama dilepas setelah perubahan berhasil disimpan. ${special?'Sesi OKR langsung disetujui.':'Waktu baru perlu persetujuan admin.'}</p>
 <div class="buttons">${back}<button class="primary">Simpan perubahan</button></div></form>`)
 const dayInput=$('#newDay'),timeInput=$('#newTime')
 dayInput.onchange=()=>{
  const choices=options(dayInput.value)
  timeInput.innerHTML=choices.map(t=>`<option value="${t}">${range({kind:b.kind,time:t})}</option>`).join('')||'<option value="">Pilih tanggal lain</option>'
  $('#moveMine .primary').disabled=!choices.length
 }
 dayInput.onchange()
 $('#moveMine').onsubmit=async e=>{
  e.preventDefault()
  const day=dayInput.value,time=Number(timeInput.value)
  if(!options(day).includes(time))return dayInput.onchange()
  if(!await write('reschedule',{id:b.id,version:b.version,day,time}))return
  const saved=get(b.id)
  if(!saved)return closeBox()
  show('Jadwal diperbarui',`<p><strong>${fmt(saved.day)} · ${range(saved)} WIB</strong></p>${flag(saved)}<p>${saved.status==='yes'?'Sesi OKR sudah dikonfirmasi.':'Jadwal baru menunggu persetujuan admin.'}</p><button class="primary wide" data-act="mine">Jadwal saya</button>`,'done')
 }
}
function viewMy(b){
 if(!b)return
 const editable=canManage(b)
 show('Detail meeting',info(b)+
  (b.status==='change'?`<p>Admin mengusulkan jam baru. Konfirmasi jika sesuai.</p><button class="primary wide" data-accept="${b.id}">Terima jadwal</button>`:'')+
  (editable?`<div class="buttons"><button class="ghost" data-reschedule="${b.id}">Ubah jadwal</button><button class="danger" data-erase="${b.id}">Hapus booking</button></div>`:'')+
  `<div class="buttons"><button class="ghost" data-act="mine">Kembali</button>${editable?`<button class="link" data-cancel="${b.id}">${b.status==='change'?'Tolak usulan':'Batalkan'}</button>`:''}</div>`)

}
async function interact(el,a){
 const d=el.dataset

 if(a==='mine')return mineBox()
 if(d.view)return viewMy(get(d.view))
 if(d.reschedule)return changeMyTime(get(d.reschedule))
 if(d.erase&&canManage(get(d.erase)))return askDelete(get(d.erase))
 if(d.cancel)return show('Batalkan jadwal?',`<p>Jam ini akan tersedia lagi dan riwayat pembatalan tetap tersimpan.</p><div class="buttons"><button class="ghost" data-view="${d.cancel}">Kembali</button><button class="danger" data-drop="${d.cancel}">Ya, batalkan</button></div>`,'undo')
 if(d.accept||d.drop){
 const b=get(d.accept||d.drop)
 if(await decide(b,d.accept?'yes':'cancel'))mineBox();return
 }
 if(a==='send')return confirmBooking()
 if(a==='nextForm'||a==='edit'){if(a==='nextForm')draft=null;return form()}
 if(a==='special'){history.replaceState(null,'','#okr');kind=5;day=dates.find(x=>times(x,5).length)||dates[0];slot=times(day,5)[0]}
 else if(a==='regular'||d.kind!==undefined){
 if(kind===5){day='';slot=undefined;cursor=start(first(today,0)||today);history.replaceState(null,'',location.pathname)}
 kind=+(d.kind||0)
 if(!times(day,kind).length){const before=day;day=civil(cursor).find(d=>times(d,kind).length)||'';if(before&&before!==day)toast(day?'Durasi ini tersedia mulai '+fmt(day)+'.':'Tidak ada jam yang cocok untuk durasi ini bulan ini.')}
 if(day)cursor=start(day)
 }
 else if(a==='prev'||a==='next'){cursor=shift(cursor,a==='next'?1:-1);day='';slot=undefined}
 else if(d.date){if(day===d.date)return;day=d.date;slot=undefined}
 else if(d.time!==undefined){
  slot=+d.time
  if(d.ev)day=d.ev
  for(const btn of $main.querySelectorAll('[data-time]')){
   const chosen=+btn.dataset.time===slot&&(!btn.dataset.ev||btn.dataset.ev===day)
   btn.classList.toggle('selected',chosen)
   btn.setAttribute('aria-pressed',String(chosen))
  }
  const rangeLabel=$main.querySelector('.continue p')
  if(rangeLabel)rangeLabel.lastChild.textContent=range({kind,time:slot})+' WIB'
  return
 }
 else return
 render()

}
window.addEventListener('hashchange',()=>{if(!ready||busy)return;if(dialog.open)closeBox();interact(document.body,location.hash==='#okr'?'special':'regular')})
boot()
