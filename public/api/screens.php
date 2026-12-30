<?php
function cleanScreen($s): array {
 if(!is_array($s)||!has(['welcome','jeopardy-board','jeopardy-clue','duo','congregation'],$s['kind']??null))fail('Invalid display state.');
 $kind=$s['kind'];$out=['kind'=>$kind,'title'=>strvalmax($s['title']??null,120,false),'subtitle'=>strvalmax($s['subtitle']??null,200,false)];
 $copy=static function(array &$out,array $s,array $fields):void{foreach($fields as $key=>$max)$out[$key]=strvalmax($s[$key]??null,$max,false);};
 if(str_starts_with($kind,'jeopardy')){
 $out['automatic']=($s['automatic']??false)===true;
 $out['names']=array_map(fn($n)=>strvalmax($n,32,false),array_slice(arr($s['names']??null),0,8));$out['scores']=array_map(fn($n)=>is_int($n)||is_float($n)?$n:0,array_slice(arr($s['scores']??null),0,8));$out['active']=max(0,min(7,integer($s['active']??0)??0));$out['buzzOpen']=($s['buzzOpen']??false)===true;$out['opensAt']=$out['buzzOpen']?max(0,integer($s['opensAt']??null)??0):0;$copy($out,$s,['buzzWinner'=>32]);$out['categories']=array_map(fn($n)=>strvalmax($n,60,false),array_slice(arr($s['categories']??null),0,6));$out['used']=array_slice(values(arr($s['used']??null),fn($v)=>is_string($v)&&preg_match('/^\d-\d$/D',$v)),0,30);
 if($kind==='jeopardy-clue'){$copy($out,$s,['question'=>500,'category'=>60,'citation'=>80]);$out['points']=integer($s['points']??0)??0;$out['revealed']=($s['revealed']??false)===true;if($out['revealed']){
     $copy($out,$s,['answer'=>500,'reference'=>150]);
     if($out['automatic'] && preg_match('~^https://wol[.]jw[.]org/en/wol/[bd]/r1/lp-e/[a-z0-9/]+#[vh]=[0-9:]+$~D',strvalmax($s['sourceUrl']??null,220))) {
         $copy($out,$s,['sourceUrl'=>220,'excerpt'=>800]);
     }
 }}}

 if($kind==='duo'){$copy($out,$s,['question'=>500,'target'=>32,'guesser'=>32]);$out['round']=integer($s['round']??1)??1;$out['revealed']=($s['revealed']??false)===true;if($out['revealed'])$copy($out,$s,['answer'=>300,'guess'=>300]);}
 if($kind==='congregation'){$out['phase']=has(['lobby','answer','guess','reveal','done'],$s['phase']??null)?$s['phase']:'lobby';$copy($out,$s,['question'=>500]);$out['code']=is_string($s['code']??null)&&preg_match('/^[A-Z2-9]{6}$/D',$s['code'])?$s['code']:'';foreach(['count','submitted'] as $k)$out[$k]=min(30,max(0,integer($s[$k]??0)??0));$out['round']=integer($s['round']??0)??0;$out['answers']=[];if(has(['guess','reveal','done'],$out['phase']))foreach(array_slice(arr($s['answers']??null),0,30)as $a){if(!is_array($a))continue;$v=['answer'=>strvalmax($a['answer']??null,300,false)];if(!empty($a['name']))$v+=['name'=>strvalmax($a['name'],32,false),'why'=>strvalmax($a['why']??null,500,false)];$out['answers'][]=$v;}}
 return $out;
}
function screens(array &$rows,string $method,string $id,string $action,?string $token,array $b): array {
 if($id===''&&$method==='POST'){$id=uuid();$r=['id'=>$id,'host'=>uuid(),'viewer'=>uuid(),'state'=>cleanScreen($b['state']??null),'revision'=>0,'updated'=>ms(),'expires'=>ms()+86400000];$rows[$id]=$r;return jsonResult(array_intersect_key($r,array_flip(['id','host','viewer','expires'])),201);}
 if(!preg_match('/^[0-9a-f-]{36}$/D',$id)||!isset($rows[$id]))fail('This TV session has ended. Reconnect from the host screen.',404);
 $r=$rows[$id];if(!$token||!has([$r['host'],$r['viewer']],$token))fail('This TV link is invalid.',401);if($method==='GET')return jsonResult(array_intersect_key($r,array_flip(['state','revision','updated','expires'])));
 if(!ishost($r,$token))fail('This screen is view-only.',403);
 if($action==='close'){unset($rows[$id]);return jsonResult(['closed'=>true]);}if($action!=='')fail('Not found.',404);
 $r['state']=cleanScreen($b['state']??null);$r['revision']++;$r['updated']=ms();$rows[$id]=$r;return jsonResult(['ok'=>true]);
}

