(async () => {
  const code = new URLSearchParams(location.search).get('automatic')
  if (!code) return
  stopPoll()
  buzzStopPolling()
  sayStop()
  theme('jeopardy')
  document.querySelector('.brand').onclick = () => { location.href = '/'; return false }
  app.innerHTML = '<a class="back" href="/">All games</a><section id="auto"></section><p id="autoError" role="alert"></p>'
  const root = document.querySelector('#auto')
  const errorNode = document.querySelector('#autoError')
  const error = message => errorNode.textContent = message
  const key = 'gather-auto-' + code
  const token = sessionStorage[key] || localStorage[key]
  const api = '/api/automatic'
  let state, recognition, reading, fallback
  async function request(path, body) {
    const response = await fetch(api + path, {
      method: body ? 'POST' : 'GET',
      headers: {'Content-Type':'application/json', ...(token ? {Authorization:'Bearer '+token} : {})},
      body: JSON.stringify(body)
    })
    const result = await response.json()
    if (!response.ok) throw Error(result.error)
    return result
  }
  const button = (label, action, attr='') => '<button class="primary" data-op="'+action+'" '+attr+'>'+label+'</button>'
  if (code === 'new') {
    const last = sessionStorage.autoLast
    root.innerHTML = '<span class="pill">AUTOMATIC HOST</span><h1 class="game-title">Choose a board</h1><div class="auto-buttons">' +
      Array.from({length:10}, (_,i)=>button('Board '+(i+1)+(i===9?' · Dec 28 – Jan 3':''),'create','data-board="'+i+'"')).join('')+
      '</div>'+(last && /^[A-Z2-9]{6}$/.test(last)?'<a href="?automatic='+last+'">Resume '+last+'</a>':'')
    root.onclick = async event => {
      const b = event.target.closest('button')
      if (!b) return
      b.disabled = true
      try {
        const game = await request('',{board:+b.dataset.board})
        sessionStorage['gather-auto-'+game.code] = game.token
        sessionStorage.autoLast = game.code
        location.replace('?automatic='+game.code)
      } catch (err) { error(err.message); b.disabled=false }
    }
    return
  }
  if (!/^[A-Z2-9]{6}$/.test(code)) return error('Invalid game link.')
  const path = '/'+code
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition
  function speak(text, done) {
    const synth = window.speechSynthesis
    const failed=()=>{
      if (!done || state.paused || state.phase!=='read' || state.question!==text) return
      error('Speech unavailable. Read aloud or wait for buzzers.')
      clearTimeout(fallback)
      fallback=setTimeout(()=>{
        if (state.question===text && state.phase==='read' && !state.paused) done()
      }, Math.max(6500,text.split(' ').length*550))
    }
    if (!synth || !window.SpeechSynthesisUtterance) return failed()
    synth.cancel()
    const message = new SpeechSynthesisUtterance(text)
    message.lang='en-US'
    message.onend=done || null
    message.onerror=failed
    synth.speak(message)
  }
  async function update(op, data={}, rev=state?.rev) {
    try {
      const result = await request(path+(op?'/'+op:''),op?{...data,rev}:undefined)
      if (op==='join') {
        localStorage[key]=result.token
        return location.reload()
      }
      if (state && result.rev<=state.rev) {
        if (errorNode.dataset.offline) { error(''); delete errorNode.dataset.offline }
        return
      }
      error('')
      state=result
      render(result)
    } catch (err) {
      if (!op) errorNode.dataset.offline='1'
      error(err.message)
      if (op) update()
    }
  }
  const name = i => e(state.teams[i]?.name || '')
  function render(s) {
    const {phase,teams,me,host,turn,cell,attempts,paused,speaker}=s
    const own = me>=0
    const picking = phase==='pick'
    const join = phase==='lobby' && !host && !own
    const won = Math.max(...teams.map(t=>t.score))
    const winners = teams.filter(t=>t.score===won).map(t=>t.name)
    const final = (winners.length>1?'Tie · ':'Winner · ')+winners.join(' & ')
    const status = {lobby:'Join the game',pick:name(turn)+' chooses',read:'Listen to the clue',
      buzz:'Buzz now',answer:name(speaker)+' buzzed first',reveal:'Correct answer',done:e(final)}
    let html = '<span class="pill">BOARD '+(s.board+1)+' · '+code+(own?' · '+name(me):'')+'</span>'+
      '<h2>'+(paused?'Paused · ':'')+status[phase]+' <small id="autoTime"></small></h2>'
    if (host && phase==='lobby') html+='<div id="autoQR"></div><p>Scan to join · One phone per team</p>'+button('Start game','start',teams.length<2?'disabled':'')
    if (join) html+='<form><input required maxlength="24" aria-label="Team name" placeholder="Team name"><button class="primary">Join</button></form>'
    if (cell!==null) {
      html+='<strong>'+e(s.categories[Math.floor(cell/5)])+' · '+(cell%5+1)*100+'</strong><h2>'+e(s.question)+'</h2>'
      if (s.solution) html+='<h2>'+e(s.solution[0])+'</h2><a target="_blank" rel="noopener" href="'+e(s.solution[2])+'">'+e(s.solution[1])+' ↗</a>'
      if (!paused && phase==='buzz' && own && !attempts[me]) html+=button('BUZZ','buzz','id="autoBuzz"')
      if (!paused && phase==='answer' && me===speaker) html+='<form><input required maxlength="160" aria-label="Answer" placeholder="Your answer" autocomplete="off"><button class="primary">Submit</button></form>'+(Speech?button('Speak answer','speech'):'')
      if (host && phase==='read' && !paused) html+='<p><button class="secondary" data-op="ready">Finished reading · Open buzzers</button></p>'
      for (const [id,a] of Object.entries(attempts)) html+='<p>'+name(id)+' · '+e(a.reply||'Time expired')+' · '+(a.right?'Correct +':'Incorrect −')+(cell%5+1)*100+'</p>'
    }
    html+='<div class="auto-buttons">'+teams.map((t,i)=>'<strong class="pill">'+(i===turn?'★ ':'')+name(i)+' · '+t.score+'</strong>').join('')+'</div>'
    if (picking) html+='<div class="auto-board">'+s.categories.map((cat,i)=>'<div><strong>'+e(cat)+'</strong>'+Array.from({length:5},(_,j)=>{
      const n=i*5+j, used=s.used.includes(n)
      return button(used?'—':(j+1)*100,'pick','data-cell="'+n+'" '+(used||me!==turn||paused?'disabled':''))
    }).join('')+'</div>').join('')+'</div>'
    if (host && phase!=='lobby') {
      html+='<details '+(root.querySelector('details[open]')?'open':'')+'><summary>Manual Override</summary><div class="auto-buttons">'
      if (phase!=='done') html+=button(paused?'Resume':'Pause','pause')
      html+='<select aria-label="Team">'+teams.map((t,i)=>'<option value="'+i+'">'+name(i)+'</option>').join('')+'</select>'+button('Adjust score','score')
      if (phase!=='done') html+=button('Give control','turn')
      if (!paused && ['answer','buzz'].includes(phase)) html+=button('Reset buzzers','reset')
      if (!paused && ['read','answer','buzz'].includes(phase)) html+=button('Close clue','close')
      if (['buzz','reveal'].includes(phase)) for(const id of Object.keys(attempts)) html+=button('Reverse ruling · '+name(id),'reverse','data-id="'+id+'"')
      html+='</div></details>'
    }
    const draft=root.querySelector('input')?.value || ''
    const selected=root.querySelector('select')?.value
    const focus=document.activeElement===root.querySelector('input')
    recognition?.abort()
    root.innerHTML=html
    if (selected && root.querySelector('select')) root.querySelector('select').value=selected
    if (root.querySelector('input')) {
      root.querySelector('input').value=draft
      if (focus) root.querySelector('input').focus()
    }
    if (host && phase==='lobby') buzzQR('#autoQR',location.href)
    if (!host) return
    if (paused || phase!=='read') {
      if (reading!=null) window.speechSynthesis?.cancel()
      clearTimeout(fallback)
      reading=null
    }
    if (!paused && phase==='read' && reading!==cell) {
      reading=cell
      speak(s.question,()=>{if (state.cell===cell && !state.paused && state.phase==='read') update('ready')})
    }
    if (!paused && phase==='reveal') speak((attempts[speaker]?.right?teams[speaker].name+' is correct. ':'')+'The answer is '+s.solution[0])
    if (phase==='done') speak(final)
  }
  root.onsubmit = event => {
    event.preventDefault()
    const value=event.target.querySelector('input').value.trim()
    if (value) state.phase==='lobby'?update('join',{name:value}):update('answer',{reply:value})
  }
  root.onclick = event => {
    const b=event.target.closest('[data-op]')
    if (!b) return
    const {op,cell,id}=b.dataset
    if (op==='speech') {
      try {
        recognition=new Speech()
        recognition.lang='en-US'
        const input=root.querySelector('input')
        recognition.onresult=event=>{input.value=event.results[0][0].transcript}
        recognition.onerror=()=>error('Speech unavailable. Type your answer.')
        recognition.start()
      } catch { error('Type your answer instead.') }
      return
    }
    const data={cell:Number(cell),team:Number(id??root.querySelector('select')?.value)}
    if (op==='score') {
      const delta=prompt('Points to add or deduct, e.g. -100')
      if (!delta) return
      data.delta=Number(delta)
    }
    update(op,data)
  }
  async function poll() {
    await update()
    setTimeout(poll,850)
  }
  poll()
  setInterval(()=>{
    const clock=root.querySelector('#autoTime')
    if (clock && state.until && !state.paused) clock.textContent=Math.max(0,Math.ceil((state.until-Date.now())/1000))+'s'
  },250)
})()
