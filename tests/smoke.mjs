import assert from 'node:assert/strict';
import './routes.mjs';
const base=(process.argv[2]||'http://127.0.0.1:8080').replace(/\/$/,'');
async function call(path,body,token,status=200){
 const response=await fetch(base+'/api/'+path,{method:body===undefined?'GET':'POST',headers:{'Content-Type':'application/json',Origin:base,...(token?{Authorization:'Bearer '+token}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})});
 const raw=await response.text();assert.equal(response.status,status,path+': '+raw.slice(0,1000));return JSON.parse(raw);
}
const home=await fetch(base+'/');assert.equal(home.status,200);assert.match(await home.text(),/Gather · A little play/);
const directRoutes=['/jeopardy/automatic','/jeopardy/automatic/ABC234','/jeopardy/buzzer/ABC234','/jeopardy/tv/ABC234','/jeopardy/host','/get-to-know/join/ABC234','/get-to-know/tv/ABC234','/what-would-you-say/join/ABC234','/what-would-you-say/tv/ABC234','/what-would-you-say/host','/screen/12345678-1234-1234-1234-123456789abc'];
for(const path of directRoutes){
 const page=await fetch(base+path);assert.equal(page.status,200,path);
 const html=await page.text();assert.match(html,/src="\/routes\.js/);assert.match(html,/href="\/style\.css/);
}
assert.equal((await fetch(base+'/routes.js')).status,200);
const packs=await call('say/packs');assert.equal(packs.mixed.prompts.length,100);
const room=await call('rooms',{level:'congregation'},null,201);let rp='rooms/'+room.code;
await call(rp,undefined,null,401);const player=await call(rp+'/join',{name:'Test player'});
await call(rp+'/start',{},player.token,403);await call(rp+'/start',{},room.token);
await call(rp+'/submit',{round:0,answer:'Test response',why:'Private reason'},player.token);
const guess=await call(rp+'/guess',{},room.token);assert.equal(guess.answers[0].name,undefined);
const revealed=await call(rp+'/reveal',{id:guess.answers[0].id},room.token);assert.equal(revealed.answers[0].name,'Test player');
await call(rp+'/next',{},room.token);await call(rp+'/close',{},room.token);
const screen=await call('screens',{state:{kind:'welcome',title:'Test TV'}},null,201);let sp='screens/'+screen.id;
await call(sp,undefined,null,401);await call(sp,{state:{kind:'welcome'}},screen.viewer,403);
await call(sp,{state:{kind:'duo',revealed:false,answer:'SECRET'}},screen.host);
assert.equal((await call(sp,undefined,screen.viewer)).state.answer,undefined);await call(sp+'/close',{},screen.host);
const game=await call('buzzers',{names:['Test A','Test B']},null,201);let bp='buzzers/'+game.code;
const a=await call(bp+'/join',{team:0}),b=await call(bp+'/join',{team:1});
let g=await call(bp+'/control',{op:'select',expected:0,c:0,r:0},game.token);
assert.equal(g.display.answer,undefined);g=await call(bp+'/open',{round:g.round},game.token);
assert.ok(g.opensAt>g.serverNow);
const scheduled=await Promise.all([call(bp,undefined,a.token),call(bp,undefined,b.token)]);
assert.ok(scheduled.every(x=>x.opensAt===g.opensAt));
await call(bp+'/buzz',{round:g.round},a.token,409);
await new Promise(r=>setTimeout(r,Math.max(0,g.opensAt-g.serverNow)+100));
const results=await Promise.all([call(bp+'/buzz',{round:g.round},a.token),call(bp+'/buzz',{round:g.round},b.token)]);
assert.equal(results.filter(r=>r.accepted).length,1);g=await call(bp,undefined,game.token);
g=await call(bp+'/control',{op:'reveal',expected:g.gameRevision,clue:'0-0'},game.token);assert.ok(g.display.answer);
g=await call(bp+'/control',{op:'award',expected:g.gameRevision,clue:'0-0',team:0},game.token);assert.equal(g.game.scores[0],400);
await call(bp+'/close',{},game.token);
const say=await call('say',{pack:'friends',capacity:1,rounds:3,automatic:true},null,201),sy='say/'+say.code;
const audience=await call(sy+'/join',{role:'audience',name:'Test voter'}),p=await call(sy+'/join',{role:'player',name:'Test player'});assert.equal(p.phase,'write');
let s=await call(sy+'/submit',{turn:p.turn,text:'Test reply'},p.token);assert.equal(s.phase,'ready');
await new Promise(r=>setTimeout(r,3800));s=await call(sy);assert.equal(s.phase,'vote');assert.equal(s.answers[0].name,undefined);
await call(sy+'/vote',{turn:s.turn,answer:s.answers[0].id},audience.token);
s=await call(sy+'/results',{turn:s.turn},say.token);assert.equal(s.players[0].score,100);await call(sy+'/close',{turn:s.turn},say.token);
console.log('Passed: homepage, prompt packs, congregation rooms, permissions/answer reveal, TV privacy, competing buzzers, board scoring, and prompt-game voting.');

