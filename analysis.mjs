import { readFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import { runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'

// Only run against the reviewed checks.ts. No Scripting runtime or network.
const source = readFileSync(new URL('./checks.ts', import.meta.url), 'utf8')
function section(start, end) {
  const i = source.indexOf(start), j = source.indexOf(end, i+1)
  assert.ok(i >= 0 && j > i, start)
  return source.slice(i,j)
}
const code = [
 section('const recent=', '\n'),
 section('function versioned513(', 'export function fastNext'),
 section('function schedule(', 'export async function recover518'),
 section('export function requestPeers518(', 'export function maintenanceOn'),
 section('function points514(', 'function savePoints514'),
 section('function lagRows519(', 'function archiveLag519'),
 section('export function intervalSummary(', 'export function uptime518'),
 section('export function rangeFrom(', 'export function boardDetails')
].join('\n').replaceAll('export ', '')
const minute = 60000, start = Date.UTC(2026,0,2,10), version='5.1.9'
let now=start, history=[], read
class Clock extends Date {static now(){return now}}
const store=new Map()
const api=runInNewContext(stripTypeScriptTypes(code)+'\n;({schedule,requestPeers518,intervalSummary,nodeBoard,trafficPercent,rangeFrom,savedBoard})',{
 Date:Clock,hour:60*minute,get:k=>store.get(k),memo:(k,v)=>!!store.set(k,v),
 regularHistory:k=>k==='大'?history:[],read:(...args)=>read(...args),
 within:async p=>p,previousBase:()=>null,flowScope:()=>0
})
const run={size:'大',tag:'test',version}
const diag={mcp:'正常',untested:10,skipFill:true,note:'基础读取较慢，诊断延后'}
store.set('diag452大',diag)
for(let i=0;i<4;i++){
  const result=api.schedule(run)
  assert.equal(result.date-now,5*minute)
  assert.equal(result.rounds,0)
  store.set('next454大',{...result,at:now,version})
  now=result.date
}
assert.equal(api.schedule({...run,id:'button'}).date-now,minute)
assert.equal(api.schedule(run).date-now,5*minute)
console.log('PASS skipped rounds and quick-refresh deadline')
store.clear()
store.set('post452小',{at:start,basic:start,card:true})
for(const t of [15,20,25,30,45]){
 now=start+t*minute
 store.set('post452大',{at:now,basic:now,card:true,tag:run.tag,version})
 assert.equal(api.requestPeers518(run),[20,30,45].includes(t))
}
console.log('PASS stale peer retriggers at 20, 30, 45 min')
history=[0,40,10,10,42].map((t,i)=>({version:i===4?'5.1.8':version,ok:true,basic:start+t*minute,begin:start+t*minute,targetAt:start+(t-2)*minute}))
assert.match(api.intervalSummary(),/最近 30.0 · 中位 20.0 · 最长 30.0 分（2 段）/)
assert.match(api.intervalSummary(),/启动偏差中位 2.0 分，最晚延后 2.0 分（3 次）/)
console.log('PASS history deduplication, isolation, gaps and lag')
const base={at510:now,neId:1,count:2,nodes:{A:1,B:1},downloadBytes:90,uploadBytes:10}
const one={...base,count:1,nodes:{A:1},downloadBytes:60,uploadBytes:5}
read=async (_,args)=>args.policy==='A'?one:undefined
const b=await api.nodeBoard(base,now+2000,0)
assert.ok(b.partial && b.miss===1)
assert.equal(b.rows.reduce((n,r)=>n+r.down+r.up,0),100)
assert.equal(api.trafficPercent(65,100),'65.0%')
assert.equal(api.trafficPercent(1,2000),'<0.1%')
assert.equal(api.trafficPercent(0,0),'—')
assert.equal(api.rangeFrom(2,now),now-86400000)
assert.equal(new Date(api.rangeFrom(1,now)).getHours(),0)
assert.equal(api.savedBoard(1),undefined)
console.log('PASS partial traffic, residual, percentages and scope boundaries')
read=async (_,args)=>args.policy==='A'?one:args.policy?{...one,nodes:{B:1},downloadBytes:30}: {...base,downloadBytes:120}
const revised=await api.nodeBoard(base,now+2000,0)
assert.equal(revised.partial,false)
assert.equal(revised.miss,0)
assert.equal(revised.rows[2].down,30)
console.log('REPRO byte drift with unchanged counts yields unflagged residual')
