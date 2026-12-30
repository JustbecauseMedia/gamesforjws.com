import assert from 'node:assert/strict'
const base='http://127.0.0.1:8080/api/automatic'
let path='',v={}
async function send(token,op,body={},rev=v.rev) {
  const r=await fetch(base+path+(op?'/'+op:''),{
    headers:token?{Authorization:'Bearer '+token}:{},
    method:op===null?'GET':'POST',body:op===null?undefined:JSON.stringify({...body,rev})
  })
  return {status:r.status,...await r.json()}
}
async function act(...args){
  const result=await send(...args)
  assert.equal(result.status,200,JSON.stringify(result))
  v=result
}
const {code,token:h}=await send(null,'',{board:0})
path='/'+code
const tokens=await Promise.all(['A','B','C'].map(async name=>(await send(null,'join',{name})).token))
await act(h,null)
const t=v.teams.map(team=>tokens[["A","B","C"].indexOf(team.name)])
await act(h,'start')
const other=t[(v.turn+1)%3]
assert.equal((await send(other,'pick',{cell:0})).status,409)
const cell=v.categories.indexOf('Bible History')*5
assert.ok(cell>=0)
await act(t[v.turn],'pick',{cell})
for(const op of ['pause','ready','score','reverse','close','reset','turn'])
  assert.equal((await send(t[0],op,{team:0,delta:900})).status,403)
for(const key of [...t,h,null]){
  const json=JSON.stringify(await send(key,null))
  for(const secret of [...t,h,'daytime','solution','answers']) assert(!json.includes(secret))
}
assert.equal((await send(t[0],'buzz')).status,409)
await act(h,'ready')
assert.ok(v.opensAt>v.serverNow)
const deadlines=await Promise.all(t.map(k=>send(k,null)))
assert.ok(deadlines.every(d=>d.opensAt===v.opensAt))
assert.equal((await send(t[0],'buzz')).status,409)
await act(h,'pause')
assert.equal((await send(t[0],'buzz')).status,400)
await act(h,'pause')
await act(h,'reset')
await new Promise(r=>setTimeout(r,Math.max(0,v.opensAt-v.serverNow)+100))
const race=await Promise.all(t.map(k=>send(k,'buzz')))
assert.equal(race.filter(r=>r.status===200).length,1)
await act(h,null)
const i=v.speaker,j=(i+1)%3
await act(t[i],'answer',{reply:'Day and night'})
assert.equal(v.teams[i].score,-100)
assert.equal((await send(t[i],'buzz')).status,409)
await new Promise(r=>setTimeout(r,Math.max(0,v.opensAt-v.serverNow)+100))
await act(t[j],'buzz')
const replies=await Promise.all([1,2].map(()=>send(t[j],'answer',{reply:'What is daytime?'})))
assert.equal(replies.filter(r=>r.status===200).length,1)
await act(t[j],null)
assert.equal(v.me,j)
assert.equal(v.turn,j)
assert.equal(v.teams[j].score,100)
await act(h,'reverse',{team:i})
assert.equal(v.teams[i].score,100)
assert.equal(v.teams[j].score,0)
await act(h,'reverse',{team:i})
assert.equal(v.phase,'buzz')
await act(h,'score',{team:j,delta:200})
await act(h,'turn',{team:j})
await act(h,'close')
assert.equal(v.teams[j].score,200)
assert.equal(v.turn,j)
assert.equal(v.phase,'reveal')
console.log('Automatic multiplayer passed')

