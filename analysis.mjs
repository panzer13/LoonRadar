import { readFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import { runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'

// Offline regression suite. Run only with reviewed repository code.
// Combine the reviewed modules in dependency order for the existing VM mocks.
const modules=['storage','statistics','traffic','platforms','snapshots','journal','delivery','schedule','lifecycle','checks','maintenance','inspection','diagnostics']
const source=modules.map(name=>readFileSync(new URL('./'+name+'.ts',import.meta.url),'utf8')).join('\n')
const code=stripTypeScriptTypes(source.replace(/^import .*$/gm,'').replace(/^export /gm,''))
const minute=60000, start=Date.UTC(2026,0,2,10),version=JSON.parse(readFileSync('script.json')).version
let now=start,read
class Clock extends Date {static now(){return now}}
const vault=new Map()
const api=runInNewContext(code+'\n;({history812,historicalBoard8311,scopeKey,selectBoard816,epoch525,boardNeed814,repairBoard814,trial540,lightStandard823,setLightStandard823,reserveExit835,ownDiagV53,nextRefresh,includeDirectV53,setDirectV53,event538,peerPaused,recover518,overdue535,noteTap,queue532,receipt532,journalV53,distribution529,setDistribution529,dns,choose525,full525,audit525,stats525,maintenanceResult,priorityAI524,period523,choosePeriod523,maintenanceState523,summary520,maintain518,toggleMaintenance,latencyAuto,flowLayout,residualLabel,refreshBoard,chooseScope,flowScope,tunnelChanged,lightCheckAt,runSites,resultTimes,basic,latest502,previousBase,commit,item,retryTarget,tunnelBadge,get,memo,boot481,upgradeRequest,markWidget,startWidget,requestPeers,peerResult,schedule,balancedJobs,maintenanceOn,nodeBoard,rangeFrom,trafficPercent,boardStamp,savedBoard,frame,update,override:(f)=>{cachedRoutes=f.routes;report=f.report;backlog=f.backlog;basic=f.basic;autoRefresh=f.auto;context=f.context}})',{
  success:()=>true,probe:async()=>({state:'可达'}),policies:async()=>[],Date:Clock,read:(...args)=>read(...args),vault,sources:[],targets:Array(12).fill('test'),indices:i=>[i],setTimeout,clearTimeout
})
{
 assert.equal(api.trial540(),'B')
 assert(api.setLightStandard823(1))
 assert.equal(api.lightStandard823(),1)
 assert(api.setLightStandard823(2))
 assert(!api.setLightStandard823(3))
 const st={startedAt:now-3*3600000}
 api.memo('ip',{when:now-89*minute,next:now-minute,ok:true})
 assert(!api.reserveExit835(st,now+2450,'大'))
 api.memo('ip',{when:now-95*minute,next:now-minute,ok:true})
 assert(!api.reserveExit835(st,now+1800,'大'))
 assert(!api.reserveExit835(st,now+2450,'中'))
 assert(api.reserveExit835(st,now+2450,'大'))
 now+=11*minute
 assert(!api.reserveExit835(st,now+2450,'竖屏'))
 now+=11*minute
 assert(api.reserveExit835(st,now+2450,'维护'))
 vault.clear()
 now=start
 for(const [size,slot,delay] of [['小','p1',36],['中','p1',24],['大','p1',12],['竖屏','默认',0],['竖屏','p1',6]]){
  for(const mode of ['routine','tap','maintenance']){
   const run={size,version,begin:now,tag:'demo',slot,source:'常规'}
   if(mode==='tap')run.tapAt=now
   if(mode==='maintenance')run.handoff546={at:now}
   const retryAt=now+110000
   api.ownDiagV53.set(run,{tag:run.tag,stage:'调用界面提交',mcp:'正常',basic:now,retryAt})
   const initial=api.schedule(run).date
   if(mode==='routine')assert.equal(initial,retryAt)
   assert.equal(api.nextRefresh(run)-initial,mode==='routine'?delay*1000:0)
  }
 }
 console.log('PASS render modes and phased routine checks')
}
assert.equal(api.maintenanceOn(),false)
assert.equal(api.latencyAuto(),false)
assert.equal(await api.maintain518(),false)
assert.equal(api.get('tick518'),null)
const run={size:'大',tag:'test',version}
const put=api.memo
put('post452小',{version,at:start,begin:start,basic:start,card:true})
for(const t of [15,20,25,30,45]){
 now=start+t*minute
 put('post452大',{...run,at:now,basic:now,card:true})
 const request=api.requestPeers(run)
 assert.equal(request,[20,30,45].includes(t))
 if(request)api.peerResult(run,true)
}
assert.equal(api.get('peer5300小').returns,3)
now+=minute
let small=api.startWidget('systemSmall')
api.markWidget(small,'基础',{basic:now,mcp:'正常'})
api.markWidget(small,'已提交',{card:'小号',date:now+15*minute})
assert.equal(api.get('peer5300小').attempts,0)
assert.equal(api.get('peer5300小').answers,1)
now+=21*minute
put('post452大',{...run,at:now,basic:now,card:true})
assert.ok(api.requestPeers(run))
console.log('PASS two retries, pause, reactivation, response, automation off')
vault.clear()
put('diag452大',{mcp:'正常',untested:10,budgetSkip:true,skipFill:true})
assert.equal(api.schedule(run).date-now,5*minute)
put('next454大',{version,date:now-minute})
assert.equal(api.schedule({...run,id:'button'}).date-now,minute)
vault.clear()
put('quick451',{id:'manual',source:'基础按钮',when:now,version})
assert.equal(api.startWidget('systemSmall').id,'manual')
now+=minute
assert.equal(api.startWidget('systemLarge').id,'')
put('post452竖屏',{...run,size:'竖屏',at:now-minute,basic:now-minute,card:true})
put('post452大',{...run,at:now,basic:now,coverageAt:now-1000,card:true})
assert.equal(api.requestPeers(run),true)
assert.equal(api.requestPeers(run),false)
vault.clear()
put('diag452大',{mcp:'正常',untested:12,mediaBatch:2,aiBatch:2,budgetSkip:true})
assert.equal(api.schedule(run).rounds,0)
assert.equal(api.schedule(run).date,now+5*minute)
console.log('PASS delayed peer, fresh service results, cooldown, interrupted batch')
vault.clear()
const fresh=api.resultTimes({entries:[{when:now-2500}],dnsWhen:now-500,ipChecked:now-1500})
assert.equal(fresh.length,14)
assert.equal(fresh[12],now-1500)
assert.equal(api.resultTimes({routeUnverified:true}).length,0)
const other={...run,size:'竖屏',begin:now-4000,at:now-1000,basic:now-120000,card:true}
put('post452大',{...run,at:now,basic:now-120000,card:true,coverage:fresh})
put('post452竖屏',{...other,coverage:fresh})
assert.equal(api.requestPeers(run),false)
put('post452竖屏',{...other,coverage:fresh.map((v,i)=>i===0?0:v)})
assert.equal(api.requestPeers(run),true)
vault.clear()
put('post452大',{version:'5.2.5',at:now-minute,begin:now-minute,basic:now-minute,card:true})
for(const [dt,ok] of [[0,true],[4,false],[1,true],[6,false]]){
 now+=dt*minute
 const current={...run,size:'中',at:now,basic:now,card:true}
 put('post452中',current)
 assert.equal(api.requestPeers(current),ok)
}
console.log('PASS stale large version, bounded retries and overlapping service commits')
vault.clear()
const base={at510:now,neId:1,count:2,nodes:{A:1,B:1},downloadBytes:90,uploadBytes:10}
const one={...base,count:1,nodes:{A:1},downloadBytes:60,uploadBytes:5}
read=async (tool,args)=>tool==='loon_request_top'?undefined:args.policy==='A'?one:undefined
const b=await api.nodeBoard(base,now+2000,0)
assert.ok(b.partial&&b.miss===1)
assert.equal(api.trafficPercent(65,100),'65.0%')
assert.equal(api.trafficPercent(1,2000),'<0.1%')
assert.equal(api.trafficPercent(0,0),'—')
assert.equal(api.rangeFrom(2,now),now-86400000)
assert.equal(new Date(api.rangeFrom(1,now)).getHours(),0)
assert.equal(api.savedBoard(1),undefined)
for(const [down,up] of [[120,10],[90,20],[80,10],[90,10]]){
 vault.clear()
 let calls=0
 read=async (tool,args)=>tool==='loon_request_top'?undefined:args.policy==='A'?one:args.policy?{...one,nodes:{B:1},downloadBytes:30}:(calls++,{...base,downloadBytes:down,uploadBytes:up})
 const board=await api.nodeBoard(base,now+2000,0)
 assert.equal(board.partial,down!==90||up!==10)
 assert.equal(calls,board.partial?2:1)
 assert.equal(api.boardStamp(board,now).includes('变化中'),board.partial)
 for(const [field,total] of [['down',down],['up',up]])assert.equal(board.rows.reduce((n,r)=>n+r[field],0),total)
}
vault.clear()
read=async(_,args)=>args.policy?one:{...base,neId:2}
assert.equal(await api.nodeBoard(base,now+1000,0),undefined)
put('nodeBoard510v5.1',{at:now,scope:1,rows:[],from:api.rangeFrom(1,now)-86400000})
assert.equal(api.savedBoard(1),undefined)
for(const idx of [8,10]){
 vault.clear()
 put('skip518.batch',{[idx]:{at:now-5*minute,note:'组件预算不足，保留上次结果'}})
 put('turn520','media')
 for(const target of [idx,0]){
   let actual
   await api.update({scope:JSON.stringify(['test','rule']),selection:'[]',paths:Array(12).fill('DIRECT'),extra:{},match:async links=>links.map(()=>'DIRECT')},'auto',true,()=>{},now+3000,ids=>{actual=ids},true)
   assert.deepEqual([...actual],[target])
   now+=5*minute
 }
}
console.log('PASS Gemini and Grok before media with next turn preserved')
console.log('PASS byte drift, nonnegative conservation, deadline fallback, tunnel and midnight')
vault.clear()
const c={scope:JSON.stringify(['test','rule']),selection:'[]',paths:Array(12).fill('DIRECT'),extra:{},match:async links=>links.map(()=>'DIRECT')}
read=async()=>({flowMode:'rule',activeProfile:'test'})
put('lastMinimal520',0)
for(const expected of [0,6]){
 let batch
 put('lastMinimal520',0)
 await api.update(c,'auto',true,()=>{},now+3000,ids=>{batch=ids},true)
 assert.deepEqual([...batch],[expected])
 assert.equal(api.get('site'+expected).state,'可达')
 assert.match(api.get('site'+expected).collector,/组件自动/)
}
assert.deepEqual([...api.balancedJobs([0,1,6,7],4)],[0,6,1,7])
for(let i=0;i<10;i++){
 now+=5*minute
 await api.update(c,'auto',true,()=>{},now+3000,()=>{},true)
}
assert.equal(Array.from({length:12},(_,i)=>api.get('site'+i)).filter(v=>v?.state==='可达').length,12)
vault.clear()
for(let i=0;i<12;i++)api.commit(c,'site'+i,{state:'可达'},false)
put('site8',{...api.get('site8'),when:now-60*minute,next:now-1})
put('site9',{...api.get('site9'),path:'old-route'})
put('turn520','ai')
let preferred=[]
await api.update(c,'auto',true,()=>{},now+4600,ids=>{preferred=ids},true)
assert.equal(preferred[0],9)
console.log('PASS invalidated AI route before expired record')

console.log('PASS 12 distinct sites across simulated minimal batches')
vault.clear()
let attempts=0
await api.update(c,'auto',true,()=>{},now+1800,()=>attempts++,true)
assert.equal(attempts,0)
assert.equal(api.get('cursor451')??0,0)
const many={...base,at510:now,count:13,nodes:Object.fromEntries(Array.from({length:13},(_,i)=>['N'+i,1]))}
let requests=0
read=async(_,a)=>{requests++;return a.policy?{...one,nodes:{[a.policy]:1},downloadBytes:1,uploadBytes:0}:many}
const cap=await api.nodeBoard(many,now+2000,0)
assert.equal(cap.miss,1)
assert.equal(cap.retryMissing,0)
await api.nodeBoard(many,now+2000,0)
assert.equal(requests,14)
vault.clear()
read=async(_,a)=>a.policy==='A'?one:base
const mixed=await api.nodeBoard(base,now+2000,0)
assert.equal(mixed.miss,1)
assert.equal(mixed.retryMissing,0)
assert.equal(mixed.rows.at(-1).down,30)
console.log('PASS insufficient probe time and 13-node snapshot reuse')
vault.clear()
const entries=Array.from({length:12},(_,i)=>({ok:i<10,state:i<10?'可达':'超时'}))
let cost=3300,basicCalls=0,minimum=[],followStats
api.override({routes:()=>c,report:()=>({entries,regions:[],old:[],ipChecked:now}),backlog:()=>({pending:10,missing:0}),
 basic:async()=>{basicCalls++;now+=cost;return {complete:true,fresh:true,st:followStats?{startedAt:now-60*minute}:{},rows:[],stats:followStats||{},when:now}},
 auto:async(st,rows,end,callback,minimal)=>{minimum.push(minimal);callback([6]);return null}})
const shared={complete:true,when:now,started:now-100,st:{activeProfile:'test',flowMode:'rule'},stats:base,rows:[]}
put('basic451',shared)
entries[0].when=now
assert.equal(api.latest502(run,shared).report.entries[0].when,now)
assert.equal(api.latest502(run,{...shared,report:{cached:true,routeUnverified:true}}).report.cached,true)
assert.equal(api.latest502(run,{...shared,report:{cached:true,entries:[]}}).report.entries[0].when,now)
const pendingIP={...shared,report:{entries}}

assert.equal(api.latest502(run,pendingIP).report.ipChecked,now)
console.log('PASS peer platform results on identical base and degraded report guard')
for(const t of [0,1,2]){
 let current={...run,begin:now}
 put('diag452大',current)
 put('basic451',{when:now-5000,st:{},stats:{},rows:[]})
 await api.frame(current,true)
 now+=5*minute
}
assert.equal(basicCalls,2)
assert.deepEqual(minimum,[true])
assert.equal(api.get('budget5300大').skips,0)
cost=2150
const slow={...run,begin:now}
put('diag452大',slow)
await api.frame(slow,true)
assert.deepEqual(minimum,[true,true])
console.log('PASS zone balance, coverage, budget rescue, 2150ms minimal batch')

vault.clear()
put('post452竖屏',{version:'5.1.6',at:now,begin:now,basic:now,card:true})
put('upgrade523',{when:now});put('sync523',{at:now});put('peer523竖屏',{at:now,attempts:2,observed:now})
put('boot500竖屏',{when:now})
assert.equal(api.upgradeRequest(),true)
for(const [delta,expected] of [[0,true],[10,true],[9,false],[1,true],[14,false],[1,true],[29,false],[1,true]]){
 now+=delta*minute
 put('post452大',{...run,at:now,basic:now,card:true})
 assert.equal(api.requestPeers(run),expected)
}
assert.equal(api.get('peer5300竖屏').requests,5)
now+=minute
for(const family of ['systemExtraLargePortrait']){
 const w=api.startWidget(family)
 assert.ok(w.cold)
 put('basic451',{when:now-5000,st:{},stats:{},rows:[]})
 let starts=0
 const calls=basicCalls
 const first=await api.frame({...w,source:'版本升级'},true,()=>starts++)
 assert.equal(first.when,now-5000)
 assert.equal(calls,basicCalls)
 assert.equal(starts,0)
 api.boot481(w)
 api.markWidget(w,'已提交',{card:'Radar',date:now+5*minute})
 now+=5*minute
 const follow=api.startWidget(family)
 assert.ok(!follow.cold)
 cost=20
 // A valid six-minute-old board now uses the cancellable full pass.
 // It must register its cutoff and never launch the old unbounded callback.
 followStats={...base,kind525:'all',epoch525:api.epoch525(),at510:now}
 put('nodeBoard510v5.0',{scope:0,id:base.neId,at:now-6*minute,from:0,kind525:'all',epoch525:api.epoch525(),rows:[],partial:false})
 await api.frame(follow,true,()=>starts++)
 assert.equal(starts,0)
 assert.equal(api.get('manual451.board814.0')?.target,followStats.at510)
 followStats=undefined
}
vault.clear()
let retries=0
api.override({routes:()=>c,report:()=>({entries,regions:[],old:[]}),backlog:()=>({pending:12,missing:0}),
 basic:async()=>({complete:true,fresh:true,st:{},rows:[],stats:{},when:now}),
 auto:async(st,rows,end,callback,minimal)=>{
   callback([0,6]);retries++
   if(retries===3)assert.equal(minimal,true)
   now=end-100
   return null
 }})
for(let i=0;i<3;i++){
  const w={...run,begin:now,tag:'timeout'+i}
  put('basic451',{when:now-1000,st:{},stats:{},rows:[]})
  put('diag452大',w)
  await api.frame(w,true,()=>{})
  assert.equal(api.get('diag452大').budgetSkip,true)
  assert.equal(api.schedule(w).date-now,5*minute)
  assert.equal(api.schedule(w).rounds,0)
  now+=5*minute
}
assert.equal(retries,3)
console.log('PASS no writes after dispatch, five-minute target and budget rescue')
console.log('PASS stale version, retry at 20min, both XL first frames and subsequent traffic')

for(const [value,label] of [[0,'0s'],[59.9,'59s'],[60,'1m'],[3599,'59m'],[3600,'1h00m'],[14580,'4h03m'],[86399,'23h59m'],[86400,'1d00h'],[90000,'1d01h'],[8640000,'100d'],[null,'—'],[NaN,'—'],[-1,'—'],[undefined,'—']]){
 const b=api.tunnelBadge(value,now,0)
 assert.equal(b.label,label)
 assert.equal(b.tone,label==='—'?'muted':value<60?'new':'running')
}
assert.equal(api.tunnelBadge(3600,now-15*minute,0).tone,'muted')
assert.equal(api.tunnelBadge(3600,now,1).tone,'muted')
assert.equal(api.tunnelBadge(2,now,0).label,'2s')
console.log('PASS tunnel clock boundaries, stale, incomplete and restart')

// The large and portrait header must anchor the native timer to the tunnel,
// even when an older request counter is merged into the displayed snapshot.
{
 const widget=readFileSync(new URL('./widget.tsx',import.meta.url),'utf8')
 const radar=readFileSync(new URL('./radar.tsx',import.meta.url),'utf8')
 assert.match(widget,/<TunnelClock\b[^>]*startedAt=\{p\.startedAt\}[^>]*stamp=\{p\.tunnelStamp\}/)
 assert.match(radar,/<Timer date=\{new Date\(start\)\} style="timer"/)
 const header=widget.match(/const modeName=[^\n]+\nfunction header551[\s\S]*?\n\}/)
 assert.ok(header)
 const getHeader=runInNewContext(stripTypeScriptTypes(header[0])+'\nheader551',{Date:Clock})
 const stamp=now-14*minute, startedAt=stamp-(68*3600+11*60+36)*1000
 const base={started:stamp,complete:true,st:{startedAt,flowMode:'rule'},stats:{at510:stamp}}
 const cached=getHeader(base,stamp,'缓存')
 assert.equal(cached.tunnelHealth,0)
 assert.equal(cached.tunnelStamp,stamp)
 assert.equal(getHeader({...base,started:now-15*minute},stamp,'缓存').tunnelHealth,2)
 const partial={...base,started:now,complete:false,times:{st:now}}
 const current=getHeader(partial,stamp,'缓存')
 assert.equal(current.tunnelHealth,0)
 assert.equal(current.tunnelStamp,now)
 assert.equal(current.counterAt680,stamp)
 assert.equal(getHeader({...partial,st:null},stamp,'缓存').tunnelHealth,2)
 console.log('PASS native tunnel clock wiring and independent status timestamps')
}

vault.clear()
const live={flowMode:'rule',activeProfile:'test',startedAt:now-3600000,uptimeSeconds:3600}
let status=live,stats={...base,neId:77}
read=async n=>n==='loon_status'?status:n==='loon_memory'?{usedBytes:123}:stats
{
 const normalRead=read
 let retries=0
 read=async n=>{
  if(n==='loon_request_status')return {retentionEnabled:false,accessAllowed:true}
  if(n==='loon_request_stats')throw Error('请求留存关闭')
  if(n==='loon_memory')return {usedBytes:'123'}
  return {...live,traffic:{totalBytes:567},connections:{total:99},activeProfile:'private-profile'}
 }
 const p=await api.basic(now+5800)
 assert.equal(p.complete,false);assert.equal(p.st.totalBytes,567);assert.equal(p.st.connections,99)
 assert.equal(p.mm.usedBytes,123);assert(!p.stats&&p.partAt&&!p.when)
 assert.match(api.summary520(),/请求留存关闭/);assert(!api.summary520().includes('private-profile'))
 console.log('PASS retention off, partial status, redacted report')
 vault.clear()
 read=async n=>{
  if(n==='loon_request_stats'){
    if(++retries===1)throw Error('读取超时')
    return {...base,count:'2',uploadBytes:'10',statuses:{active:0}}
  }
  return normalRead(n)
 }
 assert((await api.basic(now+5800)).complete);assert.equal(retries,2)
 now+=1000
 read=async n=>n==='loon_request_stats'?null:normalRead(n)
 const stale=await api.basic(now+500,'大')
 assert(!stale.complete&&stale.stats.count===2&&stale.times.stats<stale.started)
 assert.equal(stale.stats.statuses.active,0)
 console.log('PASS retry, numeric counters, partial cache provenance')
 now+=1000
 read=async n=>n==='loon_request_status'?{accessAllowed:false,retentionEnabled:true}:normalRead(n)
 const denied=await api.basic(now+5800)
 assert(!denied.stats&&!api.previousBase());assert.match(api.summary520(),/诊断访问关闭/)
 now+=1000
 read=async n=>n==='loon_request_status'?{accessAllowed:true,retentionEnabled:true}:normalRead(n)
 assert((await api.basic(now+5800)).complete)
 now+=31*minute
 read=async n=>n==='loon_request_stats'?{count:'invalid'}:normalRead(n)
 assert(!(await api.basic(now+5800)).stats)
 assert.match(api.summary520(),/字段缺失/)
 console.log('PASS permission revoked, recovery and expired partial stats')
 vault.clear();read=normalRead
}


{
 const normal=read
 const full=await api.basic(now+5800)
 put('nodeBoard510v5.0',{scope:0,at:now,id:77,rows:[]})
 now+=1000
 read=async n=>n==='loon_request_status'?{retentionEnabled:true,accessAllowed:false}:normal(n)
 await api.basic(now+5800)
 const shown=api.latest502(run,full)
 console.log('denied stats/board visible',!!shown.stats,!!api.savedBoard(0))
 assert(!shown.stats&&!shown.complete&&!api.savedBoard(0))
 now+=1000
 read=async n=>{if(n==='loon_request_status')throw Error('读取超时');return normal(n)}
 const missing=await api.basic(now+5800)
 assert(!missing.stats&&!api.previousBase())
 now+=1000
 read=async n=>n==='loon_request_status'?{retentionEnabled:true,accessAllowed:true}:normal(n)
 assert((await api.basic(now+5800)).complete)
 assert(!api.savedBoard(0))
 console.log('PASS access disabled during render, unknown status, explicit recovery')
 vault.clear()
 now+=1000
 const success=await api.basic(now+5800)
 now+=1000
 read=async n=>n==='loon_memory'?null:n==='loon_request_stats'?{...stats,count:101}:normal(n)
 const part=await api.basic(now+5800,'中')
 assert(!part.complete&&part.mm.usedBytes===123)
 for(const size of ['小','中','大','竖屏']){
   const other=api.latest502({...run,size},success)
   assert.equal(other.stats.count,101)
   assert.equal(other.when,0)
   assert(!other.complete)
 }
 assert.match(api.summary520(),/最近一次分项/)
 console.log('PASS newer partial counts across four sizes, full timestamp withheld')
 vault.clear()
 now+=1000
 read=async n=>n==='loon_request_status'?{retentionEnabled:true,accessAllowed:true}:n==='loon_request_stats'?{...stats,count:0,downloadBytes:0,uploadBytes:0}:normal(n)
 const first=await api.basic(now+5800)
 now+=1000
 read=async n=>n==='loon_status'?{...live,startedAt:now-1,uptimeSeconds:0}:n==='loon_request_stats'?null:normal(n)
 const restarted=await api.basic(now+500,'竖屏')
 const after=api.latest502(run,{...first,partAt:first.when,times:{stats:first.when}})
 assert(after.partAt===restarted.started&&after.st.startedAt===restarted.st.startedAt&&!after.when&&!after.times?.stats&&!after.stats&&!restarted.stats)
 assert(!api.summary520().includes('本机 MCP · 已连接'))
 console.log('PASS restart clears partial timestamps and prior environment')
 vault.clear();read=normal
}


{
 const normal=read
 const first=await api.basic(now+5800)
 now+=1000
 read=async n=>n==='loon_memory'?null:n==='loon_request_stats'?{...stats,count:4567}:normal(n)
 await api.basic(now+5800)
 for(const size of ['小','中','大','竖屏']){
  const next=api.latest502({...run,size},first)
  assert.equal(next.stats?.count,4567)
  assert(!next.when&&!next.complete)
 }
 console.log('PASS manual partial shared across four families')
 now+=1000
 read=async()=>{throw Error('检查授权')}
 await assert.rejects(api.basic(now+5800),/检查授权/)
 assert(!api.previousBase()&&!api.latest502(run,first).stats)
 now+=1000
 read=async n=>n==='loon_request_status'?{retentionEnabled:true,accessAllowed:true}:normal(n)
 assert((await api.basic(now+5800)).complete)
 console.log('PASS rejected key invalidates in-flight statistics until recovery')
 vault.clear();read=normal
}
{
 put('wake500大',Array.from({length:120},(_,i)=>({version,at:now-(i+1)*minute,fast:i<60})))
 put('quick451',{id:'q22',when:now,version,source:'按钮'})
 for(let i=0;i<121;i++)api.startWidget('systemLarge')
 assert.equal(api.get('wake500大').filter(w=>!w.fast).length,60)
 vault.clear()
 console.log('PASS quick wake burst preserves regular sample window')
}

const pre=await api.basic(now+1000,'中')
assert.ok(pre.complete)
put('nodeBoard510v5.0',{scope:0,at:now,id:77,rows:[]})
now+=minute
status={...live,startedAt:now-3000,uptimeSeconds:3}
stats=null
const part=await api.basic(now+1000,'大')
assert.equal(part.st.uptimeSeconds,3)
assert.equal(api.latest502(run,pre).st.startedAt,status.startedAt)
assert.ok(!part.complete&&!part.stats&&!api.previousBase()&&!api.savedBoard(0))
now+=1000
status={...status,uptimeSeconds:4}
stats={...base,neId:78}
assert.ok((await api.basic(now+1000,'竖屏')).complete)
for(const size of ['小','中','大','竖屏']){
 const snap=api.latest502({...run,size},pre)
 assert.equal(snap.stats.neId,78)
 assert.equal(snap.st.uptimeSeconds,4)
}
vault.clear()
for(const mins of [5,10,20,30]){
 api.commit(c,'site4',{state:'超时',retry:900000},true)
 const retryAt=api.retryTarget(c)
 assert.equal(retryAt-now,mins*minute)
 put('diag452大',{mcp:'正常',basic:now,retryAt})
 assert.equal(api.schedule(run).date-now,Math.min(15,mins)*minute)
 now=retryAt
 assert.equal(api.schedule(run).date-now,minute)
}
api.commit(c,'site4',{state:'可达'},false)
assert.equal(api.item(c,'site4').attempts,0)
assert.equal(api.retryTarget(c),0)
api.commit(c,'site4',{state:'超时',retry:900000,wait:3600000},true)

assert.equal(api.retryTarget(c),now+3600000)
const raw=readFileSync('probes.ts','utf8')
const probeCode=stripTypeScriptTypes(raw.replace(/^import .*$/gm,'').replace(/^export /gm,''))
const testProbe=runInNewContext(probeCode+'\n;probe',{Date:Clock,Signal811:undefined,AbortSignal:{timeout:()=>({aborted:true})},request:async()=>{throw Error('timeout')}})
await assert.rejects(testProbe(4,true,()=>false,false,now+1000),/budget/)
assert.equal((await testProbe(4,true,()=>false,false,now+4000)).state,'超时')
for(const file of ['radar.tsx','index.tsx','widget.tsx','checks.ts'])assert.doesNotMatch(readFileSync(file,'utf8'),/proofCode|bindingTicket505|bindingCode504|四位编号|ticket\.code/)
console.log('PASS restart during missing stats, four sizes, timeout recovery, budget and header')

const client525=readFileSync('client.ts','utf8')
if(client525.includes('function chooseGroup(')){
 const body=stripTypeScriptTypes(client525.replace(/^import .*$/gm,'').replace(/^export /gm,''))
 const mock=new Map()
 const group=runInNewContext(body+'\n;({chooseGroup,groupLabel,resolve,measurement})',{Keychain:mock})
 const rows=[{name:'Outer',selected:'Pool'},{name:'Pool',selected:'HK-01'}]
 assert.equal(group.groupLabel(rows),'请选组')
 group.chooseGroup('Outer')
 assert.match(group.groupLabel(rows),/香港/)
 assert.equal(group.resolve(rows,'Outer').node,'HK-01')
 assert.equal(group.measurement(rows).value,'点刷新')
 assert.equal(group.groupLabel([]),'请选组')
 mock.set=()=>{}
 assert.throws(()=>group.chooseGroup('Pool'),/保存失败/)
 console.log('PASS nested group, empty result, missing group and failed save')
}

let limit, status5210=200
const phaseProbe=runInNewContext(probeCode+'\n;probe',{Date:Clock,Signal811:{timeout:ms=>{limit=ms;return {aborted:false}}},request:async()=>({status:status5210,text:async()=>{throw Error('timeout')}})})
assert.match((await phaseProbe(6,true,()=>false,false,now+5600,true)).reason,/读取正文超时 HTTP 200/)
assert.equal(limit,4600)
await phaseProbe(7,true,()=>false,false,now+5600)
assert.equal(limit,3200)
await phaseProbe(7,true,()=>false,false,now+1200,true)
assert.equal(limit,1200)
status5210=429
assert.equal((await phaseProbe(7,true,()=>false)).state,'限流')
assert.match((await testProbe(6,true,()=>false,false,now+5000)).reason,/等待响应头超时/)
vault.clear()
const from5210={...run,size:'中',at:now,basic:now-4*minute,card:true}
put('post452中',from5210)
put('post452大',{...run,at:now-minute,basic:now-minute,version:'5.2.9',card:true})
assert.equal(api.requestPeers(from5210),true)
vault.clear()
api.commit(c,'ip',{ipError:'test',retry:120000},true)
assert.equal(api.retryTarget(c),now+120000)
api.commit(c,'site6',{state:'超时'},true)
put('basic451',{...shared,when:now,started:now-100})
put('diag452大',{...run,begin:now})
await api.frame({...run,begin:now,cold:true},true)
assert.equal(api.get('diag452大').retryAt,now+120000)
api.commit(c,'ip',{ip:'sample'},false)
api.latest502(run,{...shared,when:now,started:now-100,report:{entries:[]}})
assert.equal(api.get('diag452大').retryAt,now+300000)
const seen5210=[]
let release5210
const gate5210=new Promise(resolve=>release5210=resolve)
const pool5210=api.runSites([6,7,8,9,10,11],now+6000,true,async i=>{seen5210.push(i);if(i!==9)await gate5210})
assert.deepEqual(seen5210,[6,7,8,9])
await new Promise(resolve=>setImmediate(resolve))
assert.deepEqual(seen5210,[6,7,8,9,10])
release5210()
await pool5210
assert.deepEqual(seen5210,[6,7,8,9,10,11])
console.log('PASS response phases, AI deadline, 429, rolling queue and elapsed retry')

vault.clear()
assert.equal(api.lightCheckAt({ok:true,ip:{},host:'sample',when:now-30*minute}),now)
api.commit(c,'ip',{ip:'sample'},false)
now+=61*minute
assert.equal(api.retryTarget(c),now+5*minute)
vault.clear()
put('post452大',{...run,at:now,basic:now,card:true,coverage:[now-5000]})
put('post452竖屏',{version,at:now-1000,begin:now-2000,basic:now-2000,card:true,coverage:[0]})
assert.equal(api.requestPeers(run),true)
api.peerResult(run,false)
assert.equal(api.get('peer5300竖屏').attempts,0)
assert.equal(api.get('peer5300竖屏').waiting,false)
vault.clear()
for(let i=0;i<12;i++)if(i!==6&&i!==7)api.commit(c,'site'+i,{state:'可达'},false)
api.commit(c,'dns',{},false)
const skipped=await api.update(c,'auto',true,()=>{},now+2400)
assert.match(skipped.message,/预算不足/)
assert.equal(api.get('try451.6'),null)
await api.update(c,'auto',true,()=>{},now+4600,undefined,false,'竖屏')
assert.equal(api.get('site6').collector,'组件自动 · 竖屏')
// A full IP sample leaves only one automatic platform slot. On the next
// opportunity an up-to-date exit lets the other queued site complete.
assert.equal(api.get('site7'),null)
now+=5*minute
api.commit(c,'ip',{ip:'sample'},false)
await api.update(c,'auto',true,()=>{},now+4600,undefined,false,'竖屏')
assert.equal(api.get('site7').collectedVersion,version)
console.log('PASS IP overdue, peer race, rejected reload, AI short window, source')

api.commit(c,'site6',{state:'超时',collector:'手动分区'},true)
api.commit(c,'site1',{state:'限流',wait:3600000},true)
api.commit(c,'ip',{ip:'sample'},false)
now+=1000
const restarted={...c,tunnel:now}
assert.ok(api.tunnelChanged(restarted,{startedAt:now-1000}))
for(const id of ['site6','site7','ip','dns'])assert.equal(api.item(restarted,id),null)
assert.equal(api.item(restarted,'site1').state,'限流')
api.commit(restarted,'site7',{state:'可达'},false)
assert.ok(api.item(restarted,'site7').ok)
now+=86400001
vault.clear()
read=async()=>({flowMode:'rule',activeProfile:'test',startedAt:now-100})
await api.update({...c,tunnel:now-minute},'auto',true,()=>{},now+4600,undefined,false,'大')
assert.equal(api.get('reset523'),now-100)
assert.equal(api.get('site0'),null)
console.log('PASS tunnel boundary, rate limit retention, manual override and past versions')

vault.clear()
put('post452大',{...run,at:now,basic:now-4*minute,card:true})
put('post452竖屏',{version,at:now-21*minute,begin:now-21*minute,basic:now-21*minute,card:true})
assert.equal(api.requestPeers(run),true)
vault.clear()
put('diag452大',{mcp:'正常',basic:now-4*minute})
assert.equal(api.schedule({...run,cold:false,id:null,source:'常规'}).date,now+11*minute)
console.log('PASS shared snapshot deadline and overdue portrait')

vault.clear()
for(const size of ['小','中','大','竖屏']){
 const w={...run,size}
 put('post452'+size,{...w,card:true})
 for(const age of [0,4,11,22]){
  put('diag452'+size,{mcp:'正常',basic:now-age*minute})
  assert.equal(api.schedule(w).date-now,Math.max(10,15-age)*minute)
 }
 put('regularLog474.points.8.1.1.'+size,[now-22*minute,now-32*minute,now-32*minute,now-52*minute])
}
put('autoSites5300.2',{version:'8.0.14',at:now-minute,valid:true,size:'大',state:'可达'})
put('autoSites5300.0',{version,at:now-minute,valid:true,size:'竖屏',state:'可达'})
put('autoSites5300.1',{version,at:now-3*minute,valid:true,size:'大',state:'可达'})
put('basic451',{...shared,when:now,started:now-100,st:{...shared.st,startedAt:now-2*minute}})
console.log('PASS four deadlines, elapsed gap and tunnel split')
vault.clear()
const totals={...base,at510:now,nodes:{},count:0,downloadBytes:0,uploadBytes:0}
put('basic451',{...shared,when:now,started:now-1,stats:totals})
api.chooseScope(1)
read=async()=>totals
api.override({basic:async()=>{api.chooseScope(2);return {complete:true}}})
await api.refreshBoard()
assert.equal(api.flowScope(),2)
assert.equal(api.savedBoard(1)?.scope,1)
assert(!api.savedBoard(2))
console.log('PASS flow scope captured before async refresh')

const names=['🇺🇸测试 A-01 Demo 1倍率','🇺🇸测试 A-01 Demo 0.1倍率','V1-测试 VLESS-1倍率','V2-测试 VLESS-1倍率','DIRECT','未归属']
const sample={total:1000,rows:names.map((name,i)=>({name,down:[281,208,175,142,111,83][i],up:0}))}
const layout=api.flowLayout(sample,320,224)
assert.deepEqual(Array.from(layout.shown,x=>x.name),names)
assert.equal(layout.scale,281)
for(const w of [215,260,300,345])for(const h of [112,154,198,280]){
 const l=api.flowLayout(sample,w,h)
 assert.equal(l.shown.reduce((n,x)=>n+x.down+x.up,0),1000)
 assert(l.shown.every(x=>x.kind||names.includes(x.name)))
 assert.equal(Math.round(l.pct.reduce((a,x)=>a+parseFloat(x),0)*10),1000)
}
const tie=api.flowLayout({total:3,rows:sample.rows.slice(0,3).map(x=>({...x,down:1}))},300,180)
assert.equal(tie.pct.join(','),'33.4%,33.3%,33.3%')
for(const [v,t] of [[1,''],[10,'微量未归属'],[100,'部分'],[500,'待复核']]){
 assert.equal(api.residualLabel({rows:[{kind:'residual',down:0,up:v}],total:10000}),t)
}
console.log('PASS exact names, shared prefixes, compact totals, rounding and residual thresholds')
{
 const rows=Array.from({length:12},(_,i)=>({name:'Demo '+i,down:80,up:2}))
 rows.push({kind:'residual',name:'未归属',down:16,up:0})
 const capped={rows,total:1000,down:976,up:24,miss:1,retryMissing:0,reasons:['超出12节点上限']}
 const bar=patch=>api.flowLayout({...capped,...patch},331,267,true,true).distribution
 assert.equal(bar({}).length,7)
 assert(Math.abs(bar({}).reduce((n,x)=>n+x,0)-1)<1e-10)
 for(const patch of [{partial:true},{drift:true},{retryMissing:1},{reasons:[]},{unverifiedDirect:true},{down:975,up:25}])assert.equal(bar(patch).length,0)
 console.log('PASS reconciled capped ranking and uncertain counter guards')
}
vault.clear()
const long='节点  原始前缀 '.repeat(18)+' ×3 🇭🇰'
const longBoard={...sample,id:1,scope:0,at:now,rows:[{name:long,down:10,up:0},...sample.rows],total:1010}
put('basic451',{...shared,when:now,started:now-100,stats:{...totals,neId:1,at510:now}})
put('nodeBoard510v4.0',longBoard)
assert.equal(api.savedBoard(0).rows[0].name,long)
assert(api.savedBoard(0).rows.some(x=>x.name===long))
const short=api.flowLayout(longBoard,290,180)
assert.equal(short.shown[0].name,names[0])
assert.equal(short.shown.reduce((a,x)=>a+x.down+x.up,0),1010)
console.log('PASS legacy cache, long names in details and compact overflow')
// A single slow platform must not hold completed peers until its network deadline.
vault.clear()
let releaseSlow
let wroteEarly
const sawWrite=new Promise(r=>wroteEarly=r)
const lag=new Promise(r=>releaseSlow=r)
const slowVault=new Map()
const saveSlow=slowVault.set.bind(slowVault)
slowVault.set=(k,v)=>{saveSlow(k,v);if(k.endsWith('.site0'))wroteEarly()}
const testWave=runInNewContext(code+'\n;({update,get,commit})',{
 success:()=>true,probe:async i=>{if(i===6)await lag;return {state:'可达'}},policies:async()=>[],Date:Clock,
 read:async()=>({flowMode:'rule',activeProfile:'test'}),vault:slowVault,sources:[],targets:Array(12).fill('test'),indices:i=>[i],setTimeout,clearTimeout
})
testWave.commit(c,'ip',{ip:'sample'},false)
const wave=testWave.update(c,'auto',true,()=>{},now+4700,undefined,false,'竖屏')
let failTimer
try{
 await Promise.race([sawWrite,new Promise((_,reject)=>{failTimer=setTimeout(()=>reject(Error('early write missed')),2000)})])
 assert.equal(testWave.get('site6'),null)
 assert.equal(testWave.get('site0').collector,'组件自动 · 竖屏')
}finally{clearTimeout(failTimer);releaseSlow()}
await wave
assert.equal(testWave.get('site6').state,'可达')
assert.equal(testWave.get('site0').attempts,0)
console.log('PASS early verified result survives slow AI peer')

vault.clear()
assert.equal(api.period523(),15)
assert.equal(api.choosePeriod523(30),30)
assert.equal(api.choosePeriod523(1),30)
assert.equal(api.maintenanceOn(),false)
assert.deepEqual([...api.balancedJobs([0,1,6,7],3,true)],[6,0,7])
put('manualSites527.1',{at:now})
put('maintSites527.2',{at:now})
console.log('PASS four families, AI priority and period')
vault.clear()


assert(api.priorityAI524(7,{at:now-35*minute,note:'组件预算不足'},0,0))
assert(!api.priorityAI524(7,{at:now-35*minute,note:'组件预算不足'},now-minute,0))
assert(!api.priorityAI524(7,{at:now-35*minute,note:'组件预算不足'},0,now-minute))
assert(!api.priorityAI524(3,{at:now-minute,note:'预算不足'},0,0))
console.log('PASS delayed AI across sparse wakes and tunnel change')
put('tick518',{at:now-2*minute})
let cycles=0
api.override({basic:async()=>{cycles++;return {complete:true,started:now,when:now,st:{},rows:[],stats:totals}},routes:()=>null,auto:async()=>({})})
read=async()=>totals
assert.equal(api.toggleMaintenance(),true)
assert.equal(await api.maintain518(),true)
assert.equal(await api.maintain518(),false)
assert.equal(cycles,1)
api.maintenanceResult(true)
assert.match(api.maintenanceState523(),/去重/)
now+=6*minute
assert(await api.maintain518(true))
api.maintenanceResult(false)
assert.match(api.maintenanceState523(),/手动维护.*重载失败/)
assert.match(api.maintenanceState523(),/外部维护.*重载已返回/)
console.log('PASS independent reload outcomes and version-aware dedup')
assert.equal(api.savedBoard(0)?.at,totals.at510)
assert.equal(api.toggleMaintenance(),false)
now+=6*minute
assert.equal(await api.maintain518(),false)
assert.equal(cycles,2)
console.log('PASS optional maintenance, traffic, dedup and off switch')

vault.clear()
put('post452竖屏',{version:'5.2.24',at:now,begin:now,basic:now,card:true})
for(const [dt,ok] of [[0,true],[5,true],[9,false],[1,true],[14,false],[1,true],[29,false],[1,true]]){
 now+=dt*minute
 put('post452大',{...run,at:now,basic:now,card:true})
 assert.equal(api.requestPeers(run),ok)
 if(ok)api.peerResult(run,true)
}
assert.equal(api.upgradeRequest(),true)
assert.equal(api.upgradeRequest(),false)
console.log('PASS portrait upgrade retry limits')

const twoLong=['A','B'].map(x=>x+'香港动态家宽'.repeat(9))
const longList=api.flowLayout({total:100,rows:[{name:twoLong[0],down:48,up:2},{name:twoLong[1],down:24,up:6},...Array.from({length:5},(_,i)=>({name:'N'+i,down:3,up:1}))]},265,215,true)
assert.deepEqual(Array.from(longList.shown.slice(0,2),x=>x.name),twoLong)
assert.equal(longList.shown.reduce((n,x)=>n+x.down+x.up,0),100)
assert.equal(longList.distribution[0],.5)
assert.equal(longList.scale,50)
for(const key of ['partial','miss','drift'])assert.equal(api.flowLayout({...sample,[key]:true},320,260,true).distribution.length,0)
assert.equal(api.flowLayout(sample,210,110,true).distribution.length,0)
assert.equal(api.flowLayout({total:0,rows:[]},320,250).distribution.length,0)
console.log('PASS long leaders, distribution scale and partial data guard')

{
 const store=new Map()
 let fail=true
 const ipApi=runInNewContext(code+'\n;({toggleMaintenance,commit,update,get})',{
  Date:Clock,vault:store,targets:Array(12).fill('test'),sources:[['test','sample.test','/']],indices:i=>[i],
  setTimeout,clearTimeout,policies:async()=>[],read:async()=>({activeProfile:'test',flowMode:'rule'}),
  ipSample:async()=>{if(fail)throw Error('offline');return {tag:'same'}},
  probe:async()=>({state:'可达'}),success:()=>true
 })
 ipApi.toggleMaintenance()
 const ctx={...c,tunnel:now-60*minute,paths:Array(14).fill('DIRECT')}
 ipApi.commit(ctx,'ip',{ip:{code:'XX'},host:'sample.test',tag:'same',checkAfter:now-1},false)
 const at=now
 await ipApi.update(ctx,'auto',true,()=>{},now+5500,undefined,false,'维护')
 assert.equal(ipApi.get('ip').checkAfter,now+10*minute)
 assert.equal(ipApi.get('ip').checked,undefined)
 now+=10*minute
 fail=false
 await ipApi.update(ctx,'auto',true,()=>{},now+5500,undefined,false,'大')
 assert.equal(ipApi.get('ip').checked,now)
 assert.equal(ipApi.get('ip').when,at)
 assert.equal(ipApi.get('ip').checkAfter,now+30*minute)
 await ipApi.update(ctx,'ai',true,()=>{},now+5500)
 now=at
 console.log('PASS IP exception retry and preserved sample age')
}

{
 const db=new Map(),calls=[]
 let compat=false,deny=false,switched=false
 const x=runInNewContext(code+'\n;({full525,choose525,stats525,audit525,basic,previousBase,nodeBoard,savedBoard,get,memo,latest502})',{
  Date:Clock,vault:db,sources:[],targets:[],policies:async()=>[],setTimeout,clearTimeout,
  read:async(tool,a)=>{
    if(tool==='loon_status')return {...live,startedAt:now-10000}
    if(tool==='loon_memory')return {usedBytes:123}
    if(tool==='loon_request_status')return {accessAllowed:true,retentionEnabled:true}
    if(tool==='loon_request_list')return {neId:1,items:[{sessionId:9912}]}
    assert.equal(tool,'loon_request_stats')
    calls.push(a)
    if(deny)throw Error('检查权限')
    if(compat&&a.source)throw Error('参数不兼容')
    if(switched){switched=false;x.choose525(false)}
    const keys=a.source||['normal','script']
    const count=a.policy?2:keys.reduce((t,k)=>t+({normal:1,script:1,doh:3})[k],0)
    return {neId:1,count,downloadBytes:count*100,uploadBytes:count*10,statuses:{active:count},nodes:count===3?{}:{A:2}}
  }
 })
 assert(x.full525())
 const snap=await x.basic(now+5000)
 assert(snap.complete)
 assert.equal(calls.length,1)
 assert.deepEqual([snap.stats.count,snap.stats.statuses.active,snap.stats.downloadBytes,snap.stats.uploadBytes],[5,5,500,50])
 for(const scope of [0,1,2]){
   const b=await x.nodeBoard(snap.stats,now+2400,scope)
   assert.equal(b.total,550)
   assert.equal(b.rows[1].kind,'residual')
   assert.equal(b.rows[1].down,300)
   assert.equal(b.rows[1].up,30)
   assert.equal(b.rows[0].name,'A')
 }
 assert(calls.every(a=>a.source.join()==='normal,script,doh'&&a.until===new Date(now).toISOString()))
 assert(calls.some(a=>a.since===new Date(now-86400000).toISOString()))
 const audit=await x.audit525()
 assert.match(audit,/请求数核对一致/)
 assert.match(audit,/9912/)
 assert(!JSON.stringify([...db]).includes('9912'))
 console.log('PASS all sources, three time ranges, residual bytes and ephemeral session ID')
 x.memo('ip',{tag:'keep'})
 assert(x.choose525(false))
 assert(!x.previousBase()&&!x.get('part520.stats'))
 for(const scope of [0,1,2])assert(!x.savedBoard(scope))
 assert(!await x.nodeBoard(snap.stats,now+2000))
 assert.equal(x.get('ip').tag,'keep')
 calls.length=0
 const regular=await x.basic(now+5000)
 assert.equal(regular.stats.count,2)
 assert.equal((await x.nodeBoard(regular.stats,now+2400)).total,220)
 assert(calls.every(a=>a.source.join()==='normal,script'))
 assert(x.choose525(true))
 assert(!x.previousBase())
 switched=true
 assert(!(await x.basic(now+5000)).complete)
 assert(!x.previousBase())
 console.log('PASS regular mode, switch isolation and late response rejection')
 x.choose525(true);compat=true
 const legacy=await x.basic(now+5000)
 assert.equal(legacy.stats.kind525,'legacy')
 calls.length=0
 assert.equal((await x.nodeBoard(legacy.stats,now+2400)).total,220)
 assert(calls.every(a=>!a.source))
 deny=true;calls.length=0
 await assert.rejects(x.stats525(now,now+3000),/检查权限/)
 assert.equal(calls.length,1)
 console.log('PASS compatibility across totals and policies, permission enforcement')
}

{
 const db=new Map(),jobs=[]
 const st={...live,startedAt:now-hour526(),flowMode:'direct'}
 function hour526(){return 3600000}
 let totals=0,policy=0
 const vm=runInNewContext(code+'\n;({get,memo,frame,schedule,markWidget,requestPeers,resultTimes,helpers526,toggleHelpers526,claim526,release526,widgetBoard526,savedBoard,maintenanceOn,autoRefresh})',{
   vault:db,Date:Clock,setTimeout,clearTimeout,targets:Array(12).fill('test'),indices:i=>[i],
   sources:[['test','sample.test','/'],['test','other.test','/']],estimate:()=> '直连',success:()=>true,
   policies:async()=>[],ipSample:async()=>({ip:{code:'XX'},host:'sample.test',tag:'one'}),
   probe:async i=>{jobs.push(i);return {state:'可达',i}},
   read:async(tool,a)=>{
     if(tool==='loon_status')return st
     if(tool==='loon_request_status')return {retentionEnabled:true,accessAllowed:true}
     if(tool==='loon_memory')return {usedBytes:200}
     if(tool==='loon_dns_query')return {answers:['answer']}
     assert.equal(tool,'loon_request_stats')
     if(a.policy)policy++;else totals++
     return {neId:77,nodes:{A:1},count:1,downloadBytes:42,uploadBytes:10,statuses:{active:0}}
   }
 })
 const startRun=(size,extra={})=>{
   const r={size,version,begin:now,tag:size+now,...extra}
   vm.memo('diag452'+size,r)
   return r
 }
 assert(vm.helpers526()&&!vm.maintenanceOn())
 await vm.frame(startRun('小',{cold:true}),false)
 assert.equal(jobs.length,0)
 now+=21*minute
 vm.memo('post452竖屏',{at:now-minute,begin:now-minute,version,card:true,basic:now-minute,coverage:[]})
 vm.memo('skip518.batch',{7:{at:now-minute,note:'组件预算不足'}})
 const r=startRun('小'),small=await vm.frame(r,false)
 assert.equal(small.when,now)
 assert.deepEqual(jobs,[7])
 assert.equal(vm.savedBoard(0)?.total,52)
 assert.equal(policy,1)
 assert.equal(vm.get('site7').collector,'组件自动 · 小')
 assert.equal(vm.get('ip')?.tag,'one')
 assert.equal(vm.schedule(r).date,now+5*minute)
 vm.markWidget(r,'已提交',{card:'ok',coverage:vm.resultTimes(small.report)})
 assert(vm.requestPeers(r))
 now+=1000
 await vm.frame(startRun('中'),false)
 assert.equal(jobs.length,1)
 assert.equal(policy,1)
 console.log('PASS compact first frame, 21-minute recovery, AI, IP, independent board and peer signal')
 now+=5*minute
 vm.memo('skip518.batch',{6:{at:now-minute,note:'预算不足'}})
 await vm.frame(startRun('中'),false)
 assert(jobs[1]<6)
 assert.equal(vm.get('site'+jobs[1]).collector,'组件自动 · 中')
 assert.equal(vm.toggleHelpers526(),false)
 now+=10*minute
 await vm.frame(startRun('小'),false)
 assert.equal(jobs.length,2)
 await vm.frame(startRun('大'),true)
 assert(jobs.length>2)
 assert(!vm.maintenanceOn())
 console.log('PASS compact rotation, opt-out and large automatic detection without Cron')
 const t=vm.claim526('demo',now+500)
 assert(t&&!vm.claim526('demo',now+500))
 now+=1000
 const u=vm.claim526('demo',now+500)
 vm.release526('demo',t)
 assert.equal(vm.get('demo').tag,u)
 const n=jobs.length
 await Promise.all([vm.autoRefresh(st,[],now+4000,undefined,true,'大'),vm.autoRefresh(st,[],now+4000,undefined,true,'竖屏')])
 assert.equal(jobs.length,n+1)
 assert.equal(vm.get('autoLease526'),null)
 console.log('PASS simultaneous checks, expiry and ownership-safe release')
}


vault.clear()
assert.equal(api.distribution529(),false)
assert(api.setDistribution529(true)&&api.distribution529())
assert(api.setDistribution529(false)&&!api.distribution529())
const board529={total:1000,rows:[{name:'DIRECT',down:332,up:25},{name:'🇭🇰 测试 A-02 Demo 动态家宽 4 x',down:151,up:8},{name:'🇭🇰 Node-01',down:128,up:5},{name:'V1-测试 VLESS-1倍率',down:111,up:3},...Array.from({length:5},(_,i)=>({name:'原名 '+i,down:45,up:1})),{name:'未归属',kind:'residual',down:4,up:3}]}
const l529=api.flowLayout(board529,300,193)
assert.equal(l529.shown.length,6)
assert.equal(l529.shown[1].name,board529.rows[1].name)
assert.equal(l529.pct.join('/'),'35.7%/15.9%/13.3%/11.4%/23.0%/0.7%')
assert.equal(l529.scale,357)
assert(l529.shown[0].showTotal)
assert.equal(l529.distribution.length,0)
assert(api.flowLayout(board529,300,240,true).distribution.length>0)
assert.equal(api.flowLayout(board529,210,180).shown[0].showTotal,false)
for(const [ms,expected] of [[0,''],[2400,''],[60000,''],[60001,'独立采样'],[600000,'10 分钟前'],[1200000,'待刷新'],[3600000,'历史']]){
 assert.equal(api.boardStamp({...board529,at:now-ms},now),expected)
}
assert.equal(api.boardStamp({...board529,at:now,partial:true},now),'待复核')
assert.equal(api.boardStamp({...board529,at:now,drift:true},now),'变化中')
console.log('PASS ranked totals, exact names, six rows and age thresholds')
read=async()=>({answers:[]})
assert((await api.dns('AAAA')).empty)
read=async()=>{throw Error('读取超时')}
assert((await api.dns('AAAA')).timeout)
read=async()=>{throw Error('检查授权')}
assert(!(await api.dns('AAAA')).timeout)
console.log('PASS DNS empty, timeout, access failure')


vault.clear()
function portraitPost(slot,basic,boardAt,displayCode='1200',returned=false){
 const r=api.startWidget('systemExtraLargePortrait',slot)
 api.markWidget(r,'读取',{basic,mcp:'正常'})
 api.markWidget(r,'已提交',{preparedOnly:true,card:'Radar',tapBasic:basic,date:now+600000,boardAt,displayCode,chart:{scope:0,rows:7,segments:7,ms:1}})
 if(returned){api.markWidget(r,'桥接调用',{at:now});api.receipt532(r)}
 return r
}

vault.clear()
assert(!api.queue532('bogus','节点流量','x'))
assert(api.queue532('systemExtraLargePortrait','节点流量','one'))
now+=45000
assert(!api.startWidget('systemLarge').tapAt)
const portrait532=api.startWidget('systemExtraLargePortrait')
assert.equal(portrait532.id,'one')
assert(portrait532.tapAt)
api.boot481(portrait532)
api.markWidget(portrait532,'待渲染',{basic:now,mcp:'正常'})
api.markWidget(portrait532,'已提交',{preparedOnly:true,boardAt:now,card:'ok',date:now+600000})
api.markWidget(portrait532,'桥接调用',{at:now})
assert(api.get('post452竖屏').preparedOnly)
assert(!api.get('wake500竖屏')[0].returned)
now+=610000
const next532=api.startWidget('systemExtraLargePortrait')
assert(!next532.id&&!next532.interrupted&&!next532.cold)
assert.equal(next532.targetAt,now-10000)
api.queue532('systemExtraLargePortrait','基础按钮','two')
const nextClick=api.startWidget('systemExtraLargePortrait')
api.queue532('systemExtraLargePortrait','基础按钮','three')
api.markWidget(nextClick,'已提交',{preparedOnly:true,card:'ok'})
assert.equal(api.startWidget('systemExtraLargePortrait').id,'three')
now+=120001
assert(!api.startWidget('systemExtraLargePortrait').tapAt)
console.log('PASS 532 targeted action, delayed wake, termination, overlap and expiry')
vault.clear()
const calls532=basicCalls
api.queue532('systemExtraLargePortrait','基础按钮','four')
put('basic451',{...shared,when:now,started:now,owner:'手动'})
now+=1000
for(let i=0;i<2;i++){
 const x=api.startWidget('systemExtraLargePortrait')
 assert.equal(x.source,'基础按钮')
 const view=await api.frame(x,true,()=>assert.fail('base should not request ranking'))
 assert(view.reused&&view.quick)
 assert.equal(basicCalls,calls532)
 api.markWidget(x,'已提交',{preparedOnly:true,card:'Radar',basic:view.when})
 api.markWidget(x,'桥接调用',{at:now})
 now+=1000
}
now+=15000
assert.equal(api.startWidget('systemExtraLargePortrait').source,'常规')
console.log('PASS manual snapshot direct path, no ranking or duplicate sampling on double wake')
vault.clear()
now-=20000;portraitPost('p1',now-2000,now-4000,'1200',true);now+=20000
api.queue532('systemExtraLargePortrait','基础按钮','stale',{slot:'p1',stamp:now-1200000,frame:now-1199999})
assert(!api.startWidget('systemExtraLargePortrait','p2').tapAt)
assert(api.startWidget('systemExtraLargePortrait','p1').staleTap)
api.queue532('systemExtraLargePortrait','基础按钮','current',{slot:'p1',stamp:now-22000,frame:now-20000})
assert(!api.startWidget('systemExtraLargePortrait','p1').staleTap)
api.queue532('systemExtraLargePortrait','节点流量','sameboard',{slot:'p1',stamp:now-24000,frame:now-1200000})
assert(!api.startWidget('systemExtraLargePortrait','p1').staleTap)
console.log('PASS same-slot stale click recovery and same data guard')


{vault.clear()
for(const slot of ['p1','p2','默认'])api.queue532('systemExtraLargePortrait','基础按钮',slot,{slot})
for(const slot of ['p2','p1','默认'])assert.equal(api.startWidget('systemExtraLargePortrait',slot).id,slot)
console.log('PASS separate portrait tickets')

vault.clear()
const items=Array.from({length:11},(_,i)=>({key:i<9?'Node '+i:i===9?'REJECT':'REJECT-DROP',count:1,downloadBytes:100+i,uploadBytes:10+i}))
const live={neId:42,count:12,nodes:Object.fromEntries(items.map(x=>[x.key,x.count])),downloadBytes:1300,uploadBytes:220}
const top533={...live,groupBy:'node',returnedCount:items.length,items}
for(const range of [0,1,2]){
 let count=0
 read=async(k,arg)=>{
  assert.equal(arg.until,new Date(now).toISOString())
  assert.equal(arg.source.join(','),'normal,script,doh')
  assert(!arg.policy)
  count++
  return k==='loon_request_top'?top533:live
 }
 const b=await api.nodeBoard({...live,at510:now},now+2100,range)
 assert.equal(b.miss,0)
 assert.equal(count,range?3:2)
 assert(!b.rows.some(r=>r.name.startsWith('REJECT')))
 assert.equal(b.rows.reduce((a,r)=>a+r.down,0),live.downloadBytes)
 assert.equal(b.rows.reduce((a,r)=>a+r.up,0),live.uploadBytes)
}
console.log('PASS Synthetic aggregate replay x 3, both directions, reject types, call budget')
for(const invalid of [{...top533,neId:1},{...top533,count:0},{...top533,items:[]},null]){
 vault.clear()
 let fallback=0
 read=async(k,a)=>{
  if(k==='loon_request_top')return invalid
  if(!a.policy)return live
  fallback++
  const x=top533.items.find(i=>i.key===a.policy)
  return {...x,neId:live.neId,nodes:{[a.policy]:x.count}}
 }
 const b=await api.nodeBoard({...live,at510:now},now+2100,0)
 assert.equal(b.miss,0)
 assert.equal(fallback,9)
}
console.log('PASS batch rejection and per-node fallback')
api.override({routes:()=>null,backlog:()=>({pending:0,missing:0})})
for(const f of ['systemSmall','systemMedium','systemLarge','systemExtraLargePortrait']){
 vault.clear()
 api.queue532(f,'基础按钮',f)
 const x=api.startWidget(f)
 const first={...shared,started:now,when:now,owner:'手动'}
 put('basic451',first)
 const v=await api.frame(x,['systemLarge','systemExtraLargePortrait'].includes(f),()=>assert.fail('ranking'))
 assert.equal(v.when,now)
 now+=500
 put('basic451',{...first,when:now,started:now,owner:'peer'})
 assert.equal(api.latest502(x,v).when,now)
}
console.log('PASS four families read peer write before presentation')
vault.clear()
api.queue532('systemExtraLargePortrait','基础按钮','first',{slot:'p1'})
const p1=api.startWidget('systemExtraLargePortrait','p1')
api.queue532('systemExtraLargePortrait','节点流量','second',{slot:'p2'})
const p2=api.startWidget('systemExtraLargePortrait','p2')
api.markWidget(p1,'已提交',{preparedOnly:true,tapBasic:now,card:'Radar'})
api.receipt532(p1)
api.markWidget(p2,'待渲染',{basic:now,mcp:'正常'})
api.markWidget(p2,'已提交',{preparedOnly:true,boardAt:now,card:'Radar'})
assert(api.get('wake500竖屏').find(w=>w.tag===p1.tag).returned)
console.log('PASS opposite slot handoff and receipt')

}


{
vault.clear()
api.queue532('systemExtraLargePortrait','基础按钮','q',{slot:'p1'})
api.noteTap('q','基础按钮','请求重载')
for(const f of ['systemSmall','systemMedium','systemLarge','systemExtraLargePortrait']){
 const w=api.startWidget(f,'p2')
 assert.equal(w.source,'疑似点击联动')
 assert(api.get('wake500'+w.size)[0].fast)
}
assert.equal(api.startWidget('systemExtraLargePortrait','p1').source,'基础按钮')
now+=12001
assert.equal(api.startWidget('systemSmall').source,'常规')
console.log('PASS peer reload excluded with timeout and ticket precedence')
vault.clear()
const final={...base,at510:now,downloadBytes:714,uploadBytes:190}
const old={...base,at510:now}
for(const moving of [true,false]){
 vault.clear()
 let reads=0,groups=0
 read=async k=>{
  if(k==='loon_request_stats')return ++reads===1||!moving?final:{...final,downloadBytes:724}
  assert.equal(k,'loon_request_top')
  const n=groups++
  return {neId:1,groupBy:'node',count:2,returnedCount:2,items:[{key:'A',count:1,downloadBytes:n?684:60,uploadBytes:n?185:5},{key:'B',count:1,downloadBytes:30,uploadBytes:5}]}
 }
 const board=await api.nodeBoard(old,now+2000,0)
 assert.equal(groups,2)
 assert.equal(board.partial,moving)
 if(!moving){assert.equal(board.rows[0].down,684);assert.equal(board.rows.length,2)}
}
console.log('PASS stable recheck vs continuing drift')
}
{
vault.clear()
now-=15000
portraitPost('p1',now,now-2000,'1200',true)
now+=15000
for(const [scope,stale] of [[0,true],[1,false],[2,false],[undefined,false]]){
 api.queue532('systemExtraLargePortrait','节点流量','b'+scope,{slot:'p1',stamp:now-200000,frame:now-100000,scope})
 assert.equal(api.startWidget('systemExtraLargePortrait','p1').staleTap,stale)
}
console.log('PASS stale ranking limited to same instance and visible scope')
vault.clear()
put('portrait530.log.p1',[0,10,70,100].map((m,i)=>({version:i<2?version:'5.4.1',normal:true,begin:now-m*minute,end:now-m*minute})))
assert.equal(api.journalV53('竖屏.p1').length,0)
console.log('PASS portrait summary isolates releases')
}

{
 vault.clear()
 const p={version,at:now,begin:now,basic:now,card:true}
 put('post452竖屏',p)
 put('next454竖屏',{at:now,date:now+10*minute,version})
 now+=10*minute
 assert(api.overdue535('竖屏',p))
 now+=minute
 assert(api.overdue535('竖屏',p))
 put('post452大',{...run,at:now,basic:now,card:true})
 assert(api.requestPeers(run))
 assert.equal(api.startWidget('systemExtraLargePortrait').source,'尺寸协同')
 console.log('PASS overdue portrait requested at 11m, assisted wake excluded')
 vault.clear()
 put('post452竖屏',p)
 put('next454竖屏',{at:p.at,date:p.at+10*minute,version})
 put('peer5300竖屏',{at:now,observed:p.begin,attempts:2})
 put('basic451',{...shared,when:now,started:now})
 assert(await api.recover518())
 put('post452竖屏',{...p,at:now,basic:now})
 assert(!api.upgradeRequest())
 console.log('PASS preserved pre-recovery state, foreground retry without reload loop')
}


{
 for(const field of ['basic','boardAt','coverage']){
  vault.clear()
  const t=now-12*minute
  put('post452竖屏',{version,begin:t,at:t,basic:t,boardAt:t,coverage:[t],card:true})
  put('next454竖屏',{version,at:t,date:t+10*minute})
  put('post452大',{...run,at:now,basic:now,card:true})
  assert(api.requestPeers(run))
  api.peerResult(run,true);api.peerResult(run,true)
  assert.equal(api.get('peer5300竖屏').returns,1)
  for(const fresh of [false,true]){
   now+=1000
   const a=api.startWidget('systemExtraLargePortrait')
   api.markWidget(a,'基础',{basic:fresh&&field==='basic'?now:t,mcp:'正常'})
   api.markWidget(a,'已提交',{preparedOnly:true,card:'竖屏',boardAt:fresh&&field==='boardAt'?now:t,coverage:[fresh&&field==='coverage'?now:t],date:now+10*minute})
   api.receipt532(a)
   assert.equal(api.get('peer5300竖屏').answers||0,Number(fresh))
  }
 }
 console.log('PASS peer callback dedup, unchanged frame and independent board/site updates')
}

{
 vault.clear()
 const T=(m,s)=>start+m*minute+s*1000
 const goals=[]
 put('post452竖屏',{version,card:true,at:start,basic:start,begin:start})
 for(const [size,m,s] of [['小',11,45],['中',11,52],['大',12,3],['竖屏',12,41]]){
   now=T(m,s)
   const basic=size==='中'?T(11,45):now
   put('diag452'+size,{basic,mcp:'正常',begin:now,stage:'已提交',version})
   const plan=api.schedule({size,version,begin:now,source:'常规'})
   assert.equal(plan.why,'错峰刷新')
   goals.push((plan.date-start)/minute)
   put('post452'+size,{version,at:now,begin:now,card:true,basic})
   put('next454'+size,{version,at:now,date:T(21,45)})
 }
 assert.deepEqual(goals,[26.25,22.5,26.05,27+41/60])
 now=T(50,42)
 const rr={size:'竖屏',version,begin:T(50,40),tag:'fromPortrait',id:'recovery',source:'快照逾期'}
 put('post452竖屏',{...rr,at:now,basic:T(50,41),card:true})
 assert(api.requestPeers(rr))
 assert.equal(api.get('sync5300').sizes,'小、中、大')
 assert(!api.requestPeers({...rr,source:'尺寸协同'}))
 assert.match(api.get('manual451.peer538.竖屏').note,/防循环/)
 console.log('PASS 10:21:45 replay, staggered slots and portrait rescue',goals)
 vault.clear()
 put('post452中',{version,begin:now-40*minute,basic:now-40*minute})
 put('peer5300中',{attempts:2,waiting:true,observed:now,at:now})
 now+=9*minute;assert(api.peerPaused('中'))
 now+=minute;assert(!api.peerPaused('中'))
 put('wake500中',[0,35,36].map((m,i)=>({version,at:now-m*minute,fast:i===1})))
 console.log('PASS long stale lower backoff, irregular wakes excluded')
}
{
 const ai=runInNewContext(code+'\n;({memo,update,get})',{
  Date:Clock,vault:new Map(),targets:Array(12).fill('test'),sources:[['test','sample.test','/']],indices:i=>[i],
  setTimeout,clearTimeout,policies:async()=>[],read:async()=>({activeProfile:'test',flowMode:'rule'}),
  ipSample:async()=>({tag:'same'}),probe:async()=>({state:'可达'}),success:()=>true
 })
 const ctx={...c,tunnel:now-hour538(),paths:Array(13).fill('DIRECT')}
 function hour538(){return 3600000}
 ai.memo('skip518.batch',{10:{at:now-12*minute,note:'等待后续批次'}})
 let picked=[]
 await ai.update(ctx,'auto',true,()=>{},now+5500,ids=>picked=ids.slice(),true,'大')
 assert.deepEqual([...picked],[10])
 assert.equal(ai.get('manual451.jobs538').origin,'大')
 console.log('PASS queued AI takes next eligible single-slot window')
}

// Maintenance may combine only complete, disjoint replies for one tunnel and cutoff.
{
 const regular={neId:7,count:10,downloadBytes:800,uploadBytes:210,statuses:{active:2},nodes:{A:6,B:4}}
 const dns={neId:7,count:4,downloadBytes:120,uploadBytes:42,statuses:{active:1},nodes:{A:4}}
 for(const variant of ['valid','other tunnel','missing bytes','source ignored','low budget']){
   vault.clear()
   const calls=[]
   read=async(k,arg)=>{
     assert.equal(k,'loon_request_stats')
     calls.push(arg)
     assert.equal(arg.until,new Date(now).toISOString())
     if(arg.source.length===3)return {error:'request_query_timeout'}
     if(arg.source.join(',')==='normal,script')return regular
     assert.equal(arg.source.join(','),'doh')
     if(variant==='other tunnel')return {...dns,neId:8}
     if(variant==='missing bytes')return {...dns,uploadBytes:undefined}
     return variant==='source ignored'?regular:dns
   }
   const promise=api.stats525(now,now+(variant==='low budget'?800:5500),true)
   if(variant==='valid'){
     const s=await promise
     assert(s.split553)
     assert.equal(s.kind525,'all')
     assert.deepEqual([s.count,s.downloadBytes,s.uploadBytes,s.statuses.active,s.nodes.A,s.nodes.B],[14,920,252,3,10,4])
   }else {
     const expected={'other tunnel':/分组标识冲突/,'missing bytes':/字段缺失/,'source ignored':/分组来源重叠/,'low budget':/读取超时/}
     await assert.rejects(promise,expected[variant])
   }
   assert.equal(calls.length,variant==='low budget'?1:3)
 }
 console.log('PASS maintenance timeout fallback, shared cutoff, tunnel and source isolation, time budget')
}

// Synthetic fixtures only. The full tunnel counter must survive a display change.
{
 vault.clear()
 const data={scope:0,id:42,at:now,total:200,down:170,up:30,rows:[
  {name:'DIRECT',down:100,up:10},{name:'DIRECT-02',down:70,up:20}],directCount:1,partial:false,drift:false}
 put('nodeBoard510v5.0',data)
 assert.equal(api.includeDirectV53(),false)
 const b=api.savedBoard(0)
 assert.deepEqual([b.total,b.down,b.up,b.rows.length,b.rows[0].name],[90,70,20,1,'DIRECT-02'])
 assert(api.setDirectV53(true))
 assert.equal(api.savedBoard(0).total,200)
 assert(api.setDirectV53(false))
 put('nodeBoard510v5.0',{...data,partial:true})
 assert(api.savedBoard(0).unverifiedDirect)
 const subtotal=api.savedBoard(0)
 const bar=x=>api.flowLayout(x,331,267,true,true).distribution
 assert(subtotal.partial)
 assert.equal(bar(subtotal).length,1)
 assert.equal(bar(subtotal)[0],1)
 assert.equal(bar({...subtotal,up:subtotal.up+1,down:subtotal.down-1}).length,0)
 assert.equal(api.flowLayout(subtotal,331,267,true,false).distribution.length,0)
 console.log('PASS verified subtotal with pending tunnel totals')
 console.log('PASS direct exclusion, display switch and uncertain totals')
}

// A scope has one pending cutoff across slots. Exercise the real collector
// with synthetic rows and an explicit clock. No network or device is used.
{
 const savedNow=now
 const sample=()=>({neId:17,count:10,downloadBytes:90,uploadBytes:10,
  nodes:{Alpha:6,Beta:4},at510:now-1000,kind525:'all',epoch525:api.epoch525()})
 const group={neId:17,count:10,groupBy:'node',groupCount:2,returnedCount:2,items:[
  {key:'Alpha',count:6,downloadBytes:60,uploadBytes:5},
  {key:'Beta',count:4,downloadBytes:30,uploadBytes:5}]}
 for(const scope of [0,1,2]){
  vault.clear()
  now=new Date(2026,0,2,11).getTime()
  api.chooseScope(scope)
  const tunnel=now-60*minute, oldAt=now-21*minute, since=now
  const key='manual451.board814.'+scope
  const aged={scope,at:oldAt,id:17,from:api.rangeFrom(scope,oldAt),rows:[{name:'Alpha',down:4,up:1}],
   down:4,up:1,total:5,kind525:'all',epoch525:api.epoch525(),partial:false,drift:false}
  put('nodeBoard510v5.'+scope,aged)
  const first=sample(),q1=api.boardNeed814(first,scope,tunnel)
  assert.equal(q1.since,since)
  assert.equal(api.repairBoard814(first,q1,'竖屏',now+420),undefined)
  now+=minute
  const current=sample(),q2=api.boardNeed814(current,scope,tunnel)
  assert.equal(q2.since,since)
  assert.equal(q2.target,current.at510)
  assert.equal(api.boardNeed814(first,scope,tunnel),null)
  const calls=[]
  read=async(kind,args,_,end)=>{
   calls.push({kind,args,end})
   return kind==='loon_request_top'?group:current
  }
  const job=api.repairBoard814(current,q2,'竖屏',now+3900)
  try{await job.work}finally{job.close()}
  assert.deepEqual(calls.map(c=>c.kind),scope?['loon_request_stats','loon_request_top']:['loon_request_top'])
  for(const call of calls){
   assert(call.end<=now+1200)
   assert.equal(Date.parse(call.args.until),current.at510)
   if(scope)assert.equal(Date.parse(call.args.since),api.rangeFrom(scope,current.at510))
  }
  assert.equal(api.savedBoard(scope).at,current.at510)
  assert.equal(api.savedBoard(scope).rows.length,2)
  assert.equal(api.get(key).phase,'verify')
  assert.equal(api.get('boardLease526.'+scope),null)
  assert.equal(api.boardNeed814(current,scope,tunnel),null)
 }
 console.log('PASS shared ranking cutoffs, three scopes, bounded grouping and provisional totals')
 vault.clear()
 const current=sample(),tunnel=now-60*minute
 const q=api.boardNeed814(current,0,tunnel)
 let finish
 read=async()=>new Promise(resolve=>{finish=resolve})
 const job=api.repairBoard814(current,q,'竖屏',now+780)
 assert.equal(typeof finish,'function')
 job.close()
 finish(group)
 await job.work
 assert.equal(api.savedBoard(0),undefined)
 assert.equal(api.get('manual451.board814.0').target,current.at510)
 assert.equal(api.get('boardLease526.0'),null)
 vault.clear()
 now=savedNow
 console.log('PASS closed ranking window blocks late writes without losing the pending cutoff')
}

// A short maintenance window gets a single eligible service, never a
// widget-side retry. Both the initial and final route have to match.
{
 const run=async(room,{owner=true,changed=false,ip=true,dns=true,slow=false,turn='media',state='可达',age=0,repeat=false}={})=>{
  const vault=new Map(),jobs=[],probes=[]
  let exits=0
  const tunnel=now-180*minute
  const env=runInNewContext(code+'\n;({toggleMaintenance,commit,update,get,memo,maintenanceState523})',{
   Date:Clock,vault,targets:Array(13).fill('test'),sources:[['test','sample.test','/']],indices:i=>i===0?[0,12]:[i],
   setTimeout,clearTimeout,policies:async()=>[],read:async()=>({activeProfile:'test',flowMode:'rule',startedAt:tunnel}),
   ipSample:async()=>{exits++;return {tag:'same',ip:{code:'XX'},host:'sample.test'}},
   success:()=>true,probe:async i=>{probes.push(i);return {state,retry:state==='限流'?3600000:0}}
  })
  env.toggleMaintenance()
  const ctx={...c,tunnel,paths:Array(15).fill('DIRECT'),match:async links=>links.map(()=>changed?'Other':'DIRECT')}
  if(ip)env.commit(ctx,'ip',{ip:{code:'XX'},host:'sample.test',tag:'same'},false)
  if(ip&&age)env.memo('ip',{...env.get('ip'),when:now-age,next:now-age+60*minute})
  if(dns)env.commit(ctx,'dns',{},false)
  env.memo('turn520',turn)
  for(let i=1;i<12;i++)if(![1,6,7,8].includes(i)||slow&&(i===1||i===8))env.commit(ctx,'site'+i,{state:'可达'},false)
  const aux={available:room+800,routeMs:0}
  await env.update(ctx,'auto',true,()=>{},now+room+800,ids=>jobs.push(...ids),false,owner?'维护':'竖屏',undefined,()=>true,owner?aux:undefined)
  assert.deepEqual(jobs,probes)
  env.memo('external527',{at:now,source:'外部维护',note:'测试',aux8310:aux})
  const next={available:room+800}
  if(repeat){
    assert.equal(exits,0)
    assert.equal(env.get('ip').when,now-age)
    await env.update(ctx,'auto',true,()=>{},now+room+800,ids=>jobs.push(...ids),true,'维护',undefined,()=>true,next)
  }
  return {jobs,sample:env.get('site'+jobs[0]),note:env.maintenanceState523(),aux,next,exits}
 }
 for(const room of [800,900,999]){
  const a=await run(room),b=await run(room,{turn:'ai'})
  assert.deepEqual(a.jobs,[1])
  assert.deepEqual(b.jobs,[8])
  assert(a.sample.ok&&b.sample.ok&&a.aux.reserve===800&&a.aux.sent===1)
  assert.match(a.note,/复核预留 800 ms[\s\S]+名额 1 · 派发 1 · 短窗单项/)
 }
 assert.deepEqual((await run(799)).jobs,[])
 assert.deepEqual((await run(799,{ip:false})).jobs,[])
 for(const room of [800,900,1199]){
   const cold=await run(room,{ip:false})
   assert.deepEqual(cold.jobs,[1])
   assert.equal(cold.aux.written,1)
   assert.equal(cold.exits,0)
 }
 assert.deepEqual((await run(900,{ip:false,owner:false})).jobs,[])
 for(const opt of [{owner:false},{dns:false},{slow:true}])assert.deepEqual((await run(900,opt)).jobs,[])
 assert.equal((await run(900,{changed:true})).sample,null)
 assert.equal((await run(900,{state:'超时'})).sample,null)
 assert.equal((await run(900,{state:'限流'})).sample.state,'限流')
 console.log('PASS short external service window, two lanes, route verification, cooldown and widget isolation')
 for(const room of [800,999,1000,1200,1325,1549]){
  const {jobs,aux,sample,exits,note,next}=await run(room,{age:62*minute,repeat:true})
  assert.deepEqual(jobs,room<1200?[1,8]:[1])
  assert.equal(aux.decision,room)
  assert.equal(aux.reserve,800)
  assert.equal(aux.sent,1)
  assert.equal(aux.written,1)
  assert(sample.ok&&aux.ipDue)
  assert.equal(next.sent,Number(room<1200))
  if(room<1200)assert.equal(aux.reason,'全查窗口不足，单项补测')
  else assert.match(note,/平台单项轮转/)
  assert.equal(exits,Number(room>=1200))
 }
 for(const opt of [{age:91*minute},{age:62*minute,owner:false},{age:62*minute,slow:true}]){
  assert.deepEqual((await run(1325,opt)).jobs,[])
 }
 assert.equal((await run(1325,{age:62*minute,changed:true})).sample,null)
 assert.equal((await run(1325,{age:62*minute,state:'超时'})).sample,null)
 assert.equal((await run(1325,{age:62*minute,turn:'ai'})).jobs[0],8)
 assert.equal((await run(1550,{age:62*minute})).exits,1)
 console.log('PASS a single external turn per eligible exit, renewal priority, actual slots and writes')
}


// A live tunnel may outlast its last complete statistics. Historical values
// cannot satisfy current work or move an accepted ranking backwards.
{
 const {memo,get,history812,historicalBoard8311:historyBoard}=api
 const stamp=now-35*minute,tunnel=now-180*minute
 const st={startedAt:tunnel,flowMode:'rule',activeProfile:'example'},scope=api.scopeKey(st)
 const rows=[{name:'group',selected:'A'}],mm={usedBytes:1}
 const stats={at510:stamp,neId:3,kind525:'all',epoch525:'initial',count:500,downloadBytes:200,uploadBytes:50}
 const normal={at:stamp,from:0,id:3,kind525:'all',epoch525:'initial',scope:0,down:20,up:10,total:30,rows:[{name:'A',down:20,up:10}]}
 const state=(mode='timeout')=>{
   vault.clear()
   const t=now,times={st:t,rows:t,...(mode==='no-memory'?{}:{mm:t})}
   memo('basic451',{st,rows,mm,stats,when:stamp+5,started:stamp})
   for(const [k,value] of Object.entries({st,rows,stats}))memo('part520.'+k,{at:k==='stats'?stamp:t,tunnel,scope,value})
   const sample816={at:t,epoch:'initial',tunnel,scope,chain:'单查',outcome:'读取超时'}
   if(mode==='busy')Object.assign(sample816,{busy818:'统计占用',chain:'',outcome:'统计查询占用'})
   if(mode==='schema')sample816.outcome='字段缺失'
   memo('partial520',{version,at:t,times,sample816,statsOnly:mode==='timeout'})
   memo('nodeBoard510v5.0',normal)
   return {started:t,st,rows,times,mm:times.mm?mm:null,complete:false,when:0}
 }
 for(const mode of ['timeout','busy','no-memory']){
   const b=state(mode),old=history812(b)
   assert.equal(old.count,500)
   assert.equal(api.selectBoard816(0,b).board,undefined)
   assert.equal(historyBoard(0,b,old.reference).at,stamp)
   assert.equal(historyBoard(1,b,old.reference),undefined)
   assert.equal(get('nodeBoard510v818.0.0'),null)
   assert.equal(get('basic451').started,stamp)
   assert.equal(b.stats,undefined)
 }
 const schema=state('schema')
 assert.equal(history812(schema),undefined)
 assert.equal(historyBoard(0,schema).at,stamp)
 assert.equal(historyBoard(1,schema),undefined)
 const switched=state()
 switched.rows=[{name:'group',selected:'B'}]
 memo('part520.rows',{at:now,tunnel,scope,value:switched.rows})
 assert.equal(history812(switched).count,500)
 assert.equal(historyBoard(0,switched).at,stamp)
 const b=state(),reference=history812(b).reference
 for(const bad of [{id:7},{from:1},{epoch525:'changed'},{at:stamp+1},{kind525:'regular'},{rawDown:300},{total:123}]){
   memo('nodeBoard510v5.0',{...normal,...bad})
   assert.equal(historyBoard(0,b,reference),undefined)
 }
 memo('nodeBoard510v5.0',{...normal,at:stamp+5})
 api.selectBoard816(0,{st,stats:{...stats,at510:stamp+5}})
 memo('nodeBoard510v5.0',normal)
 assert.equal(historyBoard(0,b,reference),undefined)
 assert.equal(history812({...b,rows:[{name:'group',selected:'B'}]}),undefined)
 assert.equal(history812({...b,st:{...st,startedAt:tunnel+1}}),undefined)
 memo('access521',{at:now,disabled:true})
 assert.equal(history812(b),undefined)
 assert.equal(historyBoard(0,b,reference),undefined)
 vault.clear()
 console.log('PASS display-only history, identity, revocation, fresh parts and ranking floor')
}

// Display options have a separate persistence key and never need a network mock.
{
 const appearance=readFileSync(new URL('./appearance.ts',import.meta.url),'utf8')
 const source=stripTypeScriptTypes(appearance.replace(/^import .*$/gm,'').replace(/^export /gm,''))
 const settings=new Map()
 const a=runInNewContext(source+'\n;({default35,swatches35,readTheme35,saveTheme35,appearance35,picked35,canvas35,environment35,modeInk35})',{
   get:key=>settings.get(key),
   memo:(key,value)=>{settings.set(key,{...value});return true}
 })
 const defaults=a.readTheme35()
 assert.equal(a.swatches35.length,7)
 assert.equal(defaults.widget,'#5964CC')
 for(const k of ['light','dark'])assert.equal(a.canvas35(defaults)[k].colors.length,3)
 assert.equal(defaults.scheme,'auto')
 assert.equal(defaults.linked,true)
 assert.equal(a.environment35(defaults),undefined)
 assert.equal(a.picked35('#ABC'),'#AABBCC')
 assert.equal(a.picked35('rgba(21, 41, 231, 1)'),'#1529E7')
 assert.equal(a.picked35('hsl(120, 50%, 40%)'),'#339933')
 assert.equal(a.picked35('rgb(300,0,0)'),undefined)
 assert.equal(a.picked35('constructor'),undefined)
 const custom={...defaults,widget:'#000000',widgetEnd:'#FFFFFF',page:'#00FF00',pageEnd:'#FF00FF'}
 for(const compact of [false,true]){
   const paints=a.canvas35(custom,false,compact)
   for(const scheme of ['light','dark']){
     const forced={...custom,scheme}
     assert.equal(a.environment35(forced).colorScheme,scheme)
     assert.deepEqual(a.canvas35(forced,false,compact),paints[scheme])
   }
 }
 assert.deepEqual(a.canvas35(custom),a.canvas35(custom,true))
 const own={...custom,linked:false}
 assert.notDeepEqual(a.canvas35(own),a.canvas35(own,true))
 assert(a.saveTheme35(own))
 assert.equal(settings.size,1)
 assert.equal(a.appearance35().pageEnd,'#FF00FF')
 assert.notEqual(a.modeInk35('#FFFFFF').light,'#FFFFFF')
 assert.notEqual(a.modeInk35('#000000').dark,'#000000')
 settings.set('manual451.appearance35',{scheme:'bad',widget:123,pageEnd:'invalid'})
 assert.deepEqual(a.readTheme35(),defaults)
 console.log('PASS theme presets, color parsing, page independence and adaptive widget backgrounds')
}
