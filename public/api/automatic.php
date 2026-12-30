<?php
declare(strict_types=1);

function normalizeReply(string $s): string {
    $s = strtolower(str_replace(['’',"'"], '', $s));
    $s = trim(preg_replace('/[^a-z0-9]+/', ' ', $s));
    $s = preg_replace('/^(?:(?:who|what|where) (?:is|are|was|were) |(?:whats|whos|its|it is|it was|the answer is) )?(?:a |an |the )?/', '', $s);
    return preg_replace('/(?<=\d) (?=\d{3}\b)/', '', $s);
}

function accepts(array $answers, string $reply): bool {
    $s = normalizeReply($reply);
    foreach ($answers as $answer) {
        $expected = normalizeReply($answer);
        if ($s === $expected && $s !== '') return true;
    }
    return false;
}

// Mix the same point tier across nine sets of boards instead of following a
// single Bible account in sequence. Existing in-progress rooms retain their original layout.
function autoBoardForGame(array $boards, array $g): array {
    $n=$g['board'];
    if (!isset($g['columnOrder'])) return $boards[$n];
    $labels=['Bible History','Hebrew Scriptures','Prophets & Jesus','Christian Scriptures','Bible & Modern History'];
    if ($n===9) $labels=['Bible History','Bible Prophecy','This Week’s Midweek Meeting','This Week’s Watchtower Study','Recent JW.org Material'];
    $cells=[];
    foreach ($g['columnOrder'] as $col) {
        for ($row=0;$row<5;$row++) {
            $source=$n===9?9:($n+2*$row)%9;
            $q=$boards[$source][$col*5+$row];
            $q['category']=$labels[$col];
            $q['hint']=''; // Exact scripture references are available after the reveal.
            $cells[]=$q;
        }
    }
    return $cells;
}

function phase(array &$g, string $name, int $seconds=0): void {
    $g['phase']=$name;
    $now=ms();
    $g['opensAt']=$name==='buzz'?$now+BUZZ_LEAD_MS:0;
    $g['until']=$seconds ? $now+1000*$seconds+($name==='buzz'?BUZZ_LEAD_MS:0) : 0;
    $g['rev']++;
}

function closeQuestion(array &$g): void {
    $g['used'][]=$g['cell'];
    phase($g,'reveal',10);
}

function ruleReply(array &$g, bool $right): void {
    $team=$g['speaker'];
    $points=($g['cell']%5+1)*100;
    $g['attempts'][$team]=['reply'=>$g['reply'],'right'=>$right];
    $g['teams'][$team]['score']+=$right?$points:-$points;
    if ($right) $g['turn']=$team;
    if ($right || count($g['attempts'])===count($g['teams'])) closeQuestion($g);
    else phase($g,'buzz',15);
}

function advanceAuto(array &$g): void {
    if ($g['paused'] || !$g['until'] || ms()<$g['until']) return;
    switch ($g['phase']) {
        case 'read': phase($g,'buzz',15); break;
        case 'buzz': closeQuestion($g); break;
        case 'answer': $g['reply']=''; ruleReply($g,false); break;
        case 'reveal':
            $g['cell']=null;
            $g['speaker']=null;
            $g['attempts']=[];
            phase($g,count($g['used'])===25?'done':'pick');
    }
}

