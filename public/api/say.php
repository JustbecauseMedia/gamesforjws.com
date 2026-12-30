<?php
function sayVisible(array $g): array{return values($g['answers'],fn($a)=>!$a['hidden']);}
function sayEligibleVoters(array $g): array{
 $vis=sayVisible($g);
 return values($g['people'],fn($p)=>has(['player','audience'],$p['role'])&&find($vis,fn($a)=>$a['person']!==$p['id'])!==null);
}
function sayEveryoneVoted(array $g): bool{
 $voted=array_column($g['votes'],'person');
 foreach(sayEligibleVoters($g) as $p)if(!has($voted,$p['id']))return false;
 return true;
}
function sayDeck(array $p): array{$ids=array_keys($p['prompts']);shuffle($ids);$groups=[];$out=[];foreach($ids as $i){$grp=$p['groups'][$i];if(isset($groups[$grp]))continue;$groups[$grp]=true;$out[]=$i;}return $out;}
function sayView(array $g,?string $token,array $packs): array{
 $host=ishost($g,$token);$me=person($g['people'],$token);$vis=sayVisible($g);$players=values($g['people'],fn($p)=>$p['role']==='player');$scores=array_map(fn($p)=>array_intersect_key($p,array_flip(['id','name','score'])),$players);usort($scores,fn($a,$b)=>($b['score']<=>$a['score'])?:strcasecmp($a['name'],$b['name']));
 $v=array_intersect_key($g,array_flip(['code','pack','capacity','rounds','round','turn','phase','automatic','deadline','expires']))+['role'=>$host?'host':($me['role']??'viewer'),'packName'=>$packs[$g['pack']]['name'],'prompt'=>$packs[$g['pack']]['prompts'][$g['deck'][$g['cursor']]],'playerCount'=>count($players),'audienceCount'=>count($g['people'])-count($players),'players'=>$scores,'readyHeadline'=>$g['readyHeadline']??'All answers are in!','responded'=>count($g['answers'])+count($g['passed']),'myPassed'=>$me&&has($g['passed'],$me['id']),'submitted'=>count($g['answers']),'visible'=>count($vis),'votesCast'=>count($g['votes']),'myName'=>$me['name']??'','voted'=>$me&&find($g['votes'],fn($a)=>$a['person']===$me['id'])!==null,'answers'=>[]];
 if(($me['role']??'')==='player'){
  $own=find($g['answers'],fn($a)=>$a['person']===$me['id']);
  $v['myAnswer']=$own['text']??'';
  if($g['phase']==='vote')$v['myAnswerId']=$own['id']??null;
 }
 if($g['phase']==='vote')$v['eligibleVoters']=count(sayEligibleVoters($g));
 $v['canVote']=$g['phase']==='vote'&&!$host&&$me!==null&&has(['player','audience'],$me['role'])&&!$v['voted']&&find($vis,fn($a)=>$a['person']!==$me['id'])!==null;
 if(has(['vote','results','finished'],$g['phase']))foreach($vis as $a){$x=['id'=>$a['id'],'text'=>$a['text']];if(has(['results','finished'],$g['phase'])){$n=count(values($g['votes'],fn($vote)=>$vote['answer']===$a['id']));$x+=['name'=>find($g['people'],fn($p)=>$p['id']===$a['person'])['name'],'votes'=>$n,'points'=>$n*100];}$v['answers'][]=$x;}
 if($host){$v['hostCode']=$g['hostCode'];$v['hostReview']=array_map(fn($a)=>['id'=>$a['id'],'text'=>$a['text'],'name'=>find($g['people'],fn($p)=>$p['id']===$a['person'])['name'],'hidden'=>$a['hidden']],$g['answers']);}return $v;
}
function sayReset(array &$g):void{$g['answers']=$g['votes']=$g['passed']=[];$g['turn']++;}
function sayReady(array &$g,int $now):void{$g['phase']='ready';$g['deadline']=$now+3500;$g['readyHeadline']=count($g['answers'])===count(values($g['people'],fn($p)=>$p['role']==='player'))?'All answers are in!':'The replies are ready!';}
function sayScore(array &$g):void{foreach(sayVisible($g)as $a){$i=idx($g['people'],fn($p)=>$p['id']===$a['person']);$g['people'][$i]['score']+=count(values($g['votes'],fn($v)=>$v['answer']===$a['id']))*100;}$g['phase']='results';}
function sayNext(array &$g,int $now):void{if($g['round']+1>=$g['rounds']||$g['cursor']+1>=count($g['deck'])){$g['phase']='finished';$g['deadline']=0;}else{$g['round']++;$g['cursor']++;sayReset($g);$g['phase']='write';$g['deadline']=$g['automatic']?$now+60000:0;}}
function sayTick(array &$g):void{
 $now=ms();if($g['phase']==='ready'&&$now>=$g['deadline']){$g['phase']='vote';$g['deadline']=$now+60000;}
 if($g['phase']==='vote'&&(($g['deadline']>0&&$now>=$g['deadline'])||($g['automatic']&&sayEveryoneVoted($g)))){sayScore($g);$g['deadline']=$g['automatic']?$now+10000:0;return;}
 if(!$g['automatic']||$g['phase']==='finished')return;$players=count(values($g['people'],fn($p)=>$p['role']==='player'));
 if($g['phase']==='lobby'&&$players>=$g['capacity']){sayReset($g);$g['phase']='write';$g['deadline']=$now+60000;return;}
 if($g['phase']==='write'&&(count($g['answers'])+count($g['passed'])>=$players||$now>=$g['deadline'])){if(sayVisible($g))sayReady($g,$now);else sayNext($g,$now);return;}
 if($g['phase']==='results'&&$now>=$g['deadline'])sayNext($g,$now);
}
function say(array &$rows,string $method,string $c,string $action,?string $token,array $b,array $packs):array{
 if($c===''&&$method==='POST'){
 $pack=$b['pack']??null;if(!is_string($pack)||!isset($packs[$pack]))fail('Choose a prompt pack.');$capacity=integer($b['capacity']??null);$rounds=integer($b['rounds']??null);if($capacity===null||$capacity<1||$capacity>8)fail('Choose 1 to 8 main-player spots.');if(!has([3,5,8],$rounds))fail('Choose 3, 5, or 8 rounds.');
 $c=makeCode($rows);$g=['code'=>$c,'host'=>uuid(),'hostCode'=>hostCode($rows),'pack'=>$pack,'capacity'=>$capacity,'rounds'=>$rounds,'deck'=>sayDeck($packs[$pack]),'deckVersion'=>2,'cursor'=>0,'round'=>0,'turn'=>0,'phase'=>'lobby','automatic'=>($b['automatic']??false)===true,'deadline'=>0,'passed'=>[],'people'=>[],'answers'=>[],'votes'=>[],'expires'=>ms()+86400000];$rows[$c]=$g;return jsonResult(['token'=>$g['host']]+sayView($g,$g['host'],$packs),201);}
 if($c==='HOST-JOIN'&&$method==='POST'){$g=lookupHost($rows,$b);return jsonResult(['token'=>$g['host']]+sayView($g,$g['host'],$packs));}
 $g=getRoom($rows,$c);sayTick($g);if($method==='GET'){$rows[$c]=$g;return jsonResult(sayView($g,$token,$packs));}
 $out=$token;$p=person($g['people'],$token);$turn=$b['turn']??null;
 if($action==='join'){
 $role=$b['role']??null;if(!has(['player','audience'],$role))fail('Choose main player or audience.');$name=strvalmax($b['name']??null,32);if($name==='')fail('Enter a first name or nickname.');if(find($g['people'],fn($p)=>strcasecmp($p['name'],$name)===0))fail('That name is taken. Add a last initial.');
 if($role==='player'){if($g['phase']!=='lobby')fail('The game has started. Join the audience to vote.');if(count(values($g['people'],fn($p)=>$p['role']==='player'))>=$g['capacity'])fail('Main-player spots are full. Join the audience instead.');}
 if(count($g['people'])>=500)fail('The room is full.');$out=uuid();$g['people'][]=['id'=>uuid(),'token'=>$out,'name'=>$name,'role'=>$role,'score'=>0];
 }elseif(has(['submit','pass'],$action)){
 if(($p['role']??null)!=='player')fail('Only main players can submit responses.',403);
 if($g['phase']!=='write')fail('Submissions are closed.');if($turn!==$g['turn'])fail('The prompt changed. Wait for the new question.',409);if(find($g['answers'],fn($a)=>$a['person']===$p['id'])||has($g['passed'],$p['id']))fail('Your response is already saved.');
 if($action==='pass')$g['passed'][]=$p['id'];else{$t=strvalmax($b['text']??null,180);if($t==='')fail('Write a response, or sit this round out.');$g['answers'][]=['id'=>uuid(),'person'=>$p['id'],'text'=>$t,'hidden'=>false];usort($g['answers'],fn($a,$b)=>strcmp($a['id'],$b['id']));}
 }elseif($action==='vote'){
 if(!has(['player','audience'],$p['role']??null))fail('Join as a player or audience member to vote.',403);if($g['phase']!=='vote')fail('Voting is not open.');if($turn!==$g['turn'])fail('The voting round changed.',409);if(find($g['votes'],fn($v)=>$v['person']===$p['id']))fail('You already voted this round.');$answer=find(sayVisible($g),fn($a)=>$a['id']===($b['answer']??null));if(!$answer)fail('Choose one of the displayed responses.');if($answer['person']===$p['id'])fail('You cannot vote for your own response.',403);$g['votes'][]=['person'=>$p['id'],'answer'=>$answer['id']];
 }else{
 if(!ishost($g,$token))fail('Only the host can do that.',403);if($action==='close'){unset($rows[$c]);return jsonResult(['closed'=>true]);}if($turn!==$g['turn'])fail('Another host advanced the game. Your controls have been refreshed.',409);
 switch($action){
 case 'start':if($g['phase']!=='lobby'||!find($g['people'],fn($p)=>$p['role']==='player'))fail('Wait for at least one main player.');$g['phase']='write';sayReset($g);break;
 case 'review':if($g['phase']!=='write'||!$g['answers'])fail('Wait for an answer or skip the prompt.');$g['phase']='review';break;
 case 'hide':if(!has(['write','review'],$g['phase']))fail('Review responses before opening the vote.');$i=idx($g['answers'],fn($a)=>$a['id']===($b['answer']??null));if($i<0)fail('Choose a submitted response.');$g['answers'][$i]['hidden']=($b['hidden']??true)!==false;break;
 case 'open-vote':if($g['phase']!=='review'||!sayVisible($g))fail('Keep at least one response, or skip this prompt.');sayReady($g,ms());break;
 case 'results':if($g['phase']!=='vote')fail('Results have already been shown, or voting is not open.');sayScore($g);$g['deadline']=$g['automatic']?ms()+10000:0;break;
 case 'next':if($g['phase']!=='results')fail('Show results before moving on.');sayNext($g,ms());break;
 case 'skip':if(!has(['write','review'],$g['phase']))fail('Skip a prompt before voting opens.');if($g['cursor']+1>=count($g['deck']))fail('There are no more prompts in this pack.');$g['cursor']++;sayReset($g);$g['phase']='write';break;
 default:fail('Unknown action.',404);
 }}
 sayTick($g);$rows[$c]=$g;return jsonResult(($action==='join'?['token'=>$out]:[])+sayView($g,$out,$packs));
}

