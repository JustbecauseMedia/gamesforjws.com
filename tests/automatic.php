<?php
require __DIR__.'/../public/api/common.php';
require __DIR__.'/../public/api/automatic.php';
function check($ok,$message) { if (!$ok) throw new Exception($message); }
$boards=require __DIR__.'/../public/api/bank.php';
$questions=[];
$starts=[];
check(count($boards)===10,'boards');
foreach ($boards as $n=>$board) {
    check(count($board)===25 && count(array_unique(array_column($board,'category')))===5,'size');
    $rows=[];
    [, $h]=automatic($rows,'POST','','',null,['board'=>$n]);
    $c=$h['code'];
    $g=&$rows[$c];
    $call=function($key,$action,$payload=[])use(&$rows,$c){
        return automatic($rows,'POST',$c,$action,$key,$payload+['rev'=>$rows[$c]['rev']])[1];
    };
    $keys=[];
    foreach (['A','B'] as $name) $keys[]=$call(null,'join',['name'=>$name])['token'];
    $v=$call($h['token'],'start');
    $starts[]=$v['turn'];
    foreach ($board as $i=>$q) {
        check($q['category']===$board[$i-$i%5]['category'],'column');
        check($q['points']===100*($i%5+1) && $q['difficulty']===$i%5+1,'value');
        check(str_starts_with($q['url'],'https://wol.jw.org/') && $q['reference'],'source');
        check(!isset($questions[$q['question']]),$q['question']);
        $questions[$q['question']]=true;
        foreach ($q['answers'] as $a) check(accepts($q['answers'],$a),$a);
        check(!accepts($q['answers'],'not '.$q['answers'][0]),'keyword');
        $v=$call($keys[$v['turn']],'pick',['cell'=>$i]);
        check($v['question']===$q['question'] && !isset($v['solution']),'privacy');
        $call($h['token'],'ready');
        $call($keys[0],'buzz');
        $v=$call($keys[0],'answer',['reply'=>$q['answers'][0]]);
        check($v['solution'][0]===$q['answers'][0] && $v['turn']===0,'reveal');
        $g['until']=1;
        $v=automatic($rows,'GET',$c,'',null,[])[1];
    }
    check($v['phase']==='done' && $v['teams'][0]['score']===7500,'end');
    unset($g);
}
echo count($questions)." questions passed. Starting teams: ".implode(',',$starts)."\n";
