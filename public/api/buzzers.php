<?php
function teamNames($input,int $min=2,int $max=8): array {
 if(!is_array($input)||count($input)<$min||count($input)>$max)fail('Choose 2 to 8 teams.');
 $names=array_map(fn($n)=>strvalmax($n,32),array_values($input));
 if(in_array('',$names,true)||count(array_unique(array_map('strtolower',$names)))!==count($names))fail('Give each team a different name.');return $names;
}
function newBoard(array $teams): array {return ['scores'=>array_fill(0,count($teams),0),'used'=>[],'active'=>0,'current'=>null,'revealed'=>false,'overrides'=>[]];}
function resetClue(array &$g,string $key): void {$g['round']++;$g['clue']=$key;$g['status']='locked';$g['opensAt']=0;$g['winner']=null;$g['attempted']=[];}
function buzzDisplay(array $g,array $data): array {
 $game=$g['game'];$cur=$game['current'];
 $v=['kind'=>$cur?'jeopardy-clue':'jeopardy-board','title'=>'Bible Jeopardy','names'=>array_column($g['teams'],'name'),'scores'=>$game['scores'],'active'=>$game['active'],'categories'=>$data['categories'],'used'=>$game['used'],'buzzWinner'=>$g['winner']!==null?$g['teams'][$g['winner']]['name']:'','buzzOpen'=>$g['status']==='open','opensAt'=>$g['status']==='open'?($g['opensAt']??0):0,'joinCode'=>$g['enabled']?$g['code']:''];
 if($cur){['c'=>$c,'r'=>$r]=$cur;$clue=$data['clues'][$c][$r];$edited=$game['overrides'][$c.'-'.$r]??[];$v+=['question'=>$clue[0],'category'=>$data['categories'][$c],'points'=>($r+1)*400,'revealed'=>$game['revealed']];if($game['revealed'])$v+=['answer'=>$edited['answer']??$clue[1],'reference'=>$edited['reference']??$clue[2]];}return $v;
}
function buzzView(array $g,?string $token,array $data): array {
 $host=ishost($g,$token);$mine=$token===null?-1:idx($g['teams'],fn($t)=>$t['token']===$token);
 $teams=[];foreach($g['teams'] as $i=>$t)$teams[]=['id'=>$i,'name'=>$t['name'],'joined'=>$t['token']!==null];
 $v=array_intersect_key($g,array_flip(['code','enabled','round','status','clue','winner','attempted','expires','gameRevision','opensAt']))+['host'=>$host,'mine'=>$mine,'teams'=>$teams,'display'=>buzzDisplay($g,$data)];
 if($host){$game=$g['game'];$game['overrides']=(object)$game['overrides'];$v+=['hostCode'=>$g['hostCode'],'game'=>$game];}return $v;
}
function controlBoard(array &$g,array $b,array $data): void {
 if(($b['expected']??null)!==$g['gameRevision'])fail('Another host changed the game. Your controls have been refreshed; try again.',409);
 $op=$b['op']??'';$game=&$g['game'];$current=$game['current'];$key=$current?$current['c'].'-'.$current['r']:'';
 if(has(['reveal','award','correct','board'],$op)&&!empty($b['clue'])&&$b['clue']!==$key)fail('The clue changed. Your controls have been refreshed.',409);
 $team=integer($b['team']??null);
 switch($op){
 case 'select':$c=integer($b['c']??null);$r=integer($b['r']??null);if($c===null||$r===null||!isset($data['clues'][$c][$r]))fail('Choose a valid clue.');$key=$c.'-'.$r;if(has($game['used'],$key))fail('That clue was already played.');$game['current']=['c'=>$c,'r'=>$r];$game['revealed']=false;resetClue($g,$key);break;
 case 'reveal':if(!$current)fail('Choose a clue first.');$game['revealed']=true;$g['status']='locked';$g['round']++;break;
 case 'award':if(!$current||!$game['revealed'])fail('Reveal the answer before awarding points.');if($team===null||$team< -1||$team>=count($g['teams']))fail('Choose a team.');if(has($game['used'],$key))fail('That clue was already scored.');if($team>=0)$game['scores'][$team]+=($current['r']+1)*400;$game['used'][]=$key;$game['active']=($game['active']+1)%count($g['teams']);$game['current']=null;$game['revealed']=false;resetClue($g,'');break;
 case 'board':$game['current']=null;$game['revealed']=false;resetClue($g,'');break;
 case 'active':if($team===null||!isset($g['teams'][$team]))fail('Choose a team.');$game['active']=$team;break;
 case 'rename':$names=teamNames($b['names']??null,count($g['teams']),count($g['teams']));foreach($names as $i=>$n)$g['teams'][$i]['name']=$n;break;
 case 'correct':if(!$current||$game['revealed'])fail('Corrections must be made before revealing the answer.');foreach(['answer'=>500,'reference'=>150] as $field=>$len){$v=strvalmax($b[$field]??null,$len);if($v!=='')$game['overrides'][$key][$field]=$v;}break;
 case 'resetBoard':$game=newBoard($g['teams']);resetClue($g,'');break;
 default:fail('Unknown host control.');
 }$g['gameRevision']++;
}
function buzzers(array &$rows,string $method,string $c,string $action,?string $token,array $b,array $data): array {
 if($c===''&&$method==='POST'){$names=teamNames($b['names']??null);$c=makeCode($rows);$g=['code'=>$c,'host'=>uuid(),'hostCode'=>hostCode($rows),'enabled'=>($b['enabled']??true)!==false,'teams'=>array_map(fn($name)=>['name'=>$name,'token'=>null],$names),'round'=>0,'status'=>'locked','opensAt'=>0,'clue'=>'','winner'=>null,'attempted'=>[],'expires'=>ms()+86400000,'gameRevision'=>0];$g['game']=newBoard($g['teams']);$rows[$c]=$g;return jsonResult(['token'=>$g['host']]+buzzView($g,$g['host'],$data),201);}
 if($c==='HOST-JOIN'&&$method==='POST'){$g=lookupHost($rows,$b);return jsonResult(['token'=>$g['host']]+buzzView($g,$g['host'],$data));}
 $g=getRoom($rows,$c);if($method==='GET')return jsonResult(buzzView($g,$token,$data));$out=$token;$team=integer($b['team']??null);
 if($action==='join'){if(!$g['enabled'])fail('Phone buzzers are turned off for this game.');if($team===null||!isset($g['teams'][$team]))fail('Choose a team.');if($g['teams'][$team]['token'])fail('That team already has a buzzer phone. Ask the host to release it if needed.');$out=uuid();$g['teams'][$team]['token']=$out;}
 elseif($action==='buzz'){$team=$token===null?-1:idx($g['teams'],fn($t)=>$t['token']===$token);if($team<0)fail('Join a team to use its buzzer.',401);if(($b['round']??null)!==$g['round'])fail('The buzzers changed. Wait for the current round.',409);if($g['status']==='won')return jsonResult(['accepted'=>false]+buzzView($g,$token,$data));if($g['status']!=='open'||ms()<($g['opensAt']??0))fail('Wait for the host to open the buzzers.',409);if(has($g['attempted'],$team))fail('Your team already tried this clue.',409);$g['winner']=$team;$g['status']='won';$g['game']['active']=$team;$g['gameRevision']++;}
 else{
 if(!ishost($g,$token))fail('Only the host can do that.',403);
 switch($action){
 case 'control':controlBoard($g,$b,$data);break;
 case 'clue':if(!is_string($b['clue']??null)||!preg_match('/^[0-5]-[0-4]$/D',$b['clue']))fail('Choose a clue.');resetClue($g,$b['clue']);break;
 case 'open':if(!$g['enabled']||$g['game']['revealed']||!$g['clue'])fail('Choose a clue before opening the buzzers.');if(($b['round']??null)!==$g['round'])fail('The clue changed. Try again.',409);if($g['status']!=='locked'||$g['winner']!==null)fail('Reset or pass the clue before reopening.');if(count($g['attempted'])>=count($g['teams']))fail('Every team has tried. Reset to allow another attempt.');$g['status']='open';$g['opensAt']=ms()+BUZZ_LEAD_MS;break;
 case 'retry':if($g['game']['revealed']||$g['status']!=='won'||$g['winner']===null)fail('Wait for a team to buzz first.');if(!has($g['attempted'],$g['winner']))$g['attempted'][]=$g['winner'];$g['winner']=null;$g['round']++;$g['status']=count($g['attempted'])>=count($g['teams'])?'locked':'open';$g['opensAt']=$g['status']==='open'?ms()+BUZZ_LEAD_MS:0;break;
 case 'reset':resetClue($g,$g['clue']);break;
 case 'lock':$g['round']++;$g['status']='locked';break;
 case 'release':if($team===null||!isset($g['teams'][$team]))fail('Choose a team.');$g['teams'][$team]['token']=null;break;
 case 'names':$names=teamNames($b['names']??null,count($g['teams']),count($g['teams']));foreach($names as $i=>$n)$g['teams'][$i]['name']=$n;$g['gameRevision']++;break;
 case 'close':unset($rows[$c]);return jsonResult(['closed'=>true]);
 default:fail('Unknown action.',404);
 }}
 $rows[$c]=$g;return jsonResult(($action==='join'?['token'=>$out]:[])+($action==='buzz'?['accepted'=>true]:[])+buzzView($g,$out,$data));
}

