// Routes for shared games. Public room codes are path segments; private TV
// and host keys stay in URL fragments so they are not sent to the web server.
const gameRoutes = Object.freeze({
  automatic:'/jeopardy/automatic',
  buzz:'/jeopardy/buzzer',
  gameTV:'/jeopardy/tv',
  hostGame:'/jeopardy/host',
  join:'/get-to-know/join',
  peopleScreen:'/get-to-know/tv',
  say:'/what-would-you-say/join',
  sayTV:'/what-would-you-say/tv',
  sayHost:'/what-would-you-say/host',
  screen:'/screen'
});
function gamePath(kind,code=''){
  if(!Object.hasOwn(gameRoutes,kind))throw Error('Unknown game route.');
  if(kind==='automatic' && (!code||code==='new'))return gameRoutes[kind];
  return gameRoutes[kind]+(code?'/'+encodeURIComponent(code):'');
}
function gameRouteParams(){
  const pathname=location.pathname.replace(/\/+$/,'');
  for(const [kind,base] of Object.entries(gameRoutes)){
    if(pathname===base || pathname.startsWith(base+'/')){
      const value=pathname===base?'':pathname.slice(base.length+1);
      if(value.includes('/'))continue;
      return new URLSearchParams([[kind,value||(kind==='automatic'?'new':'')]]);
    }
  }
  const legacy=new URLSearchParams(location.search);
  for(const kind of Object.keys(gameRoutes)){
    if(legacy.has(kind))return new URLSearchParams([[kind,legacy.get(kind)]]);
  }
  return new URLSearchParams();
}
function canonicalizeGameLink(){
  const params=gameRouteParams();
  const entry=params.entries().next().value;
  if(!entry)return;
  const [kind,value]=entry;
  // Only room codes, screen UUIDs and the automatic setup route go in paths.
  // Invalid old links fall back to the appropriate code-entry screen.
  let code=value;
  if(kind==='hostGame'||kind==='sayHost')code='';
  else if(kind==='screen'){
    if(!/^[0-9a-f-]{36}$/i.test(code))code='';
  }else if(kind==='automatic' && code==='new'){}
  else if(/^[A-Z2-9]{6}$/i.test(code))code=code.toUpperCase();
  else code='';
  const target=gamePath(kind,code);
  if(location.pathname!==target||location.search){
    try{history.replaceState(null,'',target+location.hash)}catch{/* Embedded previews may block URL changes. */}
  }
}
canonicalizeGameLink();
