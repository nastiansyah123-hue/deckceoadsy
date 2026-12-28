'use strict'
const crypto=require('node:crypto')
const env=k=>(process.env[k]||'').trim()
const token=()=>crypto.randomBytes(32).toString('hex')
const uuid=v=>typeof v==='string'&&/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(v)
const hash=s=>crypto.createHash('sha256').update(s).digest()
const equal=(x,y)=>typeof x==='string'&&typeof y==='string'&&crypto.timingSafeEqual(hash(x),hash(y))
const authSig=expiry=>crypto.createHmac('sha256',env('ADSY_RPC_SECRET')).update('admin:'+expiry+':'+env('ADMIN_PASSWORD')).digest('hex')
const adminOk=cookie=>{
 const [expiry,signature]=cookie.split('.')
 return env('ADMIN_PASSWORD').length>=16 && /^\d{13}$/.test(expiry) && Number(expiry)>Date.now() && equal(signature,authSig(expiry))
}
const publicUrl='https://deckceoadsy.com/jadwal/'
const teamNames=['Shopee & Live','TikTok','Akuisisi','CRM','Operasional','Content Creator','HC','Product Officer']
const yesDate=d=>typeof d==='string'&&/^20\d\d-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d
const integer=(v,cap)=>Number.isInteger(v)&&v>=0&&v<=cap
const span=x=>x===null||Array.isArray(x)&&x.length===2&&x.every(t=>integer(t,1439))&&x[1]-x[0]>=30
const text=(s,n)=>typeof s==='string'&&s.length<=n&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(s)
const mobile=s=>typeof s==='string'&&/^(?:0|\+?62)8\d{7,11}$/.test(s)?s.replace(/^(?:0|\+62)/,'62'):''
function validate(op,v,admin){
 if(op==='list')return {}
 if(!v||typeof v!=='object')return
 const {id,day,time,kind,team,topic,name,phone,version,revision,alerts,state,reason='',memo}=v
 const validTime=yesDate(day)&&integer(time,1439)
 if(op==='create'&&!admin&&validTime&&[0,2,3,4,5].includes(kind)&&teamNames.includes(team)&&
    text(name,55)&&name.trim()&&!/[\r\n]/.test(name)&&text(topic,300)&&topic.trim()&&mobile(phone)){
   return {day,time,kind,team,topic:topic.trim(),name:name.trim(),phone:mobile(phone)}
 }
 if(uuid(id)&&integer(version,2147483647)){
  if(admin&&op==='memo'&&text(memo,800))return {id,version,memo}
  if(op==='decision'&&['change','yes','no','cancel','done'].includes(state)&&
     (admin||['yes','cancel'].includes(state))&&text(reason,220)&&(state!=='change'||validTime)){
    return {id,version,state,reason:admin?reason.trim():'',day,time}
  }
 }
 if(!admin||!integer(revision,2147483647))return
 if(op==='alerts'&&alerts&&['new','reminder','status'].every(f=>typeof alerts[f]==='boolean'))
  return {revision,alerts:{new:alerts.new,reminder:alerts.reminder,status:alerts.status}}
 if(op==='hours'&&Array.isArray(v.hours)&&v.hours.length===7&&v.hours.every(span))return {revision,hours:v.hours}
 if(yesDate(day)&&!(day>='2026-12-29'&&day<='2026-12-31')){
  if(op==='exception'&&span(v.span))return {revision,day,span:v.span}
  if(op==='remove')return {revision,day}
 }
}
async function rpc(payload){
 const response=await fetch(env('SUPABASE_URL').replace(/\/+$/,'')+'/rest/v1/rpc/adsy_meet_v1',{
  method:'POST',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(9000),
  headers:{'content-type':'application/json',apikey:env('SUPABASE_PUBLISHABLE_KEY')},
  body:JSON.stringify({secret_key:env('ADSY_RPC_SECRET'),payload})
 })
 if(!response.ok)throw Error('supabase')
 return await response.json()
}
const clock=t=>String(Math.floor(t/60)).padStart(2,'0')+'.'+String(t%60).padStart(2,'0')
const statuses={wait:'Pengajuan meeting sedang ditinjau.',yes:'Meeting sudah dikonfirmasi.',change:'Ada usulan waktu baru. Buka Jadwal saya untuk menanggapi.',no:'Pengajuan belum disetujui.',cancel:'Meeting dibatalkan.',done:'Terima kasih sudah mengikuti meeting.'}
function toMessage(x){
 const toAdmin=x.event==='new',rem=x.event==='reminder'
 const info=toAdmin?'Pengajuan baru dari divisi '+x.team+'.':rem?'Pengingat meeting besok.':statuses[x.status]
 const date=new Date(x.day+'T00:00:00Z').toLocaleDateString('id-ID',{dateStyle:'full',timeZone:'Asia/Jakarta'})
 return {to:toAdmin?'Admin CEO':x.name,phone:toAdmin?'Nomor admin':x.phone,state:x.state,event:x.event,created:x.created,
  text:['Adsy · Meet with CEO','',info,date,clock(x.time)+' – '+clock(x.end)+' WIB','',toAdmin?'Tinjau permintaan di '+publicUrl+'admin/':'Buka Jadwal saya dari browser saat booking. '+publicUrl].join('\n')}
}
const configured=()=>Boolean(env('FONNTE_TOKEN')&&mobile(env('ADMIN_WHATSAPP')))
async function send(x){
 if(!configured())return 'unconfigured'
 const target=mobile(x.event==='new'?env('ADMIN_WHATSAPP'):x.phone)
 if(!target)return 'failed'
 const form=new FormData()
 form.set('target',target);form.set('countryCode','0');form.set('message',toMessage(x).text)
 try{
  const resp=await fetch('https://api.fonnte.com/send',{method:'POST',headers:{Authorization:env('FONNTE_TOKEN')},
   body:form,redirect:'error',signal:AbortSignal.timeout(6000)})
  const reply=await resp.json()
  return resp.ok&&reply.status===true?'accepted':reply.status===false?'failed':'unknown'
 }catch{return 'unknown'}
}
async function drain(id,daily=false){
 const {items}=await rpc({action:'collect',id,daily})
 if(!Array.isArray(items))throw Error('queue')
 const results=[]
 for(let i=0;i<items.length;i+=5){
  const batch=await Promise.all(items.slice(i,i+5).map(async x=>({id:x.id,state:await send(x)})))
  await rpc({action:'report',data:batch})
  results.push(...batch.map(x=>x.state))
 }
 return results
}
module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store, max-age=0')
 res.setHeader('Content-Type','application/json; charset=utf-8')
 res.setHeader('X-Content-Type-Options','nosniff')
 const cookies=[]
 const reply=(code,d)=>{if(cookies.length)res.setHeader('Set-Cookie',cookies);res.statusCode=code;res.end(JSON.stringify(d))}
 const fail=(error,code=400)=>reply(code,{error})
 const jar=Object.fromEntries((req.headers.cookie||'').split(';').map(s=>s.trim().split('=')))
 const cookie=(k,v,age)=>cookies.push(k+'='+v+'; Path=/api/jadwal; Max-Age='+age+'; HttpOnly; Secure; SameSite=Lax')
 if(!/^https:\/\/[a-z0-9-]+\.supabase\.co\/*$/.test(env('SUPABASE_URL'))||
   !/^sb_publishable_[A-Za-z0-9_-]{15,}$/.test(env('SUPABASE_PUBLISHABLE_KEY'))||
   env('ADSY_RPC_SECRET').length<32||env('ADMIN_PASSWORD').length<16)return fail('config',503)
 try{
  if(req.method==='GET'){
   if(req.headers.authorization){
    if(env('CRON_SECRET').length<16||!equal(req.headers.authorization,'Bearer '+env('CRON_SECRET')))return fail('forbidden',403)
    const results=await drain(null,true)
    return reply(200,{processed:results.length,accepted:results.filter(s=>s==='accepted').length})
   }
   const ping=await rpc({action:'ping'})
   return ping?.ok?reply(200,{status:'terhubung'}):fail('config',503)
  }
  if(req.method!=='POST')return fail('method',405)
  if(req.headers['sec-fetch-site']&& !['same-origin','none'].includes(req.headers['sec-fetch-site']))return fail('forbidden',403)
  if(!/^application\/json\b/i.test(req.headers['content-type']||''))return fail('format',415)
  if(Number(req.headers['content-length'])>10000)return fail('invalid',413)
  let args
  try{const raw=req.body;args=typeof raw==='string'?JSON.parse(raw):raw}catch{return fail('invalid')}
  if(!args||typeof args!=='object')return fail('invalid')
  const {action,admin=false,data={}}=args
  if(typeof admin!=='boolean')return fail('invalid')
  if(action==='logout'){cookie('adsy_admin','',0);return reply(200,{ok:true})}
  if(action==='login'){
   if(!equal(args.password,env('ADMIN_PASSWORD'))){await new Promise(r=>setTimeout(r,750));return fail('login',401)}
   const until=Date.now()+8*3600000
   cookie('adsy_admin',until+'.'+authSig(until),8*3600)
   return reply(200,{ok:true})
  }
  if(admin&&!adminOk(jar.adsy_admin||''))return fail('login',401)
  const checked=validate(action,data,admin)
  if(!checked)return fail('invalid')
  const invite=uuid(args.invite)?args.invite:jar.adsy_team
  if(!admin&&!uuid(invite))return fail('invite',401)
  const device=/^[0-9a-f]{64}$/.test(jar.adsy_device||'')?jar.adsy_device:token()
  if(!admin&&action!=='list'&&!jar.adsy_device)return fail('cookie',401)
  const payload={action,data:checked,admin,invite,owner:hash(device).toString('hex')}
  const result=await rpc(payload)
  if(!result||result.error)return fail(result?.error||'db',409)
  if(action==='list'){
   if(!admin){
    cookie('adsy_device',device,15552000);cookie('adsy_team',invite,15552000)
   }else{
    result.messages=result.messages.map(toMessage)
    result.waReady=configured()
    result.cronReady=env('CRON_SECRET').length>=16
   }
  }
  if(['decision','create'].includes(action)&&result.id){
   try{result.delivery=await drain(result.id)}catch{result.delivery=['unknown']}
  }
  return reply(200,result)
 }catch{return fail('db',502)}
}

