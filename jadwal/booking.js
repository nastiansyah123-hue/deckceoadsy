
'use strict'
let kind=0,day="",cursor=start(today),slot,draft=null
const normal=()=>kind!==5
function render(){
 const reg=normal()
 $('#myCount').textContent=mine().length||''
 $('.intro').innerHTML=`<div class="kicker"><span></span>${reg?'JADWAL PERTEMUAN':'SPECIAL MEETING'}</div><h1>${reg?'Meet with <em>CEO</em>':'Diskusi OKR <em>2027</em>'}</h1><p>${reg?'Pilih tanggal, durasi, dan jam yang cocok untukmu.':'29–31 Desember 2026 · Satu sesi per divisi · 115 menit efektif'}</p>`
 $('#switch').innerHTML=`<div class="tabs"><button data-act="regular" class="${reg?'on':''}">${svg('calendar')}Meeting rutin</button><button data-act="special" class="${reg?'':'on'}">${svg('spark')}Special Meeting</button></div><span class="zone">${svg('globe')} Yogyakarta · WIB</span>`
 if(reg&&(!day||!times(day,kind).length))day=civil(cursor).find(d=>times(d,kind).length)||''
 let free=times(day,kind)
 if(!free.includes(slot))slot=free[0]
 const durationsRow=`<div class="length"><h2>Durasi</h2><div class="lengthOptions" role="group" aria-label="Durasi meeting">${[0,2,3,4].map(i=>`<button data-kind="${i}" aria-pressed="${kind===i}">${durations[i]} menit</button>`).join('')}</div></div>`
 let cal=calendar(cursor,day,d=>times(d,kind).length>0)
 const chosen=`<div class="timeRow"><h2>Jam tersedia <small class="mobileWib">WIB</small></h2><span class="count">${free.length} slot</span></div><p class="when">${svg('calendar')}${day?fmt(day):month(cursor)}</p>`
 const slots=`<div class="times">${free.map(t=>`<button data-time="${t}" aria-pressed="${t===slot}" class="${t===slot?'selected':''}">${tick(t)}</button>`).join('')}</div>`
 const cta=`<div class="continue">${slot===undefined?'':`<p>${svg('clock')}${range({time:slot,kind})} WIB</p>`}<button class="primary wide" data-act="nextForm" ${slot===undefined?'disabled':''}>Lanjutkan ${svg('arrow')}</button></div>`
 $main.innerHTML=reg?`<div class="book panel simple">
 <section id="calendar">${cal}<div class="legend"><span><i></i>Tersedia</span><span><i></i>Terpilih</span><span><i></i>Tutup</span></div></section>
 <section id="time">${durationsRow}${chosen}${free.length?slots:'<div class="blank">Tidak ada waktu yang sesuai bulan ini. Coba bulan lain atau durasi lebih pendek.</div>'}${cta}</section></div>`:
 `<div class="panel special"><div class="timeRow"><h2>Diskusi OKR &amp; Target 2027</h2><span class="count">${db.entries.filter(b=>active(b)&&b.kind===5).length} / 8 divisi</span></div>
 <div class="specialGrid">${dates.map(d=>`<div><h3>${fmt(d,true)}</h3>${special.map(([t,e],j)=>{
 const taken=db.entries.find(b=>active(b)&&b.day===d&&b.time===t)
 return `<button class="kind ${day===d&&slot===t?'selected':''}" data-ev="${d}" data-time="${t}" ${taken||!times(d,5).includes(t)?'disabled':''}>${svg(['up','sun','set'][j])}<span><b>${tick(t)} – ${tick(e)}</b><small>${taken?safe(taken.team):times(d,5).includes(t)?'Tersedia':'Lewat'}</small></span>${taken?svg('lock'):''}</button>`
 }).join('')}</div>`).join('')}</div><div class="specialFoot"><p>Jeda Zuhur 11.40–12.30 · Asar 15.10–15.35 WIB<br>Shopee &amp; Live mengikuti satu sesi gabungan.</p>${cta}</div></div>`
 $main.insertAdjacentHTML('beforeend',`<div class="note">${svg('bell')}<span>Pengajuan ditinjau CEO. Pantau status di <button data-act="mine">Jadwal saya</button>.</span></div>`)
}
function form(){
 const b=draft||{}
 const taken=t=>kind===5&&db.entries.some(r=>r.kind===5&&r.team===t&&active(r))
 show('Detail pengajuan',`<div class="who">${badge(kind)}<div><strong>${types[kind]}</strong><small>${fmt(day)} · ${range({time:slot,kind})} WIB</small></div></div>
 <form id="req"><p class="hint">Gunakan nomor WhatsApp aktif milikmu untuk menerima kabar jadwal.</p>
 <label>Nama lengkap<input name="name" maxlength="55" placeholder="Nama kamu" required pattern=".*\\S.*" value="${safe(b.name||'')}"></label>
 <label>Divisi<select name="team" required><option value="">Pilih divisi</option>${teams.map(t=>`<option value="${safe(t)}" ${t===b.team?'selected':''} ${taken(t)?'disabled':''}>${safe(t)}${taken(t)?' · Terisi':''}</option>`).join('')}</select></label>
 <label>WhatsApp<input type="tel" name="phone" maxlength="16" placeholder="08xxxxxxxxxx" pattern="(08|628|\\+628)[0-9]{7,11}" title="Gunakan nomor Indonesia dengan awalan 08 atau 628" value="${safe(b.phone||'')}" required></label>
 <label>Topik pembahasan<textarea name="topic" maxlength="300" required placeholder="Apa yang ingin kamu diskusikan?">${safe(b.topic||'')}</textarea></label>
 <button class="primary wide">Tinjau pengajuan ${svg('arrow')}</button></form>`)
 $('#req').onsubmit=e=>{
 e.preventDefault()
 let obj=Object.fromEntries(new FormData(e.target))
 if(!obj.topic.trim()||!obj.name.trim()){e.target.querySelector('textarea').focus();return}
 draft={...obj,day,time:slot,kind,status:'wait'}
 show('Tinjau pengajuan',info(draft)+`<p class="hint">Dengan mengajukan meeting, kamu setuju menerima notifikasi WhatsApp terkait jadwal ini. Kelola pengajuan dari browser yang sama.</p><div class="buttons"><button data-act="edit" class="ghost">Ubah</button><button class="primary" data-act="send">Ajukan meeting ${svg('arrow')}</button></div>`)
 }
}
async function confirmBooking(){
 if(!draft)return
 const result=await write('create',draft)
 if(!result)return
 draft=null
 show('Pengajuan tersimpan',`<p>Menunggu persetujuan CEO. Buka Jadwal saya di browser ini untuk memantau atau membatalkan pengajuan.</p><button class="primary wide" data-act="mine">Jadwal saya</button>`,'done')
}
function mineBox(){
 show('Jadwal saya',mine().length?mine().map(b=>`<button class="entry" data-view="${b.id}">${badge(b.kind)}<span><b>${types[b.kind]}</b><small>${fmt(b.day,true)} · ${tick(b.time)}</small></span>${flag(b)}${svg('chev')}</button>`).join(''):'<p>Belum ada pengajuan di browser ini. Pilih jadwal untuk mulai.</p>')
}
function viewMy(b){
 show('Detail meeting',info(b)+(b.status==='change'?'<p>CEO mengusulkan jam baru di atas. Konfirmasi jika waktunya sesuai.</p>':'')+`<div class="buttons">${active(b)&&b.status!=='done'?`<button class="danger" data-cancel="${b.id}">${b.status==='change'?'Tolak usulan':'Batalkan'}</button>`:''}${b.status==='change'?`<button class="primary" data-accept="${b.id}">Terima jadwal</button>`:'<button data-act="mine" class="ghost">Kembali</button>'}</div>`)
}
async function interact(el,a){
 const d=el.dataset

 if(a==='mine')return mineBox()
 if(d.view)return viewMy(get(d.view))
 if(d.cancel)return show('Batalkan pengajuan?',`<p>Jam ini akan tersedia lagi.</p><div class="buttons"><button class="ghost" data-view="${d.cancel}">Kembali</button><button class="danger" data-drop="${d.cancel}">Ya, batalkan</button></div>`,'undo')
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
 else if(d.date){day=d.date;slot=undefined}
 else if(d.time!==undefined){slot=+d.time;if(d.ev)day=d.ev}
 else return
 render()
 if(innerWidth<761&&normal()&&d.date)$('#time').scrollIntoView({block:'nearest'})
}
window.addEventListener('hashchange',()=>{if(!ready||busy)return;if(dialog.open)closeBox();interact(document.body,location.hash==='#okr'?'special':'regular')})
boot()
