<?php
function roomView(array $r,?string $token,array $questions): array {
 $host=ishost($r,$token);$p=person($r['players'],$token);if(!$host&&!$p&&!$r['automatic'])fail('Join this room to continue.',401);
 $vis=values($r['answers'],fn($a)=>!has($r['hidden'],$a['id']));
 $view=['code'=>$r['code'],'host'=>$host,'level'=>$r['level'],'phase'=>$r['phase'],'round'=>$r['round'],'question'=>$questions[$r['level']][$r['round']],'automatic'=>$r['automatic'],'target'=>$r['target'],'deadline'=>$r['deadline'],'answerIndex'=>$r['answerIndex'],'responded'=>count($r['answers'])+count($r['passed']),'myPassed'=>$p&&has($r['passed'],$p['id']),'count'=>count($r['players']),'submitted'=>count($r['answers']),'accepted'=>count($vis),'players'=>array_map(fn($x)=>['id'=>$x['id'],'name'=>$x['name']],$r['players']),'mine'=>$p&&find($r['answers'],fn($a)=>$a['player']===$p['id'])!==null,'answers'=>[],'expires'=>$r['expires']];
 if(has(['guess','reveal','done'],$r['phase']))foreach($vis as $a){$v=['id'=>$a['id'],'answer'=>$a['answer']];if(has($r['revealed'],$a['id']))$v+=['name'=>find($r['players'],fn($p)=>$p['id']===$a['player'])['name'],'why'=>$a['why']];$view['answers'][]=$v;}
 if($host)$view['hostReview']=array_map(fn($a)=>['id'=>$a['id'],'answer'=>$a['answer'],'name'=>find($r['players'],fn($p)=>$p['id']===$a['player'])['name'],'why'=>$a['why'],'hidden'=>has($r['hidden'],$a['id']),'revealed'=>has($r['revealed'],$a['id'])],$r['answers']);
 return $view;
}
function roomNext(array &$r,array $q,int $now): void {
 if($r['round']+1>=count($q[$r['level']])){$r['phase']='done';$r['deadline']=0;return;}
 $r['round']++;$r['phase']='answer';$r['answers']=$r['revealed']=$r['hidden']=$r['passed']=[];$r['answerIndex']=0;$r['deadline']=$r['automatic']?$now+60000:0;
}
function roomTick(array &$r,array $q): void {
 if(!$r['automatic']||$r['phase']==='done')return;
 $now=ms();$vis=values($r['answers'],fn($a)=>!has($r['hidden'],$a['id']));
 if($r['phase']==='lobby'&&count($r['players'])>=$r['target']){$r['phase']='answer';$r['deadline']=$now+60000;return;}
 if($r['phase']==='answer'&&(count($r['answers'])+count($r['passed'])>=count($r['players'])||$now>=$r['deadline'])){if($vis){$r['phase']='guess';$r['answerIndex']=0;$r['deadline']=$now+8000;}else roomNext($r,$q,$now);return;}
 if($r['phase']==='guess'&&$now>=$r['deadline']){if(isset($vis[$r['answerIndex']]))$r['revealed'][]=$vis[$r['answerIndex']]['id'];$r['phase']='reveal';$r['deadline']=$now+12000;return;}
 if($r['phase']==='reveal'&&$now>=$r['deadline']){if($r['answerIndex']+1<count($vis)){$r['answerIndex']++;$r['phase']='guess';$r['deadline']=$now+8000;}else roomNext($r,$q,$now);}
}
function rooms(array &$rows,string $method,string $c,string $action,?string $token,array $b,array $q): array {
 if($c===''&&$method==='POST'){
 $level=is_string($b['level']??null)&&isset($q[$b['level']])?$b['level']:'acquainted';$c=makeCode($rows);
 $r=['code'=>$c,'host'=>uuid(),'level'=>$level,'phase'=>'lobby','round'=>0,'players'=>[],'answers'=>[],'revealed'=>[],'hidden'=>[],'passed'=>[],'automatic'=>($b['automatic']??false)===true,'target'=>min(30,max(2,integer($b['target']??4)??4)),'deadline'=>0,'answerIndex'=>0,'expires'=>ms()+86400000];
 $rows[$c]=$r;return jsonResult(['token'=>$r['host']]+roomView($r,$r['host'],$q),201);}
 $r=getRoom($rows,$c);roomTick($r,$q);
 if($method==='GET'){$rows[$c]=$r;return jsonResult(roomView($r,$token,$q));}
 $out=$token;
 if($action==='join'){
 if(!has(['lobby','answer'],$r['phase']))fail('A round is in progress. Ask the host to open the next round.');
 if(count($r['players'])>=($r['automatic']?$r['target']:30))fail('This room has reached its player limit.');
 $name=strvalmax($b['name']??null,32);if(!$name)fail('Please enter your name.');if(find($r['players'],fn($p)=>strcasecmp($p['name'],$name)===0))fail('That name is already in use. Add a last initial.');
 $out=uuid();$r['players'][]=['id'=>uuid(),'name'=>$name,'token'=>$out];
 }elseif(has(['submit','pass'],$action)){
 $p=person($r['players'],$token);if(!$p)fail('Join the room first.',401);if($r['phase']!=='answer'||($b['round']??null)!==$r['round'])fail('The question changed or answers closed.',$action==='pass'?409:400);
 if(find($r['answers'],fn($a)=>$a['player']===$p['id'])||has($r['passed'],$p['id']))fail('You already responded to this round.');
 if($action==='pass')$r['passed'][]=$p['id'];else{$answer=strvalmax($b['answer']??null,300);if(!$answer)fail('Enter an answer, or wait for the next round.');$r['answers'][]=['id'=>uuid(),'player'=>$p['id'],'answer'=>$answer,'why'=>strvalmax($b['why']??null,500)];usort($r['answers'],fn($a,$b)=>strcmp($a['id'],$b['id']));}
 }else{
 if(!ishost($r,$token))fail('Only the host can do that.',403);
 $vis=values($r['answers'],fn($a)=>!has($r['hidden'],$a['id']));$id=$b['id']??null;
 switch($action){
 case 'start': if($r['phase']!=='lobby'||!$r['players'])fail('Wait for at least one person to join.');$r['phase']='answer';break;
 case 'guess': if($r['phase']!=='answer'||!$vis)fail('Collect at least one answer first.');$r['phase']='guess';break;
 case 'hide': if(!has(['answer','guess','reveal'],$r['phase'])||!find($r['answers'],fn($a)=>$a['id']===$id)||has($r['revealed'],$id))fail('Choose an unrevealed submitted answer.');if(($b['hidden']??true)===false)$r['hidden']=values($r['hidden'],fn($v)=>$v!==$id);elseif(!has($r['hidden'],$id))$r['hidden'][]=$id;break;
 case 'reveal': if(!has(['guess','reveal'],$r['phase'])||!find($vis,fn($a)=>$a['id']===$id))fail('Choose a visible submitted answer.');if(!has($r['revealed'],$id))$r['revealed'][]=$id;$r['phase']='reveal';break;
 case 'next': if(!has(['guess','reveal'],$r['phase'])||find($vis,fn($a)=>!has($r['revealed'],$a['id'])))fail('Reveal every answer before moving on.');roomNext($r,$q,ms());break;
 case 'close': unset($rows[$c]);return jsonResult(['closed'=>true]);
 default:fail('Unknown action.',404);
 }}
 roomTick($r,$q);$rows[$c]=$r;return jsonResult(($action==='join'?['token'=>$out]:[])+roomView($r,$out,$q));
}