function automatic(array &$rows,string $method,string $c,string $op,?string $token,array $b): array {
    $boards=require __DIR__.'/bank.php';
    if (!$c && $method==='POST') {
        $board=integer($b['board']??null);
        if (!isset($boards[$board])) fail('Choose a board.');
        $c=makeCode($rows);
        $order=range(0,4); shuffle($order);
        $rows[$c]=['host'=>uuid(),'expires'=>ms()+43200000,'teams'=>[],'board'=>$board,'columnOrder'=>$order,'opensAt'=>0,
            'phase'=>'lobby','rev'=>0,'paused'=>false,'until'=>0,'used'=>[],
            'cell'=>null,'turn'=>null,'speaker'=>null,'attempts'=>[]];
        return jsonResult(['code'=>$c,'token'=>$rows[$c]['host']]);
    }
    getRoom($rows,$c);
    $g=&$rows[$c];
    $board=autoBoardForGame($boards,$g);
    $host=ishost($g,$token);
    $me=idx($g['teams'],fn($t)=>$t['token']===$token);
    advanceAuto($g);
    $p=$g['phase'];
    if ($method==='POST') {
        if ($op==='join' && $p==='lobby') {
            $name=strvalmax($b['name']??'',24);
            if ($name==='' || count($g['teams'])>=8 || find($g['teams'],fn($t)=>!strcasecmp($name,$t['name']))) fail('Choose a unique name. Limit 8 teams.');
            $g['teams'][]=['name'=>$name,'score'=>0,'token'=>$key=uuid()];
            $g['rev']++;
            return jsonResult(['token'=>$key,'code'=>$c]);
        }
        if (!$host && ($me<0 || !has(['pick','buzz','answer'],$op))) fail('Unauthorized.',403);
        if (($b['rev']??null)!==$g['rev']) fail('Game changed.',409);
        $team=integer($b['team']??null);
        $valid=isset($g['teams'][$team]);
        if ($op==='pause' && $host && !has(['lobby','done'],$p)) {
            if ($g['paused'] && $g['until']) {
                $now=ms();
                $g['until']+=$now-$g['paused'];
                if ($p==='buzz') {
                    $oldOpen=($g['opensAt']??0)+$now-$g['paused'];
                    $g['opensAt']=$now+BUZZ_LEAD_MS;
                    $g['until']+=max(0,$g['opensAt']-max($now,$oldOpen));
                }
            }
            $g['paused']=$g['paused']?false:ms();
            $g['rev']++;
        } elseif ($host && $op==='score' && $valid && is_int($b['delta']??null) && abs($b['delta'])<=10000) {
            $g['teams'][$team]['score']+=$b['delta'];
            $g['rev']++;
        } elseif ($host && $op==='turn' && $valid && !has(['done','lobby'],$p)) {
            $g['turn']=$team;
            $g['rev']++;
        } elseif ($g['paused'] && !($host && $op==='reverse')) fail('Resume first.');
        elseif ($host && $p==='lobby' && $op==='start' && count($g['teams'])>=2) {
            $g['turn']=random_int(0,count($g['teams'])-1);
            phase($g,'pick');
        } elseif ($p==='pick' && $me===$g['turn'] && $op==='pick') {
            $cell=integer($b['cell']??null);
            if (!isset($board[$cell]) || has($g['used'],$cell)) fail('Unavailable.');
            $g['cell']=$cell;
            $g['owner']=$me;
            phase($g,'read',60);
        } elseif ($host && $op==='ready' && $p==='read') phase($g,'buzz',15);
        elseif ($p==='buzz' && $op==='buzz' && $me>=0 && ms()>=($g['opensAt']??0) && !isset($g['attempts'][$me])) {
            $g['speaker']=$me;
            phase($g,'answer',30);
        } elseif ($p==='answer' && $op==='answer' && $me===$g['speaker']) {
            $g['reply']=strvalmax($b['reply']??'',160);
            if ($g['reply']==='') fail('Enter an answer.');
            ruleReply($g,accepts($board[$g['cell']]['answers'],$g['reply']));
        } elseif ($host && $op==='close' && has(['read','buzz','answer'],$p)) closeQuestion($g);
        elseif ($host && $op==='reset' && has(['buzz','answer'],$p)) {
            $g['speaker']=null;
            phase($g,'buzz',15);
        } elseif ($host && $op==='reverse' && has(['buzz','reveal'],$p) && isset($g['attempts'][$team])) {
            // Roll back this ruling and any attempts that would never have happened.
            $old=$g['attempts'][$team];
            do {
                $id=array_key_last($g['attempts']);
                $a=array_pop($g['attempts']);
                $g['teams'][$id]['score']-=($a['right']?100:-100)*($g['cell']%5+1);
            } while ($id!==$team);
            if ($p==='reveal') array_pop($g['used']);
            $g['turn']=$g['owner'];
            $g['speaker']=$team;
            $g['reply']=$old['reply'];
            ruleReply($g,!$old['right']);
            if ($g['paused']) $g['paused']=ms();
        } else fail('Action unavailable.',409);
    }
    $v=array_intersect_key($g,array_flip(['board','rev','used','phase','cell','turn','speaker','paused','until','attempts','opensAt']));
    $v['teams']=array_map(fn($t)=>['name'=>$t['name'],'score'=>$t['score']],$g['teams']);
    $v['me']=$me;
    $v['host']=$host;
    $v['categories']=array_map(fn($column)=>$column[0]['category'],array_chunk($board,5));
    if ($g['cell']!==null) {
        $q=$board[$g['cell']];
        $v['question']=$q['question'];
        if ($q['hint']!=='') $v['citation']=$q['hint'];
        if ($g['phase']==='reveal') {
            $v['solution']=[$q['answers'][0],$q['reference'],$q['url'],$q['excerpt']];
        }
    }
    return jsonResult($v);
}

