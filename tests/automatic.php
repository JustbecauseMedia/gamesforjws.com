<?php
require __DIR__.'/../public/api/common.php';
require __DIR__.'/../public/api/automatic.php';
require __DIR__.'/../public/api/screens.php';
function check($ok,$message) { if (!$ok) throw new Exception($message); }
$boards=require __DIR__.'/../public/api/bank.php';
check(str_contains($boards[1][6]['question'],'Elijah') && $boards[1][6]['hint']==='1 Kings 18:19–20','Carmel context');
check(str_contains($boards[1][24]['question'],'New Jerusalem') && $boards[1][24]['hint']==='Revelation 21:19','wall context');
$questions=[];
$starts=[];
check(count($boards)===10,'boards');
foreach ($boards as $n=>$board) {
    check(count($board)===25 && count(array_unique(array_column($board,'category')))===5,'size');
    $rows=[];
    [, $h]=automatic($rows,'POST','','',null,['board'=>$n]);
    $c=$h['code'];
    $g=&$rows[$c];
    $original=$board;
    $board=autoBoardForGame($boards,$g);
    check(count(array_unique(array_column($board,'category')))===5,'mixed categories');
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
        check(($v['citation']??'')===$q['hint'] && !isset($v['excerpt']) && !isset($v['url']),'citation privacy');
        foreach ($q['answers'] as $a) {
            check(!preg_match('/\b'.preg_quote($a,'/').'\b/iu',$q['question'].' '.$q['category'].' '.$q['hint']),'spoiler: '.$a);
        }
        $screen=['kind'=>'jeopardy-clue','automatic'=>true,'sourceUrl'=>$q['url'],'excerpt'=>$q['excerpt']];
        check(!isset(cleanScreen($screen)['excerpt']),'TV privacy');
        $ready=$call($h['token'],'ready');
        check($ready['opensAt']>ms() && $ready['until']-$ready['opensAt']===15000,'scheduled open');
        $other=automatic($rows,'GET',$c,'',$keys[1],[])[1];
        check($other['opensAt']===$ready['opensAt'],'shared deadline');
        try { $call($keys[0],'buzz'); throw new Exception('early buzz accepted'); }
        catch (ApiError $e) { check($e->getCode()===409,'early buzz blocked'); }
        $g['opensAt']=ms()-1;
        $call($keys[0],'buzz');
        $v=$call($keys[0],'answer',['reply'=>$q['answers'][0]]);
        check($v['solution'][0]===$q['answers'][0] && $v['turn']===0,'reveal');
        check($q['excerpt']!=='' && $v['solution']===[$q['answers'][0],$q['reference'],$q['url'],$q['excerpt']],'source');
        $tv=cleanScreen($screen+['revealed'=>true]);
        check($tv['sourceUrl']===$q['url'] && $tv['excerpt']===$q['excerpt'],'TV source');
        $g['until']=1;
        $v=automatic($rows,'GET',$c,'',null,[])[1];
    }
    check($v['phase']==='done' && $v['teams'][0]['score']===7500,'end');
    unset($g);
}
echo count($questions)." questions passed. Starting teams: ".implode(',',$starts)."\n";

