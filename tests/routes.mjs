import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const script=readFileSync(new URL('../public/routes.js',import.meta.url),'utf8');
function load(url){
 let location=new URL(url,'https://gamesforjws.com');
 const context=vm.createContext({
  URLSearchParams,location,
  history:{replaceState(_state,_title,target){ location=new URL(target,location);context.location=location;}}
 });
 vm.runInContext(script,context);
 return {
  url:location.pathname+location.search+location.hash,
  params:Object.fromEntries(vm.runInContext('gameRouteParams()',context)),
  path:(kind,code)=>vm.runInContext('gamePath('+JSON.stringify(kind)+','+JSON.stringify(code)+')',context)
 };
}
const screenId='12345678-1234-1234-1234-123456789abc';
const cases=[
 ['automatic','new','/jeopardy/automatic'],
 ['automatic','ABC234','/jeopardy/automatic/ABC234'],
 ['buzz','ABC234','/jeopardy/buzzer/ABC234'],
 ['gameTV','ABC234','/jeopardy/tv/ABC234'],
 ['hostGame','','/jeopardy/host','#host=SECRET'],
 ['join','ABC234','/get-to-know/join/ABC234'],
 ['peopleScreen','ABC234','/get-to-know/tv/ABC234'],
 ['say','ABC234','/what-would-you-say/join/ABC234'],
 ['sayTV','ABC234','/what-would-you-say/tv/ABC234'],
 ['sayHost','','/what-would-you-say/host','#host=SECRET'],
 ['screen',screenId,'/screen/'+screenId,'#key=secret-viewer']
];
for(const [kind,value,path,hash=''] of cases){
 const legacy=load('/?'+kind+'='+value+hash);
 assert.equal(legacy.url,path+hash);
 assert.equal(legacy.params[kind],value);
 assert.equal(legacy.path(kind,value),path);
 const direct=load(path+hash);
 assert.equal(direct.url,path+hash);
 assert.equal(direct.params[kind],value);
}
assert.equal(load('/jeopardy/buzzer/abc234/').url,'/jeopardy/buzzer/ABC234');
assert.equal(load('/?hostGame=PRIVATE').url,'/jeopardy/host');
assert.equal(load('/?say=%2Fbad%2Fpath').url,'/what-would-you-say/join');
assert.equal(load('/?utm_source=test#games').url,'/?utm_source=test#games');
assert.deepEqual(load('/').params,{});
console.log('Clean game paths, old links and private fragments passed.');
